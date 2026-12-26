// The Rive runtime focuses a hidden <input> on every tap, because the zoo listens for typed pet
// names. inputmode="none" keeps the tablet keyboard down (the game draws its own letter pad) and
// a real keyboard still types.
export function keepKeyboardDown(container, Observer = MutationObserver) {
  const quiet = () => {
    for (const input of container.querySelectorAll(':scope > input')) input.inputMode = 'none';
  };
  quiet();
  new Observer(quiet).observe(container, { childList: true });
}
