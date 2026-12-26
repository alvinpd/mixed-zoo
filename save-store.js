// Keeps the game's save text in localStorage. The game owns the format (scripts/save.luau)
// and validates it; this file only stores and returns the text.

export const SAVE_KEY = 'mixed-zoo.save';
export const BACKUP_KEY = 'mixed-zoo.save.unreadable';
export const OLD_KEY = 'mixed-zoo.save.before-update';

const KEYS = { save: SAVE_KEY, backup: BACKUP_KEY, old: OLD_KEY };

// `keys` and `starter` are for the preview link, which keeps its own zoo beside the player's.
export function createSaveStore(
  getStorage,
  { delay = 400, setTimer = setTimeout, clearTimer = clearTimeout, keys = KEYS, starter = '' } = {},
) {
  let pending = null;
  let closed = false;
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
    attempt((s) => (text === '' ? s.removeItem(keys.save) : s.setItem(keys.save, text)));
  }

  return {
    read: () => attempt((s) => s.getItem(keys.save)) ?? starter,
    // '' means "untouched zoo": the stored entry is removed at once, so a reset cannot be lost
    queue(text) {
      if (closed) return;
      pending = text;
      if (text === '') return flush();
      if (timer === null) timer = setTimer(flush, delay);
    },
    flush,
    // A save this build cannot read is set aside before the new zoo replaces it
    keepBackup: (text) => attempt((s) => s.setItem(keys.backup, text)),
    // A save from an older game stays as it was, beside the one moved into the new game
    keepOld: (text) => attempt((s) => s.setItem(keys.old, text)),
    // Start over (preview only): forget this store's zoo and write nothing more before the reload
    clear() {
      closed = true;
      pending = null;
      attempt((s) => Object.values(keys).forEach((key) => s.removeItem(key)));
    },
  };
}
