
// Helper: Bỏ dấu tiếng Việt phục vụ tìm kiếm thông minh & không phân biệt dấu
function removeVietnameseTones(str) {
  if (!str) return '';
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd').replace(/Đ/g, 'D')
    .toLowerCase()
    .trim();
}

// Application Logic cho CookBook - Vào Bếp Cùng Chuyên Gia

// State Management
let allRecipes = [];
let currentMainTab = 'home';

// Home Filters & Pagination (1,500 recipes)
let homeCurrentCategory = 'all';
let homeTimeFilter = 'all';
let homeDiffFilter = 'all';
let homeSortFilter = 'default';
let homeCurrentPage = 1;
const HOME_ITEMS_PER_PAGE = 12;

// Search results are a separate page, independent of home/catalog filters.
let searchQuery = '';
let searchCurrentPage = 1;
let searchDebounceTimer = null;
const SEARCH_ITEMS_PER_PAGE = 12;
const MAIN_TABS = ['home', 'categories', 'devices', 'tips', 'profile', 'regions', 'account', 'search'];

// Catalog Filters & Pagination
let currentCategory = 'all';
let catalogTimeFilter = 'all';
let catalogDiffFilter = 'all';
let catalogCurrentPage = 1;
const CATALOG_ITEMS_PER_PAGE = 12;

// Device Filter & Pagination
let currentDevice = 'all';
let devicesCurrentPage = 1;
const DEVICES_ITEMS_PER_PAGE = 12;

// Smart Fridge Selected Ingredients Set
let selectedFridgeItems = new Set();

// Profile Subtab
let currentTipCategory = 'all';
let tipSearchQuery = '';
let profileActiveSubtab = 'fav'; // 'fav' | 'my'

// Active Recipe Modal State
let activeRecipe = null;
let currentServings = 4;
let checkedIngredients = new Set();
let userSelectedStar = 5;

// Cooking Mode State
let currentCookingRecipe = null;
let currentCookingStepIndex = 0;
let currentCookingServings = 4;
let cookingTimerInterval = null;
let cookingTimerRemainingMs = 0;
let cookingTimerDeadline = null;
let isCookingTimerRunning = false;

// Web Audio API Context for Chimes
let audioCtx = null;

// Unlock audio during the user's Start click, especially on iOS/iPadOS.
function prepareTimerAudio() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === 'suspended') {
      return audioCtx.resume().then(() => audioCtx).catch(() => null);
    }
    return Promise.resolve(audioCtx);
  } catch (err) {
    console.warn("Web Audio setup error:", err);
    return null;
  }
}

function playTimerChime() {
  const ready = prepareTimerAudio();
  if (!ready) return;
  ready.then(ctx => {
    if (!ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const notes = [1046.50, 1318.51, 1567.98, 2093.00];
    notes.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = now + index * 0.14;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.3, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.6);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.7);
    });
  }).catch(err => console.warn("Web Audio chime alert error:", err));
}

// Storage Helpers
function getFavorites() {
  if (authUser) return [...(serverAccountData.favorites || [])];
  try {
    const data = localStorage.getItem(accountKey('cookbook_favorites'));
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
}

function saveFavorites(favs) {
  localStorage.setItem(accountKey('cookbook_favorites'), JSON.stringify(favs));
  updateFavoritesCount();
}

function isFavorite(id) {
  return getFavorites().includes(id);
}

async function toggleFavorite(id, e) {
  if (e) e.stopPropagation();
  const favorite = !getFavorites().includes(id);
  try {
    if (authUser) await accountMutation('favorites', {recipeId:id,favorite});
    else {
      const favs=getFavorites();
      saveFavorites(favorite ? [...favs,id] : favs.filter(item=>item!==id));
    }
    showToast(favorite ? "Đã lưu vào sổ tay yêu thích ❤️" : "Đã bỏ khỏi danh sách yêu thích",favorite?'success':'info');
    refreshActiveView();updateModalFavButton();
  } catch(err){showToast(err.message,'error');}
}

function updateFavoritesCount() {
  const count = getFavorites().length;
  const navBadge = document.getElementById('nav-fav-badge');
  const profileFavCount = document.getElementById('profile-fav-count');
  if (navBadge) navBadge.textContent = count;
  if (profileFavCount) profileFavCount.textContent = count;
}

function getCustomRecipes() {
  if (authUser) return [...(serverAccountData.customRecipes || [])];
  try {
    const data = localStorage.getItem(accountKey('cookbook_custom_recipes'));
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
}

async function saveCustomRecipe(recipe) {
  if (authUser) { await accountMutation('custom-recipes', {recipe}); return; }
  const custom = getCustomRecipes();
  custom.unshift(recipe);
  localStorage.setItem(accountKey('cookbook_custom_recipes'), JSON.stringify(custom));
  updateCustomCount();
}

function updateCustomCount() {
  const count = getCustomRecipes().length;
  const myCount = document.getElementById('profile-my-count');
  if (myCount) myCount.textContent = count;
}

function getLocalReviews(recipeId) {
  if (authUser) return [...(serverAccountData.reviews?.[recipeId] || [])];
  try {
    const data = localStorage.getItem('cookbook_reviews_' + recipeId);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
}

async function saveLocalReview(recipeId, review) {
  if (authUser) { await accountMutation('reviews', {recipeId,rating:review.rating,text:review.text}); return; }
  const reviews = getLocalReviews(recipeId);
  reviews.unshift(review);
  localStorage.setItem('cookbook_reviews_' + recipeId, JSON.stringify(reviews));
}

// App Initialization
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initBackgroundMotion();
  initRecipesData();
  setupEventListeners();
  restoreCookbookRoute();
  updateFavoritesCount();
  updateCustomCount();
  window.lucide?.createIcons();
});

function initTheme() {
  const savedTheme = localStorage.getItem('cookbook_theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    document.documentElement.classList.add('dark');
    document.documentElement.classList.remove('light');
  } else {
    document.documentElement.classList.remove('dark');
    document.documentElement.classList.add('light');
  }
}

function toggleTheme() {
  const isDark = document.documentElement.classList.contains('dark');
  if (isDark) {
    document.documentElement.classList.remove('dark');
    document.documentElement.classList.add('light');
    localStorage.setItem('cookbook_theme', 'light');
  } else {
    document.documentElement.classList.add('dark');
    document.documentElement.classList.remove('light');
    localStorage.setItem('cookbook_theme', 'dark');
  }
  if (typeof syncAccountPreferences === 'function') syncAccountPreferences();
  if (typeof persistAccountPreference === 'function') persistAccountPreference({theme:document.documentElement.classList.contains('dark')?'dark':'light'});
  window.lucide?.createIcons();
}

// Keep decorative motion optional and remember the user's choice.
function applyBackgroundMotion(paused) {
  document.documentElement.classList.toggle('background-motion-paused', paused);
  const button = document.getElementById('background-motion-toggle');
  if (!button) return;
  const motionSetting = document.getElementById('account-motion-enabled');
  if (motionSetting) motionSetting.checked = !paused;
  button.setAttribute('aria-pressed', String(paused));
  button.title = paused ? 'Bật chuyển động nền' : 'Tạm dừng chuyển động nền';
  button.innerHTML = `<i data-lucide="${paused ? 'play' : 'pause'}" class="w-3.5 h-3.5" aria-hidden="true"></i> <span>${paused ? 'Nền tĩnh' : 'Nền động'}</span>`;
  window.lucide?.createIcons();
}

function initBackgroundMotion() {
  let paused = false;
  try { paused = localStorage.getItem('cookbook_background_motion_paused') === 'true'; } catch {}
  applyBackgroundMotion(paused);
}

function toggleBackgroundMotion() {
  const paused = !document.documentElement.classList.contains('background-motion-paused');
  applyBackgroundMotion(paused);
  try { localStorage.setItem('cookbook_background_motion_paused', String(paused)); } catch {}
  if (typeof persistAccountPreference === 'function') persistAccountPreference({motionPaused:paused});
}

function initRecipesData() {
  const custom = getCustomRecipes();
  allRecipes = [...custom, ...initialRecipes];
  const countAll = document.getElementById('cat-count-all');
  if (countAll) countAll.textContent = allRecipes.length.toLocaleString('vi-VN');
  const homeCountAll = document.getElementById('home-count-all');
  if (homeCountAll) homeCountAll.textContent = allRecipes.length.toLocaleString('vi-VN');
  const homeBadge = document.getElementById('home-recipe-badge');
  if (homeBadge) homeBadge.textContent = `${allRecipes.length.toLocaleString('vi-VN')} món ăn`;
  for (const id of ['home-intro-count','home-total-caption','footer-recipe-count']) {
    const node = document.getElementById(id);
    if (node) node.textContent = allRecipes.length.toLocaleString('vi-VN');
  }
}

// Main Tab Navigation Switcher - CHUYỂN KHUNG CHUẨN XÁC, KHÔNG TRÙNG NÚT CAM
function switchMainTab(tabName, { fromHistory = false } = {}) {
  if (!MAIN_TABS.includes(tabName)) tabName = 'home';
  clearTimeout(searchDebounceTimer);

  if (tabName !== 'search') {
    // Navigating from search removes its URL parameters, preserving Back/Forward.
    if (!fromHistory) {
      const url = new URL(window.location.href);
      const wasSearch = url.searchParams.has('q');
      url.searchParams.delete('q');
      url.searchParams.delete('search-page');
      const state = { ...window.history.state, cookbookTab: tabName };
      updateCookbookHistory(wasSearch ? 'pushState' : 'replaceState', state, url.href);
    }
    setSearchInput('');
    searchQuery = '';
    searchCurrentPage = 1;
  }
  currentMainTab = tabName;
  document.body.dataset.cookbookView = tabName;

  // Account screens (login, signup, settings and cooking history) are a
  // separate workspace. Keep the shared search DOM mounted for recipe views,
  // but do not show or focus it on the account page.
  const accountView = tabName === 'account';
  const searchRow = document.getElementById('global-search-row');
  if (searchRow) searchRow.hidden = accountView;
  const accountNav = document.getElementById('account-nav');
  if (accountNav) {
    if (accountView) accountNav.setAttribute('aria-current', 'page');
    else accountNav.removeAttribute('aria-current');
  }

  MAIN_TABS.forEach(t => {
    const section = document.getElementById(`tab-${t}`);
    if (section) {
      if (t === tabName) {
        section.classList.remove('hidden');
      } else {
        section.classList.add('hidden');
      }
    }
  });

  // Update Header Nav Buttons - Đảm bảo CHỈ tab được bấm mới có nền cam, tab khác trở về viền xám trong suốt!
  document.querySelectorAll('.main-tab-btn').forEach(btn => {
    const isTarget = btn.dataset.tab === tabName;
    if (isTarget) {
      btn.className = 'main-tab-btn active px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 text-white bg-orange-600 shadow-sm shadow-orange-600/30 whitespace-nowrap flex-shrink-0';
    } else {
      btn.className = 'main-tab-btn px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 text-slate-600 dark:text-slate-300 hover:text-orange-600 hover:bg-slate-200/50 dark:hover:bg-slate-700/50 whitespace-nowrap flex-shrink-0';
    }
  });

  // Update Mobile Nav Buttons
  document.querySelectorAll('.mobile-tab-btn').forEach(btn => {
    const isTarget = btn.dataset.tab === tabName;
    if (isTarget) {
      btn.className = 'mobile-tab-btn active flex flex-col items-center gap-1 text-orange-600';
    } else {
      btn.className = 'mobile-tab-btn flex flex-col items-center gap-1 text-slate-500 hover:text-orange-600';
    }
  });

  // Render content according to tab
  if (tabName === 'home') renderHomeView();
  else if (tabName === 'categories') renderCatalogView();
  else if (tabName === 'devices') renderDevicesView();
  else if (tabName === 'tips') renderTipsView();
  else if (tabName === 'regions') renderRegions();
  else if (tabName === 'account') renderAccount();
  else if (tabName === 'profile') renderProfileView();
  else if (tabName === 'search') renderSearchView();

  window.scrollTo({ top: 0, behavior: tabName === 'search' ? 'auto' : 'smooth' });
  window.lucide?.createIcons();
}

function refreshActiveView() {
  if (currentMainTab === 'home') renderHomeView();
  else if (currentMainTab === 'categories') renderCatalogView();
  else if (currentMainTab === 'devices') renderDevicesView();
  else if (currentMainTab === 'tips') renderTipsView();
  else if (currentMainTab === 'regions') renderRegions();
  else if (currentMainTab === 'profile') renderProfileView();
  else if (currentMainTab === 'search') renderSearchView();
}

// Chuyển trang & Lọc trên Trang Chủ (Home)
function setHomeCategory(cat) {
  homeCurrentCategory = cat;
  homeCurrentPage = 1;

  document.querySelectorAll('.home-cat-pill').forEach(btn => {
    if (btn.dataset.cat === cat) {
      btn.className = 'home-cat-pill active px-4 py-2 rounded-xl text-xs font-bold transition-all bg-orange-600 text-white shadow-sm shadow-orange-600/30 whitespace-nowrap';
    } else {
      btn.className = 'home-cat-pill px-4 py-2 rounded-xl text-xs font-bold transition-all bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-orange-50 border border-slate-200 dark:border-slate-700 whitespace-nowrap';
    }
  });

  renderHomeView();
}

function filterHomeQuickCategory(cat) {
  setHomeCategory(cat);
  const el = document.getElementById('home-recipes-section');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function onHomeTimeFilterChange(val) {
  homeTimeFilter = val;
  homeCurrentPage = 1;
  renderHomeView();
}

function onHomeDiffFilterChange(val) {
  homeDiffFilter = val;
  homeCurrentPage = 1;
  renderHomeView();
}

function onHomeSortFilterChange(val) {
  homeSortFilter = val;
  homeCurrentPage = 1;
  renderHomeView();
}

function changeHomePage(page) {
  homeCurrentPage = page;
  renderHomeView();
  const el = document.getElementById('home-recipes-section');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function changeCatalogPage(page) {
  catalogCurrentPage = page;
  renderCatalogView();
  const el = document.getElementById('tab-categories');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function changeDevicesPage(page) {
  devicesCurrentPage = page;
  renderDevicesView();
  const el = document.getElementById('tab-devices');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function filterByQuickCategory(cat) {
  currentCategory = cat;
  catalogCurrentPage = 1;
  switchMainTab('categories');

  document.querySelectorAll('.cat-pill').forEach(b => {
    if (b.dataset.cat === cat) {
      b.className = 'cat-pill active px-4 py-2 rounded-xl text-xs font-bold transition-all bg-orange-600 text-white shadow-sm shadow-orange-600/30 whitespace-nowrap';
    } else {
      b.className = 'cat-pill px-4 py-2 rounded-xl text-xs font-bold transition-all bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-orange-50 border border-slate-200 dark:border-slate-700 whitespace-nowrap';
    }
  });
  renderCatalogView();
}

// Setup Event Listeners
function setupEventListeners() {
  document.getElementById('theme-toggle-btn').addEventListener('click', toggleTheme);
  document.getElementById('background-motion-toggle')?.addEventListener('click', toggleBackgroundMotion);

  // One persistent form, shared by every tab. Live search keeps keyboard focus.
  const searchInput = document.getElementById('search-input');
  const clearSearchBtn = document.getElementById('clear-search-btn');
  const searchForm = document.getElementById('recipe-search-form');

  function scheduleLiveSearch() {
    clearSearchBtn.hidden = !searchInput.value;
    clearTimeout(searchDebounceTimer);
    if (searchInput.value.trim() || currentMainTab === 'search') {
      searchDebounceTimer = setTimeout(() => handleSearchSubmit({ live: true }), 300);
    }
  }
  searchInput.addEventListener('input', e => {
    clearTimeout(searchDebounceTimer);
    clearSearchBtn.hidden = !searchInput.value;
    if (!e.isComposing) scheduleLiveSearch();
  });
  searchInput.addEventListener('compositionstart', () => clearTimeout(searchDebounceTimer));
  searchInput.addEventListener('compositionend', scheduleLiveSearch);
  searchForm.addEventListener('submit', e => {
    e.preventDefault();
    handleSearchSubmit();
  });
  clearSearchBtn.addEventListener('click', () => {
    setSearchInput('');
    handleSearchSubmit({ live: true });
    searchInput.focus({ preventScroll: true });
  });
  document.querySelectorAll('.quick-tag').forEach(btn => btn.addEventListener('click', () => {
    setSearchInput(btn.textContent.trim());
    handleSearchSubmit();
  }));
  window.addEventListener('popstate', restoreCookbookRoute);

  // Category Pills in Tab 2
  document.querySelectorAll('.cat-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cat-pill').forEach(b => {
        b.className = 'cat-pill px-4 py-2 rounded-xl text-xs font-bold transition-all bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-orange-50 border border-slate-200 dark:border-slate-700 whitespace-nowrap';
      });
      btn.className = 'cat-pill active px-4 py-2 rounded-xl text-xs font-bold transition-all bg-orange-600 text-white shadow-sm shadow-orange-600/30 whitespace-nowrap';

      currentCategory = btn.dataset.cat;
      catalogCurrentPage = 1;
      renderCatalogView();
    });
  });

  // Category Time & Diff filters
  document.getElementById('cat-time-filter').addEventListener('change', (e) => {
    catalogTimeFilter = e.target.value;
    catalogCurrentPage = 1;
    renderCatalogView();
  });
  document.getElementById('cat-diff-filter').addEventListener('change', (e) => {
    catalogDiffFilter = e.target.value;
    catalogCurrentPage = 1;
    renderCatalogView();
  });

  // Dùng một listener cho các bộ lọc thiết bị được tạo động.
  const deviceTabs = document.getElementById('device-filter-tabs');
  if (deviceTabs) deviceTabs.addEventListener('click', e => {
    const btn = e.target.closest('button[data-device]');
    if (!btn || !deviceTabs.contains(btn)) return;
    currentDevice = btn.dataset.device;
    devicesCurrentPage = 1;
    renderDevicesView();
  });

  // Profile subtabs
  document.getElementById('profile-fav-tab-btn').addEventListener('click', () => {
    profileActiveSubtab = 'fav';
    document.getElementById('profile-fav-tab-btn').className = "px-4 py-2 rounded-xl text-xs font-bold transition-all bg-orange-600 text-white shadow-sm shadow-orange-600/30 flex items-center gap-1.5";
    document.getElementById('profile-my-tab-btn').className = "px-4 py-2 rounded-xl text-xs font-bold transition-all bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:text-orange-600 flex items-center gap-1.5";
    renderProfileView();
  });

  document.getElementById('profile-my-tab-btn').addEventListener('click', () => {
    profileActiveSubtab = 'my';
    document.getElementById('profile-my-tab-btn').className = "px-4 py-2 rounded-xl text-xs font-bold transition-all bg-orange-600 text-white shadow-sm shadow-orange-600/30 flex items-center gap-1.5";
    document.getElementById('profile-fav-tab-btn').className = "px-4 py-2 rounded-xl text-xs font-bold transition-all bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:text-orange-600 flex items-center gap-1.5";
    renderProfileView();
  });

  // Modal Closures
  document.getElementById('modal-close-btn').addEventListener('click', closeModal);
  document.getElementById('modal-bottom-close-btn').addEventListener('click', closeModal);
  document.getElementById('recipe-modal').addEventListener('click', (e) => {
    if (e.target.id === 'recipe-modal') closeModal();
  });

  // Modal Print & Share
  document.getElementById('modal-print-btn').addEventListener('click', () => window.print());
  document.getElementById('modal-share-btn').addEventListener('click', shareCurrentRecipe);

  // Modal Servings Scaler
  document.getElementById('serving-decrease').addEventListener('click', () => {
    if (currentServings > 1) {
      currentServings--;
      updateServingsAndCostDisplay();
    }
  });
  document.getElementById('serving-increase').addEventListener('click', () => {
    if (currentServings < 20) {
      currentServings++;
      updateServingsAndCostDisplay();
    }
  });

  // Checklist bulk buttons
  document.getElementById('check-all-ingredients-btn').addEventListener('click', () => {
    if (!activeRecipe) return;
    activeRecipe.ingredients.forEach((_, idx) => checkedIngredients.add(idx));
    renderModalIngredients();
  });
  document.getElementById('uncheck-all-ingredients-btn').addEventListener('click', () => {
    checkedIngredients.clear();
    renderModalIngredients();
  });
  document.getElementById('copy-grocery-btn').addEventListener('click', copyGroceryList);

  // Star rating picker
  document.querySelectorAll('#star-rating-picker .star-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      userSelectedStar = parseInt(btn.dataset.star);
      updateStarPickerUI(userSelectedStar);
    });
  });

  // Review Form Submit
  document.getElementById('add-review-form').addEventListener('submit', handleReviewSubmit);

  // Cooking Mode Trigger Buttons
  document.getElementById('modal-bottom-cook-btn').addEventListener('click', () => {
    if (activeRecipe) startCookingMode(activeRecipe);
  });
  document.getElementById('cm-exit-btn').addEventListener('click', exitCookingMode);
  document.getElementById('cm-prev-step-btn').addEventListener('click', () => changeCookingStep(-1));
  document.getElementById('cm-next-step-btn').addEventListener('click', () => changeCookingStep(1));
  document.getElementById('cm-timer-toggle-btn').addEventListener('click', toggleCookingTimer);
  document.getElementById('cm-timer-reset-btn').addEventListener('click', resetCookingTimer);
  // Recalculate immediately after the browser throttles a background tab.
  document.addEventListener('visibilitychange', syncCookingTimer);
  window.addEventListener('pageshow', syncCookingTimer);

  // Add Custom Recipe Modal
  const addModal = document.getElementById('add-recipe-modal');
  document.getElementById('open-add-modal-btn').addEventListener('click', () => addModal.classList.remove('hidden'));
  document.getElementById('add-modal-close-btn').addEventListener('click', () => addModal.classList.add('hidden'));
  document.getElementById('add-modal-cancel-btn').addEventListener('click', () => addModal.classList.add('hidden'));
  document.getElementById('add-recipe-form').addEventListener('submit', handleAddRecipeSubmit);

  // ESC shortcut
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      exitCookingMode();
      document.getElementById('add-recipe-modal').classList.add('hidden');
    }
  });
}

