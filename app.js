const ADMIN_PASSWORD = "sochea321";
const ADMIN_TELEGRAM_URL = "https://t.me/Mrsochea";

const DEFAULT_PERSONAL_QR = {
  ABA: "./aba-qr.jpg",
  ACLEDA: "./acleda-qr.jpg"
};

const BANK_ACCOUNT_DETAILS = {
  ABA: "CHEA NAN • USD: 069 672 033 / KHR: 003 535 457",
  ACLEDA: "NAN CHEA • 077 *** 725 (ដុល្លារ / រៀល)"
};

let personalQrMap = JSON.parse(localStorage.getItem('pro_personal_qr_v2') || 'null') || { ...DEFAULT_PERSONAL_QR };

function getActiveQrSrc(method) {
  return personalQrMap[method] || DEFAULT_PERSONAL_QR[method] || DEFAULT_PERSONAL_QR.ABA;
}

function syncAdminQrUploadVisibility() {
  const wrapper = document.getElementById('admin-qr-upload-wrapper');
  if (!wrapper) return;
  if (isAdminAuthenticated) {
    wrapper.classList.remove('hidden');
    wrapper.classList.add('block');
  } else {
    wrapper.classList.add('hidden');
    wrapper.classList.remove('block');
  }
}

const DEFAULT_MOVIES = [
  {
    id: 1005,
    title: "រឿង កុមារីជើងខ្លាំងបង្ក្រាបសត្វរាសី មួយភាគចប់",
    genre: "វាយប្រហារ / ផ្សងព្រេង / សម្រាយរឿង",
    episodes: "1 ភាគចប់",
    episodeCount: 1,
    episodeUrls: [],
    rating: "9.5",
    price: 0,
    category: "standard",
    poster: "https://i.ytimg.com/vi/e0L1S6aP1vs/hqdefault.jpg",
    video: "https://www.youtube.com/embed/e0L1S6aP1vs",
    desc: "សាច់រឿងទាំងមូលដោយសង្ខេប ងាយយល់ — រឿង កុមារីជើងខ្លាំងបង្ក្រាបសត្វរាសី មួយភាគចប់។"
  },
  {
    id: 1006,
    title: "រឿង ដូនតាតូចឋានសួគ៌៖ ចាប់កំណើតក្នុងផ្នូរខ្មោច ( មួយភាគពេញ )",
    genre: "វាយប្រហារ / អាថ៌កំបាំង / សម្រាយរឿង",
    episodes: "1 ភាគចប់",
    episodeCount: 1,
    episodeUrls: [],
    rating: "9.5",
    price: 0,
    category: "standard",
    poster: "https://i.ytimg.com/vi/ZwpLRkma1tg/hqdefault.jpg",
    video: "https://www.youtube.com/embed/ZwpLRkma1tg",
    desc: "សាច់រឿងទាំងមូលដោយសង្ខេប ងាយយល់ — រឿង ដូនតាតូចឋានសួគ៌៖ ចាប់កំណើតក្នុងផ្នូរខ្មោច ( មួយភាគពេញ )។"
  },
  {
    id: 1007,
    title: "ស្ដេចទេវតាចាប់ជាតិសងសឹក | មួយរឿងចប់",
    genre: "វាយប្រហារ / ប្រយុទ្ធ / សម្រាយរឿង",
    episodes: "1 ភាគចប់",
    episodeCount: 1,
    episodeUrls: [],
    rating: "9.5",
    price: 0,
    category: "standard",
    poster: "https://i.ytimg.com/vi/BWUApootPYU/hqdefault.jpg",
    video: "https://www.youtube.com/embed/BWUApootPYU",
    desc: "សាច់រឿងទាំងមូលដោយសង្ខេប ងាយយល់ — ស្ដេចទេវតាចាប់ជាតិសងសឹក | មួយរឿងចប់។"
  },
  {
    id: 1008,
    title: "រៀបការខុសជំនាន់៖ ខ្ញុំរកលុយបានហូរហៀរក្នុងឆ្នាំគ្រោះទុរភិក្ស",
    genre: "កើតជាថ្មី / រៀបការ / សម្រាយរឿង",
    episodes: "1 ភាគចប់",
    episodeCount: 1,
    episodeUrls: [],
    rating: "9.5",
    price: 0,
    category: "standard",
    poster: "https://i.ytimg.com/vi/Cnyt_67MYY4/hqdefault.jpg",
    video: "https://www.youtube.com/embed/Cnyt_67MYY4",
    desc: "សាច់រឿងទាំងមូលដោយសង្ខេប ងាយយល់ — រៀបការខុសជំនាន់៖ ខ្ញុំរកលុយបានហូរហៀរក្នុងឆ្នាំគ្រោះទុរភិក្ស។"
  },
  {
    id: 1009,
    title: "កូនស្រីបង្កើត និងកូនស្រីចិញ្ចឹម (មួយភាគចប់)",
    genre: "គ្រួសារ / ដ្រាម៉ា / សម្រាយរឿង",
    episodes: "1 ភាគចប់",
    episodeCount: 1,
    episodeUrls: [],
    rating: "9.5",
    price: 0,
    category: "standard",
    poster: "https://i.ytimg.com/vi/go0emFRrdiI/hqdefault.jpg",
    video: "https://www.youtube.com/embed/go0emFRrdiI",
    desc: "សាច់រឿងទាំងមូលដោយសង្ខេប ងាយយល់ — កូនស្រីបង្កើត និងកូនស្រីចិញ្ចឹម (មួយភាគចប់)។"
  },
  {
    id: 1004,
    title: "រឿង AI 18+ និយាយខ្មែរ • ភាគពិសេស",
    genre: "AI 18+ • និយាយខ្មែរ",
    episodes: "1 ភាគ",
    episodeCount: 1,
    episodeUrls: [],
    rating: "9.6",
    price: 5,
    category: "ai18",
    poster: "https://i.ytimg.com/vi/e0L1S6aP1vs/hqdefault.jpg",
    video: "https://www.youtube.com/embed/e0L1S6aP1vs",
    videoType: "embed",
    desc: "រឿង AI 18+ និយាយខ្មែរ កំណត់សម្រាប់តែអ្នកដែលមានអាយុ ១៨ ឆ្នាំឡើងទៅប៉ុណ្ណោះ។"
  }
];

