/* Firebase Auth & Real-Time Cloud Sync for Quran (shared account with Codev Note) */
(function () {
  const firebaseConfig = {
    apiKey: "AIzaSyBlXhmRckcbwsAc9uX432CEnEbDRc3k7HE",
    authDomain: "table-hub-514616.firebaseapp.com",
    projectId: "table-hub-514616",
    storageBucket: "table-hub-514616.firebasestorage.app",
    messagingSenderId: "592566520210",
    appId: "1:592566520210:web:57bf5c0c38aa05c9b5194b"
  };

  if (typeof firebase === "undefined") {
    console.warn("Firebase SDK not loaded; running Quran in local-only mode.");
    return;
  }

  const app = firebase.apps.length ? firebase.app() : firebase.initializeApp(firebaseConfig);
  const auth = app.auth();
  const db = app.firestore();

  try {
    db.settings({ experimentalAutoDetectLongPolling: true, merge: true });
  } catch {}

  auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(() => {});

  const quranDocRef = uid => db.collection("users").doc(uid).collection("quran").doc("state");

  let currentUser = null;
  let watchUnsub = null;
  let isApplyingRemote = false;
  let pushTimer = null;

  function getDeviceId() {
    let id = localStorage.getItem("quran_device_id");
    if (!id) {
      id = "qdev_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 7);
      localStorage.setItem("quran_device_id", id);
    }
    return id;
  }

  function safeParse(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function readLocalQuranState() {
    const bookmarks = safeParse("quran-bookmarks", {});
    let bookmarksList = safeParse("quran-bookmarks-list", []);
    const lastBookmark = safeParse("quran-last-bookmark", null);
    if (!Array.isArray(bookmarksList)) bookmarksList = [];

    if (lastBookmark && lastBookmark.surahId && lastBookmark.ayahNumber) {
      const idx = bookmarksList.findIndex(item => Number(item.surahId) === Number(lastBookmark.surahId));
      if (idx === -1) {
        bookmarksList.unshift(lastBookmark);
      } else if ((lastBookmark.updatedAt || 0) >= (bookmarksList[idx].updatedAt || 0)) {
        bookmarksList.splice(idx, 1);
        bookmarksList.unshift(lastBookmark);
      }
      localStorage.setItem("quran-bookmarks-list", JSON.stringify(bookmarksList));
    }

    return {
      bookmarks,
      bookmarksList,
      lastBookmark,
      prefs: {
        reciter: localStorage.getItem("quran-reciter") || "abdulbasit",
        volume: localStorage.getItem("quran-player-volume") || "1",
        speed: localStorage.getItem("quran-playback-speed") || "1",
        fontScale: localStorage.getItem("quran-font-scale") || "100",
        focusMode: localStorage.getItem("quran-focus-mode") || "false",
        repeat: localStorage.getItem("quran-player-repeat") || "false",
        autoNext: localStorage.getItem("quran-player-auto-next") || "false",
        autoScrollSpeed: localStorage.getItem("quran-autoscroll-speed") || "1",
        theme: localStorage.getItem("quran_theme") || "dark",
        lang: localStorage.getItem("quran_lang") || "en"
      },
      updatedAt: Number(localStorage.getItem("quran_state_updated_at") || 0) || Date.now(),
      deviceId: getDeviceId()
    };
  }

  function applyRemoteState(remote) {
    if (!remote || typeof remote !== "object") return;
    const remoteTs = Number(remote.updatedAt || 0);
    const localTs = Number(localStorage.getItem("quran_state_updated_at") || 0);
    const lastRemoteTs = Number(localStorage.getItem("quran_last_remote_ts") || 0);
    const fromOther = remote.deviceId && remote.deviceId !== getDeviceId();

    if (!remoteTs || (remoteTs <= localTs && !(fromOther && remoteTs !== lastRemoteTs))) {
      return;
    }

    isApplyingRemote = true;
    try {
      localStorage.setItem("quran_last_remote_ts", String(remoteTs));
      localStorage.setItem("quran_state_updated_at", String(Math.max(localTs, remoteTs)));

      if (remote.bookmarks && typeof remote.bookmarks === "object") {
        localStorage.setItem("quran-bookmarks", JSON.stringify(remote.bookmarks));
      }
      if (Array.isArray(remote.bookmarksList)) {
        localStorage.setItem("quran-bookmarks-list", JSON.stringify(remote.bookmarksList));
      }
      if (remote.lastBookmark && remote.lastBookmark.surahId) {
        localStorage.setItem("quran-last-bookmark", JSON.stringify(remote.lastBookmark));
      } else if (remote.lastBookmark === null) {
        localStorage.removeItem("quran-last-bookmark");
      }

      if (remote.prefs && typeof remote.prefs === "object") {
        const p = remote.prefs;
        if (p.reciter) localStorage.setItem("quran-reciter", String(p.reciter));
        if (p.volume != null) localStorage.setItem("quran-player-volume", String(p.volume));
        if (p.speed != null) localStorage.setItem("quran-playback-speed", String(p.speed));
        if (p.fontScale != null) localStorage.setItem("quran-font-scale", String(p.fontScale));
        if (p.focusMode != null) localStorage.setItem("quran-focus-mode", String(p.focusMode));
        if (p.repeat != null) localStorage.setItem("quran-player-repeat", String(p.repeat));
        if (p.autoNext != null) localStorage.setItem("quran-player-auto-next", String(p.autoNext));
        if (p.autoScrollSpeed != null) localStorage.setItem("quran-autoscroll-speed", String(p.autoScrollSpeed));
        if (p.theme) localStorage.setItem("quran_theme", String(p.theme));
        if (p.lang) localStorage.setItem("quran_lang", String(p.lang));
      }

      window.dispatchEvent(new CustomEvent("quran:cloud-updated", { detail: remote }));
    } finally {
      isApplyingRemote = false;
    }
  }

  async function pushStateNow() {
    if (!currentUser || isApplyingRemote) return;
    const now = Date.now();
    localStorage.setItem("quran_state_updated_at", String(now));
    const state = readLocalQuranState();
    state.updatedAt = now;
    try {
      await quranDocRef(currentUser.uid).set({
        ...state,
        serverTime: firebase.firestore.FieldValue.serverTimestamp()
      }, { merge: true });
      window.dispatchEvent(new CustomEvent("quran:sync-status", { detail: { connected: true, user: currentUser } }));
    } catch (err) {
      console.warn("Quran cloud sync write failed:", err);
      window.dispatchEvent(new CustomEvent("quran:sync-status", { detail: { connected: false, user: currentUser, error: err } }));
    }
  }

  function schedulePush(delay = 40) {
    if (!currentUser || isApplyingRemote) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(pushStateNow, delay);
  }

  function startWatch(uid) {
    if (watchUnsub) {
      try { watchUnsub(); } catch {}
      watchUnsub = null;
    }
    watchUnsub = quranDocRef(uid).onSnapshot(
      async snap => {
        if (snap.exists) {
          const data = snap.data() || {};
          if (!snap.metadata.fromCache && !snap.metadata.hasPendingWrites) {
            applyRemoteState(data);
            const localTs = Number(localStorage.getItem("quran_state_updated_at") || 0);
            const remoteTs = Number(data.updatedAt || 0);
            if (localTs > remoteTs) {
              pushStateNow();
            }
          }
        } else {
          const local = readLocalQuranState();
          if (local.lastBookmark || Object.keys(local.bookmarks || {}).length > 0) {
            pushStateNow();
          }
        }
        window.dispatchEvent(new CustomEvent("quran:sync-status", { detail: { connected: !snap.metadata.fromCache, user: currentUser } }));
      },
      err => {
        console.warn("Quran watch error:", err);
        watchUnsub = null;
        window.dispatchEvent(new CustomEvent("quran:sync-status", { detail: { connected: false, user: currentUser, error: err } }));
      }
    );
  }

  auth.onAuthStateChanged(user => {
    currentUser = user || null;
    if (currentUser && currentUser.uid) {
      try {
        localStorage.setItem("codev_sso_profile", JSON.stringify({
          uid: currentUser.uid, email: currentUser.email || "", displayName: currentUser.displayName || "", photoURL: currentUser.photoURL || "", updatedAt: Date.now()
        }));
      } catch {}
    }
    if (watchUnsub) {
      try { watchUnsub(); } catch {}
      watchUnsub = null;
    }
    if (currentUser) {
      startWatch(currentUser.uid);
    }
    renderQuranSsoPrompt(currentUser);
    window.dispatchEvent(new CustomEvent("quran:auth-changed", { detail: { user: currentUser } }));
  });

  function renderQuranSsoPrompt(user) {
    const existing = document.getElementById("codevMetaSsoBar");
    if (user) { existing?.remove(); return; }
    if (existing) return;
    let sso = null;
    try { sso = JSON.parse(localStorage.getItem("codev_sso_profile") || "null"); } catch {}
    if (!sso || !sso.uid || localStorage.getItem("codev_sso_dismissed_quran") === sso.uid) return;
    const isAr = (document.documentElement.lang || localStorage.getItem("quran_lang")) === "ar";
    const name = sso.displayName || (sso.email ? sso.email.split("@")[0] : "CODEV User");
    const esc = s => String(s || "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[m]));
    const bar = document.createElement("div");
    bar.id = "codevMetaSsoBar";
    bar.style.cssText = "position:fixed;bottom:16px;right:16px;z-index:9500;max-width:340px;background:#13141b;color:#f4f4f5;border:1px solid rgba(255,255,255,0.12);border-radius:16px;padding:12px 14px;box-shadow:0 16px 40px rgba(0,0,0,0.55);display:flex;align-items:center;gap:10px;font-family:inherit;font-size:13px;";
    bar.innerHTML = `<div style="width:36px;height:36px;border-radius:50%;background:#e11d48;color:#fff;display:grid;place-items:center;font-weight:700;flex-shrink:0;overflow:hidden;">${sso.photoURL ? `<img src="${esc(sso.photoURL)}" alt="" style="width:100%;height:100%;object-fit:cover;">` : esc(name.charAt(0).toUpperCase())}</div><div style="min-width:0;flex:1;"><div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(isAr ? "المتابعة باسم " + name : "Continue as " + name)}</div><div style="font-size:11.5px;color:#9ca3af;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(sso.email || "")}</div></div><button type="button" data-sso-go style="border:0;background:#e11d48;color:#fff;font-weight:700;font-size:12px;padding:7px 11px;border-radius:9px;cursor:pointer;flex-shrink:0;">${isAr ? "متابعة" : "Continue"}</button><button type="button" data-sso-no aria-label="Dismiss" style="border:0;background:transparent;color:#9ca3af;font-size:15px;padding:4px 6px;cursor:pointer;flex-shrink:0;">×</button>`;
    bar.querySelector("[data-sso-go]")?.addEventListener("click", () => {
      bar.remove();
      const provider = new firebase.auth.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account", ...(sso.email ? { login_hint: sso.email } : {}) });
      auth.signInWithPopup(provider).catch(() => {});
    });
    bar.querySelector("[data-sso-no]")?.addEventListener("click", () => {
      try { localStorage.setItem("codev_sso_dismissed_quran", sso.uid); } catch {}
      bar.remove();
    });
    document.body?.appendChild(bar);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => { if (!auth.currentUser) renderQuranSsoPrompt(null); });
  } else if (!auth.currentUser) {
    renderQuranSsoPrompt(null);
  }

  let deferredInstall = null;
  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    deferredInstall = e;
    if (window.matchMedia?.("(display-mode: standalone)")?.matches || document.getElementById("codevPwaPill")) return;
    const isAr = (document.documentElement.lang || localStorage.getItem("quran_lang")) === "ar";
    const pill = document.createElement("button");
    pill.id = "codevPwaPill";
    pill.type = "button";
    pill.style.cssText = "position:fixed;bottom:16px;left:16px;z-index:9400;display:inline-flex;align-items:center;gap:8px;border:1px solid rgba(225,29,72,0.45);background:#13141b;color:#f4f4f5;border-radius:999px;padding:9px 15px;font:600 12.5px inherit;cursor:pointer;box-shadow:0 12px 28px rgba(0,0,0,0.48);";
    pill.innerHTML = `<i class="fa-solid fa-download" style="color:#fb7185;"></i><span>${isAr ? "تثبيت التطبيق" : "Install App"}</span>`;
    pill.addEventListener("click", async () => {
      if (!deferredInstall) return;
      deferredInstall.prompt();
      try { await deferredInstall.userChoice; } catch {}
      deferredInstall = null;
      pill.remove();
    });
    document.body?.appendChild(pill);
  });

  window.addEventListener("online", () => {
    if (currentUser && !watchUnsub) startWatch(currentUser.uid);
  });

  document.addEventListener("visibilitychange", () => {
    if (!currentUser) return;
    if (document.hidden) {
      if (pushTimer) {
        clearTimeout(pushTimer);
        pushTimer = null;
        pushStateNow();
      }
    } else if (!watchUnsub) {
      startWatch(currentUser.uid);
    }
  });

  window.QuranCloudSync = {
    auth,
    getUser: () => currentUser,
    pushState: schedulePush,
    pushStateNow,
    async signInWithGoogle() {
      const provider = new firebase.auth.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      try {
        const res = await auth.signInWithPopup(provider);
        return res.user;
      } catch (err) {
        if (err && (err.code === "auth/popup-blocked" || err.code === "auth/operation-not-supported-in-this-environment")) {
          await auth.signInWithRedirect(provider);
          return null;
        }
        throw err;
      }
    },
    async signInWithEmail(email, password) {
      const res = await auth.signInWithEmailAndPassword(email, password);
      return res.user;
    },
    async createEmailAccount(email, password, displayName) {
      const res = await auth.createUserWithEmailAndPassword(email, password);
      if (displayName) {
        await res.user.updateProfile({ displayName });
      }
      return res.user;
    },
    async signOut() {
      await auth.signOut();
    }
  };
})();
