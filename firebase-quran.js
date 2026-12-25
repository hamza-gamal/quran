(() => {
  "use strict";

  const BOOKMARKS_KEY = "quran_bookmarks";
  const BOOKMARKS_META_KEY = "quran_bookmarks_v2";
  const LAST_READ_KEY = "quran_last_read";
  const PREFS_KEYS = [
    "quran_theme",
    "quran_lang",
    "quran_scale",
    "quran_scroll_speed",
    "quran_sidebar_open",
    "quran_last_reciter",
    "quran_reciter_speed",
    "quran_sleep_mode"
  ];
  const api = () => window.CodevApi;
  const DEVICE_ID = api()?.DEVICE_ID || ("q_" + Math.random().toString(36).slice(2, 10));

  let pushTimer = null;
  let unsubEvent = null;

  function emitSyncStatus(status, detail = "") {
    window.dispatchEvent(new CustomEvent("quran:sync-status", { detail: { status, detail } }));
  }

  function safeParse(raw, fallback) {
    try { return raw ? JSON.parse(raw) : fallback; } catch { return fallback; }
  }

  function buildPayload() {
    const prefs = {};
    PREFS_KEYS.forEach(k => {
      const v = localStorage.getItem(k);
      if (v !== null) prefs[k] = v;
    });
    return {
      bookmarks: safeParse(localStorage.getItem(BOOKMARKS_KEY), {}),
      bookmarksList: safeParse(localStorage.getItem(BOOKMARKS_META_KEY), []),
      lastBookmark: safeParse(localStorage.getItem(LAST_READ_KEY), null),
      prefs,
      updatedAt: Number(localStorage.getItem("quran_cloud_updated_at")) || Date.now(),
      deviceId: DEVICE_ID
    };
  }

  function applyCloudSnapshot(remote) {
    if (!remote) return;
    if (remote.deviceId && remote.deviceId === DEVICE_ID) return;

    const remoteUpdated = Number(remote.updatedAt) || 0;
    const localUpdated = Number(localStorage.getItem("quran_cloud_updated_at")) || 0;
    const hasLocalBookmarks = Object.keys(safeParse(localStorage.getItem(BOOKMARKS_KEY), {})).length > 0;
    if (hasLocalBookmarks && localUpdated > remoteUpdated) return;

    if (remote.bookmarks && typeof remote.bookmarks === "object") {
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(remote.bookmarks));
    }
    if (Array.isArray(remote.bookmarksList)) {
      localStorage.setItem(BOOKMARKS_META_KEY, JSON.stringify(remote.bookmarksList));
    }
    if (remote.lastBookmark) {
      localStorage.setItem(LAST_READ_KEY, JSON.stringify(remote.lastBookmark));
    }
    if (remote.prefs && typeof remote.prefs === "object") {
      PREFS_KEYS.forEach(k => {
        if (remote.prefs[k] !== undefined && remote.prefs[k] !== null) {
          localStorage.setItem(k, String(remote.prefs[k]));
        }
      });
    }
    localStorage.setItem("quran_cloud_updated_at", String(remoteUpdated || Date.now()));
    window.dispatchEvent(new CustomEvent("quran:cloud-updated", { detail: remote }));
    emitSyncStatus("synced");
  }

  async function pullStateFromCloud() {
    const user = api()?.getUser?.();
    if (!user) return;
    emitSyncStatus("syncing");
    try {
      const data = await api().request("/api/quran/state");
      if (data.state) {
        applyCloudSnapshot(data.state);
      } else {
        await pushStateNow();
      }
    } catch (err) {
      emitSyncStatus("error", err?.message || "Sync failed");
    }
  }

  async function pushStateNow() {
    const user = api()?.getUser?.();
    if (!user) return;
    emitSyncStatus("syncing");
    try {
      await api().request("/api/quran/state", {
        method: "PUT",
        body: JSON.stringify(buildPayload())
      });
      emitSyncStatus("synced");
    } catch (err) {
      emitSyncStatus("error", err?.message || "Save failed");
    }
  }

  function schedulePush(delay = 450) {
    const user = api()?.getUser?.();
    if (!user) return;
    localStorage.setItem("quran_cloud_updated_at", String(Date.now()));
    emitSyncStatus("syncing");
    clearTimeout(pushTimer);
    pushTimer = setTimeout(pushStateNow, delay);
  }

  if (api()) {
    api().onAuthChange(user => {
      window.dispatchEvent(new CustomEvent("quran:auth-changed", { detail: { user: user || null } }));
      if (unsubEvent) { unsubEvent(); unsubEvent = null; }
      if (user) {
        unsubEvent = api().onEvent("quran_updated", ev => {
          if (ev?.deviceId && ev.deviceId === DEVICE_ID) return;
          pullStateFromCloud();
        });
        pullStateFromCloud();
      } else {
        emitSyncStatus("local");
      }
    });
  }

  window.QuranCloudSync = {
    get auth() {
      return {
        get currentUser() {
          return api()?.getUser?.() || null;
        }
      };
    },
    getUser: () => api()?.getUser?.() || null,
    getSavedAccounts: () => api()?.getSavedAccounts?.() || [],
    pushState: schedulePush,
    pushStateNow,
    async switchAccount(uid) {
      return await api().switchAccount(uid);
    },
    async signInWithGoogle(loginHint = "") {
      return await api().signInGooglePopup(loginHint);
    },
    async signInWithEmail(email, password) {
      return await api().loginEmail(email, password);
    },
    async createEmailAccount(email, password, displayName) {
      return await api().registerEmail(email, password, displayName);
    },
    async signOut() {
      await api().signOut();
    }
  };
})();