function normalizeTitleKey(title) {
  return String(title || '').trim().toLowerCase().replace(/\s+/g, ' ');
}

function sanitizeMoviesList(list) {
  if (!Array.isArray(list)) return [];
  const seenIds = new Set();
  const seenTitles = new Set();
  const out = [];
  for (const item of list) {
    if (!item || item.id === undefined || item.id === null) continue;
    if (seenIds.has(item.id)) continue;
    const titleKey = normalizeTitleKey(item.title);
    if (titleKey && seenTitles.has(titleKey)) continue;
    seenIds.add(item.id);
    if (titleKey) seenTitles.add(titleKey);
    const urls = Array.isArray(item.episodeUrls) ? item.episodeUrls.filter(Boolean) : [];
    const rawEpText = String(item.episodes || '');
    const isSinglePart = rawEpText.includes('មួយភាគ') || rawEpText.includes('មួយរឿង');
    const match = rawEpText.match(/\d+/);
    const parsedNum = match ? parseInt(match[0], 10) : 1;
    const explicitCount = Number(item.episodeCount) || parsedNum;
    const count = isSinglePart && urls.length === 0 ? 1 : Math.max(1, urls.length, explicitCount);
    out.push({
      ...item,
      category: item.category === 'ai18' ? 'ai18' : 'standard',
      episodeUrls: urls,
      episodeCount: count,
      episodes: `${count} ភាគ`
    });
  }
  return out;
}

const rawSavedMovies = JSON.parse(localStorage.getItem('pro_movies_v25') || 'null');
const mergedMovies = Array.isArray(rawSavedMovies)
  ? [
      ...DEFAULT_MOVIES.filter(def => !rawSavedMovies.some(saved => String(saved.id) === String(def.id))),
      ...rawSavedMovies.map(saved => {
        const latestDefault = DEFAULT_MOVIES.find(def => String(def.id) === String(saved.id));
        return latestDefault ? { ...saved, ...latestDefault } : saved;
      })
    ]
  : DEFAULT_MOVIES;

let movies = sanitizeMoviesList(mergedMovies);
let movieReactions = JSON.parse(localStorage.getItem('pro_movie_reactions_v1') || '{}');

let userState = JSON.parse(localStorage.getItem('pro_user_v25') || 'null') || {
  isLoggedIn: false,
  role: "user",
  name: "គណនីរបស់ខ្ញុំ",
  initials: "MK",
  email: "kousey7777@gmail.com",
  avatar: "",
  balance: 0.00,
  purchasedIds: []
};

let isAdminAuthenticated = sessionStorage.getItem('admin_auth') === '1';
let isAge18Verified = false;
let currentFilter = 'all';
let pendingAction = null;
let selectedBankMethod = 'ABA';
let uploadedReceiptName = '';
let activePlayerMovieId = null;
let activePlayerEpisodeIndex = 0;
let heroSlideIndex = 0;
let newMovieUploadedPosterData = "";
let editMovieUploadedPosterData = "";

function showToast(message, type = 'info') {
  const box = document.getElementById('toast-box');
  if (!box) return;
  box.textContent = message;
  box.classList.remove('hidden');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    box.classList.add('hidden');
  }, 2800);
}

function openModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('hidden');
  el.classList.add('flex');
  if (id === 'profile-modal') {
    updateProfileModalUI();
  }
  if (window.lucide) lucide.createIcons();
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('hidden');
  el.classList.remove('flex');
}

function switchView(view) {
  const homeView = document.getElementById('home-view');
  const adminView = document.getElementById('admin-view');
  if (view === 'admin') {
    if (!isAdminAuthenticated) {
      handleAdminButtonClick();
      return;
    }
    homeView.classList.add('hidden');
    adminView.classList.remove('hidden');
    renderAdminTable();
  } else {
    adminView.classList.add('hidden');
    homeView.classList.remove('hidden');
    renderMovies();
  }
  if (window.lucide) lucide.createIcons();
}

function getPostedEpisodesCount(movie) {
  const urls = Array.isArray(movie.episodeUrls) ? movie.episodeUrls.filter(Boolean) : [];
  const rawEpText = String(movie.episodes || '');
  const isSinglePart = rawEpText.includes('មួយភាគ') || rawEpText.includes('មួយរឿង');
  const match = rawEpText.match(/\d+/);
  const parsedNum = match ? parseInt(match[0], 10) : 1;
  const explicitCount = Number(movie.episodeCount) || parsedNum;
  if (isSinglePart && urls.length === 0) return 1;
  return Math.max(1, Math.min(500, Math.max(urls.length, explicitCount)));
}

function formatPostedEpisodesLabel(movie) {
  return `${getPostedEpisodesCount(movie)} ភាគ`;
}

function formatKhmerEpNumber(num) {
  return String(num).padStart(2, '0');
}

function openTelegramContact() {
  window.open(ADMIN_TELEGRAM_URL, '_blank', 'noopener,noreferrer');
}

function getInitials(name) {
  const clean = (name || "User").trim();
  const parts = clean.split(/\s+/);
  return parts.length > 1 ? (parts[0][0] + parts[1][0]).toUpperCase() : clean.slice(0, 2).toUpperCase();
}

function renderAvatarBadge(sizeClass = "w-8 h-8 text-xs") {
  if (userState.avatar) {
    return `<img src="${userState.avatar}" alt="Avatar" class="${sizeClass} rounded-full object-cover border-2 border-violet-500/50 shadow-lg shrink-0" />`;
  }
  return `<div class="${sizeClass} rounded-full bg-gradient-to-tr from-violet-600 to-fuchsia-600 text-white font-extrabold flex items-center justify-center border-2 border-violet-400/40 shadow-lg shrink-0">${userState.initials || getInitials(userState.name)}</div>`;
}

