(function () {
  const surahs = Array.isArray(window.QURAN_SURAHS) ? window.QURAN_SURAHS : [];
  const surahsGrid = document.getElementById("surahsGrid");
  const searchInput = document.getElementById("surahSearchInput");
  const emptyState = document.getElementById("emptyState");
  const viewTitle = document.getElementById("viewTitle");
  const viewSubtitle = document.getElementById("viewSubtitle");

  const sidebar = document.getElementById("sidebar");
  const sidebarOverlay = document.getElementById("sidebarOverlay");
  const sidebarCollapseBtn = document.getElementById("sidebarCollapseBtn");
  const railExpandBtn = document.getElementById("railExpandBtn");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const railSearchBtn = document.getElementById("railSearchBtn");

  const sidebarBookmarksList = document.getElementById("sidebarBookmarksList");
  const sidebarBookmarksCount = document.getElementById("sidebarBookmarksCount");
  const tabBookmarksCount = document.getElementById("tabBookmarksCount");
  const sidebarResumeBtn = document.getElementById("sidebarResumeBtn");
  const sidebarResumeText = document.getElementById("sidebarResumeText");
  const resumeBookmarkPill = document.getElementById("resumeBookmarkPill");
  const resumeBookmarkText = document.getElementById("resumeBookmarkText");

  const authModal = document.getElementById("authModal");
  const closeAuthModalBtn = document.getElementById("closeAuthModalBtn");
  const authSignedOutView = document.getElementById("authSignedOutView");
  const authSignedInView = document.getElementById("authSignedInView");
  const googleSignInBtn = document.getElementById("googleSignInBtn");
  const emailAuthForm = document.getElementById("emailAuthForm");
  const emailSignUpBtn = document.getElementById("emailSignUpBtn");
  const authEmailInput = document.getElementById("authEmailInput");
  const authPasswordInput = document.getElementById("authPasswordInput");
  const authErrorMsg = document.getElementById("authErrorMsg");
  const forceSyncBtn = document.getElementById("forceSyncBtn");
  const signOutBtn = document.getElementById("signOutBtn");

  let currentView = "all";
  let searchQuery = "";

  if (localStorage.getItem("quran_sidebar_collapsed") === "true") {
    document.body.classList.add("sidebar-collapsed");
  }

  function getBookmarksList() {
    try {
      const list = JSON.parse(localStorage.getItem("quran-bookmarks-list") || "[]");
      if (Array.isArray(list) && list.length) return list;
      const last = JSON.parse(localStorage.getItem("quran-last-bookmark") || "null");
      return last && last.surahId ? [last] : [];
    } catch {
      return [];
    }
  }

  function getBookmarksMap() {
    try {
      return JSON.parse(localStorage.getItem("quran-bookmarks") || "{}");
    } catch {
      return {};
    }
  }

  function renderBookmarksUI() {
    const list = getBookmarksList();
    const count = list.length;
    if (sidebarBookmarksCount) sidebarBookmarksCount.textContent = String(count);
    if (tabBookmarksCount) tabBookmarksCount.textContent = String(count);

    const latest = list[0];
    if (latest && latest.surahId && latest.ayahNumber) {
      const url = `sura.html?id=${latest.surahId}&ayah=${latest.ayahNumber}`;
      const label = `متابعة: ${latest.surahName} (${latest.ayahNumber})`;
      if (sidebarResumeBtn) {
        sidebarResumeBtn.hidden = false;
        sidebarResumeBtn.href = url;
        sidebarResumeText.textContent = label;
      }
      if (resumeBookmarkPill) {
        resumeBookmarkPill.hidden = false;
        resumeBookmarkPill.href = url;
        resumeBookmarkText.textContent = `متابعة القراءة: سورة ${latest.surahName} — الآية ${latest.ayahNumber}`;
      }
    } else {
      if (sidebarResumeBtn) sidebarResumeBtn.hidden = true;
      if (resumeBookmarkPill) resumeBookmarkPill.hidden = true;
    }

    if (sidebarBookmarksList) {
      if (!list.length) {
        sidebarBookmarksList.innerHTML = '<div class="sidebar-empty-hint">لا توجد آيات محفوظة بعد</div>';
      } else {
        sidebarBookmarksList.innerHTML = list.slice(0, 12).map(b =>
          `<a class="sidebar-bookmark-link" href="sura.html?id=${b.surahId}&ayah=${b.ayahNumber}">
            <span>${b.surahName}</span>
            <small>آية ${b.ayahNumber}</small>
          </a>`
        ).join("");
      }
    }
  }

  function renderSurahs() {
    const map = getBookmarksMap();
    const listIds = new Set(getBookmarksList().map(b => Number(b.surahId)));
    const q = searchQuery.trim();

    const filtered = surahs.filter(([id, name]) => {
      if (currentView === "bookmarks" && !map[String(id)] && !listIds.has(id)) return false;
      if (!q) return true;
      return name.includes(q) || String(id).includes(q);
    });

    if (viewTitle) viewTitle.textContent = currentView === "bookmarks" ? "المحفوظات" : "المصحف الشريف";
    if (viewSubtitle) {
      viewSubtitle.textContent = currentView === "bookmarks"
        ? `${filtered.length} سورة محفوظة • متزامنة مع حسابك`
        : "114 سورة • قراءة واستماع مع حفظ ومزامنة تلقائية";
    }

    if (!filtered.length) {
      surahsGrid.innerHTML = "";
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    surahsGrid.innerHTML = filtered.map(([id, name, ayas]) => {
      const savedAyah = map[String(id)];
      const href = savedAyah ? `sura.html?id=${id}&ayah=${savedAyah}` : `sura.html?id=${id}`;
      const tag = savedAyah
        ? `<span class="surah-bookmark-tag" title="آية ${savedAyah}"><i class="bi bi-bookmark-fill"></i></span>`
        : "";
      return `<a class="surah-card" href="${href}">
        <span class="surah-num">${id}</span>
        <span class="surah-info">
          <span class="surah-name">${name}</span>
          <span class="surah-ayas">${ayas}</span>
        </span>
        ${tag}
      </a>`;
    }).join("");
  }

  function setView(view) {
    currentView = view;
    document.querySelectorAll("[data-view]").forEach(el => {
      el.classList.toggle("active", el.dataset.view === view);
    });
    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("active");
    renderSurahs();
  }

  document.querySelectorAll("[data-view]").forEach(el => {
    el.addEventListener("click", () => setView(el.dataset.view));
  });

  searchInput?.addEventListener("input", e => {
    searchQuery = e.target.value || "";
    renderSurahs();
  });

  sidebarCollapseBtn?.addEventListener("click", () => {
    document.body.classList.add("sidebar-collapsed");
    localStorage.setItem("quran_sidebar_collapsed", "true");
  });

  railExpandBtn?.addEventListener("click", () => {
    document.body.classList.remove("sidebar-collapsed");
    localStorage.setItem("quran_sidebar_collapsed", "false");
  });

  railSearchBtn?.addEventListener("click", () => {
    searchInput?.focus();
  });

  mobileMenuBtn?.addEventListener("click", () => {
    sidebar.classList.add("open");
    sidebarOverlay.classList.add("active");
  });

  sidebarOverlay?.addEventListener("click", () => {
    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("active");
  });

  // Auth UI
  function setAvatar(el, user) {
    if (!el) return;
    if (user?.photoURL) {
      el.innerHTML = `<img src="${user.photoURL}" alt="" />`;
    } else if (user) {
      const ch = (user.displayName || user.email || "U").trim()[0].toUpperCase();
      el.textContent = ch;
    } else {
      el.textContent = "؟";
    }
  }

  function updateAuthUI(user, connected) {
    setAvatar(document.getElementById("sidebarAvatar"), user);
    setAvatar(document.getElementById("railAvatar"), user);
    setAvatar(document.getElementById("mobileAvatar"), user);
    setAvatar(document.getElementById("modalAvatar"), user);

    const nameEl = document.getElementById("sidebarUserName");
    const statusEl = document.getElementById("sidebarSyncStatus");
    const dotEl = document.getElementById("sidebarSyncDot");
    const modalName = document.getElementById("modalUserName");
    const modalEmail = document.getElementById("modalUserEmail");
    const modalBadge = document.getElementById("modalSyncBadge");

    if (user) {
      if (nameEl) nameEl.textContent = user.displayName || user.email?.split("@")[0] || "حسابك";
      if (statusEl) statusEl.textContent = connected ? "متزامن سحابيًا" : "جاري المزامنة...";
      dotEl?.classList.toggle("online", Boolean(connected));
      if (modalName) modalName.textContent = user.displayName || "مستخدم CODEV";
      if (modalEmail) modalEmail.textContent = user.email || "";
      if (modalBadge) modalBadge.textContent = connected ? "متزامن تلقائيًا" : "متصل";
      authSignedOutView.hidden = true;
      authSignedInView.hidden = false;
    } else {
      if (nameEl) nameEl.textContent = "تسجيل الدخول";
      if (statusEl) statusEl.textContent = "حفظ محلي فقط";
      dotEl?.classList.remove("online");
      authSignedOutView.hidden = false;
      authSignedInView.hidden = true;
    }
  }

  function openAuthModal() {
    if (authErrorMsg) authErrorMsg.hidden = true;
    authModal.hidden = false;
  }

  [document.getElementById("sidebarAuthBtn"), document.getElementById("railAuthBtn"), document.getElementById("mobileAuthBtn")]
    .forEach(btn => btn?.addEventListener("click", openAuthModal));

  closeAuthModalBtn?.addEventListener("click", () => { authModal.hidden = true; });
  authModal?.addEventListener("click", e => {
    if (e.target === authModal) authModal.hidden = true;
  });

  function showAuthError(err) {
    if (!authErrorMsg) return;
    authErrorMsg.textContent = err?.message || "حدث خطأ أثناء تسجيل الدخول";
    authErrorMsg.hidden = false;
  }

  googleSignInBtn?.addEventListener("click", async () => {
    try {
      await window.QuranCloudSync?.signInWithGoogle();
      authModal.hidden = true;
    } catch (err) { showAuthError(err); }
  });

  emailAuthForm?.addEventListener("submit", async e => {
    e.preventDefault();
    try {
      await window.QuranCloudSync?.signInWithEmail(authEmailInput.value.trim(), authPasswordInput.value);
      authModal.hidden = true;
    } catch (err) { showAuthError(err); }
  });

  emailSignUpBtn?.addEventListener("click", async () => {
    try {
      await window.QuranCloudSync?.createEmailAccount(authEmailInput.value.trim(), authPasswordInput.value);
      authModal.hidden = true;
    } catch (err) { showAuthError(err); }
  });

  forceSyncBtn?.addEventListener("click", () => {
    window.QuranCloudSync?.pushStateNow();
  });

  signOutBtn?.addEventListener("click", async () => {
    await window.QuranCloudSync?.signOut();
    authModal.hidden = true;
  });

  window.addEventListener("quran:auth-changed", e => {
    updateAuthUI(e.detail?.user || null, Boolean(e.detail?.user));
  });

  window.addEventListener("quran:sync-status", e => {
    updateAuthUI(e.detail?.user || null, Boolean(e.detail?.connected));
  });

  window.addEventListener("quran:cloud-updated", () => {
    renderBookmarksUI();
    renderSurahs();
  });

  renderBookmarksUI();
  renderSurahs();

  if ("serviceWorker" in navigator && window.isSecureContext) {
    navigator.serviceWorker.register("./service-worker.js", { updateViaCache: "none" }).catch(() => {});
  }
})();