// Browsable search URLs work on static hosting without a separate server route.
function updateCookbookHistory(mode, state, url) {
  // The search view still works when a browser restricts history on file:// pages.
  try { window.history[mode](state, '', url); }
  catch (error) { console.warn('CookBook: URL history unavailable', error.name); }
}

function setSearchInput(value) {
  const input = document.getElementById('search-input');
  const clear = document.getElementById('clear-search-btn');
  if (input && input.value !== value) input.value = value;
  if (clear) clear.hidden = !value;
}

function writeSearchRoute(mode = 'replaceState') {
  const url = new URL(window.location.href);
  url.searchParams.set('q', searchQuery);
  if (searchCurrentPage > 1) url.searchParams.set('search-page', String(searchCurrentPage));
  else url.searchParams.delete('search-page');
  const state = { ...window.history.state, cookbookTab: 'search' };
  updateCookbookHistory(mode, state, url.href);
}

function restoreCookbookRoute() {
  clearTimeout(searchDebounceTimer);
  const url = new URL(window.location.href);
  if (url.searchParams.has('q')) {
    searchQuery = (url.searchParams.get('q') || '').trim();
    searchCurrentPage = Math.max(1, parseInt(url.searchParams.get('search-page'), 10) || 1);
    setSearchInput(searchQuery);
    switchMainTab('search', { fromHistory: true });
  } else {
    const tab = window.history.state?.cookbookTab;
    switchMainTab(MAIN_TABS.includes(tab) && tab !== 'search' ? tab : 'home', { fromHistory: true });
  }
}

