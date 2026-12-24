// Keeps the game's save text in localStorage. The game owns the format (scripts/save.luau)
// and validates it; this file only stores and returns the text.

export const SAVE_KEY = 'mixed-zoo.save';
export const BACKUP_KEY = 'mixed-zoo.save.unreadable';
export const OLD_KEY = 'mixed-zoo.save.before-update';

export function createSaveStore(getStorage, { delay = 400, setTimer = setTimeout, clearTimer = clearTimeout } = {}) {
  let pending = null;
  let timer = null;

  // Storage can be missing, blocked or full (private mode). The game then plays without saving.
  const attempt = (work) => {
    try {
      return work(getStorage());
    } catch {
      return null;
    }
  };

  function flush() {
    if (timer !== null) clearTimer(timer);
    timer = null;
    if (pending === null) return;
    const text = pending;
    pending = null;
    attempt((s) => (text === '' ? s.removeItem(SAVE_KEY) : s.setItem(SAVE_KEY, text)));
  }

  return {
    read: () => attempt((s) => s.getItem(SAVE_KEY)) ?? '',
    // '' means "untouched zoo": the stored entry is removed at once, so a reset cannot be lost
    queue(text) {
      pending = text;
      if (text === '') return flush();
      if (timer === null) timer = setTimer(flush, delay);
    },
    flush,
    // A save this build cannot read is set aside before the new zoo replaces it
    keepBackup: (text) => attempt((s) => s.setItem(BACKUP_KEY, text)),
    // A save from an older game stays as it was, beside the one moved into the new game
    keepOld: (text) => attempt((s) => s.setItem(OLD_KEY, text)),
  };
}
