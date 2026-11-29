(() => {
  "use strict";

  window.MiaoClipPendingEntry = Object.freeze({
    findLoadedEntryId(entries, pendingId) {
      if (typeof pendingId !== "string" || !pendingId) return null;
      return entries.some((entry) => entry.id === pendingId) ? pendingId : null;
    },
  });
})();