function handleSearchSubmit({ live = false } = {}) {
  clearTimeout(searchDebounceTimer);
  const input = document.getElementById('search-input');
  const query = input.value.trim();
  const entering = currentMainTab !== 'search';
  if (!query && entering) return;

  const changed = query !== searchQuery;
  const previousPage = searchCurrentPage;
  if (entering) {
    // Remember the previous tab for the browser Back button.
    updateCookbookHistory('replaceState', { ...window.history.state, cookbookTab: currentMainTab }, window.location.href);
  }
  searchQuery = query;
  searchCurrentPage = 1;
  if (!live) setSearchInput(query);
  document.getElementById('clear-search-btn').hidden = !input.value;
  const mode = entering || (!live && (changed || previousPage !== 1)) ? 'pushState' : 'replaceState';
  writeSearchRoute(mode);
  if (entering) switchMainTab('search');
  else {
    renderSearchView();
    if (changed || previousPage !== 1) window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

function normalizedSearchText(value) {
  return removeVietnameseTones(String(value || '')).replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

function findSearchRecipes(query) {
  const phrase = normalizedSearchText(query);
  if (!phrase) return [];
  const tokens = phrase.split(/\s+/);
  return allRecipes.map((recipe, index) => {
    const title = normalizedSearchText(recipe.title);
    const ingredients = (recipe.ingredients || []).map(item => item.name || '').join(' ');
    const details = normalizedSearchText([recipe.description, recipe.categoryName, recipe.category, recipe.device,
      recipe.deviceName, recipe.region, recipe.cuisineName, ...(recipe.tags || []), ingredients].filter(Boolean).join(' '));
    const content = title + ' ' + details;
    if (!tokens.every(token => content.includes(token))) return null;
    // Exact dish names are ranked before broader ingredient/device matches.
    const score = title === phrase ? 4 : title.startsWith(phrase) ? 3 : title.includes(phrase) ? 2 :
      tokens.every(token => title.includes(token)) ? 1 : 0;
    return { recipe, index, score };
  }).filter(Boolean).sort((a, b) => b.score - a.score || a.index - b.index).map(entry => entry.recipe);
}

function renderSearchView() {
  const grid = document.getElementById('search-recipes-grid');
  const pagination = document.getElementById('search-pagination');
  const status = document.getElementById('search-results-status');
  const empty = document.getElementById('search-empty-state');
  const matches = findSearchRecipes(searchQuery);
  const totalPages = Math.max(1, Math.ceil(matches.length / SEARCH_ITEMS_PER_PAGE));
  const requestedPage = searchCurrentPage;
  searchCurrentPage = Math.max(1, Math.min(searchCurrentPage, totalPages));
  if (requestedPage !== searchCurrentPage && currentMainTab === 'search') writeSearchRoute();
  // textContent keeps results safe even for a URL containing HTML characters.
  status.textContent = searchQuery ? `Tìm thấy ${matches.length.toLocaleString('vi-VN')} món ăn cho “${searchQuery}”.` :
    'Tìm theo tên món ăn, nguyên liệu hoặc thiết bị nhà bếp.';
  empty.classList.toggle('hidden', matches.length > 0);
  if (!matches.length) {
    grid.innerHTML = '';
    pagination.innerHTML = '';
    document.getElementById('search-empty-title').textContent = searchQuery ? 'Không tìm thấy món ăn phù hợp' : 'Bạn muốn nấu món gì?';
    document.getElementById('search-empty-description').textContent = searchQuery ?
      'Hãy thử từ khóa ngắn hơn, ví dụ: gà nướng, xôi, cá kho hoặc nồi chiên không dầu.' :
      'Nhập từ khóa vào thanh tìm kiếm phía trên để khám phá các công thức.';
  } else {
    const start = (searchCurrentPage - 1) * SEARCH_ITEMS_PER_PAGE;
    renderRecipeGridToContainer('search-recipes-grid', matches.slice(start, start + SEARCH_ITEMS_PER_PAGE));
    pagination.innerHTML = renderPaginationHTML({
      currentPage: searchCurrentPage, totalPages, totalItems: matches.length,
      itemsPerPage: SEARCH_ITEMS_PER_PAGE, onPageChangeFunctionName: 'changeSearchPage'
    });
  }
  window.lucide?.createIcons();
}

function changeSearchPage(page) {
  if (currentMainTab !== 'search' || !Number.isInteger(page) || page < 1) return;
  const totalPages = Math.max(1, Math.ceil(findSearchRecipes(searchQuery).length / SEARCH_ITEMS_PER_PAGE));
  if (page > totalPages || page === searchCurrentPage) return;
  searchCurrentPage = page;
  writeSearchRoute('pushState');
  renderSearchView();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

// Exact-ID photo overrides; each local illustration is reviewed against the recipe title.
const recipePhotoOverrides = Object.freeze({
  "ma014-com-ga-hoi-an": "assets/recipes/com-ga-hoi-an.webp",
  "ma015-com-ga-xoi-mo": "assets/recipes/com-ga-xoi-mo.webp",
  "ma019-com-chien-trung-muoi": "assets/recipes/com-chien-trung-muoi.webp",
  "ma020-com-chien-chay": "assets/recipes/com-chien-chay.webp",
  "ma023-ca-kho-rieng": "assets/recipes/ca-kho-rieng.webp",
  "ma024-ca-basa-kho-thom": "assets/recipes/ca-basa-kho-thom.webp",
  "ma025-ca-nuc-kho-ca": "assets/recipes/ca-nuc-kho-ca.webp",
  "ma027-tom-rim-man-ngot": "assets/recipes/tom-rim-man-ngot.webp",
  "ma030-nam-kho-tieu": "assets/recipes/nam-kho-tieu.webp",
  "ma032-mi-xao-bo": "assets/recipes/mi-xao-bo.webp",
  "ma034-bo-xao-hanh-tay": "assets/recipes/bo-xao-hanh-tay.webp",
  "ma035-bo-xao-bong-cai": "assets/recipes/bo-xao-bong-cai.webp",
  "ma037-dau-que-xao-thit-bo": "assets/recipes/dau-que-xao-thit-bo.webp",
  "ma039-muop-xao-trung": "assets/recipes/muop-xao-trung.webp",
  "ma040-mi-xao-chay": "assets/recipes/mi-xao-chay.webp",
  "ma042-canh-bi-do-nau-tom": "assets/recipes/canh-bi-do-nau-tom.webp",
  "ma043-canh-rau-ngot-thit-bam": "assets/recipes/canh-rau-ngot-thit-bam.webp",
  "ma044-canh-cai-nau-thit-bam": "assets/recipes/canh-cai-nau-thit-bam.webp",
  "ma045-canh-ca-chua-trung": "assets/recipes/canh-ca-chua-trung.webp",
  "ma047-canh-bi-xanh-nau-tom": "assets/recipes/canh-bi-xanh-nau-tom.webp",
  "ma048-canh-suon-khoai-tay-ca-rot": "assets/recipes/canh-suon-khoai-tay-ca-rot.webp",
  "ma049-canh-rong-bien-dau-phu": "assets/recipes/canh-rong-bien-dau-phu.webp",
  "ma050-canh-nam-chay": "assets/recipes/canh-nam-chay.webp",
  "ma053-ca-chien-gion": "assets/recipes/ca-chien-gion.webp",
  "ma054-cha-la-lot": "assets/recipes/cha-la-lot.webp",
  "ma055-suon-nuong-mat-ong": "assets/recipes/suon-nuong-mat-ong.webp",
  "ma056-ga-nuong-muoi-ot": "assets/recipes/ga-nuong-muoi-ot.webp",
  "ma057-tom-hap-bia": "assets/recipes/tom-hap-bia.webp",
  "ma058-cha-muc-ha-long": "assets/recipes/cha-muc-ha-long.webp",
  "ma059-banh-tom-ho-tay": "assets/recipes/banh-tom-ho-tay.webp",
  "ma060-banh-khoai-lang-chien": "assets/recipes/banh-khoai-lang-chien.webp",
  "ma061-dau-phu-sot-ca-chua": "assets/recipes/dau-phu-sot-ca-chua.webp",
  "ma063-dau-hu-kho-nam": "assets/recipes/dau-hu-kho-nam.webp",
  "ma064-ca-tim-om-dau": "assets/recipes/ca-tim-om-dau.webp",
  "ma065-bun-mang-chay": "assets/recipes/bun-mang-chay.webp",
  "ma066-canh-chua-chay": "assets/recipes/canh-chua-chay.webp",
  "ma067-bun-gao-xao-chay": "assets/recipes/bun-gao-xao-chay.webp",
  "ma070-dau-phu-hap-nam": "assets/recipes/dau-phu-hap-nam.webp",
  "ma077-banh-flan": "assets/recipes/banh-flan.webp",
  "ma079-che-dau-xanh": "assets/recipes/che-dau-xanh.webp",
  "ma080-che-khoai-deo": "assets/recipes/che-khoai-deo.webp",
  "ma081-sua-ngo": "assets/recipes/sua-ngo.webp",
  "ma083-tra-dao-cam-sa": "assets/recipes/tra-dao-cam-sa.webp",
  "ma084-nuoc-chanh-mat-ong": "assets/recipes/nuoc-chanh-mat-ong.webp",
  "ma085-sua-dau-nanh": "assets/recipes/sua-dau-nanh.webp",
  "ma092-ga-rang-gung": "assets/recipes/ga-rang-gung.webp",
  "ma093-canh-mong-toi-nau-tom": "assets/recipes/canh-mong-toi-nau-tom.webp",
  "ma096-tom-sot-bo-toi": "assets/recipes/tom-sot-bo-toi.webp",
  "ma2524-xoi-ngu-sac-son-la": "assets/recipes/xoi-ngu-sac-son-la.webp",
  "ma2534-com-lam": "assets/recipes/com-lam.webp",
  "ma002-bun-bo-hue": "assets/recipes/bun-bo-hue.webp",
  "ma2598-mi-quang": "assets/recipes/mi-quang.webp",
  "ma2502-cao-lau": "assets/recipes/cao-lau.webp",
  "ma074-banh-beo-chen": "assets/recipes/banh-beo-chen.webp",
  "ma2513-banh-bot-loc-hue": "assets/recipes/banh-bot-loc-hue.webp",
  "ma2510-bun-mam-nem-da-nang": "assets/recipes/bun-mam-nem-da-nang.webp",
  "ma013-com-tam-suon-nuong": "assets/recipes/com-tam-suon-nuong.webp",
  "ma004-hu-tieu-nam-vang": "assets/recipes/hu-tieu-nam-vang.webp",
  "ma071-banh-xeo": "assets/recipes/banh-xeo.webp",
  "ma041-canh-chua-ca": "assets/recipes/canh-chua-ca.webp",
  "ma022-ca-kho-to": "assets/recipes/ca-kho-to.webp",
  "ma2501-bun-mam": "assets/recipes/bun-mam.webp",
  "ma2596-goi-cuon": "assets/recipes/goi-cuon.webp",
  "ma001-pho-bo": "assets/recipes/pho-bo.webp",
  "ma011-com-rang-trung": "assets/recipes-more/ma011-com-rang-trung.webp",
  "ma016-com-chien-hai-san": "assets/recipes-more/ma016-com-chien-hai-san.webp",
  "ma017-com-rang-dua-bo": "assets/recipes-more/ma017-com-rang-dua-bo.webp",
  "ma018-com-chien-kim-chi": "assets/recipes-more/ma018-com-chien-kim-chi.webp",
  "ma062-dau-phu-chien-sa-ot": "assets/recipes-more/ma062-dau-phu-chien-sa-ot.webp",
  "ma087-banh-mi-trung": "assets/recipes-more/ma087-banh-mi-trung.webp",
  "ma088-banh-mi-pate": "assets/recipes-more/ma088-banh-mi-pate.webp",
  "ma089-yen-mach-qua-dem": "assets/recipes-more/ma089-yen-mach-qua-dem.webp",
  "ma090-nuoc-ep-cam-ca-rot": "assets/recipes-more/ma090-nuoc-ep-cam-ca-rot.webp",
  "ma094-canh-du-du-ham-xuong": "assets/recipes-more/ma094-canh-du-du-ham-xuong.webp",
  "ma095-muc-xao-sa-te": "assets/recipes-more/ma095-muc-xao-sa-te.webp",
  "ma097-ca-hoi-ap-chao": "assets/recipes-more/ma097-ca-hoi-ap-chao.webp",
  "ma099-tra-tac": "assets/recipes-more/ma099-tra-tac.webp",
  "ma100-sinh-to-xoai": "assets/recipes-more/ma100-sinh-to-xoai.webp",
  "ma2521-nem-cua-be-hai-phong": "assets/recipes-more/ma2521-nem-cua-be-hai-phong.webp",
  "ma2528-banh-tet-la-cam-can-tho": "assets/recipes-more/ma2528-banh-tet-la-cam-can-tho.webp",
  "ma2560-chao-ga": "assets/recipes-more/ma2560-chao-ga.webp",
  "ma2561-chao-vit": "assets/recipes-more/ma2561-chao-vit.webp",
  "ma2562-chao-hau": "assets/recipes-more/ma2562-chao-hau.webp",
  "ma2567-banh-can": "assets/recipes-more/ma2567-banh-can.webp",
  "ma2571-banh-hoi": "assets/recipes-more/ma2571-banh-hoi.webp",
  "ma2573-banh-tet": "assets/recipes-more/ma2573-banh-tet.webp",
  "ma2583-ca-vien-chien": "assets/recipes-more/ma2583-ca-vien-chien.webp",
  "ma2603-lau-thai": "assets/recipes-more/ma2603-lau-thai.webp",
  "ma2426-canh-chua-ca-ngu": "assets/recipes-more/ma2426-canh-chua-ca-ngu.webp",
  "ma2429-canh-hai-san-chua-ngot": "assets/recipes-more/ma2429-canh-hai-san-chua-ngot.webp",
  "ma2430-huong-dan-cach-nau-canh-ca-xanh-voi-thit-ba-chi-dau-hu-cuc-ky-dua-com": "assets/recipes-more/ma2430-huong-dan-cach-nau-canh-ca-xanh-voi-thit-ba-chi-dau-hu-cuc-ky-dua-com.webp",
  "ma2432-gio-heo-ham-va": "assets/recipes-more/ma2432-gio-heo-ham-va.webp",
  "ma2435-banh-ram-it-hue": "assets/recipes-more/ma2435-banh-ram-it-hue.webp",
  "ma2436-canh-ga-bi-do": "assets/recipes-more/ma2436-canh-ga-bi-do.webp",
  "ma2442-canh-ga-rau-cu-ngot-thanh-cuc": "assets/recipes-more/ma2442-canh-ga-rau-cu-ngot-thanh-cuc.webp",
  "ma2445-canh-nam-thit-bam": "assets/recipes-more/ma2445-canh-nam-thit-bam.webp",
  "ma2446-canh-mien-khong-bi-nat-an-sang-day-du-duong-chat": "assets/recipes-more/ma2446-canh-mien-khong-bi-nat-an-sang-day-du-duong-chat.webp",
  "ma2447-canh-chua-bac-ha-voi-ca-ba-sa-chua-thanh-ngon-mieng": "assets/recipes-more/ma2447-canh-chua-bac-ha-voi-ca-ba-sa-chua-thanh-ngon-mieng.webp",
  "ma2448-ga-nau-nam-rom-ngon": "assets/recipes-more/ma2448-ga-nau-nam-rom-ngon.webp",
  "ma2449-ca-chep-gion-om-dua": "assets/recipes-more/ma2449-ca-chep-gion-om-dua.webp",
  "ma2451-canh-mang-suon-voi-mang-tuoi-va-suon-heo": "assets/recipes-more/ma2451-canh-mang-suon-voi-mang-tuoi-va-suon-heo.webp",
  "ma2452-canh-moc-nam-kim-cham": "assets/recipes-more/ma2452-canh-moc-nam-kim-cham.webp",
  "ma2453-kho-qua-ham-chay-nhan-dai-ngon-nuoc-trong-it-dang-cho-ngay-ram": "assets/recipes-more/ma2453-kho-qua-ham-chay-nhan-dai-ngon-nuoc-trong-it-dang-cho-ngay-ram.webp",
  "ma2455-canh-chua-hau-sua-ngon": "assets/recipes-more/ma2455-canh-chua-hau-sua-ngon.webp",
  "ma2456-canh-khoai-lang-voi-suon-non": "assets/recipes-more/ma2456-canh-khoai-lang-voi-suon-non.webp",
  "ma2457-cach-che-bien-de-suon-bo-nau-dua-chua-thom-mem-nhanh-chong-voi-noi-ap-suat": "assets/recipes-more/ma2457-cach-che-bien-de-suon-bo-nau-dua-chua-thom-mem-nhanh-chong-voi-noi-ap-suat.webp",
  "ma2458-chuoi-danh-nhuyen-chuoi-danh-xeo-mon-ngon-thai-binh-thom-bui": "assets/recipes-more/ma2458-chuoi-danh-nhuyen-chuoi-danh-xeo-mon-ngon-thai-binh-thom-bui.webp",
  "ma2464-canh-doc-mung-suon-chua-thanh-dam-vi-ngon-kho-cuong": "assets/recipes-more/ma2464-canh-doc-mung-suon-chua-thanh-dam-vi-ngon-kho-cuong.webp",
  "ma2465-canh-ca-tim-nau-xuong-heo-ngon-ngot-la-mieng-doi-mon-cho-bua-com": "assets/recipes-more/ma2465-canh-ca-tim-nau-xuong-heo-ngon-ngot-la-mieng-doi-mon-cho-bua-com.webp",
  "ma2466-duoi-heo-ham-dau-phong-ngot-thom-beo-bui": "assets/recipes-more/ma2466-duoi-heo-ham-dau-phong-ngot-thom-beo-bui.webp",
  "ma2467-canh-rong-bien-chay-ngot-lanh-thanh-dam-cho-bua-com-nhe-nhang": "assets/recipes-more/ma2467-canh-rong-bien-chay-ngot-lanh-thanh-dam-cho-bua-com-nhe-nhang.webp",
  "ma2468-canh-ga-kieu-trung-quoc": "assets/recipes-more/ma2468-canh-ga-kieu-trung-quoc.webp",
  "ma2469-canh-gia-do-ca-chua-chay-thanh-dam-mat-nguoi-de-an": "assets/recipes-more/ma2469-canh-gia-do-ca-chua-chay-thanh-dam-mat-nguoi-de-an.webp",
  "ma2470-canh-chua-bong-so-dua-voi-ca-loc": "assets/recipes-more/ma2470-canh-chua-bong-so-dua-voi-ca-loc.webp",
  "ma2471-canh-la-lot-nau-thit-heo": "assets/recipes-more/ma2471-canh-la-lot-nau-thit-heo.webp",
  "ma2472-canh-cai-thao-ca-chua": "assets/recipes-more/ma2472-canh-cai-thao-ca-chua.webp",
  "ma2476-canh-cai-xanh-voi-gung": "assets/recipes-more/ma2476-canh-cai-xanh-voi-gung.webp",
  "ma2477-ca-loc-nau-canh-bau": "assets/recipes-more/ma2477-ca-loc-nau-canh-bau.webp",
  "ma2478-canh-moc-nam-huong-ngot-thanh": "assets/recipes-more/ma2478-canh-moc-nam-huong-ngot-thanh.webp",
  "ma2479-canh-rau-ngot-khong-rau-ngot-chay-thanh-dam-ma-dua-com": "assets/recipes-more/ma2479-canh-rau-ngot-khong-rau-ngot-chay-thanh-dam-ma-dua-com.webp",
  "ma2480-canh-kho-qua-trung": "assets/recipes-more/ma2480-canh-kho-qua-trung.webp",
  "ma2481-canh-rau-lang-nau-thit-bam": "assets/recipes-more/ma2481-canh-rau-lang-nau-thit-bam.webp",
  "ma2483-canh-ca-lang-nau-mang-chua": "assets/recipes-more/ma2483-canh-ca-lang-nau-mang-chua.webp",
  "ma2485-canh-suon-chua-voi-dua": "assets/recipes-more/ma2485-canh-suon-chua-voi-dua.webp",
  "ma2486-canh-ngao-voi-ca-chua": "assets/recipes-more/ma2486-canh-ngao-voi-ca-chua.webp",
  "ma2487-canh-chua-ca-nuc": "assets/recipes-more/ma2487-canh-chua-ca-nuc.webp",
  "ma2489-sup-bi-do-kem-tuoi": "assets/recipes-more/ma2489-sup-bi-do-kem-tuoi.webp",
  "ma2490-sup-thit-bam-voi-trung-thom-mem-am-bung-voi-noi-nhom-chong-dinh": "assets/recipes-more/ma2490-sup-thit-bam-voi-trung-thom-mem-am-bung-voi-noi-nhom-chong-dinh.webp",
  "ma2493-sup-bi-do-ca-hoi-la-mieng": "assets/recipes-more/ma2493-sup-bi-do-ca-hoi-la-mieng.webp",
  "ma2494-canh-bau-nhoi-thit": "assets/recipes-more/ma2494-canh-bau-nhoi-thit.webp",
  "ma2495-canh-khoai-so-chay-voi-nam-va-dau-hu-mem-ngon": "assets/recipes-more/ma2495-canh-khoai-so-chay-voi-nam-va-dau-hu-mem-ngon.webp",
  "ma2497-canh-ngai-cuu-thit-bam-hat-sen-bang-bo-noi-chao-sunhouse": "assets/recipes-more/ma2497-canh-ngai-cuu-thit-bam-hat-sen-bang-bo-noi-chao-sunhouse.webp",
  "ma2498-canh-he-dau-hu-thit-bam": "assets/recipes-more/ma2498-canh-he-dau-hu-thit-bam.webp",
  "ma2499-canh-bi-do-chay-thanh-dam": "assets/recipes-more/ma2499-canh-bi-do-chay-thanh-dam.webp",
  "ma2500-canh-cua-dong-ca-chua": "assets/recipes-more/ma2500-canh-cua-dong-ca-chua.webp",
  "ma0101-bo-mon-kho": "assets/recipes-more/ma0101-bo-mon-kho.webp",
  "ma0102-bo-mon-kho": "assets/recipes-more/ma0102-bo-mon-kho.webp",
  "ma0108-bo-mon-xao": "assets/recipes-more/ma0108-bo-mon-xao.webp",
  "ma0132-bo-mon-kho": "assets/recipes-more/ma0132-bo-mon-kho.webp",
  "ma0165-heo-mon-kho": "assets/recipes-more/ma0165-heo-mon-kho.webp",
  "ma0198-heo-mon-xao": "assets/recipes-more/ma0198-heo-mon-xao.webp",
  "ma0282-ga-mon-kho": "assets/recipes-more/ma0282-ga-mon-kho.webp",
  "ma0325-ga-mon-nuong": "assets/recipes-more/ma0325-ga-mon-nuong.webp",
  "ma0356-ga-mon-nuong": "assets/recipes-more/ma0356-ga-mon-nuong.webp",
  "ma0378-vit-mon-xao": "assets/recipes-more/ma0378-vit-mon-xao.webp",
  "ma0409-tom-mon-xao": "assets/recipes-more/ma0409-tom-mon-xao.webp",
  "ma0427-tom-mon-nuoc": "assets/recipes-more/ma0427-tom-mon-nuoc.webp",
  "ma0475-muc-mon-nuong": "assets/recipes-more/ma0475-muc-mon-nuong.webp",
  "ma0536-muc-mon-nuong": "assets/recipes-more/ma0536-muc-mon-nuong.webp",
  "ma0558-cua-mon-xao": "assets/recipes-more/ma0558-cua-mon-xao.webp",
  "ma0576-cua-mon-nuoc": "assets/recipes-more/ma0576-cua-mon-nuoc.webp",
  "ma0607-haisan-mon-nuoc": "assets/recipes-more/ma0607-haisan-mon-nuoc.webp",
  "ma0636-oc-mon-nuoc": "assets/recipes-more/ma0636-oc-mon-nuoc.webp",
  "ma0642-cahoi-mon-kho": "assets/recipes-more/ma0642-cahoi-mon-kho.webp",
  "ma0685-ca-mon-nuong": "assets/recipes-more/ma0685-ca-mon-nuong.webp",
  "ma0756-ca-mon-nuoc": "assets/recipes-more/ma0756-ca-mon-nuoc.webp",
  "ma0792-ca-mon-kho": "assets/recipes-more/ma0792-ca-mon-kho.webp",
  "ma0823-ca-mon-kho": "assets/recipes-more/ma0823-ca-mon-kho.webp",
  "ma0885-luon-mon-kho": "assets/recipes-more/ma0885-luon-mon-kho.webp",
  "ma0949-nam-mon-xao": "assets/recipes-more/ma0949-nam-mon-xao.webp"
});
// Original named Wikimedia images whose filename corresponds to the older recipe.
const trustedLegacyPhotoCodes = new Set([3,5,6,7,8,9,10,12,21,26,28,29,31,33,36,38,46,51,52,72,73,75,76,78,82,86,91]);
const noPhoto = Object.freeze({src:'', backup:'', credit:'Chưa có ảnh đúng món', label:''});
const unavailablePhoto = 'Ảnh chưa tải được';
const illustrativePhotoCredit = 'Ảnh minh họa tạo bằng AI, không phải ảnh chụp thực tế.';
function photoAttr(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
}
function validPhotoUrl(value) {
  try {
    const u = new URL(value);
    return u.protocol === 'https:' ? u : null;
  } catch { return null; }
}
function recipeImageInfo(recipe) {
  const photos = typeof cookbookPhotoOverridesFromSQLite === 'undefined' ? recipePhotoOverrides : cookbookPhotoOverridesFromSQLite;
  const local = Object.prototype.hasOwnProperty.call(photos, recipe.id) ? photos[recipe.id] : '';
  if (local) return {src:local, backup:'', credit:illustrativePhotoCredit, label:'Ảnh minh họa AI'};
  if (/^assets\/regional\/[a-z0-9-]+\.webp$/.test(recipe.image || '') && recipe.imageCredit === 'Ảnh minh họa tạo bằng AI') {
    return {src:recipe.image, backup:'', credit:illustrativePhotoCredit,label:'Ảnh minh họa AI'};
  }
  if (String(recipe.id).startsWith('custom-')) return noPhoto;
  const url = validPhotoUrl(recipe.image);
  if (!url) return noPhoto;
  const code = Number(String(recipe.code || '').replace(/^MA/, ''));
  // Preserve recipe-specific Cookpad source images. Generic stock photos and generated
  // legacy variations (MA0101–MA1500 and MA2426–MA2500) are not dish-specific.
  if (url.hostname === 'img-global.cpcdn.com' && url.pathname.startsWith('/recipes/') && String(recipe.source || '').startsWith('Cookpad')) {
    return {src:url.href, backup:'', credit:'Ảnh nguồn công thức: ' + recipe.source, label:''};
  }
  const wiki = ['thumb.wikimedia.org','upload.wikimedia.org','commons.wikimedia.org'].includes(url.hostname);
  const exact = trustedLegacyPhotoCodes.has(code) || code === 2425 || (code >= 2501 && code <= 2607 && ![2521,2528,2560,2561,2562,2567,2571,2573,2583,2603].includes(code));
  if (!wiki || !exact) return noPhoto;
  let backup = '';
  // Retry only the original file for the SAME photo (never a different dish).
  if (url.hostname === 'thumb.wikimedia.org') url.hostname = 'upload.wikimedia.org';
  const thumb = url.pathname.match(/^\/wikipedia\/commons\/thumb\/(.+)\/[^/]+$/);
  if (thumb) backup = 'https://upload.wikimedia.org/wikipedia/commons/' + thumb[1];
  const credit = [recipe.imageCredit || 'Wikimedia Commons', recipe.imageLicense].filter(Boolean).join(' · ');
  let link = validPhotoUrl(recipe.imageAttributionUrl)?.href || '';
  if (!link && backup) link = 'https://commons.wikimedia.org/wiki/File:' + thumb[1].split('/').pop();
  return {src:url.href, backup, credit, label:'', link};
}
// Decorative backgrounds are intentionally not dish photos.
function recipeBackdropTheme(recipe) {
  switch (recipe.category) {
    case 'mon-chay': case 'mon-hap': case 'mon-goi': return 'herbs';
    case 'mon-com': case 'mon-nuoc': case 'mon-canh': return 'rice';
    case 'banh-anvat': case 'thuc-uong': return 'tea';
    default: return 'spices';
  }
}
function recipePhotoMarkup(recipe) {
  const photo = recipeImageInfo(recipe);
  return `<div class="recipe-photo-placeholder" data-backdrop="${recipeBackdropTheme(recipe)}"${photo.src ? ' hidden' : ''}><span class="recipe-photo-symbol" aria-hidden="true">🍽</span><span>${noPhoto.credit}</span></div>
    ${photo.src ? `<img src="${photoAttr(photo.src)}" data-backup="${photoAttr(photo.backup)}" alt="${photoAttr(recipe.title)}" loading="lazy" decoding="async" onerror="handleRecipeImageError(this)" class="recipe-photo w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">` : ''}
    ${photo.label ? `<span class="recipe-photo-label">${photo.label}</span>` : ''}`;
}
function handleRecipeImageError(img) {
  const backup = img.dataset.backup;
  if (backup) {
    img.dataset.backup = '';
    img.src = backup;
    return;
  }
  img.hidden = true;
  const placeholder = img.parentElement.querySelector('.recipe-photo-placeholder');
  if (placeholder) {
    placeholder.hidden = false;
    placeholder.querySelector('span:last-child').textContent = unavailablePhoto;
  }
  const label = img.parentElement.querySelector('.recipe-photo-label');
  if (label) label.hidden = true;
  if (img.id === 'modal-img') {
    document.getElementById('modal-image-credit').textContent = unavailablePhoto + ' — không dùng ảnh thay thế của món khác.';
    const link = document.getElementById('modal-image-link');
    link.hidden = true;
    link.removeAttribute('href');
  }
}

function createRecipeCardHTML(recipe, extraBadge = '') {
  const isFav = isFavorite(recipe.id);
  const totalTime = (Number(recipe.prepTime) || 15) + (Number(recipe.cookTime) || 20);
  const category = photoAttr(recipe.categoryName || recipe.category);
  const device = photoAttr(recipe.deviceName || recipe.device || 'Bếp gia đình');
  const difficulty = photoAttr(recipe.difficulty || 'Dễ làm');
  const level = recipe.difficulty === 'Dễ' || recipe.difficulty === 'Dễ làm' ? 'easy' : recipe.difficulty === 'Kỳ công' ? 'hard' : 'medium';
  const title = photoAttr(recipe.title);
  const description = photoAttr(recipe.description);
  const servingCount = photoAttr(recipe.defaultServings || 4);
  const ingredientCount = (recipe.ingredients || []).length;
  const rating = Number(recipe.rating);
  const ratingCount = Number(recipe.ratingCount);
  const hasRating = Number.isFinite(rating) && Number.isFinite(ratingCount) && ratingCount > 0;

  return `
    <article class="recipe-card group" onclick="openRecipeModal('${recipe.id}')">
      <div class="recipe-card-media">
        ${recipePhotoMarkup(recipe)}
        <div class="recipe-card-shade" aria-hidden="true"></div>
        <div class="recipe-card-badges">
          <span class="recipe-card-category">${category}</span>
          ${extraBadge}
        </div>
        <button type="button" onclick="toggleFavorite('${recipe.id}', event)" class="recipe-card-favorite ${isFav ? 'is-favorite' : ''}" aria-label="${isFav ? 'Bỏ lưu' : 'Lưu'} ${title}" aria-pressed="${isFav}" title="${isFav ? 'Bỏ lưu món ăn' : 'Lưu vào sổ tay'}">
          <i data-lucide="heart" class="w-5 h-5 ${isFav ? 'fill-red-500 text-red-500' : ''}" aria-hidden="true"></i>
        </button>
      </div>
      <div class="recipe-card-body">
        <div class="recipe-card-meta">
          <span class="recipe-card-rating ${hasRating ? '' : 'no-rating'}">
            <i data-lucide="star" class="w-4 h-4 ${hasRating ? 'fill-amber-400' : ''}" aria-hidden="true"></i>
            ${hasRating ? `<strong>${photoAttr(rating)}</strong><span class="recipe-card-rating-count">(${photoAttr(ratingCount)})</span>` : '<span>Chưa có đánh giá</span>'}
          </span>
          <span class="recipe-card-level level-${level}">${difficulty}</span>
        </div>
        <h3 class="font-title recipe-card-title" title="${title}">${title}</h3>
        <p class="recipe-card-description">${description}</p>
        <div class="recipe-card-facts">
          <div class="recipe-card-fact"><i data-lucide="clock-3" aria-hidden="true"></i><div><small>Thời gian</small><strong>${totalTime} phút</strong></div></div>
          <div class="recipe-card-fact"><i data-lucide="users" aria-hidden="true"></i><div><small>Khẩu phần</small><strong>${servingCount} người</strong></div></div>
        </div>
        <div class="recipe-card-device">
          <span><i data-lucide="cooking-pot" aria-hidden="true"></i><span>${device}</span></span>
          <span class="recipe-card-ingredient-count">${ingredientCount} nguyên liệu</span>
        </div>
        <button type="button" class="recipe-card-cta" onclick="event.stopPropagation();openRecipeModal('${recipe.id}')">
          <span>Xem công thức</span><i data-lucide="arrow-up-right" class="w-4 h-4" aria-hidden="true"></i>
        </button>
      </div>
    </article>
  `;
}

function renderRecipeGridToContainer(containerId, list) {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (list.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-16 text-center">
        <div class="w-16 h-16 rounded-3xl bg-orange-100 dark:bg-slate-800 text-[#ea580c] flex items-center justify-center mx-auto mb-3">
          <i data-lucide="soup" class="w-8 h-8"></i>
        </div>
        <h4 class="font-title font-bold text-slate-800 dark:text-slate-200">Không tìm thấy món ăn phù hợp</h4>
        <p class="text-xs text-slate-400 mt-1">Hãy thử đổi tiêu chí tìm kiếm hoặc kiểm tra lại bộ lọc.</p>
      </div>
    `;
  window.lucide?.createIcons();
    return;
  }

  container.innerHTML = list.map(r => createRecipeCardHTML(r)).join('');
  window.lucide?.createIcons();
}

// Function to filter Home recipes based on currentCategory, time, diff, sort & search
function getFilteredHomeRecipes() {
  return allRecipes.filter(r => {
    // Category filter
    if (homeCurrentCategory !== 'all') {
      if (homeCurrentCategory === 'mon-hap') {
        if (!r.title.toLowerCase().includes('hấp') && (!r.category || r.category !== 'mon-hap')) return false;
      } else if (homeCurrentCategory === 'mon-goi') {
        if (!r.title.toLowerCase().includes('gỏi') && !r.title.toLowerCase().includes('nộm') && (!r.category || r.category !== 'mon-goi')) return false;
      } else if (r.category !== homeCurrentCategory) {
        return false;
      }
    }
    // Time filter
    const totalTime = (r.prepTime || 0) + (r.cookTime || 0);
    if (homeTimeFilter === 'under30' && totalTime > 30) return false;
    if (homeTimeFilter === 'under60' && totalTime > 60) return false;
    if (homeTimeFilter === 'over60' && totalTime <= 60) return false;

    // Difficulty filter
    const rDiff = r.difficultyLevel || (r.difficulty === 'Dễ' ? 'easy' : r.difficulty === 'Trung bình' ? 'medium' : 'hard');
    if (homeDiffFilter !== 'all' && rDiff !== homeDiffFilter) return false;

    return true;
  }).sort((a, b) => {
    if (homeSortFilter === 'time-asc') {
      return ((a.prepTime || 0) + (a.cookTime || 0)) - ((b.prepTime || 0) + (b.cookTime || 0));
    }
    if (homeSortFilter === 'rating-desc') {
      return (b.rating ?? 5) - (a.rating ?? 5);
    }
    if (homeSortFilter === 'name-asc') {
      return (a.title || '').localeCompare(b.title || '', 'vi');
    }
    return 0;
  });
}

function renderPaginationHTML({ currentPage, totalPages, totalItems, itemsPerPage, onPageChangeFunctionName }) {
  if (totalPages <= 1) {
    if (totalItems > 0) {
      return `
        <div class="mt-8 pt-4 border-t border-slate-200 dark:border-slate-800 text-center text-xs text-slate-500 dark:text-slate-400">
          Hiển thị toàn bộ <span class="font-bold text-orange-600 dark:text-orange-400">${totalItems.toLocaleString('vi-VN')}</span> món ăn
        </div>
      `;
    }
    return '';
  }

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  let pages = [];
  const delta = 2;
  const left = currentPage - delta;
  const right = currentPage + delta + 1;

  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= left && i < right)) {
      pages.push(i);
    }
  }

  let pageButtonsHTML = '';
  let prevPage = 0;
  for (let p of pages) {
    if (prevPage > 0 && p - prevPage > 1) {
      pageButtonsHTML += `<span class="px-1.5 py-1 text-slate-400 text-xs font-bold select-none">...</span>`;
    }
    const isActive = p === currentPage;
    pageButtonsHTML += `
      <button onclick="${onPageChangeFunctionName}(${p})" 
        class="w-8 h-8 sm:w-10 sm:h-10 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center ${
          isActive 
            ? 'bg-orange-600 text-white shadow-md shadow-orange-600/30 scale-105' 
            : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-orange-50 dark:hover:bg-slate-700 hover:text-orange-600 border border-slate-200 dark:border-slate-700 shadow-sm'
        }">
        ${p}
      </button>
    `;
    prevPage = p;
  }

  const prevDisabled = currentPage === 1;
  const nextDisabled = currentPage === totalPages;

  return `
    <div class="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
      <div class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
        Hiển thị <span class="font-bold text-orange-600 dark:text-orange-400">${startItem.toLocaleString('vi-VN')} - ${endItem.toLocaleString('vi-VN')}</span> trong tổng số <span class="font-bold text-slate-900 dark:text-white">${totalItems.toLocaleString('vi-VN')}</span> món ăn
      </div>

      <div class="flex items-center gap-1.5 sm:gap-2 flex-wrap justify-center">
        <!-- Trang Đầu -->
        <button onclick="${onPageChangeFunctionName}(1)" 
          ${prevDisabled ? 'disabled' : ''} 
          title="Về trang đầu"
          class="px-2.5 h-8 sm:h-10 rounded-xl text-xs font-bold transition-all flex items-center justify-center ${
            prevDisabled 
              ? 'opacity-40 cursor-not-allowed bg-slate-100 dark:bg-slate-800 text-slate-400 border border-slate-200 dark:border-slate-700' 
              : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-orange-50 dark:hover:bg-slate-700 hover:text-orange-600 border border-slate-200 dark:border-slate-700 shadow-sm'
          }">
          <i data-lucide="chevrons-left" class="w-4 h-4"></i>
        </button>

        <!-- Trước -->
        <button onclick="${onPageChangeFunctionName}(${currentPage - 1})" 
          ${prevDisabled ? 'disabled' : ''} 
          class="px-2.5 sm:px-3 h-8 sm:h-10 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1 ${
            prevDisabled 
              ? 'opacity-40 cursor-not-allowed bg-slate-100 dark:bg-slate-800 text-slate-400 border border-slate-200 dark:border-slate-700' 
              : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-orange-50 dark:hover:bg-slate-700 hover:text-orange-600 border border-slate-200 dark:border-slate-700 shadow-sm'
          }">
          <i data-lucide="chevron-left" class="w-4 h-4"></i>
          <span class="hidden sm:inline">Trước</span>
        </button>

        <!-- Dynamic Pages -->
        ${pageButtonsHTML}

        <!-- Sau -->
        <button onclick="${onPageChangeFunctionName}(${currentPage + 1})" 
          ${nextDisabled ? 'disabled' : ''} 
          class="px-2.5 sm:px-3 h-8 sm:h-10 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1 ${
            nextDisabled 
              ? 'opacity-40 cursor-not-allowed bg-slate-100 dark:bg-slate-800 text-slate-400 border border-slate-200 dark:border-slate-700' 
              : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-orange-50 dark:hover:bg-slate-700 hover:text-orange-600 border border-slate-200 dark:border-slate-700 shadow-sm'
          }">
          <span class="hidden sm:inline">Sau</span>
          <i data-lucide="chevron-right" class="w-4 h-4"></i>
        </button>

        <!-- Trang Cuối -->
        <button onclick="${onPageChangeFunctionName}(${totalPages})" 
          ${nextDisabled ? 'disabled' : ''} 
          title="Đến trang cuối"
          class="px-2.5 h-8 sm:h-10 rounded-xl text-xs font-bold transition-all flex items-center justify-center ${
            nextDisabled 
              ? 'opacity-40 cursor-not-allowed bg-slate-100 dark:bg-slate-800 text-slate-400 border border-slate-200 dark:border-slate-700' 
              : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-orange-50 dark:hover:bg-slate-700 hover:text-orange-600 border border-slate-200 dark:border-slate-700 shadow-sm'
          }">
          <i data-lucide="chevrons-right" class="w-4 h-4"></i>
        </button>
      </div>

      <!-- Quick Jump Input -->
      <div class="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <span>Đến trang:</span>
        <input type="number" min="1" max="${totalPages}" value="${currentPage}" 
          id="${onPageChangeFunctionName}-jump-input" 
          onkeydown="if(event.key==='Enter'){ const p = parseInt(this.value); if(p>=1 && p<=${totalPages}) ${onPageChangeFunctionName}(p); }"
          class="w-14 px-2 py-1 text-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-bold focus:outline-none focus:ring-1 focus:ring-orange-500">
        <button onclick="const input = document.getElementById('${onPageChangeFunctionName}-jump-input'); if(input){ const p = parseInt(input.value); if(p>=1 && p<=${totalPages}) ${onPageChangeFunctionName}(p); }"
          class="px-2.5 py-1 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs shadow-sm">
          Đi
        </button>
      </div>
    </div>
  `;
}

// Tab 1: Render Home View (1,500 recipes with pagination & filtering)
function renderHomeView() {
  const container = document.getElementById('home-featured-grid');
  const paginationContainer = document.getElementById('home-pagination');
  const badgeEl = document.getElementById('home-recipe-badge');

  if (container) {
    const filtered = getFilteredHomeRecipes();
    const totalItems = filtered.length;
    const totalPages = Math.ceil(totalItems / HOME_ITEMS_PER_PAGE) || 1;

    if (homeCurrentPage > totalPages) homeCurrentPage = totalPages;
    if (homeCurrentPage < 1) homeCurrentPage = 1;

    const startIndex = (homeCurrentPage - 1) * HOME_ITEMS_PER_PAGE;
    const pagedItems = filtered.slice(startIndex, startIndex + HOME_ITEMS_PER_PAGE);

    if (badgeEl) {
      badgeEl.textContent = `${totalItems.toLocaleString('vi-VN')} món ăn`;
    }

    if (totalItems === 0) {
      container.innerHTML = `
        <div class="col-span-full py-16 text-center">
          <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-orange-100 dark:bg-orange-950/80 flex items-center justify-center text-orange-600 dark:text-orange-400">
            <i data-lucide="search-x" class="w-8 h-8"></i>
          </div>
          <h3 class="text-lg font-bold text-slate-800 dark:text-slate-100 mb-1">Không tìm thấy món ăn nào</h3>
          <p class="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-5">
            Không có món ăn nào phù hợp với bộ lọc hiện tại. Hãy thay đổi danh mục, thời gian hoặc độ khó.
          </p>
          <button onclick="resetHomeFilters()" class="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs shadow-sm transition-all">
            Xem lại tất cả món ăn
          </button>
        </div>
      `;
    } else {
      renderRecipeGridToContainer('home-featured-grid', pagedItems);
    }

    if (paginationContainer) {
      if (totalItems > 0) {
        paginationContainer.innerHTML = renderPaginationHTML({
          currentPage: homeCurrentPage,
          totalPages: totalPages,
          totalItems: totalItems,
          itemsPerPage: HOME_ITEMS_PER_PAGE,
          onPageChangeFunctionName: 'changeHomePage'
        });
      } else {
        paginationContainer.innerHTML = "";
      }
    }
  }

  // Render Kitchen Tips Teaser in Home
  const tipsContainer = document.getElementById('home-tips-grid');
  if (tipsContainer && typeof kitchenTips !== 'undefined') {
    tipsContainer.innerHTML = kitchenTips.slice(0, 4).map(tip => `
      <div onclick="switchMainTab('tips')" class="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-[#e2e8f0] dark:border-slate-700 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group">
        <div>
          <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#fff7ed] text-[#0f172a] mb-2 inline-block">
            ${tip.category}
          </span>
          <h4 class="font-title font-bold text-xs sm:text-sm text-slate-900 dark:text-white group-hover:text-orange-600 transition-colors line-clamp-2">
            ${tip.title}
          </h4>
          <p class="text-[11px] text-slate-500 mt-1.5 line-clamp-2">${tip.desc}</p>
        </div>
        <span class="text-[11px] font-bold text-orange-600 mt-3 flex items-center gap-1">
          Xem mẹo <i data-lucide="arrow-right" class="w-3 h-3"></i>
        </span>
      </div>
    `).join('');
  }

  window.lucide?.createIcons();
}

function resetHomeFilters() {
  homeTimeFilter = 'all';
  homeDiffFilter = 'all';
  homeSortFilter = 'default';
  const timeSelect = document.getElementById('home-time-filter');
  const diffSelect = document.getElementById('home-diff-filter');
  const sortSelect = document.getElementById('home-sort-filter');
  if (timeSelect) timeSelect.value = 'all';
  if (diffSelect) diffSelect.value = 'all';
  if (sortSelect) sortSelect.value = 'default';
  setHomeCategory('all');
}

function renderCatalogView() {
  const container = document.getElementById('catalog-recipes-grid');
  const paginationContainer = document.getElementById('catalog-pagination');
  if (!container) return;

  let filtered = allRecipes.filter(r => {
    if (currentCategory === 'mon-hap') {
      if (r.category !== 'mon-hap' && !removeVietnameseTones(r.title).includes('hap')) return false;
    } else if (currentCategory !== 'all' && r.category !== currentCategory) return false;
    const totalTime = (r.prepTime || 0) + (r.cookTime || 0);
    if (catalogTimeFilter === 'under30' && totalTime > 30) return false;
    if (catalogTimeFilter === 'under60' && totalTime > 60) return false;
    if (catalogTimeFilter === 'over60' && totalTime <= 60) return false;
    if (catalogDiffFilter !== 'all' && r.difficultyLevel !== catalogDiffFilter) return false;
    return true;
  });

  const totalItems = filtered.length;
  const totalPages = Math.ceil(totalItems / CATALOG_ITEMS_PER_PAGE) || 1;

  if (catalogCurrentPage > totalPages) catalogCurrentPage = totalPages;
  if (catalogCurrentPage < 1) catalogCurrentPage = 1;

  const startIndex = (catalogCurrentPage - 1) * CATALOG_ITEMS_PER_PAGE;
  const pagedItems = filtered.slice(startIndex, startIndex + CATALOG_ITEMS_PER_PAGE);

  renderRecipeGridToContainer('catalog-recipes-grid', pagedItems);

  if (paginationContainer) {
    paginationContainer.innerHTML = renderPaginationHTML({
      currentPage: catalogCurrentPage,
      totalPages: totalPages,
      totalItems: totalItems,
      itemsPerPage: CATALOG_ITEMS_PER_PAGE,
      onPageChangeFunctionName: 'changeCatalogPage'
    });
  }

  window.lucide?.createIcons();
}

// Tab 3: Thiết bị, số lượng món theo dữ liệu thực và hướng dẫn sử dụng.
function normalizeCookingDevice(value) {
  return removeVietnameseTones(String(value || '')).replace(/[-_/]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function matchesCookingDevice(recipe, guide) {
  const text = normalizeCookingDevice([recipe.device, recipe.deviceName].filter(Boolean).join(' '));
  return guide.aliases.some(alias => text.includes(normalizeCookingDevice(alias)));
}

function renderCookingDeviceControls(counts, guide) {
  const buttons = document.getElementById('device-filter-tabs');
  if (buttons) {
    const groups = [{id:'all', label:'Tất cả thiết bị', icon:'🍽️'}, ...cookingDeviceGuides];
    if (!buttons.querySelector('button[data-device]')) {
      buttons.innerHTML = groups.map(g => `<button type="button" data-device="${g.id}" class="device-btn"><span>${g.icon} ${g.label}</span> <span data-device-count></span></button>`).join('');
    }
    buttons.querySelectorAll('button[data-device]').forEach(btn => {
      const active = currentDevice === btn.dataset.device;
      btn.className = 'device-btn px-3 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap border focus:outline-none focus:ring-2 focus:ring-orange-400 ' +
        (active ? 'active bg-orange-600 text-white border-orange-600' : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-orange-50 dark:hover:bg-slate-700');
      btn.setAttribute('aria-pressed', String(active));
      btn.querySelector('[data-device-count]').textContent = '(' + (counts[btn.dataset.device] || 0).toLocaleString('vi-VN') + ')';
    });
  }

  const box = document.getElementById('device-guide');
  if (box) {
    box.classList.toggle('hidden', !guide);
    box.innerHTML = guide ? `<div class="device-guide-layout">
      <figure class="device-guide-photo"><img src="assets/devices/${guide.id === 'rice-cooker' ? 'rice' : guide.id}.webp" alt="${photoAttr(guide.id === 'oven' ? 'Lò nướng điện' : guide.label)}" loading="lazy" decoding="async" onerror="this.hidden=true"><figcaption>Ảnh thiết bị minh họa AI</figcaption></figure>
      <div><div class="flex items-center gap-3 mb-3"><span class="text-2xl" aria-hidden="true">${guide.icon}</span><h3 class="font-title text-lg font-bold text-slate-900 dark:text-white">${guide.label}</h3></div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-slate-600 dark:text-slate-300">
        <div><h4 class="font-bold text-xs text-orange-700 dark:text-orange-400 mb-1">Dùng để</h4>${guide.use}</div>
        <div><h4 class="font-bold text-xs text-orange-700 dark:text-orange-400 mb-1">Cách sử dụng</h4>${guide.how}</div>
        <div><h4 class="font-bold text-xs text-orange-700 dark:text-orange-400 mb-1">Lưu ý an toàn</h4>${guide.safety}</div>
      </div>
      ${guide.source ? `<a href="${guide.source}" target="_blank" rel="noopener noreferrer" class="inline-block mt-3 text-xs text-orange-600 dark:text-orange-400 underline">Nguồn hướng dẫn tham khảo</a>` : ''}</div></div>` : '';
  }
}

function renderDevicesView() {
  const container = document.getElementById('devices-recipes-grid');
  const paginationContainer = document.getElementById('devices-pagination');
  if (!container) return;

  const guide = cookingDeviceGuides.find(g => g.id === currentDevice);
  if (!guide) currentDevice = 'all';
  const counts = {all:allRecipes.length};
  for (const g of cookingDeviceGuides) counts[g.id] = allRecipes.filter(r => matchesCookingDevice(r,g)).length;
  const filtered = guide ? allRecipes.filter(r => matchesCookingDevice(r, guide)) : allRecipes;
  renderCookingDeviceControls(counts, guide);
  const label = document.getElementById('device-results-count');
  if (label) label.textContent = filtered.length.toLocaleString('vi-VN') + ' công thức' + (guide ? ' · ' + guide.label : '');

  const totalItems = filtered.length;
  const totalPages = Math.ceil(totalItems / DEVICES_ITEMS_PER_PAGE) || 1;

  if (devicesCurrentPage > totalPages) devicesCurrentPage = totalPages;
  if (devicesCurrentPage < 1) devicesCurrentPage = 1;

  const startIndex = (devicesCurrentPage - 1) * DEVICES_ITEMS_PER_PAGE;
  const pagedItems = filtered.slice(startIndex, startIndex + DEVICES_ITEMS_PER_PAGE);

  renderRecipeGridToContainer('devices-recipes-grid', pagedItems);

  if (paginationContainer) {
    paginationContainer.innerHTML = renderPaginationHTML({
      currentPage: devicesCurrentPage,
      totalPages: totalPages,
      totalItems: totalItems,
      itemsPerPage: DEVICES_ITEMS_PER_PAGE,
      onPageChangeFunctionName: 'changeDevicesPage'
    });
  }

  window.lucide?.createIcons();
}

function renderTipsView() {
  const container = document.getElementById('tips-full-grid');
  const pillsContainer = document.getElementById('tips-category-pills');
  if (!container || typeof kitchenTips === 'undefined') return;

  // Render tip categories
  if (pillsContainer) {
    const tipCats = [
      { id: 'all', label: '🌟 Tất Cả Mẹo (' + kitchenTips.length + ')' },
      { id: 'khử mùi', label: '🐟 Sơ Chế & Khử Mùi' },
      { id: 'chiên', label: '🍗 Nem Rán & Chiên Giòn' },
      { id: 'kho', label: '🥘 Kho Cá Thịt & Nước Dùng' },
      { id: 'xào', label: '🥬 Xào Rau Xanh Mướt' },
      { id: 'vùng cao', label: '⛰️ Món Vùng Cao' },
      { id: 'thiết bị', label: '⚡ Thiết Bị Nhà Bếp' },
      { id: 'vi sóng', label: '📡 Lò Vi Sóng' },
      { id: 'áp suất', label: '🥘 Nồi Áp Suất' },
      { id: 'bảo quản', label: '🧊 Bảo Quản Thực Phẩm' },
      { id: 'gia vị', label: '🌶️ Gia Vị & Nước Chấm' },
      { id: 'nấu cơm', label: '🍚 Cơm & Xôi' },
      { id: 'cứu cánh', label: '🍲 Cứu Món Ăn' },
      { id: 'vệ sinh', label: '🧽 Vệ Sinh Bếp' }
    ];

    pillsContainer.innerHTML = tipCats.map(tc => `
      <button onclick="setTipCategory('${tc.id}')" class="tip-cat-pill ${currentTipCategory === tc.id ? 'active bg-orange-600 text-white shadow-sm shadow-orange-600/30' : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-orange-50 border border-slate-200 dark:border-slate-700'} px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap">
        ${tc.label}
      </button>
    `).join('');
  }

  const filteredTips = kitchenTips.filter(tip => {
    const catNorm = removeVietnameseTones(tip.category || '');
    const titleNorm = removeVietnameseTones(tip.title || '');
    const filterNorm = removeVietnameseTones(currentTipCategory);
    if (currentTipCategory !== 'all' && !catNorm.includes(filterNorm) && !titleNorm.includes(filterNorm)) return false;
    const haystack = removeVietnameseTones([tip.title, tip.category, tip.desc, ...(tip.points || tip.steps || [])].join(' '));
    return removeVietnameseTones(tipSearchQuery).split(/\s+/).filter(Boolean).every(word => haystack.includes(word));
  });

  const count = document.getElementById('tips-result-count');
  if (count) count.textContent = filteredTips.length + ' / ' + kitchenTips.length + ' mẹo';
  if (!filteredTips.length) {
    container.innerHTML = '<p class="col-span-full text-center text-slate-500 dark:text-slate-400 py-12">Không tìm thấy mẹo phù hợp. Hãy thử từ khóa khác hoặc chọn tất cả mẹo.</p>';
    return;
  }
  container.innerHTML = filteredTips.map(tip => `
    <div class="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-[#e2e8f0] dark:border-slate-700 shadow-sm flex flex-col justify-between space-y-4 hover:shadow-md transition-all">
      <div>
        <div class="flex items-center justify-between mb-3">
          <span class="px-3 py-1 rounded-full text-xs font-bold bg-orange-100 dark:bg-orange-950/80 text-orange-800 dark:text-orange-300">
            💡 ${tip.category}
          </span>
          <span class="text-xs text-slate-400 font-medium">Gợi ý thực hành</span>
        </div>
        <h3 class="font-title text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
          ${tip.title}
        </h3>
        <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
          ${tip.desc}
        </p>
      </div>

      <div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600">
        <span class="font-bold text-xs text-orange-600 dark:text-orange-400 block mb-2 uppercase tracking-wider">Bí quyết thực hiện nhanh:</span>
        <ul class="space-y-1.5 text-xs text-slate-700 dark:text-slate-200">
          ${(tip.points || tip.steps || []).map((st, i) => `
            <li class="flex items-start gap-2">
              <span class="font-bold text-orange-600 dark:text-orange-400">${i+1}.</span>
              <span>${st}</span>
            </li>
          `).join('')}
        </ul>
        ${tip.source ? `<a href="${tip.source}" target="_blank" rel="noopener noreferrer" class="text-xs font-medium text-orange-600 dark:text-orange-400 underline inline-block mt-3">Nguồn tham khảo</a>` : ''}
      </div>
    </div>
  `).join('');

  window.lucide?.createIcons();
}

function setTipSearch(query) {
  tipSearchQuery = query;
  renderTipsView();
}

function setTipCategory(cat) {
  currentTipCategory = cat;
  renderTipsView();
}


// Tab 6: Profile View (Món yêu thích & Công thức của tôi)
function renderProfileView() {
  const container = document.getElementById('profile-recipes-grid');
  if (!container) return;

  if (profileActiveSubtab === 'fav') {
    const favIds = getFavorites();
    const favList = allRecipes.filter(r => favIds.includes(r.id));
    if (favList.length === 0) {
      container.innerHTML = `
        <div class="col-span-full py-16 text-center">
          <div class="w-16 h-16 rounded-3xl bg-red-50 text-red-500 flex items-center justify-center mx-auto mb-3">
            <i data-lucide="heart" class="w-8 h-8"></i>
          </div>
          <h4 class="font-title font-bold text-slate-800 dark:text-slate-200">Chưa có món ăn nào trong sổ tay yêu thích</h4>
          <p class="text-xs text-slate-400 mt-1">Hãy bấm vào biểu tượng trái tim ❤️ ở bất kỳ món ăn nào để lưu lại tại đây.</p>
        </div>
      `;
  window.lucide?.createIcons();
      return;
    }
    renderRecipeGridToContainer('profile-recipes-grid', favList);
  } else {
    const customList = getCustomRecipes();
    if (customList.length === 0) {
      container.innerHTML = `
        <div class="col-span-full py-16 text-center">
          <div class="w-16 h-16 rounded-3xl bg-orange-100 dark:bg-slate-800 text-[#ea580c] flex items-center justify-center mx-auto mb-3">
            <i data-lucide="edit-3" class="w-8 h-8"></i>
          </div>
          <h4 class="font-title font-bold text-slate-800 dark:text-slate-200">Bạn chưa đăng công thức cá nhân nào</h4>
          <p class="text-xs text-slate-400 mt-1">Bấm nút "Đăng món mới" ở góc trên để chia sẻ món ngon của riêng bạn.</p>
        </div>
      `;
  window.lucide?.createIcons();
      return;
    }
    renderRecipeGridToContainer('profile-recipes-grid', customList);
  }
}

// Recipe Detail Modal Logic (NO KCAL!)
function openRecipeModal(recipeId) {
  const recipe = allRecipes.find(r => r.id === recipeId);
  if (!recipe) return;

  activeRecipe = recipe;
  currentServings = recipe.defaultServings || 4;
  checkedIngredients.clear();
  userSelectedStar = 5;

  const photo = recipeImageInfo(recipe);
  const modalImg = document.getElementById('modal-img');
  const placeholder = document.getElementById('modal-image-placeholder');
  placeholder.dataset.backdrop = recipeBackdropTheme(recipe);
  placeholder.hidden = !!photo.src;
  placeholder.querySelector('span:last-child').textContent = noPhoto.credit;
  modalImg.hidden = !photo.src;
  modalImg.alt = recipe.title;
  modalImg.dataset.backup = photo.backup || '';
  modalImg.onerror = photo.src ? () => handleRecipeImageError(modalImg) : null;
  if (photo.src) modalImg.src = photo.src;
  else modalImg.removeAttribute('src');
  document.getElementById('modal-category').textContent = recipe.categoryName;
  document.getElementById('modal-device-name').textContent = recipe.deviceName || recipe.device || 'Bếp gia đình';
  document.getElementById('modal-device-badge').textContent = recipe.deviceName || recipe.device || 'Bếp gia đình';
  document.getElementById('modal-difficulty').textContent = recipe.difficulty;
  document.getElementById('modal-title').textContent = recipe.title;
  document.getElementById('modal-description').textContent = recipe.description;

  document.getElementById('modal-preptime').textContent = `${recipe.prepTime} phút`;
  document.getElementById('modal-cooktime').textContent = `${recipe.cookTime} phút`;

  // Rating badge
  document.getElementById('modal-rating-val').textContent = recipe.ratingCount === 0 ? 'Mới' : (recipe.rating || 4.9);
  document.getElementById('modal-rating-count').textContent = recipe.ratingCount ?? 100;

  // Photo provenance is independent of the recipe's cultural/cooking sources.
  const sourceBox = document.getElementById('modal-recipe-source');
  const sourceLink = document.getElementById('modal-source-link');
  const imageLink = document.getElementById('modal-image-link');
  const isCurated = (typeof newRegionalRecipes !== 'undefined' && newRegionalRecipes.includes(recipe)) ||
    (typeof newCookbookRecipes !== 'undefined' && newCookbookRecipes.includes(recipe));
  sourceBox.classList.remove('hidden');
  document.getElementById('modal-image-credit').textContent = photo.credit + (isCurated ? ' · Công thức phiên bản gia đình · Chi phí và thời gian tham khảo' : '');
  sourceLink.hidden = !isCurated;
  if (isCurated) {
    sourceLink.href = recipe.source;
    sourceLink.textContent = recipe.sourceLabel || 'Tìm hiểu thêm về món ăn và nguồn tham khảo';
  } else sourceLink.removeAttribute('href');
  imageLink.hidden = !photo.link;
  if (photo.link) imageLink.href = photo.link;
  else imageLink.removeAttribute('href');

  updateModalFavButton();
  updateServingsAndCostDisplay();
  renderModalTips();
  renderModalSteps();
  renderModalReviews();

  document.getElementById('recipe-modal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  window.lucide?.createIcons();
}

function closeModal() {
  document.getElementById('recipe-modal').classList.add('hidden');
  document.body.style.overflow = 'auto';
  activeRecipe = null;
}

function updateModalFavButton() {
  if (!activeRecipe) return;
  const isFav = isFavorite(activeRecipe.id);
  const btn = document.getElementById('modal-fav-btn');
  btn.innerHTML = `<i data-lucide="heart" class="w-5 h-5 ${isFav ? 'fill-red-500 text-red-500' : ''}"></i>`;
  btn.onclick = () => toggleFavorite(activeRecipe.id);
  window.lucide?.createIcons();
}

function updateServingsAndCostDisplay() {
  if (!activeRecipe) return;
  const sEl = document.getElementById('current-servings');
  if (sEl) sEl.textContent = currentServings;
  const labelEl = document.getElementById('cost-serving-label');
  if (labelEl) labelEl.textContent = currentServings;

  renderModalIngredients();
}

function formatScaledAmount(amount, originalServings, newServings) {
  if (!amount || isNaN(amount)) return '';
  const scaled = (amount * newServings) / originalServings;
  return Number(scaled.toFixed(2)).toLocaleString('vi-VN', { maximumFractionDigits: 2, useGrouping: false });
}

function renderModalIngredients() {
  if (!activeRecipe) return;
  const container = document.getElementById('modal-ingredients-list');
  const baseServings = activeRecipe.defaultServings;

  container.innerHTML = activeRecipe.ingredients.map((ing, idx) => {
    const scaledQty = formatScaledAmount(ing.amount, baseServings, currentServings);
    const isChecked = checkedIngredients.has(idx);

    return `
      <label class="flex items-start gap-3 p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/40 cursor-pointer transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-700">
        <input 
          type="checkbox" 
          class="ingredient-checkbox mt-0.5 w-4 h-4 rounded text-[#ea580c] focus:ring-[#ea580c] dark:bg-slate-700 dark:border-slate-600"
          ${isChecked ? 'checked' : ''}
          onchange="toggleIngredientCheck(${idx}, this.checked)"
        >
        <span class="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-snug flex-1">
          <strong class="font-bold text-[#ea580c]">${scaledQty} ${photoAttr(ing.unit)}</strong> 
          <span class="font-medium">${photoAttr(ing.name)}</span>
          ${ing.note ? `<span class="block text-[11px] text-slate-400 font-normal italic">(${photoAttr(ing.note)})</span>` : ''}
        </span>
      </label>
    `;
  }).join('');
}

function toggleIngredientCheck(idx, checked) {
  if (checked) checkedIngredients.add(idx);
  else checkedIngredients.delete(idx);
}

function copyGroceryList() {
  if (!activeRecipe) return;
  const baseServings = activeRecipe.defaultServings;
  let text = `🛒 DANH SÁCH NGUYÊN LIỆU ĐI CHỢ CHO MÓN: ${activeRecipe.title.toUpperCase()} (${currentServings} người ăn)\n\n`;

  const listToExport = checkedIngredients.size > 0 
    ? activeRecipe.ingredients.filter((_, idx) => !checkedIngredients.has(idx))
    : activeRecipe.ingredients;

  if (listToExport.length === 0) {
    showToast("Bạn đã tích chọn đủ tất cả nguyên liệu rồi!", "info");
    return;
  }

  listToExport.forEach(ing => {
    const qty = formatScaledAmount(ing.amount, baseServings, currentServings);
    text += `- ${ing.name}: ${qty} ${ing.unit} ${ing.note ? `(${ing.note})` : ''}\n`;
  });

  text += `\n(Ghi chú từ CookBook - Nấu ngon mỗi ngày!)`;

  navigator.clipboard.writeText(text).then(() => {
    showToast("Đã sao chép danh sách đi chợ vào bộ nhớ tạm!", "success");
  }).catch(() => {
    showToast("Không thể sao chép tự động, vui lòng thử lại.", "error");
  });
}

function shareCurrentRecipe() {
  if (!activeRecipe) return;
  const shareText = `Mời bạn thử nấu món "${activeRecipe.title}" chuẩn vị tuyệt ngon trên CookBook!`;
  if (navigator.share) {
    navigator.share({
      title: activeRecipe.title,
      text: shareText,
      url: window.location.href
    }).catch(() => {});
  } else {
    navigator.clipboard.writeText(`${shareText}\n${window.location.href}`).then(() => {
      showToast("Đã sao chép liên kết công thức để chia sẻ!", "success");
    });
  }
}

function renderModalTips() {
  if (!activeRecipe) return;
  const list = document.getElementById('modal-tips-list');
  if (!activeRecipe.tips || activeRecipe.tips.length === 0) {
    list.innerHTML = `<li>Ướp gia vị kỹ và canh lửa phù hợp để món ăn thơm ngon nhất.</li>`;
    return;
  }
  list.innerHTML = activeRecipe.tips.map(tip => `
    <li class="flex items-start gap-2">
      <i data-lucide="check" class="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5"></i>
      <span>${photoAttr(tip)}</span>
    </li>
  `).join('');
}

function renderModalSteps() {
  if (!activeRecipe) return;
  const container = document.getElementById('modal-steps-list');

  container.innerHTML = activeRecipe.steps.map((st, idx) => {
    return `
      <div class="recipe-step-card p-4 rounded-2xl bg-white dark:bg-slate-800 border border-[#e2e8f0] dark:border-slate-700 shadow-sm flex flex-col sm:flex-row sm:items-start gap-3.5">
        <div class="recipe-step-number w-9 h-9 rounded-2xl bg-orange-100 dark:bg-orange-950 text-[#ea580c] font-extrabold flex items-center justify-center shrink-0 text-sm border border-orange-200 dark:border-orange-900">
          ${st.step || (idx + 1)}
        </div>

        <div class="flex-1 space-y-1">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <h4 class="font-title font-bold text-slate-900 dark:text-white text-sm sm:text-base">
              ${photoAttr(st.title)}
            </h4>
            ${st.timer ? `
              <button type="button" onclick="startCookingModeAtStep(${idx})" class="recipe-step-timer inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-orange-50 dark:bg-orange-950/50 text-[#ea580c] border border-orange-200 dark:border-orange-800 hover:bg-orange-100 transition-colors">
                <i data-lucide="timer" class="w-3.5 h-3.5"></i>
                <span>Hẹn giờ: ${st.timer} phút</span>
              </button>
            ` : ''}
          </div>
          <p class="text-xs sm:text-sm text-[#64748b] dark:text-slate-300 leading-relaxed font-normal">
            ${photoAttr(st.desc)}
          </p>
        </div>
      </div>
    `;
  }).join('');
}

// Reviews & Ratings in Modal
function renderModalReviews() {
  if (!activeRecipe) return;
  const container = document.getElementById('modal-reviews-list');
  const localReviews = getLocalReviews(activeRecipe.id);
  const baseComments = activeRecipe.comments || [];
  const allComments = [...localReviews, ...baseComments];

  document.getElementById('reviews-count-label').textContent = `${allComments.length} nhận xét`;

  if (allComments.length === 0) {
    container.innerHTML = `<p class="text-xs text-slate-400 italic">Chưa có bình luận nào. Hãy là người đầu tiên đánh giá món này!</p>`;
    return;
  }

  container.innerHTML = allComments.map(c => `
    <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-700/30 border border-slate-100 dark:border-slate-700/60">
      <div class="flex items-center justify-between text-xs mb-1">
        <span class="font-bold text-slate-800 dark:text-slate-200">${photoAttr(c.author)}</span>
        <div class="flex items-center gap-1 text-amber-500 font-bold">
          ${'★'.repeat(Math.max(1,Math.min(5,Math.trunc(Number(c.rating)||5))))}${'☆'.repeat(5-Math.max(1,Math.min(5,Math.trunc(Number(c.rating)||5))))}
          <span class="text-slate-400 font-normal ml-1">${photoAttr(c.date || 'Gần đây')}</span>
        </div>
      </div>
      <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">${photoAttr(c.text)}</p>
    </div>
  `).join('');
}

function updateStarPickerUI(selectedStars) {
  document.querySelectorAll('#star-rating-picker .star-btn').forEach(btn => {
    const starVal = parseInt(btn.dataset.star);
    if (starVal <= selectedStars) {
      btn.innerHTML = `<i data-lucide="star" class="w-4 h-4 fill-amber-400 text-amber-400"></i>`;
    } else {
      btn.innerHTML = `<i data-lucide="star" class="w-4 h-4 text-slate-300 dark:text-slate-600"></i>`;
    }
  });
  window.lucide?.createIcons();
}

async function handleReviewSubmit(e) {
  e.preventDefault();
  if (!activeRecipe) return;

  const author = document.getElementById('review-author').value.trim() || 'Người vào bếp';
  const text = document.getElementById('review-text').value.trim();
  if (!text) return;

  const newReview = {
    author,
    rating: userSelectedStar,
    date: 'Vừa xong',
    text
  };

  const recipeId = activeRecipe.id;
  const submit = e.submitter;
  if (submit) submit.disabled = true;
  try {
    await saveLocalReview(recipeId, newReview);
    document.getElementById('review-text').value = '';
    if (activeRecipe?.id === recipeId) renderModalReviews();
    showToast(authUser ? "Đã lưu nhận xét cá nhân." : "Đã lưu nhận xét trên thiết bị.", "success");
  } catch(err){showToast(err.message,'error');}
  finally{if(submit)submit.disabled=false;}
}

// Dedicated Cooking Mode (Chế độ vào bếp)
function startCookingMode(recipe) {
  currentCookingRecipe = recipe;
  currentCookingServings = Number(currentServings) || Number(recipe.defaultServings) || 4;
  currentCookingStepIndex = 0;
  openCookingModeOverlay();
}

function startCookingModeAtStep(stepIndex) {
  if (!activeRecipe) return;
  currentCookingRecipe = activeRecipe;
  currentCookingServings = Number(currentServings) || Number(activeRecipe.defaultServings) || 4;
  currentCookingStepIndex = stepIndex;
  openCookingModeOverlay();
}

function openCookingModeOverlay() {
  const overlay = document.getElementById('cooking-mode-overlay');
  overlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  renderCurrentCookingStep();
  window.lucide?.createIcons();
}

function exitCookingMode() {
  stopCookingTimer();
  currentCookingRecipe = null;
  document.getElementById('cooking-mode-overlay').classList.add('hidden');
  if (!activeRecipe) {
    document.body.style.overflow = 'auto';
  }
}

function renderCurrentCookingStep() {
  if (!currentCookingRecipe) return;
  const steps = currentCookingRecipe.steps;
  const step = steps[currentCookingStepIndex];

  document.getElementById('cm-recipe-title').textContent = currentCookingRecipe.title;
  document.getElementById('cm-step-indicator').textContent = currentCookingStepIndex + 1;
  document.getElementById('cm-total-steps').textContent = steps.length;
  document.getElementById('cm-step-badge').textContent = `Bước ${currentCookingStepIndex + 1} / ${steps.length}`;

  document.getElementById('cm-step-title').textContent = step.title;
  document.getElementById('cm-step-desc').textContent = step.desc;

  const timerContainer = document.getElementById('cm-timer-container');
  const hasTimer = getCookingStepDurationMs() > 0;
  timerContainer.classList.toggle('hidden', !hasTimer);
  resetCookingTimer();

  const prevBtn = document.getElementById('cm-prev-step-btn');
  const nextBtn = document.getElementById('cm-next-step-btn');
  const nextBtnText = document.getElementById('cm-next-btn-text');

  prevBtn.disabled = currentCookingStepIndex === 0;

  if (currentCookingStepIndex === steps.length - 1) {
    nextBtnText.textContent = "Hoàn thành món ăn 🎉";
    nextBtn.classList.remove('bg-[#ea580c]', 'hover:bg-[#c2410c]');
    nextBtn.classList.add('bg-emerald-600', 'hover:bg-emerald-500');
  } else {
    nextBtnText.textContent = "Bước tiếp theo";
    nextBtn.classList.remove('bg-emerald-600', 'hover:bg-emerald-500');
    nextBtn.classList.add('bg-[#ea580c]', 'hover:bg-[#c2410c]');
  }

  window.lucide?.createIcons();
}

async function changeCookingStep(delta) {
  if (!currentCookingRecipe) return;
  const steps = currentCookingRecipe.steps;
  const newIndex = currentCookingStepIndex + delta;

  if (newIndex >= steps.length) {
    const recipe = currentCookingRecipe, servings = currentCookingServings, signedIn=!!authUser;
    exitCookingMode(); // Clear the active recipe before awaiting to prevent duplicate completions.
    playTimerChime();
    const saved = signedIn && await saveCookingHistory(recipe, servings);
    const feedback = saved ? 'Đã lưu lịch sử!' : (signedIn ? 'Chưa lưu được lịch sử lên máy chủ.' : 'Đăng nhập trước khi nấu để lưu lịch sử.');
    showToast("Bạn đã hoàn thành món ăn! " + feedback, saved || !signedIn ? "success" : "error");
    return;
  }

  if (newIndex >= 0 && newIndex < steps.length) {
    currentCookingStepIndex = newIndex;
    renderCurrentCookingStep();
  }
}

function getCookingStepDurationMs() {
  const timer = Number(currentCookingRecipe?.steps?.[currentCookingStepIndex]?.timer);
  return Number.isFinite(timer) && timer > 0 ? Math.round(timer * 60000) : 0;
}

function updateCookingTimerDisplay() {
  const totalSeconds = Math.ceil(Math.max(0, cookingTimerRemainingMs) / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const text = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  document.getElementById('cm-timer-display').textContent = text;
}

function updateTimerToggleButton(running, paused = false) {
  const toggleBtn = document.getElementById('cm-timer-toggle-btn');
  const display = document.getElementById('cm-timer-display');
  const text = running ? 'Tạm dừng' : paused ? 'Tiếp tục' : 'Bắt đầu';
  const icon = running ? 'pause' : 'play';

  // Preserve the label ID every time the icon changes; replacing it without
  // the ID caused Start/Pause/Reset to throw after the first interaction.
  toggleBtn.innerHTML = `<i data-lucide="${icon}" class="w-4 h-4 fill-white" aria-hidden="true"></i> <span id="cm-timer-toggle-text">${text}</span>`;
  toggleBtn.classList.toggle('bg-[#ea580c]', !running);
  toggleBtn.classList.toggle('bg-amber-600', running);
  display.classList.toggle('timer-active', running);
  window.lucide?.createIcons();
}

function setCookingTimerStatus(text) {
  document.getElementById('cm-timer-status').textContent = text;
}

function stopCookingTimer() {
  if (cookingTimerInterval !== null) clearInterval(cookingTimerInterval);
  cookingTimerInterval = null;
  cookingTimerDeadline = null;
  isCookingTimerRunning = false;
}

function syncCookingTimer() {
  if (!isCookingTimerRunning || cookingTimerDeadline === null) return;
  // Use the deadline rather than decrementing a counter; late ticks catch up.
  cookingTimerRemainingMs = Math.max(0, cookingTimerDeadline - Date.now());
  updateCookingTimerDisplay();
  if (cookingTimerRemainingMs === 0) {
    stopCookingTimer();
    updateTimerToggleButton(false);
    setCookingTimerStatus('Đã hết giờ! Kiểm tra món ăn.');
    playTimerChime();
    showToast("⏰ Hết giờ bước này! Kiểm tra món ăn ngay nhé.", "info");
  }
}

function toggleCookingTimer() {
  if (isCookingTimerRunning) {
    syncCookingTimer();
    if (!isCookingTimerRunning) return;
    stopCookingTimer();
    updateTimerToggleButton(false, true);
    setCookingTimerStatus('Đã tạm dừng');
    return;
  }

  if (cookingTimerRemainingMs <= 0) resetCookingTimer();
  if (cookingTimerRemainingMs <= 0) return;

  // One click starts the timer and enables the optional sound alert.
  prepareTimerAudio();
  cookingTimerDeadline = Date.now() + cookingTimerRemainingMs;
  isCookingTimerRunning = true;
  setCookingTimerStatus('Đang đếm ngược');
  updateTimerToggleButton(true);
  syncCookingTimer();
  if (isCookingTimerRunning) cookingTimerInterval = setInterval(syncCookingTimer, 200);
}

function resetCookingTimer() {
  stopCookingTimer();
  cookingTimerRemainingMs = getCookingStepDurationMs();
  setCookingTimerStatus('');
  updateCookingTimerDisplay();
  updateTimerToggleButton(false);
}


// Add Custom Recipe Handler
async function handleAddRecipeSubmit(e) {
  e.preventDefault();

  const title = document.getElementById('new-title').value.trim();
  const category = document.getElementById('new-category').value;
  const device = document.getElementById('new-device').value;
  const costInput = document.getElementById('new-cost'); const estimatedCost = costInput ? parseInt(costInput.value) || 80000 : 80000;
  const prepTime = parseInt(document.getElementById('new-preptime').value) || 15;
  const cookTime = parseInt(document.getElementById('new-cooktime').value) || 20;
  const servings = parseInt(document.getElementById('new-servings').value) || 4;
  const desc = document.getElementById('new-desc').value.trim() || "Món ngon tự nấu chuẩn vị cơm nhà.";

  const rawIngs = document.getElementById('new-ingredients').value.trim().split('\n');
  const ingredients = [];
  rawIngs.forEach(line => {
    const parts = line.split('|').map(p => p.trim());
    if (parts.length >= 2) {
      ingredients.push({
        name: parts[0],
        amount: parseFloat(parts[1]) || 1,
        unit: parts[2] || 'phần',
        note: parts[3] || ''
      });
    }
  });

  if (ingredients.length === 0) {
    showToast("Vui lòng nhập ít nhất 1 nguyên liệu hợp lệ!", "error");
    return;
  }

  const rawSteps = document.getElementById('new-steps').value.trim().split('\n');
  const steps = [];
  rawSteps.forEach((line, idx) => {
    const parts = line.split('|').map(p => p.trim());
    if (parts.length >= 2) {
      steps.push({
        step: idx + 1,
        title: parts[0],
        desc: parts[1],
        timer: parseInt(parts[2]) || null
      });
    }
  });

  if (steps.length === 0) {
    showToast("Vui lòng nhập ít nhất 1 bước thực hiện!", "error");
    return;
  }

  const catMap = {
    'mon-canh': 'Món Canh',
    'mon-kho': 'Món Kho Đậm Đà',
    'mon-xao': 'Món Xào & Pasta',
    'mon-nuong': 'Món Nướng / Chiên',
    'mon-hap': 'Món Hấp',
    'mon-goi': 'Gỏi & Cuốn',
    'thuc-uong': 'Thức Uống / Chè'
  };

  const newRecipe = {
    id: 'custom-' + Date.now(),
    title,
    category,
    categoryName: catMap[category] || 'Món Gia Đình',
    device,
    deviceName: device,
    image: '',
    description: desc,
    prepTime,
    cookTime,
    difficulty: 'Dễ làm',
    difficultyLevel: 'easy',
    defaultServings: servings,
    estimatedCost,
    rating: 0,
    ratingCount: 0,
    tags: ["Món tự tạo", "Gia truyền"],
    tips: ["Nêm nếm gia vị từ từ theo khẩu vị gia đình."],
    ingredients,
    steps,
    comments: []
  };

  const submit=e.submitter;
  if(submit)submit.disabled=true;
  try{
    await saveCustomRecipe(newRecipe);
    initRecipesData();
    document.getElementById('add-recipe-modal').classList.add('hidden');
    document.getElementById('add-recipe-form').reset();
    refreshActiveView();
    showToast(authUser?"Đã lưu công thức cá nhân!":"Đã lưu công thức trên thiết bị.","success");
  }catch(err){showToast(err.message,'error');}
  finally{if(submit)submit.disabled=false;}
}

// Toast helper
let toastTimeout = null;
function showToast(message, type = "info") {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-msg');
  const toastIcon = document.getElementById('toast-icon');

  clearTimeout(toastTimeout);
  toastMsg.textContent = message;

  if (type === "success") {
    toastIcon.setAttribute('data-lucide', 'check-circle-2');
    toastIcon.className = "w-5 h-5 text-emerald-400";
  } else if (type === "error") {
    toastIcon.setAttribute('data-lucide', 'alert-circle');
    toastIcon.className = "w-5 h-5 text-rose-400";
  } else {
    toastIcon.setAttribute('data-lucide', 'info');
    toastIcon.className = "w-5 h-5 text-sky-400";
  }

  window.lucide?.createIcons();
  toast.classList.remove('hidden');
  toast.classList.add('flex');

  toastTimeout = setTimeout(() => {
    toast.classList.add('hidden');
    toast.classList.remove('flex');
  }, 3500);
}


// ============================================================================




