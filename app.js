/* ============================================================
   Prodomo — Premium Time-Tracking Application
   ============================================================ */
(function () {
  'use strict';

  // ── Constants ──────────────────────────────────────────────
  const LS_TIMERS = 'timerly_timers';
  const LS_THEME  = 'timerly_theme';
  const LS_USER   = 'timerly_user';
  const LS_SYNC_TIME = 'timerly_sync_time';
  const LS_CLOUD_BACKUPS = 'timerly_cloud_backups';

  const CATEGORY_COLORS = {
    Study:    '#d97706', /* Warm Amber Gold */
    Work:     '#4f46e5', /* Deep Indigo */
    Exercise: '#059669', /* Emerald Green */
    Reading:  '#2563eb', /* Royal Sapphire */
    Meeting:  '#e11d48', /* Crimson Rose */
    Coding:   '#0284c7', /* Electric Cyan */
    Writing:  '#ea580c', /* Vivid Coral Orange */
    Research: '#7c3aed', /* Deep Amethyst */
    Other:    '#64748b', /* Sleek Slate */
  };

  const COLOR_PALETTE = [
    '#b97a57', '#807f60', '#4f785a', '#577ab9', '#b47b85', '#3f8395',
    '#b0774a', '#757470', '#c09953', '#a7856b', '#bc6e58', '#4d4a46',
    '#8b5cf6', '#f59e0b', '#aca7a1', '#f97316', '#ef4444', '#a855f7',
  ];

  // ── SVG Icon Library ───────────────────────────────────────
  const ICONS = {
    play:  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>',
    pause: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>',
    reset: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path></svg>',
    menu:  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="19" r="1"></circle></svg>',
    sun:   '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>',
    moon:  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>',
    clock: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>',
    check: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>',
    fire:  '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 23c-3.866 0-7-3.134-7-7 0-3 2-5 3-7 1.5 2 2 3 4 3 1-3 2-6 1-9 4 2 7 6 7 10 0 5.134-3.134 8-8 10z"></path></svg>',
    star:  '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>',
    successToast: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>',
    errorToast:   '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>',
    infoToast:    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>',
  };

  // ── Utilities ──────────────────────────────────────────────
  function generateId() {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
    return 'xxxx-xxxx-4xxx-yxxx-xxxx'.replace(/[xy]/g, function (c) {
      var r = (Math.random() * 16) | 0;
      return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
    });
  }

  function formatTime(ms) {
    if (ms < 0) ms = 0;
    var totalSec = Math.floor(ms / 1000);
    var h = Math.floor(totalSec / 3600);
    var m = Math.floor((totalSec % 3600) / 60);
    var s = totalSec % 60;
    return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function formatTimeShort(ms) {
    if (ms < 0) ms = 0;
    var totalMin = Math.floor(ms / 60000);
    if (totalMin < 1) return '< 1m';
    var h = Math.floor(totalMin / 60);
    var m = totalMin % 60;
    if (h === 0) return m + 'm';
    if (m === 0) return h + 'h';
    return h + 'h ' + m + 'm';
  }

  function formatDate(ts) {
    var d = new Date(ts);
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function formatDateTime(ts) {
    var d = new Date(ts);
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) + ' ' +
           d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
  }

  function startOfDay(ts) {
    var d = new Date(ts);
    d.setHours(0, 0, 0, 0);
    return d.getTime();
  }

  function hexToRgb(hex) {
    if (!hex || typeof hex !== 'string') return '196,98,60';
    hex = hex.replace('#', '').trim();
    if (hex.length === 3) {
      hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
    }
    if (hex.length < 6) return '196,98,60';
    var r = parseInt(hex.substring(0, 2), 16);
    var g = parseInt(hex.substring(2, 4), 16);
    var b = parseInt(hex.substring(4, 6), 16);
    if (isNaN(r) || isNaN(g) || isNaN(b)) return '196,98,60';
    return r + ',' + g + ',' + b;
  }

  function debounce(fn, ms) {
    var t;
    return function () {
      var ctx = this, args = arguments;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(ctx, args); }, ms);
    };
  }

  function getElapsedTime(timer) {
    var e = timer.elapsedTime || 0;
    if (timer.status === 'running' && timer.lastStartTime) {
      e += Date.now() - timer.lastStartTime;
    }
    return e;
  }

  function getTodaySessions(timers) {
    var dayStart = startOfDay(Date.now());
    var sessions = [];
    timers.forEach(function (t) {
      if (t.isDeleted) return;
      t.sessions.forEach(function (s) {
        if (s.startTime >= dayStart) sessions.push({ timer: t, session: s });
      });
    });
    return sessions;
  }

  function getWeekSessions(timers) {
    var cutoff = Date.now() - 7 * 86400000;
    var sessions = [];
    timers.forEach(function (t) {
      if (t.isDeleted) return;
      t.sessions.forEach(function (s) {
        if (s.startTime >= cutoff) sessions.push({ timer: t, session: s });
      });
    });
    return sessions;
  }

  function getMonthSessions(timers) {
    var cutoff = Date.now() - 30 * 86400000;
    var sessions = [];
    timers.forEach(function (t) {
      if (t.isDeleted) return;
      t.sessions.forEach(function (s) {
        if (s.startTime >= cutoff) sessions.push({ timer: t, session: s });
      });
    });
    return sessions;
  }

  // ── Application State ─────────────────────────────────────
  var state = {
    timers: [],
    editingTimerId: null,
    deletingTimerId: null,
    selectedColor: COLOR_PALETTE[0],
    dragSourceId: null,
    charts: { distribution: null, breakdown: null, trend: null },
    activePeriod: 'daily',
    distributionMode: 'category',
    userAccount: null,
  };

  // ── DOM Cache ──────────────────────────────────────────────
  var dom = {};

  function cacheDom() {
    dom.body             = document.body;
    dom.themeToggle      = document.getElementById('themeToggle');
    dom.navBtns          = document.querySelectorAll('.nav-btn');
    dom.views            = document.querySelectorAll('.view');
    dom.timersView       = document.getElementById('timersView');
    dom.dashboardView    = document.getElementById('dashboardView');
    dom.timerCount       = document.getElementById('timerCount');
    dom.searchInput      = document.getElementById('searchInput');
    dom.categoryFilter   = document.getElementById('categoryFilter');
    dom.sortSelect       = document.getElementById('sortSelect');
    dom.todayInsight     = document.getElementById('todayInsight');
    dom.emptyState       = document.getElementById('emptyState');
    dom.timerGrid        = document.getElementById('timerGrid');
    dom.fabBtn           = document.getElementById('fabBtn');
    dom.timerModal       = document.getElementById('timerModal');
    dom.modalTitle       = document.getElementById('modalTitle');
    dom.modalClose       = document.getElementById('modalClose');
    dom.timerForm        = document.getElementById('timerForm');
    dom.taskName         = document.getElementById('taskName');
    dom.taskCategory     = document.getElementById('taskCategory');
    dom.colorPicker      = document.getElementById('colorPicker');
    dom.taskNotes        = document.getElementById('taskNotes');
    dom.modalCancel      = document.getElementById('modalCancel');
    dom.modalSubmit      = document.getElementById('modalSubmit');
    dom.deleteModal      = document.getElementById('deleteModal');
    dom.deleteCancelBtn  = document.getElementById('deleteCancelBtn');
    dom.deleteConfirmBtn = document.getElementById('deleteConfirmBtn');
    dom.toastContainer   = document.getElementById('toastContainer');
    dom.summaryGrid      = document.getElementById('summaryGrid');
    dom.chartsGrid       = document.getElementById('chartsGrid');
    dom.sessionsList     = document.getElementById('sessionsList');
    dom.exportBtn        = document.getElementById('exportBtn');
    dom.dashboardTabs    = document.querySelectorAll('.tab-btn');
    dom.distributionCtx  = document.getElementById('distributionChart');
    dom.breakdownCtx     = document.getElementById('breakdownChart');
    dom.trendCtx         = document.getElementById('trendChart');

    // Settings & Trash elements
    dom.googleSignedOut      = document.getElementById('googleSignedOut');
    dom.googleSignedIn       = document.getElementById('googleSignedIn');
    dom.googleSignInBtn      = document.getElementById('googleSignInBtn');
    dom.googleDisconnectBtn  = document.getElementById('googleDisconnectBtn');
    dom.googleSyncBtn        = document.getElementById('googleSyncBtn');
    dom.googleRestoreBtn     = document.getElementById('googleRestoreBtn');
    dom.userAvatar           = document.getElementById('userAvatar');
    dom.userName             = document.getElementById('userName');
    dom.userEmail             = document.getElementById('userEmail');
    dom.syncStatus           = document.getElementById('syncStatus');
    dom.resetPrefBtn         = document.getElementById('resetPrefBtn');
    dom.resetAllDataBtn      = document.getElementById('resetAllDataBtn');
    dom.openTrashBtn         = document.getElementById('openTrashBtn');
    dom.rollbackToLegacyBtn  = document.getElementById('rollbackToLegacyBtn');
    dom.activateNewDesignBtn = document.getElementById('activateNewDesignBtn');
    dom.trashModal           = document.getElementById('trashModal');
    dom.trashModalClose      = document.getElementById('trashModalClose');
    dom.trashEmptyState      = document.getElementById('trashEmptyState');
    dom.trashList            = document.getElementById('trashList');
    dom.resetPrefModal       = document.getElementById('resetPrefModal');
    dom.resetPrefCancelBtn   = document.getElementById('resetPrefCancelBtn');
    dom.resetPrefConfirmBtn  = document.getElementById('resetPrefConfirmBtn');
    dom.resetAllModal        = document.getElementById('resetAllModal');
    dom.resetAllCancelBtn    = document.getElementById('resetAllCancelBtn');
    dom.resetAllConfirmBtn   = document.getElementById('resetAllConfirmBtn');
    dom.resetConfirmText     = document.getElementById('resetConfirmText');
    dom.googleAuthModal      = document.getElementById('googleAuthModal');
    dom.googleAuthCancelBtn  = document.getElementById('googleAuthCancelBtn');
    dom.googleAuthSubmitBtn  = document.getElementById('googleAuthSubmitBtn');
    dom.googleEmailInput     = document.getElementById('googleEmailInput');
    dom.googleNameInput      = document.getElementById('googleNameInput');
  }

  // ── Persistence ────────────────────────────────────────────
  function saveTimers() {
    try { localStorage.setItem(LS_TIMERS, JSON.stringify(state.timers)); } catch (_) { /* quota */ }
  }

  function loadTimers() {
    try {
      var raw = localStorage.getItem(LS_TIMERS);
      if (raw) {
        state.timers = JSON.parse(raw);
        purgeExpiredTrash();
        return;
      }
    } catch (_) { /* corrupted */ }
    // First visit: start with a clean slate (no demo data)
    state.timers = [];
    saveTimers();
  }

  function saveTheme(theme) {
    try { localStorage.setItem(LS_THEME, theme); } catch (_) { /* */ }
  }

  function loadTheme() {
    try {
      var t = localStorage.getItem(LS_THEME);
      if (t === 'dark' || t === 'light') return t;
    } catch (_) { /* */ }
    return 'light';
  }

  // ── Sample Data Generator ─────────────────────────────────
  function generateSampleData() {
    var now = Date.now();

    function makeSessions(count, avgDur, categoryName) {
      var sessions = [];
      for (var i = 0; i < count; i++) {
        var daysAgo = Math.floor(Math.random() * 30);
        var hourOffset = 8 + Math.floor(Math.random() * 12); // 8am - 8pm
        var start = now - daysAgo * 86400000 + hourOffset * 3600000 - Math.floor(Math.random() * 3600000);
        var dur = avgDur + Math.floor((Math.random() - 0.5) * avgDur * 0.6);
        if (dur < 60000) dur = 60000;
        sessions.push({ startTime: start, endTime: start + dur, duration: dur });
      }
      sessions.sort(function (a, b) { return a.startTime - b.startTime; });
      return sessions;
    }

    function totalFromSessions(sessions) {
      return sessions.reduce(function (s, ses) { return s + ses.duration; }, 0);
    }

    var samples = [
      { name: 'Study Control Systems', category: 'Study',    color: '#6366f1', notes: 'Review state-space analysis and Bode plots',          sessions: makeSessions(18, 2700000) },
      { name: 'Read Research Paper',   category: 'Reading',  color: '#8b5cf6', notes: 'Distributed systems survey paper',                    sessions: makeSessions(12, 1800000) },
      { name: 'Write Thesis',          category: 'Writing',  color: '#f97316', notes: 'Chapter 3 — Methodology',                             sessions: makeSessions(15, 3600000) },
      { name: 'Practice Coding',       category: 'Coding',   color: '#06b6d4', notes: 'LeetCode daily + project work',                       sessions: makeSessions(22, 2400000) },
      { name: 'Morning Exercise',      category: 'Exercise', color: '#10b981', notes: 'Cardio & strength training',                          sessions: makeSessions(20, 2700000) },
    ];

    return samples.map(function (s) {
      return {
        id: generateId(),
        name: s.name,
        category: s.category,
        color: s.color,
        notes: s.notes,
        createdAt: now - 30 * 86400000 + Math.floor(Math.random() * 5 * 86400000),
        elapsedTime: totalFromSessions(s.sessions),
        status: 'idle',
        isPinned: false,
        lastStartTime: null,
        sessions: s.sessions,
      };
    });
  }

  // ── Theme ──────────────────────────────────────────────────
  function applyTheme(theme) {
    dom.body.setAttribute('data-theme', theme);
    dom.themeToggle.innerHTML = theme === 'dark' ? ICONS.sun : ICONS.moon;
    saveTheme(theme);
  }

  function toggleTheme() {
    var current = dom.body.getAttribute('data-theme') || 'light';
    var next = current === 'light' ? 'dark' : 'light';
    applyTheme(next);
    renderTimers();
    refreshCharts();
  }

  function getChartColors() {
    var dark = (dom.body.getAttribute('data-theme') || 'light') === 'dark';
    var isLegacy = document.documentElement.classList.contains('ui-legacy');
    
    if (isLegacy) {
      return {
        gridColor: dark ? '#334155' : '#e2e8f0',
        textColor: dark ? '#94a3b8' : '#64748b',
        bgColor:   dark ? '#1e293b' : '#ffffff',
      };
    } else {
      return {
        gridColor: dark ? '#33302a' : '#e6dfd5',
        textColor: dark ? '#a3988c' : '#5c554e',
        bgColor:   dark ? '#22201d' : '#ffffff',
      };
    }
  }

  // ── Navigation ─────────────────────────────────────────────
  function switchView(viewName) {
    dom.navBtns.forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-view') === viewName);
    });
    dom.views.forEach(function (v) {
      v.classList.toggle('active', v.id === viewName + 'View');
    });
    if (viewName === 'dashboard') refreshDashboard();
  }

  // ── Modal Helpers ──────────────────────────────────────────
  function openTimerModal(editId) {
    state.editingTimerId = editId || null;
    dom.timerModal.classList.add('open');

    if (editId) {
      var timer = state.timers.find(function (t) { return t.id === editId; });
      if (!timer) return;
      dom.modalTitle.textContent = 'Edit Timer';
      dom.modalSubmit.textContent = 'Save Changes';
      dom.taskName.value = timer.name;
      dom.taskCategory.value = timer.category || '';
      dom.taskNotes.value = timer.notes || '';
      selectColor(timer.color || COLOR_PALETTE[0]);
    } else {
      dom.modalTitle.textContent = 'Create Timer';
      dom.modalSubmit.textContent = 'Create Timer';
      dom.timerForm.reset();
      state.isCustomColorPicked = false;
      var defaultCat = dom.taskCategory.value || 'Study';
      var catColor = CATEGORY_COLORS[defaultCat] || COLOR_PALETTE[0];
      selectColor(catColor);
    }

    setTimeout(function () { dom.taskName.focus(); }, 50);
  }

  function closeTimerModal() {
    dom.timerModal.classList.remove('open');
    state.editingTimerId = null;
    dom.timerForm.reset();
  }

  function openDeleteModal(id) {
    state.deletingTimerId = id;
    dom.deleteModal.classList.add('open');
  }

  function closeDeleteModal() {
    dom.deleteModal.classList.remove('open');
    state.deletingTimerId = null;
  }

  // ── Color Picker ───────────────────────────────────────────
  function renderColorPicker() {
    dom.colorPicker.innerHTML = '';
    COLOR_PALETTE.forEach(function (c) {
      var div = document.createElement('div');
      div.className = 'color-swatch';
      div.style.background = c;
      div.setAttribute('data-color', c);
      if (c === state.selectedColor) div.classList.add('selected');
      dom.colorPicker.appendChild(div);
    });
  }

  function selectColor(c) {
    state.selectedColor = c;
    dom.colorPicker.querySelectorAll('.color-swatch').forEach(function (s) {
      s.classList.toggle('selected', s.getAttribute('data-color') === c);
    });
  }

  // ── Timer CRUD ─────────────────────────────────────────────
  function createTimer(data) {
    var category = data.category || 'Other';
    var catColor = CATEGORY_COLORS[category];
    var finalColor = (state.isCustomColorPicked && data.color) ? data.color : (catColor || data.color || COLOR_PALETTE[0]);
    var timer = {
      id: generateId(),
      name: data.name.trim(),
      category: category,
      color: finalColor,
      notes: (data.notes || '').trim(),
      createdAt: Date.now(),
      elapsedTime: 0,
      status: 'idle',
      isPinned: false,
      lastStartTime: null,
      sessions: [],
    };
    state.timers.unshift(timer);
    saveTimers();
    return timer;
  }

  function updateTimer(id, data) {
    var timer = state.timers.find(function (t) { return t.id === id; });
    if (!timer) return;
    timer.name     = data.name.trim();
    timer.category = data.category || '';
    timer.color    = data.color || timer.color;
    timer.notes    = (data.notes || '').trim();
    saveTimers();
  }

  function deleteTimer(id) {
    var timer = state.timers.find(function (t) { return t.id === id; });
    if (!timer) return;
    
    if (timer.status === 'running') {
      pauseTimer(id);
    }
    
    timer.isDeleted = true;
    timer.deletedAt = Date.now();
    saveTimers();
    purgeExpiredTrash();
  }

  function duplicateTimer(id) {
    var src = state.timers.find(function (t) { return t.id === id; });
    if (!src) return;
    var dup = {
      id: generateId(),
      name: src.name + ' (copy)',
      category: src.category,
      color: src.color,
      notes: src.notes,
      createdAt: Date.now(),
      elapsedTime: 0,
      status: 'idle',
      isPinned: false,
      lastStartTime: null,
      sessions: [],
    };
    state.timers.unshift(dup);
    saveTimers();
    return dup;
  }

  function togglePin(id) {
    var timer = state.timers.find(function (t) { return t.id === id; });
    if (!timer) return;
    timer.isPinned = !timer.isPinned;
    saveTimers();
  }

  // ── Timer Control ──────────────────────────────────────────
  function startTimer(id) {
    var timer = state.timers.find(function (t) { return t.id === id; });
    if (!timer || timer.status === 'running') return;
    timer.status = 'running';
    timer.lastStartTime = Date.now();
    // Begin a new session (endTime set on pause/reset)
    timer.sessions.push({ startTime: Date.now(), endTime: null, duration: 0 });
    saveTimers();
  }

  function pauseTimer(id) {
    var timer = state.timers.find(function (t) { return t.id === id; });
    if (!timer || timer.status !== 'running') return;
    var now = Date.now();
    var delta = now - (timer.lastStartTime || now);
    timer.elapsedTime += delta;
    timer.status = 'paused';
    timer.lastStartTime = null;
    // Close last session
    var last = timer.sessions[timer.sessions.length - 1];
    if (last && !last.endTime) {
      last.endTime = now;
      last.duration = now - last.startTime;
    }
    saveTimers();
  }

  function resetTimer(id) {
    var timer = state.timers.find(function (t) { return t.id === id; });
    if (!timer) return;
    // If running, close the last session
    if (timer.status === 'running') {
      var now = Date.now();
      var last = timer.sessions[timer.sessions.length - 1];
      if (last && !last.endTime) {
        last.endTime = now;
        last.duration = now - last.startTime;
      }
    }
    timer.elapsedTime = 0;
    timer.status = 'idle';
    timer.lastStartTime = null;
    saveTimers();
  }

  // ── Category Filter Populate ───────────────────────────────
  function populateCategoryFilter() {
    var cats = {};
    state.timers.forEach(function (t) { if (t.category) cats[t.category] = true; });
    var current = dom.categoryFilter.value;
    dom.categoryFilter.innerHTML = '<option value="all">All Categories</option>';
    Object.keys(cats).sort().forEach(function (c) {
      var opt = document.createElement('option');
      opt.value = c;
      opt.textContent = c;
      dom.categoryFilter.appendChild(opt);
    });
    // Restore selection if still valid
    if (cats[current]) dom.categoryFilter.value = current;
  }

  // ── Render Timers ──────────────────────────────────────────
  function getFilteredTimers() {
    var search   = (dom.searchInput.value || '').toLowerCase().trim();
    var category = dom.categoryFilter.value;
    var sort     = dom.sortSelect.value;

    var filtered = state.timers.filter(function (t) {
      if (t.isDeleted) return false;
      if (category !== 'all' && t.category !== category) return false;
      if (search) {
        var hay = (t.name + ' ' + t.category).toLowerCase();
        if (hay.indexOf(search) === -1) return false;
      }
      return true;
    });

    // Sort
    filtered.sort(function (a, b) {
      // Pinned always first
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;

      switch (sort) {
        case 'oldest':  return a.createdAt - b.createdAt;
        case 'name':    return a.name.localeCompare(b.name);
        case 'time':    return getElapsedTime(b) - getElapsedTime(a);
        case 'running':
          var order = { running: 0, paused: 1, idle: 2 };
          return (order[a.status] || 2) - (order[b.status] || 2);
        case 'newest':
        default:        return b.createdAt - a.createdAt;
      }
    });

    return filtered;
  }

  function renderTimers() {
    var filtered = getFilteredTimers();
    dom.timerGrid.innerHTML = '';

    // Timer count
    var total = state.timers.filter(function (t) { return !t.isDeleted; }).length;
    dom.timerCount.textContent = total + ' timer' + (total !== 1 ? 's' : '');

    // Empty state
    if (total === 0) {
      dom.emptyState.classList.remove('hidden');
      dom.emptyState.innerHTML =
        '<div class="empty-icon">⏱️</div>' +
        '<h3>No timers yet</h3>' +
        '<p>Create your first timer to start tracking your time.</p>' +
        '<button class="btn btn-primary" id="emptyStateBtn">Create Timer</button>';
      dom.timerGrid.classList.add('hidden');
      var btn = document.getElementById('emptyStateBtn');
      if (btn) btn.addEventListener('click', function () { openTimerModal(); });
      return;
    }

    if (filtered.length === 0) {
      dom.emptyState.classList.remove('hidden');
      dom.emptyState.innerHTML =
        '<div class="empty-icon">🔍</div>' +
        '<h3>No matching timers</h3>' +
        '<p>Try adjusting your search or filter.</p>';
      dom.timerGrid.classList.add('hidden');
      return;
    }

    dom.emptyState.classList.add('hidden');
    dom.timerGrid.classList.remove('hidden');

    filtered.forEach(function (timer) {
      dom.timerGrid.appendChild(buildTimerCard(timer));
    });

    populateCategoryFilter();
    renderTodayInsight();
  }

  // ── Mascot System ──────────────────────────────────────────
  var CATEGORY_MASCOTS = {
    'Study':    'assets/mascot-study.png',
    'Reading':  'assets/mascot-reading.png',
    'Writing':  'assets/mascot-writing.png',
    'Work':     'assets/mascot-coding.png',
    'Coding':   'assets/mascot-coding.png',
    'Exercise': 'assets/mascot-exercise.png',
    'Meeting':  'assets/mascot-meeting.png',
    'Research': 'assets/mascot-research.png',
    'Other':    'assets/mascot-other.png',
  };

  var STATUS_MASCOTS = {
    'running': 'assets/mascot-running.png',
    'paused':  'assets/mascot-paused.png',
  };

  function getCategoryMascotImg(category, status) {
    // Mascot removed from cards in favor of new brand logo/mascot assets
    return '';
  }

  function getTimerCardInnerHtml(timer) {
    var catColor = timer.color || CATEGORY_COLORS[timer.category] || '#64748b';
    var catRgb   = hexToRgb(catColor);
    var elapsed  = getElapsedTime(timer);
    var isDark   = (document.body.getAttribute('data-theme') || 'light') === 'dark';

    var statusText = timer.status === 'running' ? 'Running' :
                     timer.status === 'paused'  ? 'Paused'  : 'Idle';

    var html = '';

    // Pin indicator
    if (timer.isPinned) {
      html += '<div class="pin-indicator">PINNED</div>';
    }

    // Header
    html += '<div class="card-header">' +
      '<div class="card-title-area">' +
        '<h3 class="card-title">' + escHtml(timer.name) + '</h3>';
    if (timer.category) {
      var isLegacy = document.documentElement.classList.contains('ui-legacy');
      var badgeBg, badgeText, badgeBorder;
      
      if (isLegacy) {
        badgeBg = isDark ? 'rgba(' + catRgb + ', 0.25)' : 'rgba(' + catRgb + ', 0.12)';
        badgeText = isDark ? '#ffffff' : catColor;
        badgeBorder = isDark ? 'rgba(' + catRgb + ', 0.45)' : 'rgba(' + catRgb + ', 0.25)';
      } else {
        badgeBg = isDark ? 'rgba(' + catRgb + ', 0.12)' : 'rgba(' + catRgb + ', 0.05)';
        badgeText = isDark ? 'rgba(' + catRgb + ', 0.9)' : catColor;
        badgeBorder = 'transparent';
      }
      html += '<span class="card-category" style="background:' + badgeBg + ';color:' + badgeText + ';border:1px solid ' + badgeBorder + '">' + escHtml(timer.category) + '</span>';
    }
    html += '</div>' +
      '<div class="card-menu">' +
        '<button class="card-menu-btn" title="More options">' + ICONS.menu + '</button>' +
        '<div class="card-dropdown">' +
          '<button class="dropdown-item" data-action="edit">✏️ Edit</button>' +
          '<button class="dropdown-item" data-action="pin">' + (timer.isPinned ? '📌 Unpin' : '📌 Pin to top') + '</button>' +
          '<button class="dropdown-item" data-action="duplicate">📋 Duplicate</button>' +
          '<button class="dropdown-item danger" data-action="delete">🗑️ Delete</button>' +
        '</div>' +
      '</div>' +
    '</div>';

    // Timer display
    html += '<div class="card-timer-display">' +
      '<div class="elapsed-time">' + formatTime(elapsed) + '</div>' +
      '<div class="timer-status status-' + timer.status + '">' + statusText + '</div>' +
    '</div>';

    // Actions
    html += '<div class="card-actions">';
    if (timer.status === 'idle') {
      html += '<button class="timer-btn btn-start" data-action="start">' + ICONS.play + ' Start</button>';
    } else if (timer.status === 'running') {
      html += '<button class="timer-btn btn-pause" data-action="pause">' + ICONS.pause + ' Pause</button>';
    } else { // paused
      html += '<button class="timer-btn btn-resume" data-action="start">' + ICONS.play + ' Resume</button>';
    }
    if (timer.status !== 'idle') {
      html += '<button class="timer-btn btn-reset" data-action="reset">' + ICONS.reset + ' Reset</button>';
    }
    html += '</div>';

    // Notes
    if (timer.notes) {
      html += '<div class="card-notes">' + escHtml(timer.notes) + '</div>';
    }

    // Footer
    var totalSessTime = timer.sessions.reduce(function (s, ses) { return s + (ses.duration || 0); }, 0);
    html += '<div class="card-footer">' +
      '<span class="card-sessions">' + timer.sessions.length + ' session' + (timer.sessions.length !== 1 ? 's' : '') + '</span>' +
      '<span class="card-total">Total: ' + formatTimeShort(totalSessTime) + '</span>' +
    '</div>';

    // Mascot
    var mascotHtml = getCategoryMascotImg(timer.category, timer.status);
    if (mascotHtml) {
      html += '<div class="card-mascot-wrapper">' + mascotHtml + '</div>';
    }

    return html;
  }

  function applyTimerCardTheme(card, timer) {
    var cardColor = timer.color || CATEGORY_COLORS[timer.category] || '#64748b';
    var cardRgb = hexToRgb(cardColor);
    var isDark = (document.body.getAttribute('data-theme') || 'light') === 'dark';
    
    // Check if we are running in legacy UI mode
    var isLegacy = document.documentElement.classList.contains('ui-legacy');

    if (isLegacy) {
      // Legacy style overrides (from backup-pre-redesign)
      var bgAlpha = isDark ? 0.16 : 0.08;
      card.style.background = 'linear-gradient(135deg, rgba(' + cardRgb + ', ' + bgAlpha + ') 0%, rgba(' + cardRgb + ', ' + (bgAlpha * 0.35) + ') 100%), var(--timer-card-bg)';
      card.style.borderTop = '3px solid ' + cardColor;
      
      if (timer.status === 'running' || timer.status === 'paused') {
        card.style.borderLeft = '3px solid ' + cardColor;
      } else {
        card.style.borderLeft = '';
      }

      var borderAlpha = isDark ? 0.25 : 0.18;
      card.style.borderRight = '1.5px solid rgba(' + cardRgb + ', ' + borderAlpha + ')';
      card.style.borderBottom = '1.5px solid rgba(' + cardRgb + ', ' + borderAlpha + ')';
      card.style.boxShadow = '0 2px 16px rgba(' + cardRgb + ', ' + (isDark ? 0.18 : 0.1) + ')';
      card.style.borderColor = ''; // reset border color override
      card.style.backgroundColor = ''; // reset card bg override

      var primaryBtn = card.querySelector('.btn-start, .btn-resume');
      if (primaryBtn) {
        primaryBtn.style.background = cardColor;
        primaryBtn.style.color = '#ffffff';
        primaryBtn.style.border = '1px solid ' + cardColor;
        primaryBtn.style.boxShadow = '0 2px 8px rgba(' + cardRgb + ', ' + (isDark ? 0.4 : 0.3) + ')';
        primaryBtn.style.borderColor = '';
      }

      var pauseBtn = card.querySelector('.btn-pause');
      if (pauseBtn) {
        pauseBtn.style.background = 'rgba(' + cardRgb + ', ' + (isDark ? 0.25 : 0.15) + ')';
        pauseBtn.style.color = cardColor;
        pauseBtn.style.border = '1px solid rgba(' + cardRgb + ', ' + (isDark ? 0.35 : 0.25) + ')';
        pauseBtn.style.boxShadow = '0 1px 4px rgba(' + cardRgb + ', ' + (isDark ? 0.15 : 0.08) + ')';
        pauseBtn.style.borderColor = '';
      }

      var resetBtn = card.querySelector('.btn-reset');
      if (resetBtn) {
        resetBtn.style.background = 'rgba(' + cardRgb + ', ' + (isDark ? 0.25 : 0.16) + ')';
        resetBtn.style.color = cardColor;
        resetBtn.style.border = '1px solid rgba(' + cardRgb + ', ' + (isDark ? 0.35 : 0.25) + ')';
        resetBtn.style.boxShadow = '0 1px 4px rgba(' + cardRgb + ', ' + (isDark ? 0.15 : 0.08) + ')';
        resetBtn.style.borderColor = '';
      }

      var statusEl = card.querySelector('.timer-status');
      if (statusEl) {
        if (timer.status === 'running' || timer.status === 'paused') {
          statusEl.style.color = cardColor;
        } else {
          statusEl.style.color = '';
        }
      }

      var elapsedEl = card.querySelector('.elapsed-time');
      if (elapsedEl) {
        if (timer.status === 'running') {
          elapsedEl.style.color = cardColor;
        } else {
          elapsedEl.style.color = '';
        }
      }
    } else {
      // Redesign style: quiet, premium, editorial
      card.style.background = '';
      card.style.borderTop = '';
      card.style.borderLeft = '';
      card.style.borderRight = '';
      card.style.borderBottom = '';
      card.style.boxShadow = 'var(--shadow-sm)';

      // Flat, extremely subtle background color tint matching the category identity
      card.style.backgroundColor = isDark ? 'rgba(' + cardRgb + ', 0.05)' : 'rgba(' + cardRgb + ', 0.025)';

      // Active state uses solid category color border; idle state uses a muted tint border
      if (timer.status === 'running' || timer.status === 'paused') {
        card.style.borderColor = cardColor;
      } else {
        card.style.borderColor = 'rgba(' + cardRgb + ', ' + (isDark ? 0.25 : 0.15) + ')';
      }

      // ── Theme the action buttons ──
      var primaryBtn = card.querySelector('.btn-start, .btn-resume');
      if (primaryBtn) {
        var rgbParts = cardRgb.split(',').map(Number);
        var lum = 0.299 * (rgbParts[0] || 0) + 0.587 * (rgbParts[1] || 0) + 0.114 * (rgbParts[2] || 0);
        primaryBtn.style.background = cardColor;
        primaryBtn.style.color = (lum > 170) ? '#1c1a17' : '#ffffff';
        primaryBtn.style.borderColor = cardColor;
        primaryBtn.style.border = '';
        primaryBtn.style.boxShadow = 'none';
      }

      var pauseBtn = card.querySelector('.btn-pause');
      if (pauseBtn) {
        pauseBtn.style.background = 'transparent';
        pauseBtn.style.color = cardColor;
        pauseBtn.style.borderColor = 'rgba(' + cardRgb + ', ' + (isDark ? 0.35 : 0.25) + ')';
        pauseBtn.style.border = '';
        pauseBtn.style.boxShadow = 'none';
      }

      var resetBtn = card.querySelector('.btn-reset');
      if (resetBtn) {
        resetBtn.style.background = 'transparent';
        resetBtn.style.color = 'var(--text-secondary)';
        resetBtn.style.borderColor = 'var(--border-color)';
        resetBtn.style.border = '';
        resetBtn.style.boxShadow = 'none';
      }

      // ── Theme the status label ──
      var statusEl = card.querySelector('.timer-status');
      if (statusEl) {
        if (timer.status === 'running' || timer.status === 'paused') {
          statusEl.style.color = cardColor;
        } else {
          statusEl.style.color = '';
        }
      }

      // ── Theme the elapsed time number ──
      var elapsedEl = card.querySelector('.elapsed-time');
      if (elapsedEl) {
        if (timer.status === 'running') {
          elapsedEl.style.color = cardColor;
        } else {
          elapsedEl.style.color = '';
        }
      }
    }
  }

  function buildTimerCard(timer) {
    var card = document.createElement('div');
    card.className = 'timer-card ' + timer.status + (timer.isPinned ? ' pinned' : '');
    card.setAttribute('data-id', timer.id);
    card.setAttribute('draggable', 'true');
    card.innerHTML = getTimerCardInnerHtml(timer);
    applyTimerCardTheme(card, timer);
    return card;
  }

  function updateTimerCard(id) {
    var timer = state.timers.find(function (t) { return t.id === id; });
    if (!timer) return;
    var card = dom.timerGrid.querySelector('.timer-card[data-id="' + id + '"]');
    if (!card) return;
    card.className = 'timer-card ' + timer.status + (timer.isPinned ? ' pinned' : '');
    card.innerHTML = getTimerCardInnerHtml(timer);
    applyTimerCardTheme(card, timer);
    renderTodayInsight();
  }

  function escHtml(s) {
    var div = document.createElement('div');
    div.appendChild(document.createTextNode(s));
    return div.innerHTML;
  }

  // ── Today's Insight ────────────────────────────────────────
  function renderTodayInsight() {
    var todaySessions = getTodaySessions(state.timers);
    var dayStart = startOfDay(Date.now());

    // Total today time
    var totalToday = todaySessions.reduce(function (s, o) { return s + (o.session.duration || 0); }, 0);
    // Add running time today
    state.timers.forEach(function (t) {
      if (t.isDeleted) return;
      if (t.status === 'running' && t.lastStartTime) {
        var runStart = Math.max(t.lastStartTime, dayStart);
        totalToday += Date.now() - runStart;
      }
    });

    // Active tasks today (unique timer ids that have sessions today or are running)
    var activeIds = {};
    todaySessions.forEach(function (o) { activeIds[o.timer.id] = true; });
    state.timers.forEach(function (t) {
      if (t.isDeleted) return;
      if (t.status === 'running') activeIds[t.id] = true;
    });
    var activeTasks = Object.keys(activeIds).length;

    // Most focused task today
    var taskTimeMap = {};
    todaySessions.forEach(function (o) {
      taskTimeMap[o.timer.name] = (taskTimeMap[o.timer.name] || 0) + (o.session.duration || 0);
    });
    var mostFocused = '—';
    var mostFocusedTime = 0;
    Object.keys(taskTimeMap).forEach(function (name) {
      if (taskTimeMap[name] > mostFocusedTime) {
        mostFocused = name;
        mostFocusedTime = taskTimeMap[name];
      }
    });

    var detail = activeTasks > 0
      ? 'Across ' + activeTasks + ' task' + (activeTasks !== 1 ? 's' : '') + ' today'
      : 'Start a timer to begin tracking';

    dom.todayInsight.innerHTML =
      '<div class="today-insight-container">' +
        '<div class="insight-left-block">' +
          '<div class="insight-label">TODAY\'S PROGRESS</div>' +
          '<div class="insight-value">' + formatTimeShort(totalToday) + '</div>' +
          '<div class="insight-detail">' + escHtml(detail) + '</div>' +
          '<div class="insight-divider-and-stats">' +
            '<div class="insight-stepped-line-container">' +
              '<svg class="insight-stepped-line-svg" viewBox="0 0 1000 52" preserveAspectRatio="none" fill="none">' +
                '<path d="M 0,2 L 285,2 L 312,50 L 1000,50" stroke="var(--accent)" stroke-width="1.2" opacity="0.65"/>' +
              '</svg>' +
            '</div>' +
            '<div class="insight-substats-row">' +
              '<div class="substat-item">' +
                '<span class="substat-value">' + activeTasks + '</span>' +
                '<span class="substat-label">Active Tasks</span>' +
              '</div>' +
              '<div class="substat-item">' +
                '<span class="substat-value">' + (mostFocusedTime > 0 ? formatTimeShort(mostFocusedTime) : '—') + '</span>' +
                '<span class="substat-label">Most Focused</span>' +
              '</div>' +
              '<div class="substat-item">' +
                '<span class="substat-value">' + todaySessions.length + '</span>' +
                '<span class="substat-label">Sessions</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="insight-right-block">' +
          '<button class="add-timer-top-btn" id="topAddTimerBtn" title="Create new timer">' +
            '<div class="add-timer-dashed-frame">' +
              '<div class="add-timer-solid-box">' +
                '<svg class="add-timer-icon" width="58" height="58" viewBox="0 0 58 58" fill="none" stroke="white" stroke-linecap="round" stroke-linejoin="round">' +
                  '<rect x="7" y="7" width="44" height="44" rx="12" stroke="white" stroke-width="2.5" stroke-dasharray="5 4" fill="none"/>' +
                  '<line x1="29" y1="19" x2="29" y2="39" stroke="white" stroke-width="3.2"/>' +
                  '<line x1="19" y1="29" x2="39" y2="29" stroke="white" stroke-width="3.2"/>' +
                '</svg>' +
              '</div>' +
            '</div>' +
            '<span class="add-timer-text">Add Timer</span>' +
          '</button>' +
        '</div>' +
      '</div>';

    var topBtn = document.getElementById('topAddTimerBtn');
    if (topBtn) {
      topBtn.addEventListener('click', function () { openTimerModal(); });
    }
  }

  // ── Dashboard ──────────────────────────────────────────────
  function refreshDashboard() {
    renderSummary();
    refreshCharts();
    renderRecentSessions();
  }

  function getSessionsForPeriod() {
    switch (state.activePeriod) {
      case 'weekly':  return getWeekSessions(state.timers);
      case 'monthly': return getMonthSessions(state.timers);
      case 'daily':
      default:        return getTodaySessions(state.timers);
    }
  }

  function renderSummary() {
    var sessions = getSessionsForPeriod();
    var totalTime = sessions.reduce(function (s, o) { return s + (o.session.duration || 0); }, 0);

    // Add running timer time for current period
    var cutoff = 0;
    if (state.activePeriod === 'daily')   cutoff = startOfDay(Date.now());
    if (state.activePeriod === 'weekly')  cutoff = Date.now() - 7 * 86400000;
    if (state.activePeriod === 'monthly') cutoff = Date.now() - 30 * 86400000;
    state.timers.forEach(function (t) {
      if (t.isDeleted) return;
      if (t.status === 'running' && t.lastStartTime) {
        var runStart = Math.max(t.lastStartTime, cutoff);
        totalTime += Date.now() - runStart;
      }
    });

    // Active tasks
    var activeIds = {};
    sessions.forEach(function (o) { activeIds[o.timer.id] = true; });
    state.timers.forEach(function (t) {
      if (t.isDeleted) return;
      if (t.status === 'running') activeIds[t.id] = true;
    });
    var activeTasks = Object.keys(activeIds).length;

    // Streak: consecutive days with at least one session
    var streak = computeStreak();

    // Top focus
    var taskMap = {};
    sessions.forEach(function (o) {
      var name = o.timer.name;
      taskMap[name] = (taskMap[name] || 0) + (o.session.duration || 0);
    });
    var topName = '—';
    var topVal = 0;
    Object.keys(taskMap).forEach(function (n) {
      if (taskMap[n] > topVal) { topName = n; topVal = taskMap[n]; }
    });

    dom.summaryGrid.innerHTML =
      buildSummaryCard('time',   ICONS.clock, 'Total Time',    formatTimeShort(totalTime)) +
      buildSummaryCard('tasks',  ICONS.check, 'Active Tasks',  String(activeTasks)) +
      buildSummaryCard('streak', ICONS.fire,  'Current Streak', streak + ' day' + (streak !== 1 ? 's' : '')) +
      buildSummaryCard('focus',  ICONS.star,  'Top Focus',     topName);
  }

  function buildSummaryCard(type, icon, label, value) {
    return '<div class="summary-card">' +
      '<div class="summary-icon ' + type + '">' + icon + '</div>' +
      '<div class="summary-info">' +
        '<span class="summary-label">' + label + '</span>' +
        '<span class="summary-value">' + escHtml(value) + '</span>' +
      '</div>' +
    '</div>';
  }

  function computeStreak() {
    // Build set of days (as dayStart timestamps) that have sessions
    var daySet = {};
    state.timers.forEach(function (t) {
      if (t.isDeleted) return;
      t.sessions.forEach(function (s) {
        if (s.endTime) daySet[startOfDay(s.startTime)] = true;
      });
    });
    // Also count today if any timer is running
    state.timers.forEach(function (t) {
      if (t.isDeleted) return;
      if (t.status === 'running') daySet[startOfDay(Date.now())] = true;
    });

    var streak = 0;
    var day = startOfDay(Date.now());
    while (daySet[day]) {
      streak++;
      day -= 86400000;
    }
    return streak;
  }

  // ── Charts ─────────────────────────────────────────────────
  function destroyCharts() {
    ['distribution', 'breakdown', 'trend'].forEach(function (k) {
      if (state.charts[k]) { state.charts[k].destroy(); state.charts[k] = null; }
    });
  }

  function refreshCharts() {
    if (typeof Chart === 'undefined') return;
    destroyCharts();

    var colors = getChartColors();
    var sessions = getSessionsForPeriod();

    renderDistributionChart(sessions, colors);
    renderBreakdownChart(sessions, colors);
    renderTrendChart(colors);
  }

  function getDistributionData(sessions, colors) {
    var mode = state.distributionMode || 'category';
    var modeMap = {};
    var colorMap = {};
    var isTimerMode = (mode === 'timer');

    var cutoff = 0;
    if (state.activePeriod === 'daily')   cutoff = startOfDay(Date.now());
    if (state.activePeriod === 'weekly')  cutoff = Date.now() - 7 * 86400000;
    if (state.activePeriod === 'monthly') cutoff = Date.now() - 30 * 86400000;

    if (isTimerMode) {
      sessions.forEach(function (o) {
        if (o.timer.isDeleted) return;
        var key = o.timer.name || 'Unnamed Timer';
        modeMap[key] = (modeMap[key] || 0) + (o.session.duration || 0);
        if (!colorMap[key]) {
          colorMap[key] = o.timer.color || CATEGORY_COLORS[o.timer.category] || '#64748b';
        }
      });
      state.timers.forEach(function (t) {
        if (t.isDeleted) return;
        if (t.status === 'running' && t.lastStartTime) {
          var key = t.name || 'Unnamed Timer';
          var runStart = Math.max(t.lastStartTime, cutoff);
          modeMap[key] = (modeMap[key] || 0) + (Date.now() - runStart);
          if (!colorMap[key]) {
            colorMap[key] = t.color || CATEGORY_COLORS[t.category] || '#64748b';
          }
        }
      });
    } else {
      sessions.forEach(function (o) {
        if (o.timer.isDeleted) return;
        var key = o.timer.category || 'Other';
        modeMap[key] = (modeMap[key] || 0) + (o.session.duration || 0);
        colorMap[key] = CATEGORY_COLORS[key] || '#64748b';
      });
      state.timers.forEach(function (t) {
        if (t.isDeleted) return;
        if (t.status === 'running' && t.lastStartTime) {
          var key = t.category || 'Other';
          var runStart = Math.max(t.lastStartTime, cutoff);
          modeMap[key] = (modeMap[key] || 0) + (Date.now() - runStart);
          colorMap[key] = CATEGORY_COLORS[key] || '#64748b';
        }
      });
    }

    var keys = Object.keys(modeMap).filter(function (k) { return modeMap[k] > 0; });
    var data = keys.map(function (k) { return Math.round(modeMap[k] / 60000); });
    var totalTrackedMin = data.reduce(function (a, b) { return a + b; }, 0);

    var isDark = (document.body.getAttribute('data-theme') || 'light') === 'dark';

    if (keys.length === 0 || totalTrackedMin === 0) {
      var neutralColors = isDark 
        ? ['rgba(255, 255, 255, 0.12)', 'rgba(255, 255, 255, 0.07)', 'rgba(255, 255, 255, 0.04)']
        : ['rgba(0, 0, 0, 0.1)', 'rgba(0, 0, 0, 0.06)', 'rgba(0, 0, 0, 0.03)'];
      
      return {
        labels: ['No time tracked yet', '', ''],
        fullNames: ['No time tracked yet', '', ''],
        data: [1, 1, 1],
        bgColors: neutralColors,
        isEmpty: true
      };
    }

    var palette = [
      '#d97706', '#4f46e5', '#059669', '#2563eb', '#e11d48',
      '#0284c7', '#ea580c', '#7c3aed', '#db2777', '#65a30d'
    ];

    var bgColors = keys.map(function (k, idx) {
      if (isTimerMode) {
        return colorMap[k] || palette[idx % palette.length];
      }
      return colorMap[k] || CATEGORY_COLORS[k] || '#64748b';
    });

    var displayLabels = keys.map(function (k) {
      if (isTimerMode && k.length > 18) {
        return k.substring(0, 16) + '…';
      }
      return k;
    });

    return {
      labels: displayLabels,
      fullNames: keys,
      data: data,
      bgColors: bgColors,
      isEmpty: false
    };
  }

  function renderDistributionChart(sessions, colors) {
    if (!dom.distributionCtx) return;
    var distTogglePill = document.getElementById('distTogglePill');
    if (distTogglePill) {
      var mode = state.distributionMode || 'category';
      var btns = distTogglePill.querySelectorAll('.toggle-pill-btn');
      btns.forEach(function (b) {
        b.classList.toggle('active', b.getAttribute('data-mode') === mode);
      });
    }
    var chartData = getDistributionData(sessions, colors);

    state.charts.distribution = new Chart(dom.distributionCtx, {
      type: 'doughnut',
      data: {
        labels: chartData.labels,
        datasets: [{
          data: chartData.data,
          backgroundColor: chartData.bgColors,
          borderWidth: 3,
          borderColor: colors.bgColor,
          hoverOffset: chartData.isEmpty ? 0 : 8,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        cutout: '65%',
        animation: {
          duration: 400,
          easing: 'easeOutQuart'
        },
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              color: colors.textColor,
              padding: 14,
              usePointStyle: true,
              font: { family: 'Instrument Sans, Inter, sans-serif', size: 12 },
              filter: function (item) {
                return item.text && item.text.trim() !== '';
              },
            },
          },
          tooltip: {
            callbacks: {
              label: function (ctx) {
                if (chartData.isEmpty) return 'No time tracked yet';
                var fullName = chartData.fullNames[ctx.dataIndex] || ctx.label;
                var total = ctx.dataset.data.reduce(function (a, b) { return a + b; }, 0);
                var pct = total > 0 ? Math.round((ctx.parsed / total) * 100) : 0;
                return fullName + ': ' + ctx.parsed + ' min (' + pct + '%)';
              },
            },
          },
        },
      },
    });
  }

  function updateDistributionChart() {
    if (!state.charts.distribution) {
      refreshCharts();
      return;
    }
    var colors = getChartColors();
    var sessions = getSessionsForPeriod();
    var chartData = getDistributionData(sessions, colors);

    var chart = state.charts.distribution;
    chart.data.labels = chartData.labels;
    chart.data.datasets[0].data = chartData.data;
    chart.data.datasets[0].backgroundColor = chartData.bgColors;
    chart.data.datasets[0].borderWidth = 3;
    chart.data.datasets[0].borderColor = colors.bgColor;
    chart.data.datasets[0].hoverOffset = chartData.isEmpty ? 0 : 8;

    chart.options.plugins.tooltip.callbacks.label = function (ctx) {
      if (chartData.isEmpty) return 'No time tracked yet';
      var fullName = chartData.fullNames[ctx.dataIndex] || ctx.label;
      var total = ctx.dataset.data.reduce(function (a, b) { return a + b; }, 0);
      var pct = total > 0 ? Math.round((ctx.parsed / total) * 100) : 0;
      return fullName + ': ' + ctx.parsed + ' min (' + pct + '%)';
    };

    chart.update();
  }

  function renderBreakdownChart(sessions, colors) {
    var taskMap = {};
    var taskColors = {};
    sessions.forEach(function (o) {
      var name = o.timer.name;
      taskMap[name] = (taskMap[name] || 0) + (o.session.duration || 0);
      taskColors[name] = o.timer.color || CATEGORY_COLORS[o.timer.category] || '#64748b';
    });

    // Sort descending, take top 8
    var entries = Object.keys(taskMap).map(function (n) { return { name: n, time: taskMap[n] }; });
    entries.sort(function (a, b) { return b.time - a.time; });
    entries = entries.slice(0, 8);

    var labels = entries.map(function (e) { return e.name; });
    var data   = entries.map(function (e) { return Math.round(e.time / 60000); });
    var bgCols = entries.map(function (e) { return taskColors[e.name]; });

    if (labels.length === 0) {
      labels = ['No data'];
      data = [0];
      bgCols = [colors.gridColor];
    }

    state.charts.breakdown = new Chart(dom.breakdownCtx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{
          data: data,
          backgroundColor: bgCols,
          borderRadius: 6,
          barThickness: 24,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        indexAxis: 'y',
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: function (ctx) {
                var val = ctx.parsed.x;
                if (val >= 60) {
                  var hrs = Math.floor(val / 60);
                  var mins = val % 60;
                  return 'Duration: ' + hrs + ' hr' + (mins > 0 ? ' ' + mins + ' min' : '');
                }
                return 'Duration: ' + val + ' min';
              },
            },
          },
        },
        scales: {
          x: {
            grid: { color: colors.gridColor },
            ticks: {
              color: colors.textColor,
              font: { family: 'Inter, sans-serif', size: 11 },
              callback: function (val) {
                if (val === 0) return '0 min';
                if (val >= 60 && val % 60 === 0) return (val / 60) + ' hr';
                return val + ' min';
              },
            },
          },
          y: {
            grid: { display: false },
            ticks: { color: colors.textColor, font: { family: 'Inter, sans-serif', size: 11 } },
          },
        },
      },
    });
  }

  function renderTrendChart(colors) {
    var numDays, stepLabel;
    switch (state.activePeriod) {
      case 'weekly':  numDays = 7;  stepLabel = 'day'; break;
      case 'monthly': numDays = 30; stepLabel = 'day'; break;
      case 'daily':
      default:        numDays = 7;  stepLabel = 'day'; break; // show last 7 days trend even for "daily" tab
    }

    var buckets = [];
    var labels  = [];
    for (var i = numDays - 1; i >= 0; i--) {
      var dayMs = startOfDay(Date.now() - i * 86400000);
      buckets.push({ start: dayMs, end: dayMs + 86400000, total: 0 });
      var d = new Date(dayMs);
      labels.push(d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }));
    }

    state.timers.forEach(function (t) {
      t.sessions.forEach(function (s) {
        if (!s.endTime) return;
        buckets.forEach(function (b) {
          if (s.startTime >= b.start && s.startTime < b.end) {
            b.total += s.duration || 0;
          }
        });
      });
    });

    var data = buckets.map(function (b) { return Math.round((b.total / 3600000) * 10) / 10; });

    // Gradient fill using Prodomo brand logo color
    var accentColor = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#c4623c';
    var ctx2d = dom.trendCtx.getContext('2d');
    var gradient = ctx2d.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, 'rgba(196, 98, 60, 0.25)');
    gradient.addColorStop(1, 'rgba(196, 98, 60, 0.02)');

    state.charts.trend = new Chart(dom.trendCtx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [{
          label: 'Hours',
          data: data,
          borderColor: accentColor,
          backgroundColor: gradient,
          fill: true,
          tension: 0.4,
          pointRadius: 4,
          pointBackgroundColor: accentColor,
          pointBorderColor: colors.bgColor,
          pointBorderWidth: 2,
          pointHoverRadius: 6,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: function (ctx) { return ctx.parsed.y + ' hr'; },
            },
          },
        },
        scales: {
          x: {
            grid: { color: colors.gridColor },
            ticks: { color: colors.textColor, font: { family: 'Inter, sans-serif', size: 11 } },
          },
          y: {
            beginAtZero: true,
            grid: { color: colors.gridColor },
            ticks: {
              color: colors.textColor,
              font: { family: 'Inter, sans-serif', size: 11 },
              callback: function (v) { return v + ' hr'; },
            },
          },
        },
      },
    });
  }

  // ── Recent Sessions ────────────────────────────────────────
  function renderRecentSessions() {
    var allSessions = [];
    state.timers.forEach(function (t) {
      if (t.isDeleted) return;
      t.sessions.forEach(function (s) {
        if (s.endTime) {
          allSessions.push({ timer: t, session: s });
        }
      });
    });
    allSessions.sort(function (a, b) { return b.session.startTime - a.session.startTime; });
    allSessions = allSessions.slice(0, 20);

    if (allSessions.length === 0) {
      dom.sessionsList.innerHTML = '<div class="session-empty">No completed sessions yet.</div>';
      return;
    }

    dom.sessionsList.innerHTML = allSessions.map(function (o) {
      var color = o.timer.color || CATEGORY_COLORS[o.timer.category] || '#64748b';
      return '<div class="session-item">' +
        '<div class="session-color" style="background:' + color + '"></div>' +
        '<div class="session-info">' +
          '<div class="session-name">' + escHtml(o.timer.name) + '</div>' +
          '<div class="session-category">' + escHtml(o.timer.category || '—') + '</div>' +
        '</div>' +
        '<div class="session-time">' + formatTimeShort(o.session.duration) + '</div>' +
        '<div class="session-date">' + formatDateTime(o.session.startTime) + '</div>' +
      '</div>';
    }).join('');
  }

  // ── CSV Export ─────────────────────────────────────────────
  function exportCSV() {
    var rows = [['Task', 'Category', 'Date', 'Start Time', 'End Time', 'Duration (min)']];
    state.timers.forEach(function (t) {
      if (t.isDeleted) return;
      t.sessions.forEach(function (s) {
        if (!s.endTime) return;
        rows.push([
          '"' + t.name.replace(/"/g, '""') + '"',
          '"' + (t.category || '').replace(/"/g, '""') + '"',
          formatDate(s.startTime),
          new Date(s.startTime).toLocaleTimeString(),
          new Date(s.endTime).toLocaleTimeString(),
          String(Math.round(s.duration / 60000)),
        ]);
      });
    });
    var csv = rows.map(function (r) { return r.join(','); }).join('\n');
    var blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    var url  = URL.createObjectURL(blob);
    var a    = document.createElement('a');
    a.href = url;
    a.download = 'prodomo_export_' + new Date().toISOString().slice(0, 10) + '.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('CSV exported successfully');
  }

  // ── Toast Notifications ────────────────────────────────────
  function showToast(message, type) {
    type = type || 'success';
    var iconMap = { success: ICONS.successToast, error: ICONS.errorToast, info: ICONS.infoToast };
    var toast = document.createElement('div');
    toast.className = 'toast ' + type;
    toast.innerHTML = (iconMap[type] || iconMap.info) + '<span>' + escHtml(message) + '</span>';
    dom.toastContainer.appendChild(toast);

    setTimeout(function () {
      toast.classList.add('removing');
      setTimeout(function () {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 300);
    }, 3000);
  }

  // ── Drag & Drop ────────────────────────────────────────────
  function handleDragStart(e) {
    var card = e.target.closest('.timer-card');
    if (!card) return;
    state.dragSourceId = card.getAttribute('data-id');
    card.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', state.dragSourceId);
  }

  function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    var card = e.target.closest('.timer-card');
    // Remove drag-over from all
    dom.timerGrid.querySelectorAll('.timer-card').forEach(function (c) { c.classList.remove('drag-over'); });
    if (card && card.getAttribute('data-id') !== state.dragSourceId) {
      card.classList.add('drag-over');
    }
  }

  function handleDrop(e) {
    e.preventDefault();
    var card = e.target.closest('.timer-card');
    if (!card) return;
    var targetId = card.getAttribute('data-id');
    if (!state.dragSourceId || state.dragSourceId === targetId) return;

    var srcIdx = state.timers.findIndex(function (t) { return t.id === state.dragSourceId; });
    var tgtIdx = state.timers.findIndex(function (t) { return t.id === targetId; });
    if (srcIdx === -1 || tgtIdx === -1) return;

    var item = state.timers.splice(srcIdx, 1)[0];
    state.timers.splice(tgtIdx, 0, item);
    saveTimers();
    renderTimers();
  }

  function handleDragEnd() {
    state.dragSourceId = null;
    dom.timerGrid.querySelectorAll('.timer-card').forEach(function (c) {
      c.classList.remove('dragging', 'drag-over');
    });
  }

  // ── Display Update Loop ────────────────────────────────────
  var lastTick = 0;

  function tick(timestamp) {
    if (timestamp - lastTick >= 100) {
      lastTick = timestamp;
      state.timers.forEach(function (timer) {
        if (timer.isDeleted) return;
        if (timer.status !== 'running') return;
        var card = dom.timerGrid.querySelector('.timer-card[data-id="' + timer.id + '"]');
        if (!card) return;
        var el = card.querySelector('.elapsed-time');
        if (el) el.textContent = formatTime(getElapsedTime(timer));
      });
    }
    requestAnimationFrame(tick);
  }

  // ── Event Listeners ────────────────────────────────────────
  function bindEvents() {
    // Theme
    dom.themeToggle.addEventListener('click', toggleTheme);

    // Navigation
    dom.navBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchView(btn.getAttribute('data-view'));
      });
    });

    // Header Logo Click -> Home page ('timers' view)
    var headerLogo = document.querySelector('.header-left');
    if (headerLogo) {
      headerLogo.addEventListener('click', function () {
        switchView('timers');
      });
    }

    // FAB
    if (dom.fabBtn) {
      dom.fabBtn.addEventListener('click', function () { openTimerModal(); });
    }

    // Modal close
    dom.modalClose.addEventListener('click', closeTimerModal);
    dom.modalCancel.addEventListener('click', closeTimerModal);
    dom.timerModal.addEventListener('click', function (e) {
      if (e.target === dom.timerModal) closeTimerModal();
    });

    // Color picker delegation & category sync
    dom.taskCategory.addEventListener('change', function () {
      if (!state.isCustomColorPicked) {
        var cat = dom.taskCategory.value;
        var catColor = CATEGORY_COLORS[cat] || COLOR_PALETTE[0];
        selectColor(catColor);
      }
    });

    dom.colorPicker.addEventListener('click', function (e) {
      var swatch = e.target.closest('.color-swatch');
      if (swatch) {
        state.isCustomColorPicked = true;
        selectColor(swatch.getAttribute('data-color'));
      }
    });

    // Timer form submission
    dom.timerForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = dom.taskName.value.trim();
      if (!name) return;
      var data = {
        name: name,
        category: dom.taskCategory.value,
        color: state.selectedColor,
        notes: dom.taskNotes.value,
      };
      if (state.editingTimerId) {
        updateTimer(state.editingTimerId, data);
        showToast('Timer updated');
      } else {
        createTimer(data);
        showToast('Timer created');
      }
      closeTimerModal();
      renderTimers();
    });

    // Delete modal
    dom.deleteCancelBtn.addEventListener('click', closeDeleteModal);
    dom.deleteModal.addEventListener('click', function (e) {
      if (e.target === dom.deleteModal) closeDeleteModal();
    });
    dom.deleteConfirmBtn.addEventListener('click', function () {
      if (state.deletingTimerId) {
        deleteTimer(state.deletingTimerId);
        closeDeleteModal();
        renderTimers();
        showToast('Timer moved to Trash', 'info');
      }
    });

    // Timer grid delegation
    dom.timerGrid.addEventListener('click', function (e) {
      var card = e.target.closest('.timer-card');
      if (!card) return;
      var id = card.getAttribute('data-id');

      // Dropdown toggle
      var menuBtn = e.target.closest('.card-menu-btn');
      if (menuBtn) {
        e.stopPropagation();
        closeAllDropdowns();
        var dd = card.querySelector('.card-dropdown');
        if (dd) dd.classList.toggle('open');
        return;
      }

      // Dropdown items
      var dropItem = e.target.closest('.dropdown-item');
      if (dropItem) {
        var action = dropItem.getAttribute('data-action');
        closeAllDropdowns();
        switch (action) {
          case 'edit':
            openTimerModal(id);
            break;
          case 'pin':
            togglePin(id);
            renderTimers();
            break;
          case 'duplicate':
            duplicateTimer(id);
            renderTimers();
            showToast('Timer duplicated');
            break;
          case 'delete':
            openDeleteModal(id);
            break;
        }
        return;
      }

      // Timer action buttons
      var actionBtn = e.target.closest('.timer-btn');
      if (actionBtn) {
        var timerAction = actionBtn.getAttribute('data-action');
        switch (timerAction) {
          case 'start':
            startTimer(id);
            updateTimerCard(id);
            break;
          case 'pause':
            pauseTimer(id);
            updateTimerCard(id);
            break;
          case 'reset':
            resetTimer(id);
            updateTimerCard(id);
            break;
        }
        return;
      }
    });

    // Close dropdowns on outside click
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.card-menu')) {
        closeAllDropdowns();
      }
    });

    // Search (debounced)
    dom.searchInput.addEventListener('input', debounce(function () {
      renderTimers();
    }, 300));

    // Category filter
    dom.categoryFilter.addEventListener('change', function () { renderTimers(); });

    // Sort
    dom.sortSelect.addEventListener('change', function () { renderTimers(); });

    // Dashboard tabs
    dom.dashboardTabs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        dom.dashboardTabs.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        state.activePeriod = btn.getAttribute('data-period');
        refreshDashboard();
      });
    });

    // Time Distribution chart toggle (By Category / By Timer)
    var distTogglePill = document.getElementById('distTogglePill');
    if (distTogglePill) {
      distTogglePill.addEventListener('click', function (e) {
        var btn = e.target.closest('.toggle-pill-btn');
        if (!btn) return;
        var mode = btn.getAttribute('data-mode');
        if (state.distributionMode === mode) return;
        state.distributionMode = mode;

        var btns = distTogglePill.querySelectorAll('.toggle-pill-btn');
        btns.forEach(function (b) {
          b.classList.toggle('active', b.getAttribute('data-mode') === mode);
        });

        updateDistributionChart();
      });
    }

    // Export
    dom.exportBtn.addEventListener('click', exportCSV);

    // Drag & drop
    dom.timerGrid.addEventListener('dragstart', handleDragStart);
    dom.timerGrid.addEventListener('dragover', handleDragOver);
    dom.timerGrid.addEventListener('drop', handleDrop);
    dom.timerGrid.addEventListener('dragend', handleDragEnd);

    // Keyboard shortcuts
    document.addEventListener('keydown', handleKeyboard);

    // Settings & Trash events
    dom.openTrashBtn.addEventListener('click', openTrashModal);
    dom.trashModalClose.addEventListener('click', closeTrashModal);
    dom.trashModal.addEventListener('click', function (e) {
      if (e.target === dom.trashModal) closeTrashModal();
    });

    dom.trashList.addEventListener('click', function (e) {
      var trashItem = e.target.closest('.trash-item');
      if (!trashItem) return;
      var id = trashItem.getAttribute('data-id');
      if (e.target.classList.contains('restore-trash-btn')) {
        restoreTimer(id);
      } else if (e.target.classList.contains('hard-delete-btn')) {
        hardDeleteTimer(id);
      }
    });

    // Reset Preferences
    dom.resetPrefBtn.addEventListener('click', openResetPrefModal);
    dom.resetPrefCancelBtn.addEventListener('click', closeResetPrefModal);
    dom.resetPrefConfirmBtn.addEventListener('click', resetAppPreferences);
    dom.resetPrefModal.addEventListener('click', function (e) {
      if (e.target === dom.resetPrefModal) closeResetPrefModal();
    });

    // UI Version Toggling
    if (dom.rollbackToLegacyBtn) {
      dom.rollbackToLegacyBtn.addEventListener('click', function() {
        localStorage.setItem('prodomo_ui_version', 'legacy');
        window.location.reload();
      });
    }
    if (dom.activateNewDesignBtn) {
      dom.activateNewDesignBtn.addEventListener('click', function() {
        localStorage.setItem('prodomo_ui_version', 'redesign');
        window.location.reload();
      });
    }

    // Reset All Data
    dom.resetAllDataBtn.addEventListener('click', openResetAllModal);
    dom.resetAllCancelBtn.addEventListener('click', closeResetAllModal);
    dom.resetAllConfirmBtn.addEventListener('click', resetAllData);
    dom.resetAllModal.addEventListener('click', function (e) {
      if (e.target === dom.resetAllModal) closeResetAllModal();
    });

    dom.resetConfirmText.addEventListener('input', function () {
      var val = dom.resetConfirmText.value.trim();
      dom.resetAllConfirmBtn.disabled = (val !== 'RESET ALL');
    });

    // Google Authentication
    dom.googleSignInBtn.addEventListener('click', openGoogleAuthModal);
    dom.googleAuthCancelBtn.addEventListener('click', closeGoogleAuthModal);
    dom.googleAuthSubmitBtn.addEventListener('click', handleGoogleSignIn);
    dom.googleAuthModal.addEventListener('click', function (e) {
      if (e.target === dom.googleAuthModal) closeGoogleAuthModal();
    });

    dom.googleDisconnectBtn.addEventListener('click', handleGoogleDisconnect);
    dom.googleSyncBtn.addEventListener('click', handleGoogleSync);
    dom.googleRestoreBtn.addEventListener('click', handleGoogleRestore);
  }

  function closeAllDropdowns() {
    document.querySelectorAll('.card-dropdown.open').forEach(function (d) {
      d.classList.remove('open');
    });
  }

  function handleKeyboard(e) {
    var tag = (document.activeElement || {}).tagName;
    var isInput = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
    var modalOpen = dom.timerModal.classList.contains('open') || dom.deleteModal.classList.contains('open') ||
                    dom.trashModal.classList.contains('open') || dom.resetPrefModal.classList.contains('open') ||
                    dom.resetAllModal.classList.contains('open') || dom.googleAuthModal.classList.contains('open');

    // Escape always closes modals
    if (e.key === 'Escape') {
      if (dom.timerModal.classList.contains('open')) { closeTimerModal(); e.preventDefault(); return; }
      if (dom.deleteModal.classList.contains('open')) { closeDeleteModal(); e.preventDefault(); return; }
      if (dom.trashModal.classList.contains('open')) { closeTrashModal(); e.preventDefault(); return; }
      if (dom.resetPrefModal.classList.contains('open')) { closeResetPrefModal(); e.preventDefault(); return; }
      if (dom.resetAllModal.classList.contains('open')) { closeResetAllModal(); e.preventDefault(); return; }
      if (dom.googleAuthModal.classList.contains('open')) { closeGoogleAuthModal(); e.preventDefault(); return; }
      closeAllDropdowns();
      return;
    }

    // Shortcuts only when not in input / no modal
    if (isInput || modalOpen) return;

    switch (e.key.toLowerCase()) {
      case 'n':
        e.preventDefault();
        openTimerModal();
        break;
      case 'd':
        e.preventDefault();
        switchView('dashboard');
        break;
      case 't':
        e.preventDefault();
        switchView('timers');
        break;
      case 's':
        e.preventDefault();
        switchView('settings');
        break;
      case '?':
        e.preventDefault();
        showToast('Shortcuts: N=New · T=Timers · D=Dashboard · S=Settings · 1-9=Toggle timer · Esc=Close', 'info');
        break;
      default:
        // 1-9 toggle nth visible timer
        var num = parseInt(e.key, 10);
        if (num >= 1 && num <= 9) {
          var cards = dom.timerGrid.querySelectorAll('.timer-card');
          if (num <= cards.length) {
            var id = cards[num - 1].getAttribute('data-id');
            var timer = state.timers.find(function (t) { return t.id === id; });
            if (timer) {
              if (timer.status === 'running') {
                pauseTimer(id);
              } else {
                startTimer(id);
              }
              updateTimerCard(id);
            }
          }
        }
        break;
    }
  }

  // ── Trash & Purge ──────────────────────────────────────────
  function purgeExpiredTrash() {
    var now = Date.now();
    var retentionPeriod = 30 * 24 * 60 * 60 * 1000; // 30 days
    var initialLength = state.timers.length;

    state.timers = state.timers.filter(function (t) {
      if (t.isDeleted && t.deletedAt) {
        return (now - t.deletedAt) < retentionPeriod;
      }
      return true;
    });

    if (state.timers.length !== initialLength) {
      saveTimers();
    }
  }

  function restoreTimer(id) {
    var timer = state.timers.find(function (t) { return t.id === id; });
    if (!timer) return;
    timer.isDeleted = false;
    delete timer.deletedAt;
    saveTimers();
    renderTimers();
    renderTrashList();
    showToast('Timer restored successfully');
  }

  function hardDeleteTimer(id) {
    state.timers = state.timers.filter(function (t) { return t.id !== id; });
    saveTimers();
    renderTrashList();
    renderTimers();
    showToast('Timer permanently deleted');
  }

  function renderTrashList() {
    var trashed = state.timers.filter(function (t) { return t.isDeleted; });

    if (trashed.length === 0) {
      dom.trashEmptyState.classList.remove('hidden');
      dom.trashList.classList.add('hidden');
      dom.trashList.innerHTML = '';
      return;
    }

    dom.trashEmptyState.classList.add('hidden');
    dom.trashList.classList.remove('hidden');

    var now = Date.now();
    dom.trashList.innerHTML = trashed.map(function (timer) {
      var daysPassed = (now - timer.deletedAt) / 86400000;
      var daysLeft = Math.max(0, 30 - Math.floor(daysPassed));

      var badgeClass = daysLeft <= 3 ? 'urgent' : 'normal';
      var badgeText = daysLeft === 1 ? '1 day left' : daysLeft + ' days left';
      if (daysLeft === 0) badgeText = 'Last day';

      var catColor = timer.color || CATEGORY_COLORS[timer.category] || '#64748b';
      var catRgb = hexToRgb(catColor);
      var categoryTag = timer.category
        ? '<span class="card-category" style="background:rgba(' + catRgb + ',0.1);color:' + catColor + '; margin-left: 8px; font-size: 0.75rem; padding: 2px 8px; border-radius: 99px;">' + escHtml(timer.category) + '</span>'
        : '';

      return '<div class="trash-item" data-id="' + timer.id + '">' +
        '<div class="trash-item-info">' +
          '<div class="trash-item-name">' + escHtml(timer.name) + categoryTag + '</div>' +
          '<div class="trash-item-meta">' +
            '<span>Deleted on ' + formatDate(timer.deletedAt) + '</span>' +
            '<span class="trash-days-left ' + badgeClass + '">' + badgeText + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="trash-item-actions">' +
          '<button class="btn btn-ghost btn-sm restore-trash-btn" style="padding: 6px 12px; font-size: 0.8rem;">Restore</button>' +
          '<button class="btn btn-ghost danger btn-sm hard-delete-btn" style="padding: 6px 12px; font-size: 0.8rem;">Delete permanently</button>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  function openTrashModal() {
    renderTrashList();
    dom.trashModal.classList.add('open');
  }

  function closeTrashModal() {
    dom.trashModal.classList.remove('open');
  }

  // ── Resets ──────────────────────────────────────────────────
  function openResetPrefModal() {
    dom.resetPrefModal.classList.add('open');
  }

  function closeResetPrefModal() {
    dom.resetPrefModal.classList.remove('open');
  }

  function resetAppPreferences() {
    applyTheme('light');
    if (dom.searchInput) dom.searchInput.value = '';
    if (dom.categoryFilter) dom.categoryFilter.value = 'all';
    if (dom.sortSelect) dom.sortSelect.value = 'newest';

    switchView('timers');

    state.activePeriod = 'daily';
    dom.dashboardTabs.forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-period') === 'daily');
    });

    renderTimers();
    closeResetPrefModal();
    showToast('Preferences reset to default');
  }

  function openResetAllModal() {
    dom.resetConfirmText.value = '';
    dom.resetAllConfirmBtn.disabled = true;
    dom.resetAllModal.classList.add('open');
  }

  function closeResetAllModal() {
    dom.resetAllModal.classList.remove('open');
  }

  function resetAllData() {
    state.timers = [];
    saveTimers();
    if (dom.searchInput) dom.searchInput.value = '';
    if (dom.categoryFilter) dom.categoryFilter.value = 'all';
    if (dom.sortSelect) dom.sortSelect.value = 'newest';

    renderTimers();
    closeResetAllModal();
    showToast('All timer and dashboard data has been reset', 'error');
  }

  // ── Google Authentication & Sync ───────────────────────────
  function loadUserAccount() {
    try {
      var rawUser = localStorage.getItem(LS_USER);
      if (rawUser) {
        state.userAccount = JSON.parse(rawUser);
      } else {
        state.userAccount = null;
      }
    } catch (_) {
      state.userAccount = null;
    }
  }

  function updateGoogleAuthUI() {
    if (state.userAccount) {
      dom.googleSignedOut.classList.add('hidden');
      dom.googleSignedIn.classList.remove('hidden');
      dom.userAvatar.textContent = state.userAccount.avatar || state.userAccount.email.charAt(0).toUpperCase();
      dom.userName.textContent = state.userAccount.name;
      dom.userEmail.textContent = state.userAccount.email;

      var lastSync = localStorage.getItem(LS_SYNC_TIME);
      if (lastSync) {
        dom.syncStatus.textContent = 'Last synced: ' + formatDateTime(parseInt(lastSync, 10));
      } else {
        dom.syncStatus.textContent = 'Not synced yet';
      }
    } else {
      dom.googleSignedOut.classList.remove('hidden');
      dom.googleSignedIn.classList.add('hidden');
    }
  }

  // Google OAuth configuration placeholder
  // In a production environment, configure GIS as follows:
  // google.accounts.id.initialize({
  //   client_id: "YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com",
  //   callback: handleCredentialResponse
  // });
  // google.accounts.id.renderButton(
  //   document.getElementById("googleSignInBtn"),
  //   { theme: "outline", size: "large" }
  // );
  // For sandbox execution, we provide a functional popup dialog.

  function openGoogleAuthModal() {
    dom.googleEmailInput.value = 'user@gmail.com';
    dom.googleNameInput.value = 'Alex Productivity';
    dom.googleAuthModal.classList.add('open');
  }

  function closeGoogleAuthModal() {
    dom.googleAuthModal.classList.remove('open');
  }

  function handleGoogleSignIn() {
    var email = dom.googleEmailInput.value.trim();
    var name = dom.googleNameInput.value.trim();
    if (!email || !name) return;

    state.userAccount = {
      email: email,
      name: name,
      avatar: email.charAt(0).toUpperCase()
    };

    try {
      localStorage.setItem(LS_USER, JSON.stringify(state.userAccount));
    } catch (_) {}

    closeGoogleAuthModal();
    updateGoogleAuthUI();
    showToast('Signed in successfully as ' + name);
  }

  function handleGoogleDisconnect() {
    state.userAccount = null;
    try {
      localStorage.removeItem(LS_USER);
      localStorage.removeItem(LS_SYNC_TIME);
    } catch (_) {}

    updateGoogleAuthUI();
    showToast('Disconnected Google account', 'info');
  }

  function handleGoogleSync() {
    if (!state.userAccount) return;

    var btn = dom.googleSyncBtn;
    var originalHtml = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner" style="display:inline-block;animation:spin 1s linear infinite;margin-right:8px;">⏳</span>Syncing...';

    setTimeout(function () {
      try {
        var cloudBackups = JSON.parse(localStorage.getItem(LS_CLOUD_BACKUPS) || '{}');
        cloudBackups[state.userAccount.email] = JSON.stringify(state.timers);
        localStorage.setItem(LS_CLOUD_BACKUPS, JSON.stringify(cloudBackups));

        var now = Date.now();
        localStorage.setItem(LS_SYNC_TIME, String(now));
      } catch (_) {}

      btn.disabled = false;
      btn.innerHTML = originalHtml;
      updateGoogleAuthUI();
      showToast('Data synced to Google account successfully');
    }, 1000);
  }

  function handleGoogleRestore() {
    if (!state.userAccount) return;

    var btn = dom.googleRestoreBtn;
    var originalHtml = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner" style="display:inline-block;animation:spin 1s linear infinite;margin-right:8px;">⏳</span>Restoring...';

    setTimeout(function () {
      btn.disabled = false;
      btn.innerHTML = originalHtml;

      try {
        var cloudBackups = JSON.parse(localStorage.getItem(LS_CLOUD_BACKUPS) || '{}');
        var backup = cloudBackups[state.userAccount.email];
        if (backup) {
          state.timers = JSON.parse(backup);
          saveTimers();
          renderTimers();
          showToast('Data successfully restored from cloud');
        } else {
          showToast('No saved data found for this account', 'info');
        }
      } catch (_) {
        showToast('Error restoring data', 'error');
      }
    }, 1000);
  }

  // ── Initialisation ─────────────────────────────────────────
  function init() {
    cacheDom();

    // Theme
    var theme = loadTheme();
    applyTheme(theme);

    // Timers
    loadTimers();

    // Account state
    loadUserAccount();
    updateGoogleAuthUI();

    // Color picker
    renderColorPicker();

    // Bind events
    bindEvents();

    // Initial render
    populateCategoryFilter();
    renderTimers();

    // Start display loop
    requestAnimationFrame(tick);
  }

  // Boot
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