function buildPosterCardHtml(movie, onClickCode) {
  const imgSrc = movie.poster || movie.thumbnail || movie.cover || movie.image || '';
  return `
    <div onclick="${onClickCode}" class="poster-tile-card cursor-pointer group">
      ${imgSrc ? `<img src="${imgSrc}" alt="${movie.title || 'Movie Poster'}" loading="lazy" class="poster-img" onerror="this.style.display='none'" />` : ''}
      <div class="poster-tile-title">${movie.title || 'គ្មានចំណងជើង'}</div>
    </div>
  `;
}

function updateProfileModalUI() {
  const avatarWrap = document.getElementById('profile-avatar-wrap');
  if (avatarWrap) {
    avatarWrap.innerHTML = renderAvatarBadge("w-16 h-16 sm:w-20 sm:h-20 text-base");
  }

  const nameSpan = document.getElementById('profile-display-name');
  if (nameSpan) nameSpan.textContent = userState.name || 'គណនីរបស់ខ្ញុំ';

  const emailEl = document.getElementById('profile-display-email');
  if (emailEl) emailEl.textContent = `Email: ${userState.email || 'kousey7777@gmail.com'}`;

  const nameInput = document.getElementById('edit-profile-name');
  if (nameInput && document.activeElement !== nameInput) {
    nameInput.value = userState.name || '';
  }

  const walletEl = document.getElementById('profile-wallet-amount');
  if (walletEl) walletEl.textContent = `$${Number(userState.balance || 0).toFixed(2)}`;

  const purchasedIds = Array.isArray(userState.purchasedIds) ? userState.purchasedIds : [];
  const purchased = movies.filter(m => (purchasedIds.includes(m.id) || purchasedIds.includes(String(m.id))) && Number(m.price || 0) > 0);
  const freeList = movies.filter(m => Number(m.price || 0) === 0 && m.category !== 'ai18');

  const pCount = document.getElementById('purchased-count');
  const fCount = document.getElementById('free-count');
  if (pCount) pCount.textContent = purchased.length;
  if (fCount) fCount.textContent = freeList.length;

  const pListEl = document.getElementById('profile-purchased-list');
  if (pListEl) {
    pListEl.innerHTML = purchased.length
      ? purchased.map(m => buildPosterCardHtml(m, `closeModal('profile-modal'); watchFullMovie(${m.id}, 0);`)).join('')
      : `<p class="text-xs text-zinc-500 col-span-full">មិនទាន់មានរឿងដែលបានទិញទេ។</p>`;
  }

  const fListEl = document.getElementById('profile-free-list');
  if (fListEl) {
    fListEl.innerHTML = freeList.length
      ? freeList.map(m => buildPosterCardHtml(m, `closeModal('profile-modal'); watchFullMovie(${m.id}, 0);`)).join('')
      : `<p class="text-xs text-zinc-500 col-span-full">មិនទាន់មានរឿង Free ទេ។</p>`;
  }

  if (window.lucide) lucide.createIcons();
}

function saveState() {
  movies = sanitizeMoviesList(movies);
  try { localStorage.setItem('pro_movies_v25', JSON.stringify(movies)); } catch (e) {}
  try { localStorage.setItem('pro_user_v25', JSON.stringify(userState)); } catch (e) {}
  renderNavbarRight();
  updateQuickUploadButton();
  updateProfileModalUI();
  renderHeroSlide(heroSlideIndex);
  syncAdminQrUploadVisibility();
}

function updateQuickUploadButton() {
  const btns = [
    document.getElementById('home-quick-upload-btn'),
    document.getElementById('section-upload-new-btn')
  ];

  btns.forEach((btn) => {
    if (!btn) return;
    if (isAdminAuthenticated) {
      btn.classList.remove('hidden');
      btn.classList.add('flex');
    } else {
      btn.classList.add('hidden');
      btn.classList.remove('flex');
    }
  });

  if (window.lucide) lucide.createIcons();
}

function showAccessDeniedPopup(reasonText) {
  const card = document.getElementById('access-denied-card');
  document.getElementById('access-denied-reason').textContent = reasonText;
  openModal('access-denied-modal');
  card.classList.remove('animate-denied');
  void card.offsetWidth;
  card.classList.add('animate-denied');
}

function renderNavbarRight() {
  const container = document.getElementById('nav-right-actions');
  if (!container) return;
  const adminBtnHtml = `
    <button onclick="handleAdminButtonClick()" class="nav-admin-btn nav-pill-motion hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-xs font-bold text-amber-300 shrink-0">
      <i data-lucide="shield-check" class="w-4 h-4"></i>
      <span>Admin</span>
    </button>
  `;

  if (userState.isLoggedIn) {
    container.innerHTML = `
      ${adminBtnHtml}
      <button onclick="openModal('profile-modal')" class="nav-wallet-btn nav-pill-motion flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-full bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-xs shrink-0">
        <span class="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center">
          <i data-lucide="wallet" class="w-3 h-3 sm:w-3.5 sm:h-3.5"></i>
        </span>
        <div class="text-left leading-tight">
          <div class="text-[9px] text-zinc-400">កាបូបលុយ</div>
          <div class="font-bold text-amber-300">$${Number(userState.balance || 0).toFixed(2)}</div>
        </div>
        <span class="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-amber-500/20 text-amber-300 flex items-center justify-center ml-0.5">+</span>
      </button>

      <button onclick="openModal('profile-modal')" class="nav-pill-motion flex items-center gap-1.5 sm:gap-2.5 pl-1 pr-2 sm:pr-3 py-1 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/80 shrink-0">
        ${renderAvatarBadge("w-7 h-7 sm:w-8 sm:h-8 text-[11px] sm:text-xs")}
        <div class="hidden md:block text-left leading-tight">
          <div class="text-xs font-bold text-white">${userState.name}</div>
          <div class="text-[10px] text-amber-400">${isAdminAuthenticated ? 'Admin (Free All)' : 'សមាជិក'}</div>
        </div>
        <i data-lucide="chevron-down" class="w-3.5 h-3.5 text-zinc-400 hidden sm:block"></i>
      </button>
    `;
  } else {
    container.innerHTML = `
      ${adminBtnHtml}
      <button onclick="openAuthModal('login')" class="nav-pill-motion px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white text-xs font-semibold whitespace-nowrap shrink-0">
        Login
      </button>
      <button onclick="openAuthModal('register')" class="btn-shimmer px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 text-white text-xs font-bold shadow-lg shadow-violet-600/25 whitespace-nowrap shrink-0">
        ចុះឈ្មោះ
      </button>
    `;
  }
  if (window.lucide) lucide.createIcons();
}

