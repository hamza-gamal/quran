(function () {
  const surahs = Array.isArray(window.QURAN_SURAHS) ? window.QURAN_SURAHS : [];
  const surahsGrid = document.getElementById("surahsGrid");
  const surahControlsBar = document.getElementById("surahControlsBar");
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
  const sidebarPlaylistCount = document.getElementById("sidebarPlaylistCount");
  const tabPlaylistCount = document.getElementById("tabPlaylistCount");
  const sidebarResumeBtn = document.getElementById("sidebarResumeBtn");
  const sidebarResumeText = document.getElementById("sidebarResumeText");
  const resumeBookmarkPill = document.getElementById("resumeBookmarkPill");
  const resumeBookmarkText = document.getElementById("resumeBookmarkText");

  const settingsModal = document.getElementById("settingsModal");
  const closeSettingsModalBtn = document.getElementById("closeSettingsModalBtn");

  const authModal = document.getElementById("authModal");
  const closeAuthModalBtn = document.getElementById("closeAuthModalBtn");
  const authSignedOutView = document.getElementById("authSignedOutView");
  const authSignedInView = document.getElementById("authSignedInView");
  const googleSignInBtn = document.getElementById("googleSignInBtn");
  const emailAuthForm = document.getElementById("emailAuthForm");
  const emailSignUpBtn = document.getElementById("emailSignUpBtn");
  const authNameInput = document.getElementById("authNameInput");
  const authEmailInput = document.getElementById("authEmailInput");
  const authPasswordInput = document.getElementById("authPasswordInput");
  const togglePwdBtn = document.getElementById("togglePwdBtn");
  const authErrorMsg = document.getElementById("authErrorMsg");
  const forceSyncBtn = document.getElementById("forceSyncBtn");
  const signOutBtn = document.getElementById("signOutBtn");

  const playlistSection = document.getElementById("playlistSection");
  const playlistFileInput = document.getElementById("playlistFileInput");
  const playlistUrlInput = document.getElementById("playlistUrlInput");
  const playlistAddUrlBtn = document.getElementById("playlistAddUrlBtn");
  const playlistPlayerCard = document.getElementById("playlistPlayerCard");
  const playlistList = document.getElementById("playlistList");
  const playlistAudio = document.getElementById("playlistAudio");
  const plNowTitle = document.getElementById("plNowTitle");
  const plNowStatus = document.getElementById("plNowStatus");
  const plPlayPauseBtn = document.getElementById("plPlayPauseBtn");
  const plPlayIcon = document.getElementById("plPlayIcon");
  const plPrevBtn = document.getElementById("plPrevBtn");
  const plNextBtn = document.getElementById("plNextBtn");
  const plSleepSelect = document.getElementById("plSleepSelect");
  const plMediaSettingsBtn = document.getElementById("plMediaSettingsBtn");
  const plMediaSettingsMenu = document.getElementById("plMediaSettingsMenu");
  const plLoopBtn = document.getElementById("plLoopBtn");
  const plLoopState = document.getElementById("plLoopState");
  const plPipBtn = document.getElementById("plPipBtn");
  const plFullscreenBtn = document.getElementById("plFullscreenBtn");

  let currentView = "all";
  let searchQuery = "";
  let currentLang = localStorage.getItem("quran_lang") || "en";
  let currentTheme = localStorage.getItem("quran_theme") || "dark";

  const I18N = {
    en: {
      appName: "Holy Quran",
      allSurahs: "All Surahs",
      bookmarks: "Bookmarks",
      myPlaylist: "My Playlist",
      savedAyahs: "Saved Ayahs",
      noSavedAyahs: "No saved ayahs yet",
      codevApps: "CODEV Apps",
      settings: "Settings",
      account: "Account",
      profile: "Profile",
      home: "Home",
      signIn: "Sign In",
      localOnly: "Local only",
      allTab: "All",
      playlistTab: "Playlist",
      searchPlaceholder: "Search surah by name or number...",
      allTitle: "Holy Quran",
      allSub: "114 Surahs • Read, listen & sync across devices",
      bookmarksTitle: "Bookmarks",
      playlistTitle: "My Playlist",
      playlistSub: "Saved recitations • Plays in background with lock-screen controls",
      addMediaFiles: "Add Audio / Video Files",
      addUrl: "Add URL",
      urlPlaceholder: "Paste direct .mp3 / .mp4 link...",
      readyToPlay: "Ready",
      playing: "Playing",
      paused: "Paused",
      playbackSpeed: "Playback speed",
      loopLabel: "Loop",
      onLabel: "On",
      offLabel: "Off",
      pictureInPicture: "Picture in picture",
      fullscreen: "Full screen",
      sleepOff: "Sleep Timer: Off",
      sleepEnd: "End of track",
      noResultsTitle: "No results",
      noResultsDesc: "Try another surah name or add a track to your playlist.",
      themeLabel: "Theme",
      dark: "Dark",
      light: "Light",
      langLabel: "Language",
      accountSyncTitle: "Account & Cloud Sync",
      authDesc: "Sign in with your Codev Note account to sync bookmarks, theme, and language across all your devices.",
      continueGoogle: "Continue with Google",
      orEmail: "or with email",
      namePlaceholder: "Display Name (for new account)",
      emailPlaceholder: "Email address",
      passwordPlaceholder: "Password",
      createAccount: "Create Account",
      syncNow: "Sync Now",
      signOut: "Sign Out",
      syncedCloud: "Cloud synced",
      syncing: "Syncing...",
      verses: "verses",
      ayahWord: "Ayah",
      continueWord: "Continue",
      curatedRecitersTitle: "Reciters Audio",
      curatedRecitersSub: "Play selected Surah recitations directly in the background player",
      recAhmedHamada: "Ahmed Hamada Kamel (5)",
      recMossad: "Abdulrahman Mossad (36)"
    },
    ar: {
      appName: "القرآن الكريم",
      allSurahs: "جميع السور",
      bookmarks: "المحفوظات",
      myPlaylist: "قائمتي",
      savedAyahs: "الآيات المحفوظة",
      noSavedAyahs: "لا توجد آيات محفوظة بعد",
      codevApps: "تطبيقات CODEV",
      settings: "الإعدادات",
      account: "الحساب",
      profile: "الملف الشخصي",
      home: "الرئيسية",
      signIn: "تسجيل الدخول",
      localOnly: "حفظ محلي فقط",
      allTab: "الكل",
      playlistTab: "قائمتي",
      searchPlaceholder: "ابحث عن سورة بالاسم أو الرقم...",
      allTitle: "المصحف الشريف",
      allSub: "114 سورة • قراءة واستماع ومزامنة تلقائية",
      bookmarksTitle: "المحفوظات",
      playlistTitle: "قائمة التشغيل الخاصة بي",
      playlistSub: "تلاواتك المحفوظة • تعمل في الخلفية مع أزرار شاشة القفل",
      addMediaFiles: "إضافة ملفات صوت أو فيديو",
      addUrl: "إضافة رابط",
      urlPlaceholder: "الصق رابط صوت أو فيديو مباشر...",
      readyToPlay: "جاهز",
      playing: "قيد التشغيل",
      paused: "متوقف مؤقتًا",
      playbackSpeed: "سرعة التشغيل",
      loopLabel: "تكرار",
      onLabel: "مفعّل",
      offLabel: "إيقاف",
      pictureInPicture: "صورة داخل صورة",
      fullscreen: "ملء الشاشة",
      sleepOff: "مؤقت النوم: إيقاف",
      sleepEnd: "نهاية المقطع",
      noResultsTitle: "لا توجد نتائج",
      noResultsDesc: "جرّب البحث باسم سورة آخر أو أضف مقطعًا لقائمتك.",
      themeLabel: "المظهر",
      dark: "داكن",
      light: "فاتح",
      langLabel: "اللغة",
      accountSyncTitle: "الحساب والمزامنة السحابية",
      authDesc: "سجّل الدخول بنفس حساب Codev Note لمزامنة الآيات المحفوظة والإعدادات تلقائيًا بين كل أجهزتك.",
      continueGoogle: "المتابعة باستخدام Google",
      orEmail: "أو بالبريد الإلكتروني",
      namePlaceholder: "الاسم (عند إنشاء حساب جديد)",
      emailPlaceholder: "البريد الإلكتروني",
      passwordPlaceholder: "كلمة المرور",
      createAccount: "إنشاء حساب",
      syncNow: "مزامنة الآن",
      signOut: "تسجيل الخروج",
      syncedCloud: "متزامن سحابيًا",
      syncing: "جاري المزامنة...",
      verses: "آية",
      ayahWord: "آية",
      continueWord: "متابعة",
      curatedRecitersTitle: "تلاوات القراء",
      curatedRecitersSub: "استمع مباشرة للتلاوات المختارة بصوت القراء في المشغل الخلفي",
      recAhmedHamada: "الشيخ أحمد حمادة كامل (5)",
      recMossad: "الشيخ عبد الرحمن مسعد (36)"
    }
  };

  function t(key) {
    return I18N[currentLang]?.[key] || I18N.en[key] || key;
  }

  function applyTheme(theme) {
    currentTheme = theme === "light" ? "light" : "dark";
    localStorage.setItem("quran_theme", currentTheme);
    document.body.setAttribute("data-theme", currentTheme);
    document.querySelectorAll("[data-theme-choice]").forEach(b => {
      b.classList.toggle("active", b.dataset.themeChoice === currentTheme);
    });
  }

  function applyLanguage(lang) {
    currentLang = lang === "ar" ? "ar" : "en";
    localStorage.setItem("quran_lang", currentLang);
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (I18N[currentLang][key]) el.textContent = I18N[currentLang][key];
    });
    document.querySelectorAll("[data-lang-choice]").forEach(b => {
      b.classList.toggle("active", b.dataset.langChoice === currentLang);
    });

    if (searchInput) searchInput.placeholder = t("searchPlaceholder");
    if (playlistUrlInput) playlistUrlInput.placeholder = t("urlPlaceholder");
    if (authNameInput) authNameInput.placeholder = t("namePlaceholder");
    if (authEmailInput) authEmailInput.placeholder = t("emailPlaceholder");
    if (authPasswordInput) authPasswordInput.placeholder = t("passwordPlaceholder");

    renderBookmarksUI();
    renderSurahs();
    updateAuthUI(window.QuranCloudSync?.getUser?.() || null, Boolean(window.QuranCloudSync?.getUser?.()));
  }

  if (localStorage.getItem("quran_sidebar_collapsed") === "true") {
    document.body.classList.add("sidebar-collapsed");
  }

  function getBookmarksList() {
    try {
      const list = JSON.parse(localStorage.getItem("quran-bookmarks-list") || "[]");
      if (Array.isArray(list) && list.length) return list;
      const last = JSON.parse(localStorage.getItem("quran-last-bookmark") || "null");
      return last && last.surahId ? [last] : [];
    } catch { return []; }
  }

  function getBookmarksMap() {
    try { return JSON.parse(localStorage.getItem("quran-bookmarks") || "{}"); }
    catch { return {}; }
  }

  function renderBookmarksUI() {
    const list = getBookmarksList();
    const count = list.length;
    if (sidebarBookmarksCount) sidebarBookmarksCount.textContent = String(count);
    if (tabBookmarksCount) tabBookmarksCount.textContent = String(count);

    const latest = list[0];
    if (latest && latest.surahId && latest.ayahNumber) {
      const url = `sura.html?id=${latest.surahId}&ayah=${latest.ayahNumber}`;
      if (sidebarResumeBtn) {
        sidebarResumeBtn.hidden = false;
        sidebarResumeBtn.href = url;
        sidebarResumeText.textContent = `${t("continueWord")}: ${latest.surahName} (${latest.ayahNumber})`;
      }
      if (resumeBookmarkPill) {
        resumeBookmarkPill.hidden = false;
        resumeBookmarkPill.href = url;
        resumeBookmarkText.textContent = `${t("continueWord")}: ${latest.surahName} — ${t("ayahWord")} ${latest.ayahNumber}`;
      }
    } else {
      if (sidebarResumeBtn) sidebarResumeBtn.hidden = true;
      if (resumeBookmarkPill) resumeBookmarkPill.hidden = true;
    }

    if (sidebarBookmarksList) {
      if (!list.length) {
        sidebarBookmarksList.innerHTML = `<div class="sidebar-empty-hint">${t("noSavedAyahs")}</div>`;
      } else {
        sidebarBookmarksList.innerHTML = list.slice(0, 12).map(b =>
          `<a class="sidebar-bookmark-link" href="sura.html?id=${b.surahId}&ayah=${b.ayahNumber}">
            <span>${b.surahName}</span>
            <small>${t("ayahWord")} ${b.ayahNumber}</small>
          </a>`
        ).join("");
      }
    }
  }

  function formatAyahCount(raw) {
    if (currentLang === "ar") return raw;
    const num = parseInt(raw, 10) || 0;
    return `${num} ${t("verses")}`;
  }

  function renderSurahs() {
    if (currentView === "playlist") {
      if (surahsGrid) surahsGrid.hidden = true;
      if (playlistSection) playlistSection.hidden = false;
      if (emptyState) emptyState.hidden = true;
      if (searchInput?.parentElement) searchInput.parentElement.hidden = true;
      if (viewTitle) viewTitle.textContent = t("playlistTitle");
      if (viewSubtitle) viewSubtitle.textContent = t("playlistSub");
      return;
    }

    if (surahsGrid) surahsGrid.hidden = false;
    if (playlistSection) playlistSection.hidden = true;
    if (searchInput?.parentElement) searchInput.parentElement.hidden = false;

    const map = getBookmarksMap();
    const listIds = new Set(getBookmarksList().map(b => Number(b.surahId)));
    const q = searchQuery.trim();

    const filtered = surahs.filter(([id, name]) => {
      if (currentView === "bookmarks" && !map[String(id)] && !listIds.has(id)) return false;
      if (!q) return true;
      return name.includes(q) || String(id).includes(q);
    });

    if (viewTitle) viewTitle.textContent = currentView === "bookmarks" ? t("bookmarksTitle") : t("allTitle");
    if (viewSubtitle) {
      viewSubtitle.textContent = currentView === "bookmarks"
        ? `${filtered.length} ${t("bookmarks")}`
        : t("allSub");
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
        ? `<span class="surah-bookmark-tag" title="${t("ayahWord")} ${savedAyah}"><i class="bi bi-bookmark-fill"></i></span>`
        : "";
      return `<a class="surah-card" href="${href}">
        <span class="surah-num">${id}</span>
        <span class="surah-info">
          <span class="surah-name">${name}</span>
          <span class="surah-ayas">${formatAyahCount(ayas)}</span>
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
    if (currentView === "playlist") setView("all");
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

  // Settings Modal
  function openSettingsModal() { settingsModal.hidden = false; }
  closeSettingsModalBtn?.addEventListener("click", () => { settingsModal.hidden = true; });
  settingsModal?.addEventListener("click", e => { if (e.target === settingsModal) settingsModal.hidden = true; });

  // Unified Account Popover Menu
  const accountPopover = document.getElementById("accountPopover");
  const accMenuProfileBtn = document.getElementById("accMenuProfileBtn");
  const accMenuSettingsBtn = document.getElementById("accMenuSettingsBtn");
  const accMenuHomeBtn = document.getElementById("accMenuHomeBtn");
  const accMenuPortfolioLink = document.getElementById("accMenuPortfolioLink");
  const authTriggers = [
    document.getElementById("sidebarAuthBtn"),
    document.getElementById("railAuthBtn"),
    document.getElementById("mobileAuthBtn")
  ].filter(Boolean);
  let activeAccountTrigger = null;

  function closeAccountPopover() {
    if (!accountPopover || accountPopover.hidden) return;
    accountPopover.hidden = true;
    authTriggers.forEach(btn => btn.setAttribute("aria-expanded", "false"));
    activeAccountTrigger = null;
  }

  function positionAccountPopover(trigger) {
    if (!accountPopover || !trigger) return;
    const rect = trigger.getBoundingClientRect();
    const pad = 10;
    const popW = accountPopover.offsetWidth || 228;
    const popH = accountPopover.offsetHeight || 195;
    const isMobileTrigger = trigger.id === "mobileAuthBtn";
    const isRtl = document.documentElement.dir === "rtl";

    let left;
    let top;

    if (isMobileTrigger) {
      top = rect.bottom + 8;
      left = isRtl ? rect.left : rect.right - popW;
    } else if (trigger.id === "railAuthBtn") {
      top = rect.bottom - popH;
      left = isRtl ? rect.left - popW - 10 : rect.right + 10;
    } else {
      top = rect.top - popH - 8;
      left = isRtl ? rect.right - popW : rect.left;
    }

    if (left + popW > window.innerWidth - pad) left = window.innerWidth - popW - pad;
    if (left < pad) left = pad;
    if (top + popH > window.innerHeight - pad) top = window.innerHeight - popH - pad;
    if (top < pad) top = pad;

    accountPopover.style.left = `${Math.round(left)}px`;
    accountPopover.style.top = `${Math.round(top)}px`;
  }

  function toggleAccountPopover(trigger) {
    if (!accountPopover) return;
    const isSame = !accountPopover.hidden && activeAccountTrigger === trigger;
    if (isSame) {
      closeAccountPopover();
      return;
    }
    activeAccountTrigger = trigger;
    accountPopover.hidden = false;
    authTriggers.forEach(btn => btn.setAttribute("aria-expanded", String(btn === trigger)));
    positionAccountPopover(trigger);
  }

  authTriggers.forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      toggleAccountPopover(btn);
    });
  });

  accMenuProfileBtn?.addEventListener("click", () => {
    closeAccountPopover();
    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("active");
    openAuthModal();
  });

  accMenuSettingsBtn?.addEventListener("click", () => {
    closeAccountPopover();
    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("active");
    openSettingsModal();
  });

  accMenuHomeBtn?.addEventListener("click", () => {
    closeAccountPopover();
    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("active");
    if (searchInput) {
      searchInput.value = "";
      searchQuery = "";
    }
    setView("all");
    document.getElementById("contentBody")?.scrollTo({ top: 0, behavior: "smooth" });
  });

  accMenuPortfolioLink?.addEventListener("click", () => {
    closeAccountPopover();
  });

  document.addEventListener("click", e => {
    if (!accountPopover || accountPopover.hidden) return;
    if (accountPopover.contains(e.target)) return;
    if (authTriggers.some(btn => btn.contains(e.target))) return;
    closeAccountPopover();
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      closeAccountPopover();
      if (!settingsModal.hidden) settingsModal.hidden = true;
      if (!authModal.hidden) authModal.hidden = true;
    }
  });

  window.addEventListener("resize", () => {
    if (activeAccountTrigger && !accountPopover?.hidden) {
      positionAccountPopover(activeAccountTrigger);
    }
  });

  document.querySelectorAll("[data-theme-choice]").forEach(btn => {
    btn.addEventListener("click", () => {
      applyTheme(btn.dataset.themeChoice);
      window.QuranCloudSync?.pushState();
    });
  });

  document.querySelectorAll("[data-lang-choice]").forEach(btn => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.dataset.langChoice);
      window.QuranCloudSync?.pushState();
    });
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
      el.innerHTML = '<i class="fa-solid fa-user"></i>';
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
      if (nameEl) nameEl.textContent = user.displayName || user.email?.split("@")[0] || "Account";
      if (statusEl) statusEl.textContent = connected ? t("syncedCloud") : t("syncing");
      dotEl?.classList.toggle("online", Boolean(connected));
      if (modalName) modalName.textContent = user.displayName || "CODEV User";
      if (modalEmail) modalEmail.textContent = user.email || "";
      if (modalBadge) modalBadge.textContent = connected ? t("syncedCloud") : t("syncing");
      authSignedOutView.hidden = true;
      authSignedInView.hidden = false;
    } else {
      if (nameEl) nameEl.textContent = t("account");
      if (statusEl) statusEl.textContent = t("localOnly");
      dotEl?.classList.remove("online");
      authSignedOutView.hidden = false;
      authSignedInView.hidden = true;
    }
  }

  function openAuthModal() {
    if (authErrorMsg) authErrorMsg.hidden = true;
    authModal.hidden = false;
  }

  closeAuthModalBtn?.addEventListener("click", () => { authModal.hidden = true; });
  authModal?.addEventListener("click", e => { if (e.target === authModal) authModal.hidden = true; });

  togglePwdBtn?.addEventListener("click", () => {
    const isPwd = authPasswordInput.type === "password";
    authPasswordInput.type = isPwd ? "text" : "password";
    togglePwdBtn.innerHTML = isPwd ? '<i class="fa-regular fa-eye-slash"></i>' : '<i class="fa-regular fa-eye"></i>';
  });

  function formatAuthError(err) {
    const code = err?.code || "";
    if (code === "auth/invalid-email") return currentLang === "ar" ? "البريد الإلكتروني غير صالح." : "Invalid email address.";
    if (code === "auth/weak-password") return currentLang === "ar" ? "كلمة المرور يجب أن تكون 6 أحرف على الأقل." : "Password must be at least 6 characters.";
    if (code === "auth/email-already-in-use") return currentLang === "ar" ? "هذا البريد مسجل بالفعل — جرّب تسجيل الدخول." : "Email already in use. Try signing in.";
    if (code === "auth/invalid-credential" || code === "auth/wrong-password" || code === "auth/user-not-found") {
      return currentLang === "ar" ? "البريد الإلكتروني أو كلمة المرور غير صحيحة." : "Incorrect email or password.";
    }
    return err?.message || (currentLang === "ar" ? "حدث خطأ أثناء تسجيل الدخول." : "Authentication failed.");
  }

  function showAuthError(err) {
    if (!authErrorMsg) return;
    authErrorMsg.textContent = formatAuthError(err);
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
    const email = authEmailInput.value.trim();
    const pwd = authPasswordInput.value;
    if (!email || !pwd) {
      showAuthError({ message: currentLang === "ar" ? "أدخل البريد الإلكتروني وكلمة المرور أولاً." : "Enter email and password first." });
      return;
    }
    try {
      await window.QuranCloudSync?.createEmailAccount(email, pwd, authNameInput?.value.trim() || "");
      authModal.hidden = true;
    } catch (err) { showAuthError(err); }
  });

  forceSyncBtn?.addEventListener("click", () => { window.QuranCloudSync?.pushStateNow(); });
  signOutBtn?.addEventListener("click", async () => {
    await window.QuranCloudSync?.signOut();
    authModal.hidden = true;
  });

  // ── Custom Sleep Playlist (IndexedDB + Spotify-style MediaSession Lockscreen) ──
  const DB_NAME = "QuranPlaylistDB";
  const STORE = "tracks";
  let playlistTracks = [];
  let currentTrackIndex = -1;
  let currentObjectUrl = null;
  let sleepTimerId = null;
  let stopAfterTrack = false;

  function openPlaylistDB() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) return reject(new Error("IndexedDB unavailable"));
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = e => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: "id" });
      };
      req.onsuccess = e => resolve(e.target.result);
      req.onerror = e => reject(e.target.error);
    });
  }

  async function loadPlaylistFromDB() {
    try {
      const db = await openPlaylistDB();
      return await new Promise(resolve => {
        const tx = db.transaction(STORE, "readonly");
        const req = tx.objectStore(STORE).getAll();
        req.onsuccess = () => resolve((req.result || []).sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0)));
        req.onerror = () => resolve([]);
      });
    } catch { return []; }
  }

  async function saveTrackToDB(track) {
    const db = await openPlaylistDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, "readwrite");
      tx.objectStore(STORE).put(track);
      tx.oncomplete = () => resolve();
      tx.onerror = e => reject(e.target.error);
    });
  }

  async function deleteTrackFromDB(id) {
    const db = await openPlaylistDB();
    return new Promise(resolve => {
      const tx = db.transaction(STORE, "readwrite");
      tx.objectStore(STORE).delete(id);
      tx.oncomplete = () => resolve();
    });
  }

  const PLAYBACK_SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];
  function currentPlaybackSpeed() {
    const saved = Number(localStorage.getItem("quran-player-speed"));
    return PLAYBACK_SPEEDS.includes(saved) ? saved : 1;
  }

  function showPlayerMessage(message) {
    if (!plNowStatus) return;
    const oldText = plNowStatus.textContent;
    plNowStatus.textContent = message;
    setTimeout(() => {
      if (plNowStatus.textContent === message) plNowStatus.textContent = oldText;
    }, 3200);
  }

  function syncPlaylistSettings() {
    const speed = currentPlaybackSpeed();
    if (playlistAudio) playlistAudio.playbackRate = speed;
    plMediaSettingsMenu?.querySelectorAll("[data-pl-speed]").forEach(button => {
      button.classList.toggle("active", Number(button.dataset.plSpeed) === speed);
    });
    const loopEnabled = localStorage.getItem("quran-player-loop") === "true";
    if (playlistAudio) playlistAudio.loop = loopEnabled;
    if (plLoopBtn) plLoopBtn.setAttribute("aria-pressed", String(loopEnabled));
    if (plLoopState) plLoopState.textContent = t(loopEnabled ? "onLabel" : "offLabel");
  }

  function getTrackMediaType(track) {
    if (track.mediaType === "video" || track.blob?.type?.startsWith("video/")) return "video";
    const sourceName = `${track.blob?.name || ""} ${track.title || ""} ${track.url || ""}`;
    return /\.(?:mp4|webm|mov|m4v|ogv)(?:[?#\s]|$)/i.test(sourceName) ? "video" : "audio";
  }

  function updateMediaSession(track) {
    if (!("mediaSession" in navigator) || !track) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: track.title,
        artist: "Quran — CODEV",
        album: "My Playlist",
        artwork: [{ src: "images/Quran.png?v=4", sizes: "512x512", type: "image/png" }]
      });
      navigator.mediaSession.setActionHandler("play", () => playlistAudio.play().catch(() => {}));
      navigator.mediaSession.setActionHandler("pause", () => playlistAudio.pause());
      navigator.mediaSession.setActionHandler("previoustrack", () => playTrackAt(currentTrackIndex - 1));
      navigator.mediaSession.setActionHandler("nexttrack", () => playTrackAt(currentTrackIndex + 1));
    } catch {}
  }

  function playTrackAt(idx) {
    if (!playlistTracks.length) return;
    if (idx < 0) idx = playlistTracks.length - 1;
    if (idx >= playlistTracks.length) idx = 0;
    currentTrackIndex = idx;
    const track = playlistTracks[idx];
    const isVideo = getTrackMediaType(track) === "video";
    if (currentObjectUrl) {
      URL.revokeObjectURL(currentObjectUrl);
      currentObjectUrl = null;
    }
    if (track.blob) {
      currentObjectUrl = URL.createObjectURL(track.blob);
      playlistAudio.src = currentObjectUrl;
    } else if (track.url) {
      playlistAudio.src = track.url;
    }
    playlistAudio.controls = isVideo;
    playlistAudio.classList.toggle("is-video", isVideo);
    playlistAudio.loop = false;
    if (playlistPlayerCard) {
      playlistPlayerCard.hidden = false;
      playlistPlayerCard.classList.toggle("has-video", isVideo);
    }
    if (plMediaSettingsMenu) plMediaSettingsMenu.hidden = true;
    plMediaSettingsBtn?.setAttribute("aria-expanded", "false");
    if (plPipBtn) plPipBtn.hidden = !isVideo || !document.pictureInPictureEnabled;
    syncPlaylistSettings();
    if (plNowTitle) plNowTitle.textContent = track.title;
    updateMediaSession(track);
    playlistAudio.play().catch(() => {});
    renderPlaylist();
  }

  function renderPlaylist() {
    if (sidebarPlaylistCount) sidebarPlaylistCount.textContent = String(playlistTracks.length);
    if (tabPlaylistCount) tabPlaylistCount.textContent = String(playlistTracks.length);
    if (!playlistList) return;
    if (!playlistTracks.length) {
      playlistList.innerHTML = `<div class="sidebar-empty-hint">${currentLang === "ar" ? "أضف مقاطع قرآن صوتية أو فيديو لتشغيلها حتى أثناء النوم." : "Add saved Quran audio/video files to play with lock-screen controls."}</div>`;
      return;
    }
    playlistList.innerHTML = playlistTracks.map((tr, i) => `
      <div class="playlist-item ${i === currentTrackIndex ? "active" : ""}">
        <button type="button" class="pl-ctrl-btn" data-pl-play="${i}" aria-label="Play">
          <i class="fa-solid ${i === currentTrackIndex && !playlistAudio.paused ? "fa-pause" : "fa-play"}"></i>
        </button>
        <span class="playlist-item-title">${tr.title}</span>
        <div class="playlist-item-actions">
          <button type="button" class="pl-ctrl-btn" data-pl-del="${tr.id}" aria-label="Delete">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      </div>
    `).join("");
  }

  playlistList?.addEventListener("click", async e => {
    const playBtn = e.target.closest("[data-pl-play]");
    if (playBtn) {
      const idx = Number(playBtn.dataset.plPlay);
      if (idx === currentTrackIndex && !playlistAudio.paused) {
        playlistAudio.pause();
      } else if (idx === currentTrackIndex && playlistAudio.src) {
        playlistAudio.play().catch(() => {});
      } else {
        playTrackAt(idx);
      }
      return;
    }
    const delBtn = e.target.closest("[data-pl-del]");
    if (delBtn) {
      const id = delBtn.dataset.plDel;
      await deleteTrackFromDB(id);
      playlistTracks = playlistTracks.filter(t => t.id !== id);
      if (currentTrackIndex >= playlistTracks.length) currentTrackIndex = playlistTracks.length - 1;
      if (!playlistTracks.length && playlistPlayerCard) {
        playlistAudio.pause();
        playlistPlayerCard.hidden = true;
      }
      renderPlaylist();
    }
  });

  playlistFileInput?.addEventListener("change", async e => {
    const files = Array.from(e.target.files || []);
    for (const file of files) {
      const track = {
        id: "tr_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        title: file.name.replace(/\.[^.]+$/, ""),
        blob: file,
        mediaType: file.type.startsWith("video/") || /\.(?:mp4|webm|mov|m4v|ogv)$/i.test(file.name) ? "video" : "audio",
        createdAt: Date.now()
      };
      await saveTrackToDB(track);
      playlistTracks.push(track);
    }
    playlistFileInput.value = "";
    renderPlaylist();
    if (currentTrackIndex === -1 && playlistTracks.length) playTrackAt(0);
  });

  playlistAddUrlBtn?.addEventListener("click", async () => {
    const url = (playlistUrlInput?.value || "").trim();
    if (!url) return;
    const title = decodeURIComponent(url.split("/").pop()?.split("?")[0] || "Quran Audio");
    const track = {
      id: "tr_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      title,
      url,
      mediaType: getTrackMediaType({ url }),
      createdAt: Date.now()
    };
    await saveTrackToDB(track);
    playlistTracks.push(track);
    playlistUrlInput.value = "";
    renderPlaylist();
    if (currentTrackIndex === -1) playTrackAt(0);
  });

  plPlayPauseBtn?.addEventListener("click", () => {
    if (!playlistAudio.src && playlistTracks.length) return playTrackAt(0);
    if (playlistAudio.paused) playlistAudio.play().catch(() => {});
    else playlistAudio.pause();
  });
  plPrevBtn?.addEventListener("click", () => playTrackAt(currentTrackIndex - 1));
  plNextBtn?.addEventListener("click", () => playTrackAt(currentTrackIndex + 1));
  plMediaSettingsBtn?.addEventListener("click", e => {
    e.stopPropagation();
    if (!plMediaSettingsMenu) return;
    plMediaSettingsMenu.hidden = !plMediaSettingsMenu.hidden;
    plMediaSettingsBtn.setAttribute("aria-expanded", String(!plMediaSettingsMenu.hidden));
  });
  plMediaSettingsMenu?.querySelectorAll("[data-pl-speed]").forEach(button => {
    button.addEventListener("click", () => {
      const speed = Number(button.dataset.plSpeed);
      if (!PLAYBACK_SPEEDS.includes(speed)) return;
      localStorage.setItem("quran-player-speed", String(speed));
      syncPlaylistSettings();
    });
  });
  plLoopBtn?.addEventListener("click", () => {
    const loopEnabled = !(playlistAudio?.loop || false);
    localStorage.setItem("quran-player-loop", String(loopEnabled));
    syncPlaylistSettings();
  });
  plPipBtn?.addEventListener("click", async () => {
    try {
      if (document.pictureInPictureElement) await document.exitPictureInPicture();
      else if (document.pictureInPictureEnabled && playlistAudio?.requestPictureInPicture) {
        await playlistAudio.requestPictureInPicture();
      }
    } catch {
      showPlayerMessage(currentLang === "ar" ? "تعذر فتح صورة داخل صورة في هذا المتصفح." : "Picture in picture is unavailable in this browser.");
    }
  });
  plFullscreenBtn?.addEventListener("click", async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (playlistAudio?.requestFullscreen) await playlistAudio.requestFullscreen();
      else if (playlistPlayerCard?.requestFullscreen) await playlistPlayerCard.requestFullscreen();
    } catch {
      showPlayerMessage(currentLang === "ar" ? "تعذر فتح وضع ملء الشاشة." : "Could not enter full screen.");
    }
  });
  document.addEventListener("click", e => {
    if (plMediaSettingsMenu && !plMediaSettingsMenu.hidden &&
        !plMediaSettingsMenu.contains(e.target) && !plMediaSettingsBtn?.contains(e.target)) {
      plMediaSettingsMenu.hidden = true;
      plMediaSettingsBtn?.setAttribute("aria-expanded", "false");
    }
  });

  playlistAudio?.addEventListener("play", () => {
    if (plPlayIcon) plPlayIcon.className = "fa-solid fa-pause";
    if (plNowStatus) plNowStatus.textContent = t("playing");
    renderPlaylist();
  });
  playlistAudio?.addEventListener("pause", () => {
    if (plPlayIcon) plPlayIcon.className = "fa-solid fa-play";
    if (plNowStatus) plNowStatus.textContent = t("paused");
    renderPlaylist();
  });
  playlistAudio?.addEventListener("ended", () => {
    if (stopAfterTrack) {
      stopAfterTrack = false;
      if (plSleepSelect) plSleepSelect.value = "0";
      return;
    }
    if (playlistTracks.length) playTrackAt(currentTrackIndex + 1);
  });

  // Curated Headphones Reciters (Ahmed Hamada Kamel + Abdulrahman Mossad)
  (function initCuratedRecitersSection() {
    const tabsEl = document.getElementById("curatedReciterTabs");
    const gridEl = document.getElementById("curatedTracksGrid");
    if (!tabsEl || !gridEl) return;

    const MOSSAD_MAP = {
      2:"002-001.mp3",3:"003-001.mp3",5:"005-001.mp3",7:"007-001.mp3",10:"010-001.mp3",11:"011.mp3",
      13:"013-001.mp3",14:"014-001.mp3",15:"015.mp3",16:"016-001.mp3",17:"017.mp3",19:"019-001.mp3",
      21:"021-001.mp3",23:"023-001.mp3",24:"024-001.mp3",25:"025.mp3",27:"027-001.mp3",29:"029-001.mp3",
      30:"030-001.mp3",32:"032.mp3",39:"039-001.mp3",49:"049.mp3",67:"067.mp3",73:"073.mp3",78:"078.mp3",
      87:"087.mp3",88:"088.mp3",93:"093.mp3",94:"094.mp3",95:"095.mp3",100:"100.mp3",101:"101.mp3",
      107:"107.mp3",112:"112.mp3",113:"113.mp3",114:"114.mp3"
    };
    const CATALOG = {
      ahmedhamada: [2, 15, 20, 28, 53].map(s => {
        const info = surahs.find(x => Number(x[0]) === s);
        const sNum = String(s).padStart(3, "0");
        return { id: `cur_ah_${s}`, title: `${info ? info[1] : `سورة ${s}`} — أحمد حمادة كامل`, url: `audio/ahmed-hamada/${sNum}.mp3` };
      }),
      mossad: Object.entries(MOSSAD_MAP).map(([s, file]) => {
        const info = surahs.find(x => Number(x[0]) === Number(s));
        return { id: `cur_ms_${s}`, title: `${info ? info[1] : `سورة ${s}`} — عبد الرحمن مسعد`, url: `https://media.way2quran.com/abdul-rahman-musaad/hafs-an-asim/${file}` };
      }),
      alafasy: surahs.map(x => ({ id: `cur_af_${x[0]}`, title: `${x[1]} — العفاسي`, url: `https://server8.mp3quran.net/afs/${String(x[0]).padStart(3, "0")}.mp3` })),
      abdulbasit: surahs.map(x => ({ id: `cur_ab_${x[0]}`, title: `${x[1]} — عبد الباسط`, url: `https://server7.mp3quran.net/basit/Almusshaf-Al-Mojawwad/${String(x[0]).padStart(3, "0")}.mp3` })),
      husary: surahs.map(x => ({ id: `cur_hs_${x[0]}`, title: `${x[1]} — الحصري`, url: `https://server13.mp3quran.net/husr/${String(x[0]).padStart(3, "0")}.mp3` })),
      minshawi: surahs.map(x => ({ id: `cur_mn_${x[0]}`, title: `${x[1]} — المنشاوي`, url: `https://server10.mp3quran.net/minsh/${String(x[0]).padStart(3, "0")}.mp3` }))
    };

    const dock = document.getElementById("quranFloatingDock");
    const qfdTitle = document.getElementById("qfdTitle");
    const qfdPlayBtn = document.getElementById("qfdPlayBtn");
    const qfdCloseBtn = document.getElementById("qfdCloseBtn");
    const hideBarBtn = document.getElementById("plHideBarBtn");
    const audioHubChan = typeof BroadcastChannel !== "undefined" ? new BroadcastChannel("codev_audio_hub") : null;

    let activeRec = "ahmedhamada";
    let activeCurUrl = "";
    let dockDismissed = false;

    function syncFloatingDock() {
      const hasSrc = Boolean(playlistAudio?.src);
      const isPlaylistView = !document.getElementById("playlistSection")?.hidden;
      const titleTxt = plNowTitle?.textContent || "Quran Audio";
      if (dock) {
        dock.hidden = dockDismissed || !hasSrc || isPlaylistView;
        if (qfdTitle) qfdTitle.textContent = titleTxt;
        const ico = qfdPlayBtn?.querySelector("i");
        if (ico) ico.className = playlistAudio.paused ? "fa-solid fa-play" : "fa-solid fa-pause";
      }
      try {
        localStorage.setItem("codev_quran_active_track", JSON.stringify({
          title: titleTxt, playing: hasSrc && !playlistAudio.paused, src: playlistAudio?.src || "", ts: Date.now()
        }));
      } catch {}
      audioHubChan?.postMessage({ type: "state", title: titleTxt, playing: hasSrc && !playlistAudio.paused });
    }

    qfdPlayBtn?.addEventListener("click", () => {
      if (!playlistAudio?.src) return;
      if (playlistAudio.paused) playlistAudio.play().catch(() => {});
      else playlistAudio.pause();
      syncFloatingDock();
    });
    qfdCloseBtn?.addEventListener("click", () => {
      dockDismissed = true;
      playlistAudio?.pause();
      if (dock) dock.hidden = true;
    });
    hideBarBtn?.addEventListener("click", () => {
      playlistAudio?.pause();
      if (playlistPlayerCard) playlistPlayerCard.hidden = true;
      if (dock) dock.hidden = true;
    });
    audioHubChan?.addEventListener("message", (e) => {
      if (e.data?.type === "toggle") qfdPlayBtn?.click();
    });
    document.querySelectorAll("[data-view]").forEach(b => b.addEventListener("click", () => setTimeout(syncFloatingDock, 30)));

    function renderCurated() {
      const list = CATALOG[activeRec] || [];
      gridEl.innerHTML = list.map(item => `
        <button type="button" class="curated-track-btn ${playlistAudio?.src === new URL(item.url, location.href).href ? "playing" : ""}" data-cur-url="${item.url}" data-cur-title="${item.title}">
          <i class="fa-solid ${activeCurUrl === item.url && !playlistAudio.paused ? "fa-pause" : "fa-play"}"></i>
          <span>${item.title}</span>
        </button>
      `).join("");
      syncFloatingDock();
    }

    tabsEl.addEventListener("click", e => {
      const btn = e.target.closest("[data-curated-rec]");
      if (!btn) return;
      activeRec = btn.dataset.curatedRec;
      tabsEl.querySelectorAll(".curated-tab").forEach(b => b.classList.toggle("active", b === btn));
      renderCurated();
    });

    gridEl.addEventListener("click", e => {
      const btn = e.target.closest("[data-cur-url]");
      if (!btn) return;
      dockDismissed = false;
      const url = btn.dataset.curUrl;
      const title = btn.dataset.curTitle;
      if (activeCurUrl === url && playlistAudio.src) {
        if (playlistAudio.paused) playlistAudio.play().catch(() => {});
        else playlistAudio.pause();
        renderCurated();
        return;
      }
      activeCurUrl = url;
      if (currentObjectUrl) { URL.revokeObjectURL(currentObjectUrl); currentObjectUrl = null; }
      playlistAudio.controls = false;
      playlistAudio.classList.remove("is-video");
      playlistPlayerCard?.classList.remove("has-video");
      if (plPipBtn) plPipBtn.hidden = true;
      if (plMediaSettingsMenu) plMediaSettingsMenu.hidden = true;
      plMediaSettingsBtn?.setAttribute("aria-expanded", "false");
      syncPlaylistSettings();
      playlistAudio.src = url;
      if (playlistPlayerCard) playlistPlayerCard.hidden = false;
      if (plNowTitle) plNowTitle.textContent = title;
      updateMediaSession({ title });
      playlistAudio.play().catch(() => {});
      renderCurated();
    });

    playlistAudio?.addEventListener("play", renderCurated);
    playlistAudio?.addEventListener("pause", renderCurated);
    renderCurated();
  })();

  plSleepSelect?.addEventListener("change", () => {
    clearTimeout(sleepTimerId);
    stopAfterTrack = false;
    const val = plSleepSelect.value;
    if (val === "end") {
      stopAfterTrack = true;
    } else if (Number(val) > 0) {
      sleepTimerId = setTimeout(() => {
        playlistAudio.pause();
        plSleepSelect.value = "0";
      }, Number(val) * 60 * 1000);
    }
  });

  window.addEventListener("quran:auth-changed", e => {
    updateAuthUI(e.detail?.user || null, Boolean(e.detail?.user));
  });
  window.addEventListener("quran:sync-status", e => {
    updateAuthUI(e.detail?.user || null, Boolean(e.detail?.connected));
  });
  window.addEventListener("quran:cloud-updated", () => {
    applyTheme(localStorage.getItem("quran_theme") || "dark");
    applyLanguage(localStorage.getItem("quran_lang") || "en");
    renderBookmarksUI();
    renderSurahs();
  });

  applyTheme(currentTheme);
  applyLanguage(currentLang);
  if (window.location.hash === "#auth") {
    openAuthModal();
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }
  loadPlaylistFromDB().then(tracks => {
    playlistTracks = tracks;
    renderPlaylist();
  });

  // Resizable Sidebar Width (saved per user)
  (function initQuranSidebarResize() {
    const handle = document.getElementById("sidebarResizeHandle");
    if (!sidebar || !handle) return;
    const savedW = parseInt(localStorage.getItem("quran_sidebar_width") || "", 10);
    if (savedW >= 220 && savedW <= 440) {
      sidebar.style.width = `${savedW}px`;
      sidebar.style.flexBasis = `${savedW}px`;
    }
    let dragging = false;
    handle.addEventListener("pointerdown", e => {
      if (window.innerWidth <= 730) return;
      dragging = true;
      handle.classList.add("dragging");
      handle.setPointerCapture?.(e.pointerId);
      document.body.style.userSelect = "none";
    });
    window.addEventListener("pointermove", e => {
      if (!dragging) return;
      const isRtl = document.documentElement.dir === "rtl";
      const w = isRtl ? window.innerWidth - e.clientX : e.clientX;
      const clamped = Math.max(220, Math.min(440, Math.round(w)));
      sidebar.style.width = `${clamped}px`;
      sidebar.style.flexBasis = `${clamped}px`;
      localStorage.setItem("quran_sidebar_width", String(clamped));
    });
    window.addEventListener("pointerup", () => {
      if (!dragging) return;
      dragging = false;
      handle.classList.remove("dragging");
      document.body.style.userSelect = "";
    });
  })();

  // Ad-free Live Next Prayer Countdown (cached daily in localStorage)
  (function initNextPrayerCountdown() {
    const card = document.getElementById("prayerCountdownCard");
    const labelEl = document.getElementById("prayerNextLabel");
    const timerEl = document.getElementById("prayerNextTimer");
    if (!card || !labelEl || !timerEl) return;

    const NAMES = {
      Fajr: { en: "Fajr", ar: "الفجر" },
      Dhuhr: { en: "Dhuhr", ar: "الظهر" },
      Asr: { en: "Asr", ar: "العصر" },
      Maghrib: { en: "Maghrib", ar: "المغرب" },
      Isha: { en: "Isha", ar: "العشاء" }
    };
    const ORDER = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
    let timings = null;

    function getTodayKey() {
      const d = new Date();
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    }

    async function loadTimings() {
      const dayKey = getTodayKey();
      try {
        const cached = JSON.parse(localStorage.getItem("quran_prayer_cache_v1") || "null");
        if (cached && cached.dayKey === dayKey && cached.timings) {
          timings = cached.timings;
          card.hidden = false;
          tick();
          return;
        }
      } catch {}

      const fetchCity = () =>
        fetch("https://api.aladhan.com/v1/timingsByCity?city=Cairo&country=Egypt&method=5")
          .then(r => r.json())
          .then(j => j?.data?.timings || null);

      let coords = null;
      if (navigator.permissions?.query) {
        try {
          const st = await navigator.permissions.query({ name: "geolocation" });
          if (st.state === "granted") {
            coords = await new Promise(res => navigator.geolocation.getCurrentPosition(p => res(p.coords), () => res(null), { timeout: 2500 }));
          }
        } catch {}
      }

      try {
        if (coords) {
          const j = await (await fetch(`https://api.aladhan.com/v1/timings?latitude=${coords.latitude}&longitude=${coords.longitude}&method=5`)).json();
          timings = j?.data?.timings || null;
        }
        if (!timings) timings = await fetchCity();
        if (timings) {
          localStorage.setItem("quran_prayer_cache_v1", JSON.stringify({ dayKey, timings }));
          card.hidden = false;
          tick();
        }
      } catch {}
    }

    function tick() {
      if (!timings) return;
      const now = new Date();
      let nextName = null;
      let nextDate = null;
      for (const k of ORDER) {
        const raw = String(timings[k] || "").split(" ")[0];
        const m = /^(\d{1,2}):(\d{2})/.exec(raw);
        if (!m) continue;
        const dt = new Date(now);
        dt.setHours(Number(m[1]), Number(m[2]), 0, 0);
        if (dt.getTime() > now.getTime()) {
          nextName = k;
          nextDate = dt;
          break;
        }
      }
      if (!nextName) {
        const raw = String(timings.Fajr || "05:00").split(" ")[0];
        const m = /^(\d{1,2}):(\d{2})/.exec(raw) || [0, 5, 0];
        nextName = "Fajr";
        nextDate = new Date(now);
        nextDate.setDate(nextDate.getDate() + 1);
        nextDate.setHours(Number(m[1]), Number(m[2]), 0, 0);
      }
      const diffSec = Math.max(0, Math.floor((nextDate.getTime() - now.getTime()) / 1000));
      const hh = String(Math.floor(diffSec / 3600)).padStart(2, "0");
      const mm = String(Math.floor((diffSec % 3600) / 60)).padStart(2, "0");
      const ss = String(diffSec % 60).padStart(2, "0");
      const lang = localStorage.getItem("quran_lang") || "en";
      const label = NAMES[nextName]?.[lang === "ar" ? "ar" : "en"] || nextName;
      labelEl.textContent = lang === "ar" ? `الصلاة القادمة: ${label}` : `Next: ${label}`;
      timerEl.textContent = `${hh}:${mm}:${ss}`;
    }

    loadTimings();
    setInterval(tick, 1000);
  })();

  if ("serviceWorker" in navigator && window.isSecureContext) {
    navigator.serviceWorker.register("./service-worker.js", { updateViaCache: "none" }).catch(() => {});
  }
})();
