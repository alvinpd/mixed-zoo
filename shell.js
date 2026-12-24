/* global rive */
import { createSaveStore } from './save-store.js';

const canvas = document.getElementById('zoo');
const cover = document.getElementById('cover');
const store = createSaveStore(() => window.localStorage);

// Serve the runtime from this folder instead of the CDN defaults
rive.RuntimeLoader.setWasmUrl('rive.wasm');
rive.RuntimeLoader.setWasmFallbackUrl('rive_fallback.wasm');

// The game is laid out for at least 1024x640, or 390x700 upright. Smaller screens (a phone
// on its side) shrink it to fit instead of clipping it; big ones enlarge it.
function layoutForScreen() {
  const w = canvas.clientWidth || 1;
  const h = canvas.clientHeight || 1;
  const upright = w / h < 0.72;
  const fit = upright ? Math.min(w / 390, h / 700) : Math.min(w / 1024, h / 640);
  const scale = Math.min(1.8, Math.max(0.4, fit));
  // Upright layouts switch at 600 units wide, so never zoom out past that
  return new rive.Layout({
    fit: rive.Fit.Layout,
    layoutScaleFactor: upright ? Math.max(scale, w / 590) : scale,
  });
}

function fail(reason) {
  console.error('Mixed Zoo could not start:', reason);
  cover.classList.add('failed');
}
document.getElementById('again').addEventListener('click', () => location.reload());

const game = new rive.Rive({
  src: 'mixed-zoo.riv',
  canvas,
  artboard: 'MixedZoo',
  stateMachine: 'MainStateMachine',
  layout: layoutForScreen(),
  autoplay: false, // the save goes in before the first frame, so nothing can be tapped too early
  autoBind: true,
  enableMultiTouch: true, // two fingers zoom the zoo map
  onLoadError: (e) => fail(e?.data ?? e),
  onLoad: start,
});

function start() {
  const vm = game.viewModelInstance;
  const saveData = vm?.string('saveData');
  const loadData = vm?.string('loadData');
  const loadStatus = vm?.string('loadStatus');
  if (!saveData || !loadData || !loadStatus) return fail('the .riv has no save bridge');

  const stored = store.read();
  // The game can answer the load at once or a few frames later, and the event is not sent for
  // an answer given at once. So look at the answer itself, and always before a save is written.
  let kept = false;
  const keepStored = () => {
    if (kept || stored === '') return;
    const status = loadStatus.value;
    if (status === 'corrupt' || status === 'newer') store.keepBackup(stored);
    else if (status === 'migrated') store.keepOld(stored);
    else if (status !== 'ok') return;
    kept = true;
  };
  loadStatus.on(keepStored);
  saveData.on(() => {
    keepStored();
    store.queue(saveData.value);
  });
  loadData.value = stored;
  keepStored();

  // Phones often kill a page without warning, so write whatever is waiting when it is hidden
  const saveNow = () => store.flush();
  window.addEventListener('pagehide', saveNow);
  document.addEventListener('visibilitychange', () => document.hidden && saveNow());

  const refit = () => {
    game.layout = layoutForScreen();
    game.resizeDrawingSurfaceToCanvas();
    game.setupRiveListeners();
  };
  new ResizeObserver(refit).observe(canvas);
  refit();

  game.play('MainStateMachine');
  cover.classList.add('gone');
}