function handleAdult18NavClick() {
  if (isAdminAuthenticated) {
    switchView('home');
    setFilter('ai18');
    return;
  }
  document.getElementById('user-age-input').value = '';
  openModal('age18-modal');
}

function verifyAge18Submit(e) {
  e.preventDefault();
  const age = parseInt(document.getElementById('user-age-input').value, 10);
  closeModal('age18-modal');
  if (isNaN(age) || age <= 17) {
    isAge18Verified = false;
    showAccessDeniedPopup('អ្នកគ្មានសិទ្ធិចូលទំព័រនេះទេ! ផ្នែក «រឿង AI 18+ និយាយខ្មែរ» កំណត់សម្រាប់តែអ្នកអាយុ ១៨ ឆ្នាំឡើងទៅប៉ុណ្ណោះ។');
    return;
  }
  isAge18Verified = true;
  switchView('home');
  setFilter('ai18');
  openBankScanModal(5, 'រឿង AI 18+ និយាយខ្មែរ');
}

function handleAdminButtonClick() {
  if (isAdminAuthenticated) {
    switchView('admin');
    return;
  }
  document.getElementById('admin-pass-input').value = '';
  openModal('admin-login-modal');
}

function verifyAdminLogin(e) {
  e.preventDefault();
  const enteredPass = document.getElementById('admin-pass-input').value;
  closeModal('admin-login-modal');
  if (enteredPass === ADMIN_PASSWORD) {
    isAdminAuthenticated = true;
    sessionStorage.setItem('admin_auth', '1');
    userState.isLoggedIn = true;
    userState.role = 'admin';
    if (!userState.name || userState.name === 'សមាជិកថ្មី') userState.name = 'Admin';
    userState.initials = getInitials(userState.name);
    saveState();
    switchView('admin');
    showToast('ចូលផ្ទាំង Admin បានជោគជ័យ!', 'success');
  } else {
    showAccessDeniedPopup('ពាក្យសម្ងាត់ Admin មិនត្រឹមត្រូវទេ!');
  }
}

function lockAdminSession() {
  isAdminAuthenticated = false;
  sessionStorage.removeItem('admin_auth');
  switchView('home');
  renderNavbarRight();
  updateQuickUploadButton();
  showToast('បានចាកចេញពី Admin', 'info');
}

function renderAdminTable() {
  const tbody = document.getElementById('admin-movies-tbody');
  if (!tbody) return;
  tbody.innerHTML = movies.map(m => {
    const catLabel = m.category === 'ai18'
      ? `<span class="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[11px] font-bold">AI 18+</span>`
      : `<span class="px-2 py-0.5 rounded bg-violet-500/15 text-violet-300 text-[11px] font-bold">ទូទៅ</span>`;
    return `
      <tr>
        <td class="py-3 px-5 font-semibold text-white">${m.title}</td>
        <td class="py-3 px-5 text-xs">${catLabel}</td>
        <td class="py-3 px-5 text-xs text-zinc-300">${formatPostedEpisodesLabel(m)}</td>
        <td class="py-3 px-5 text-xs text-amber-300">${Number(m.price || 0) === 0 ? 'Free' : '$' + Number(m.price).toFixed(2)}</td>
        <td class="py-3 px-5 text-right">
          <div class="inline-flex items-center justify-end gap-1.5">
            <button type="button" onclick="watchFullMovie(${m.id}, 0)" class="px-3 py-1 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold transition">មើល</button>
            <button type="button" onclick="openEditMovieModal(${m.id})" class="px-3 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-xs font-bold transition">កែ / ភាគបន្ទាប់</button>
            <button type="button" onclick="deleteMovieById(${m.id})" class="px-3 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-300 text-xs font-bold transition">លុប</button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
  if (window.lucide) lucide.createIcons();
}

function setFilter(filter) {
  if (filter === 'ai18' && !isAge18Verified && !isAdminAuthenticated) {
    handleAdult18NavClick();
    return;
  }
  currentFilter = filter;
  document.querySelectorAll('.nav-link').forEach(el => el.classList.remove('active-nav', 'text-white', 'font-semibold'));
  const activeNav = document.getElementById(`nav-link-${filter}`);
  if (activeNav) activeNav.classList.add('active-nav', 'text-white', 'font-semibold');

  const heading = document.getElementById('section-heading-text');
  if (heading) {
    if (filter === 'all') heading.textContent = 'បញ្ជីរឿងថ្មីៗទាំងអស់';
    if (filter === 'free') heading.textContent = 'បញ្ជីរឿងឥតគិតថ្លៃ (Free)';
    if (filter === 'vip') heading.textContent = 'បញ្ជីរឿង VIP ពិសេស (ទិញ ១ ដង បានគ្រប់ភាគ)';
    if (filter === 'purchased') heading.textContent = 'រឿងដែលអ្នកបានទិញរួច';
    if (filter === 'ai18') heading.textContent = 'រឿង AI 18+ និយាយខ្មែរ';
  }
  renderMovies();
}

function handleMyMoviesNavClick() {
  if (!userState.isLoggedIn) {
    pendingAction = { type: 'my_movies' };
    openAuthModal('login', 'សូម Login ជាមួយ Gmail ជាមុន ដើម្បីមើលបញ្ជីរឿងដែលបានទិញ');
    return;
  }
  switchView('home');
  setFilter('purchased');
}

function renderMovies() {
  const grid = document.getElementById('movies-grid');
  if (!grid) return;
  const search = (document.getElementById('search-input')?.value || '').trim().toLowerCase();
  const list = sanitizeMoviesList(movies);

  const filtered = list.filter(m => {
    const matchText = !search || String(m.title || '').toLowerCase().includes(search) || String(m.genre || '').toLowerCase().includes(search);
    const isPurchased = userState.isLoggedIn && Array.isArray(userState.purchasedIds) && (userState.purchasedIds.includes(m.id) || userState.purchasedIds.includes(String(m.id)));
    const isAi18 = m.category === 'ai18';

    if (!matchText) return false;
    if (currentFilter === 'ai18') return isAi18 && (isAge18Verified || isAdminAuthenticated);
    if (currentFilter === 'all') return !isAi18;
    if (currentFilter === 'free') return !isAi18 && Number(m.price || 0) === 0;
    if (currentFilter === 'vip') return !isAi18 && Number(m.price || 0) > 0;
    if (currentFilter === 'purchased') return isPurchased;
    return true;
  });

  const badge = document.getElementById('movies-count-badge');
  if (badge) badge.textContent = `បង្ហាញ ${filtered.length} រឿង`;

  if (!filtered.length) {
    grid.innerHTML = `<div class="col-span-full text-center py-16 text-zinc-500 text-sm">មិនមានរឿងក្នុងផ្នែកនេះទេ។</div>`;
    return;
  }

  grid.innerHTML = filtered.map(movie => buildPosterCardHtml(movie, `handleMovieClick(${movie.id})`)).join('');

  if (window.lucide) window.lucide.createIcons();
}

function handleMovieClick(movieId) {
  const movie = movies.find(m => m.id === movieId);
  if (!movie) return;

  if (isAdminAuthenticated) {
    watchFullMovie(movie.id, 0);
    return;
  }

  if (movie.category === 'ai18') {
    if (!isAge18Verified) {
      handleAdult18NavClick();
      return;
    }
    const isPurchasedAi18 = userState.isLoggedIn && Array.isArray(userState.purchasedIds) && userState.purchasedIds.includes(movie.id);
    if (isPurchasedAi18) {
      watchFullMovie(movie.id, 0);
      return;
    }
    openBankScanModal(Number(movie.price || 5), movie.title);
    return;
  }

  const isVip = Number(movie.price || 0) > 0;
  const isPurchased = userState.isLoggedIn && Array.isArray(userState.purchasedIds) && userState.purchasedIds.includes(movie.id);

  if (!isVip || isPurchased) {
    watchFullMovie(movie.id, 0);
    return;
  }

  openBankScanModal(Number(movie.price || 1), movie.title);
}

function watchFullMovie(movieId, epIndex = 0) {
  const movie = movies.find(m => m.id === movieId);
  if (!movie) return;
  activePlayerMovieId = movie.id;
  activePlayerEpisodeIndex = epIndex;

  document.getElementById('player-title').textContent = movie.title;
  document.getElementById('player-subtitle').textContent = `${movie.genre || ''} • ${formatPostedEpisodesLabel(movie)}`;
  document.getElementById('player-movie-desc').textContent = movie.desc || '';
  const posterEl = document.getElementById('player-top-poster');
  if (posterEl) {
    posterEl.style.display = 'block';
    posterEl.src = movie.poster || '';
  }

  updateReactionUI(movie.id);

  const videoBox = document.getElementById('player-video-box');
  const epUrls = Array.isArray(movie.episodeUrls) && movie.episodeUrls.length ? movie.episodeUrls : [movie.video];
  const currentUrl = epUrls[epIndex] || movie.video || '';

  if (currentUrl && (currentUrl.includes('youtube.com/embed') || currentUrl.includes('youtu.be'))) {
    videoBox.innerHTML = `<iframe src="${currentUrl}" class="w-full h-full" allowfullscreen allow="autoplay; encrypted-media"></iframe>`;
  } else if (currentUrl) {
    videoBox.innerHTML = `<video src="${currentUrl}" controls autoplay class="w-full h-full bg-black"></video>`;
  } else {
    videoBox.innerHTML = `<div class="w-full h-full flex items-center justify-center text-zinc-400 text-xs">មិនទាន់មាន Link វីដេអូ</div>`;
  }

  const epBox = document.getElementById('player-episodes-box');
  const totalEps = getPostedEpisodesCount(movie);
  epBox.innerHTML = Array.from({ length: totalEps }, (_, i) => `
    <button onclick="watchFullMovie(${movie.id}, ${i})"
      class="ep-btn-motion px-2.5 py-2 rounded-xl text-xs font-bold border text-center ${i === epIndex ? 'bg-violet-600 text-white border-violet-400' : 'bg-zinc-950 text-zinc-300 border-zinc-800 hover:border-violet-500/40'}">
      ភាគទី ${formatKhmerEpNumber(i + 1)}
    </button>
  `).join('');

  openModal('player-modal');
}

function closePlayer() {
  const videoBox = document.getElementById('player-video-box');
  if (videoBox) videoBox.innerHTML = '';
  closeModal('player-modal');
}

function getMovieReaction(movieId) {
  const key = String(movieId);
  if (!movieReactions[key]) movieReactions[key] = { likes: 0, liked: false, hearts: 0 };
  return movieReactions[key];
}

function saveReactions() {
  try { localStorage.setItem('pro_movie_reactions_v1', JSON.stringify(movieReactions)); } catch (e) {}
}

function updateReactionUI(movieId) {
  const rx = getMovieReaction(movieId);
  const likeCountEl = document.getElementById('movie-like-count');
  const heartCountEl = document.getElementById('movie-heart-count');
  if (likeCountEl) likeCountEl.textContent = rx.likes;
  if (heartCountEl) heartCountEl.textContent = rx.hearts;
}

function toggleMovieLike() {
  if (!activePlayerMovieId) return;
  const rx = getMovieReaction(activePlayerMovieId);
  rx.liked = !rx.liked;
  rx.likes = Math.max(0, rx.likes + (rx.liked ? 1 : -1));
  saveReactions();
  updateReactionUI(activePlayerMovieId);
}

function giveMovieHeart(e) {
  if (!activePlayerMovieId) return;
  const rx = getMovieReaction(activePlayerMovieId);
  rx.hearts = (rx.hearts || 0) + 1;
  saveReactions();
  updateReactionUI(activePlayerMovieId);
  const el = document.createElement('div');
  el.className = 'floating-heart';
  el.style.left = (e?.clientX || window.innerWidth / 2) + 'px';
  el.style.top = (e?.clientY || window.innerHeight / 2) + 'px';
  el.textContent = '❤️';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 980);
}

function shareCurrentMovie() {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(window.location.href).catch(() => {});
  }
  showToast('បានចម្លង Link Share រួចរាល់!', 'success');
}

function getActiveHeroSlides() {
  const fromMovies = sanitizeMoviesList(movies).filter(m => m.category !== 'ai18').slice(0, 4).map(m => ({
    movieId: m.id,
    title: m.title,
    desc: m.desc,
    poster: m.poster
  }));
  return fromMovies.length ? fromMovies : DEFAULT_MOVIES;
}

function renderHeroSlide(index) {
  const slides = getActiveHeroSlides();
  heroSlideIndex = ((index % slides.length) + slides.length) % slides.length;
  const slide = slides[heroSlideIndex];
  const titleEl = document.getElementById('hero-slide-title');
  const descEl = document.getElementById('hero-slide-desc');
  const imgEl = document.getElementById('hero-carousel-img');
  const badgeEl = document.getElementById('hero-carousel-badge');
  const capEl = document.getElementById('hero-carousel-caption');
  const dotsEl = document.getElementById('hero-carousel-dots');

  if (titleEl) titleEl.textContent = slide.title;
  if (descEl) descEl.textContent = slide.desc;
  if (imgEl) imgEl.src = slide.poster;
  if (badgeEl) badgeEl.textContent = `Slide ${heroSlideIndex + 1} / ${slides.length}`;
  if (capEl) capEl.textContent = slide.title;
  if (dotsEl) {
    dotsEl.innerHTML = slides.map((_, idx) => `
      <button type="button" onclick="goToHeroSlide(${idx})"
        class="h-2 rounded-full transition-all ${idx === heroSlideIndex ? 'w-5 bg-violet-400' : 'w-2 bg-white/40'}"></button>
    `).join('');
  }
}

function nextHeroSlide() { renderHeroSlide(heroSlideIndex + 1); }
function prevHeroSlide() { renderHeroSlide(heroSlideIndex - 1); }
function goToHeroSlide(idx) { renderHeroSlide(idx); }
function openCurrentHeroSlide() {
  const slide = getActiveHeroSlides()[heroSlideIndex];
  if (slide && slide.movieId) handleMovieClick(slide.movieId);
}

function openAuthModal(tab = 'login', customSubtitle = null) {
  switchAuthTab(tab);
  const sub = document.getElementById('auth-subtitle');
  if (sub && customSubtitle) sub.textContent = customSubtitle;
  openModal('auth-modal');
}

function closeAuthModal() {
  pendingAction = null;
  closeModal('auth-modal');
}

function switchAuthTab(tab) {
  const loginForm = document.getElementById('login-form');
  const regForm = document.getElementById('register-form');
  const loginTabBtn = document.getElementById('tab-login-btn');
  const regTabBtn = document.getElementById('tab-register-btn');
  if (tab === 'login') {
    loginForm.classList.remove('hidden');
    regForm.classList.add('hidden');
    loginTabBtn.className = 'py-2 rounded-lg bg-violet-600 text-white transition';
    regTabBtn.className = 'py-2 rounded-lg text-zinc-400 hover:text-white transition';
  } else {
    loginForm.classList.add('hidden');
    regForm.classList.remove('hidden');
    regTabBtn.className = 'py-2 rounded-lg bg-violet-600 text-white transition';
    loginTabBtn.className = 'py-2 rounded-lg text-zinc-400 hover:text-white transition';
  }
}

function handleLoginSubmit(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim();
  userState.isLoggedIn = true;
  userState.email = email;
  if (!userState.name || userState.name === "សមាជិកថ្មី") userState.name = email.split('@')[0] || "សមាជិក";
  userState.initials = getInitials(userState.name);
  saveState();
  renderMovies();
  closeModal('auth-modal');
  showToast('ចូលគណនីបានជោគជ័យ!', 'success');
}

function handleRegisterSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('reg-name').value.trim() || "សមាជិកថ្មី";
  const email = document.getElementById('reg-email').value.trim();
  userState.isLoggedIn = true;
  userState.name = name;
  userState.initials = getInitials(name);
  userState.email = email;
  userState.avatar = "";
  userState.balance = 0.00;
  userState.purchasedIds = [];
  saveState();
  renderMovies();
  closeModal('auth-modal');
  showToast('ចុះឈ្មោះគណនីថ្មីបានជោគជ័យ!', 'success');
}

function logoutUser() {
  userState.isLoggedIn = false;
  userState.role = "user";
  saveState();
  if (currentFilter === 'purchased') setFilter('all');
  else renderMovies();
  closeModal('profile-modal');
  showToast('អ្នកបានចាកចេញពីគណនីរួចរាល់។', 'info');
}

function autoSaveProfileName(val) {
  const clean = String(val || '').trim();
  if (!clean) return;
  userState.name = clean;
  userState.initials = getInitials(clean);
  try { localStorage.setItem('pro_user_v25', JSON.stringify(userState)); } catch (e) {}
  renderNavbarRight();
  const nameSpan = document.getElementById('profile-display-name');
  if (nameSpan) nameSpan.textContent = userState.name;
  const avatarWrap = document.getElementById('profile-avatar-wrap');
  if (avatarWrap) avatarWrap.innerHTML = renderAvatarBadge("w-16 h-16 sm:w-20 sm:h-20 text-base");
}

function handleProfileAvatarSelect(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (evt) => {
    userState.avatar = evt.target.result;
    saveState();
    showToast('បានផ្លាស់ប្តូររូប Avatar រួចរាល់!', 'success');
  };
  reader.readAsDataURL(file);
}

function openBankScanModal(amount = 5, movieTitle = '') {
  const amtInput = document.getElementById('topup-amount-input');
  const hintEl = document.getElementById('bank-modal-movie-hint');
  if (amtInput) amtInput.value = Math.max(0.5, Number(amount) || 5);
  if (hintEl) {
    hintEl.textContent = movieTitle
      ? `ស្កេនបង់លុយសម្រាប់មើល៖ ${movieTitle}`
      : 'ABA / ACLEDA';
  }
  updateBankQrPreview();
  openModal('bank-scan-modal');
}

function selectBankMethod(method) {
  selectedBankMethod = method;
  updateBankQrPreview();
}

function setTopupAmount(val) {
  const el = document.getElementById('topup-amount-input');
  if (el) el.value = val;
  updateBankQrPreview();
}

function updateBankQrPreview() {
  const amt = parseFloat(document.getElementById('topup-amount-input')?.value) || 0;
  const labelEl = document.getElementById('bank-qr-label');
  const imgEl = document.getElementById('bank-qr-image');
  const accEl = document.getElementById('bank-account-info');
  if (labelEl) labelEl.textContent = `${selectedBankMethod} • $${amt.toFixed(2)}`;
  if (imgEl) imgEl.src = getActiveQrSrc(selectedBankMethod);
  if (accEl) accEl.textContent = BANK_ACCOUNT_DETAILS[selectedBankMethod] || '';
  syncAdminQrUploadVisibility();
}

function handleCustomQrFileUpload(e) {
  if (!isAdminAuthenticated) return;
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (evt) => {
    personalQrMap[selectedBankMethod] = evt.target.result;
    try { localStorage.setItem('pro_personal_qr_v2', JSON.stringify(personalQrMap)); } catch (err) {}
    updateBankQrPreview();
    showToast('បានប្តូររូប QR Code រួចរាល់!', 'success');
  };
  reader.readAsDataURL(file);
}

function handleReceiptSelect(e) {
  const file = e.target.files[0];
  const statusEl = document.getElementById('topup-receipt-status');
  if (!file) {
    uploadedReceiptName = '';
    if (statusEl) statusEl.textContent = '';
    return;
  }
  uploadedReceiptName = file.name;
  if (statusEl) statusEl.textContent = `✓ បានភ្ជាប់វិក្កយបត្រ៖ ${file.name}`;
}

function parseEpisodeUrlsTextarea(rawText) {
  return String(rawText || '')
    .split(/\r?\n/)
    .map(line => normalizePlayableVideoUrl(line))
    .filter(Boolean);
}

function triggerNewMovieUpload() {
  if (!isAdminAuthenticated) {
    showAccessDeniedPopup('មុខងារ Upload រឿងថ្មី កំណត់សម្រាប់តែ Admin ប៉ុណ្ណោះ!');
    return;
  }
  newMovieUploadedPosterData = "";
  const form = document.getElementById('upload-movie-form');
  if (form) form.reset();
  toggleNewMoviePriceInput();
  openModal('upload-movie-modal');
}

function toggleNewMoviePriceInput() {
  const typeEl = document.getElementById('new-movie-price-type');
  const wrapEl = document.getElementById('new-movie-price-wrap');
  if (!typeEl || !wrapEl) return;
  if (typeEl.value === 'vip') {
    wrapEl.classList.remove('hidden');
  } else {
    wrapEl.classList.add('hidden');
  }
}

function handleNewMoviePosterFile(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (evt) => {
    newMovieUploadedPosterData = evt.target.result || "";
    const urlInput = document.getElementById('new-movie-poster-url');
    if (urlInput && newMovieUploadedPosterData) {
      urlInput.value = "";
    }
  };
  reader.readAsDataURL(file);
}

function normalizePlayableVideoUrl(rawUrl) {
  const clean = String(rawUrl || '').trim();
  if (!clean) return "";
  const watchMatch = clean.match(/youtube\.com\/watch\?v=([A-Za-z0-9_-]{6,})/);
  if (watchMatch) return `https://www.youtube.com/embed/${watchMatch[1]}`;
  const shortMatch = clean.match(/youtu\.be\/([A-Za-z0-9_-]{6,})/);
  if (shortMatch) return `https://www.youtube.com/embed/${shortMatch[1]}`;
  return clean;
}

function handleUploadMovieSubmit(e) {
  e.preventDefault();
  if (!isAdminAuthenticated) return;
  const title = (document.getElementById('new-movie-title')?.value || '').trim();
  if (!title) {
    showToast('សូមបញ្ចូលចំណងជើងរឿង!', 'info');
    return;
  }

  const category = document.getElementById('new-movie-category')?.value === 'ai18' ? 'ai18' : 'standard';
  const defaultGenre = category === 'ai18' ? 'AI 18+ • និយាយខ្មែរ' : 'វាយប្រហារ / សម្រាយរឿង';
  const genre = (document.getElementById('new-movie-genre')?.value || defaultGenre).trim();

  const video = normalizePlayableVideoUrl(document.getElementById('new-movie-video')?.value || '');
  const nextEpUrls = parseEpisodeUrlsTextarea(document.getElementById('new-movie-next-episodes')?.value || '');
  const episodeUrls = [...(video ? [video] : []), ...nextEpUrls];

  const inputEpCount = Math.max(1, parseInt(document.getElementById('new-movie-episodes')?.value || '1', 10) || 1);
  const epCount = Math.max(inputEpCount, episodeUrls.length);

  const priceType = document.getElementById('new-movie-price-type')?.value || 'free';
  const price = priceType === 'vip'
    ? Math.max(0.5, parseFloat(document.getElementById('new-movie-price')?.value || '1') || 1)
    : 0;

  const posterUrlInput = (document.getElementById('new-movie-poster-url')?.value || '').trim();
  const poster = newMovieUploadedPosterData || posterUrlInput || "https://i.ytimg.com/vi/e0L1S6aP1vs/hqdefault.jpg";
  const desc = (document.getElementById('new-movie-desc')?.value || '').trim() ||
    `សាច់រឿងទាំងមូលដោយសង្ខេប ងាយយល់ — ${title}។`;

  const newMovie = {
    id: Date.now(),
    title,
    genre,
    episodes: `${epCount} ភាគ`,
    episodeCount: epCount,
    episodeUrls,
    rating: "9.5",
    price,
    category,
    poster,
    video: episodeUrls[0] || video,
    desc
  };

  movies = sanitizeMoviesList([newMovie, ...movies]);
  saveState();
  renderMovies();
  if (isAdminAuthenticated) renderAdminTable();
  closeModal('upload-movie-modal');
  showToast('បាន Upload រឿងថ្មីរួចរាល់!', 'success');
}

function toggleEditMoviePriceInput() {
  const typeEl = document.getElementById('edit-movie-price-type');
  const wrapEl = document.getElementById('edit-movie-price-wrap');
  if (!typeEl || !wrapEl) return;
  if (typeEl.value === 'vip') {
    wrapEl.classList.remove('hidden');
  } else {
    wrapEl.classList.add('hidden');
  }
}

function handleEditMoviePosterFile(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (evt) => {
    editMovieUploadedPosterData = evt.target.result || "";
    const urlInput = document.getElementById('edit-movie-poster-url');
    if (urlInput && editMovieUploadedPosterData) {
      urlInput.value = "";
    }
  };
  reader.readAsDataURL(file);
}

function openEditMovieModal(movieId) {
  if (!isAdminAuthenticated) {
    showAccessDeniedPopup('មុខងារកែរឿង កំណត់សម្រាប់តែ Admin ប៉ុណ្ណោះ!');
    return;
  }
  const movie = movies.find(m => String(m.id) === String(movieId));
  if (!movie) return;

  editMovieUploadedPosterData = "";
  document.getElementById('edit-movie-id').value = movie.id;
  document.getElementById('edit-movie-title').value = movie.title || '';
  document.getElementById('edit-movie-genre').value = movie.genre || '';
  document.getElementById('edit-movie-category').value = movie.category === 'ai18' ? 'ai18' : 'standard';
  document.getElementById('edit-movie-episodes').value = getPostedEpisodesCount(movie);

  const isVip = Number(movie.price || 0) > 0;
  document.getElementById('edit-movie-price-type').value = isVip ? 'vip' : 'free';
  document.getElementById('edit-movie-price').value = isVip ? Number(movie.price).toFixed(2) : '1.00';
  toggleEditMoviePriceInput();

  document.getElementById('edit-movie-poster-url').value = movie.poster || '';
  const fileInput = document.getElementById('edit-movie-poster-file');
  if (fileInput) fileInput.value = '';

  const allUrls = Array.isArray(movie.episodeUrls) && movie.episodeUrls.length
    ? movie.episodeUrls
    : (movie.video ? [movie.video] : []);

  document.getElementById('edit-movie-video').value = allUrls[0] || movie.video || '';
  document.getElementById('edit-movie-next-episodes').value = allUrls.slice(1).join('\n');
  document.getElementById('edit-movie-desc').value = movie.desc || '';

  openModal('edit-movie-modal');
}

function handleEditMovieSubmit(e) {
  e.preventDefault();
  if (!isAdminAuthenticated) return;

  const movieId = document.getElementById('edit-movie-id')?.value;
  const idx = movies.findIndex(m => String(m.id) === String(movieId));
  if (idx === -1) return;

  const title = (document.getElementById('edit-movie-title')?.value || '').trim();
  if (!title) {
    showToast('សូមបញ្ចូលចំណងជើងរឿង!', 'info');
    return;
  }

  const category = document.getElementById('edit-movie-category')?.value === 'ai18' ? 'ai18' : 'standard';
  const genre = (document.getElementById('edit-movie-genre')?.value || 'វាយប្រហារ / សម្រាយរឿង').trim();

  const video = normalizePlayableVideoUrl(document.getElementById('edit-movie-video')?.value || '');
  const nextEpUrls = parseEpisodeUrlsTextarea(document.getElementById('edit-movie-next-episodes')?.value || '');
  const episodeUrls = [...(video ? [video] : []), ...nextEpUrls];

  const inputEpCount = Math.max(1, parseInt(document.getElementById('edit-movie-episodes')?.value || '1', 10) || 1);
  const epCount = Math.max(inputEpCount, episodeUrls.length);

  const priceType = document.getElementById('edit-movie-price-type')?.value || 'free';
  const price = priceType === 'vip'
    ? Math.max(0.5, parseFloat(document.getElementById('edit-movie-price')?.value || '1') || 1)
    : 0;

  const posterUrlInput = (document.getElementById('edit-movie-poster-url')?.value || '').trim();
  const poster = editMovieUploadedPosterData || posterUrlInput || movies[idx].poster || "https://i.ytimg.com/vi/e0L1S6aP1vs/hqdefault.jpg";
  const desc = (document.getElementById('edit-movie-desc')?.value || '').trim() || movies[idx].desc || '';

  movies[idx] = {
    ...movies[idx],
    title,
    genre,
    category,
    episodes: `${epCount} ភាគ`,
    episodeCount: epCount,
    episodeUrls,
    price,
    poster,
    video: episodeUrls[0] || video,
    desc
  };

  saveState();
  renderAdminTable();
  renderMovies();
  closeModal('edit-movie-modal');
  showToast('បានរក្សាទុកការកែ និងភាគបន្ទាប់រួចរាល់!', 'success');
}

function deleteMovieById(movieId) {
  if (!isAdminAuthenticated) {
    showAccessDeniedPopup('មុខងារលុបរឿង កំណត់សម្រាប់តែ Admin ប៉ុណ្ណោះ!');
    return;
  }
  movies = movies.filter(m => String(m.id) !== String(movieId));
  saveState();
  renderAdminTable();
  renderMovies();
  showToast('បានលុបរឿងចេញពីបញ្ជី!', 'info');
}

document.addEventListener('DOMContentLoaded', () => {
  renderNavbarRight();
  updateQuickUploadButton();
  renderHeroSlide(0);
  renderMovies();
  updateProfileModalUI();
  if (window.lucide) window.lucide.createIcons();
});
