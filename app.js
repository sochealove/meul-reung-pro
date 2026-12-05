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
  poster: "https://i9.ytimg.com/vi_webp/ZwpLRkma1tg/mqdefault.webp?v=6a311160&sqp=CNSPzNgG&rs=AOn4CLDfP0Ul8BhDAZ3uuAAUfMgaNQ_fnw",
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
  poster: "https://i9.ytimg.com/vi_webp/BWUApootPYU/mqdefault.webp?v=6a2d414a&sqp=CKyUzNgG&rs=AOn4CLCvwsDi4USfut8EmynLZfR4pN5Z-g",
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
  poster: "https://i9.ytimg.com/vi_webp/Cnyt_67MYY4/mqdefault.webp?v=6a37b5fe&sqp=CNiWzNgG&rs=AOn4CLB93nLWVZxShTBjIq_l6Eq1yiHrfQ",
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
  poster: "https://i9.ytimg.com/vi/go0emFRrdiI/mqdefault.jpg?v=6a254753&sqp=CIynzNgG&rs=AOn4CLB1wMJiwku3LOhSQgilXeNMolGsfQ",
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
    price: 0,
    category: "ai18",
    poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=800&q=80",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    videoType: "embed",
    desc: "រឿង AI 18+ និយាយខ្មែរ កំណត់សម្រាប់តែអ្នកដែលមានអាយុ ១៨ ឆ្នាំឡើងទៅប៉ុណ្ណោះ។"
  }
];

const MEDIA_DB_NAME = 'MeulReungProMediaDB';
const MEDIA_STORE_NAME = 'videos';
let mediaDb = null;
const mediaBlobUrlCache = new Map();

function openMediaDB() {
  return new Promise((resolve) => {
    if (mediaDb) return resolve(mediaDb);
    if (!window.indexedDB) return resolve(null);
    const req = indexedDB.open(MEDIA_DB_NAME, 1);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(MEDIA_STORE_NAME)) {
        db.createObjectStore(MEDIA_STORE_NAME);
      }
    };
    req.onsuccess = (e) => {
      mediaDb = e.target.result;
      resolve(mediaDb);
    };
    req.onerror = () => resolve(null);
  });
}

async function saveVideoBlobToDB(key, blob) {
  const db = await openMediaDB();
  if (!db || !blob) return;
  return new Promise((resolve) => {
    const tx = db.transaction(MEDIA_STORE_NAME, 'readwrite');
    tx.objectStore(MEDIA_STORE_NAME).put(blob, key);
    tx.oncomplete = () => {
      mediaBlobUrlCache.delete(key);
      resolve(true);
    };
    tx.onerror = () => resolve(false);
  });
}

async function getVideoUrlFromDB(key) {
  if (!key) return null;
  if (mediaBlobUrlCache.has(key)) return mediaBlobUrlCache.get(key);
  const db = await openMediaDB();
  if (!db) return null;
  return new Promise((resolve) => {
    const tx = db.transaction(MEDIA_STORE_NAME, 'readonly');
    const req = tx.objectStore(MEDIA_STORE_NAME).get(key);
    req.onsuccess = () => {
      if (req.result instanceof Blob) {
        const url = URL.createObjectURL(req.result);
        mediaBlobUrlCache.set(key, url);
        resolve(url);
      } else {
        resolve(null);
      }
    };
    req.onerror = () => resolve(null);
  });
}

function generateUniqueMovieId() {
  const existingIds = new Set(movies.map(m => Number(m.id)));
  let newId = Date.now() * 1000 + Math.floor(Math.random() * 999);
  while (existingIds.has(newId)) {
    newId += 1;
  }
  return newId;
}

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
    const match = String(item.episodes || '').match(/\d+/);
    const parsedNum = match ? parseInt(match[0], 10) : 1;
    const explicitCount = Number(item.episodeCount) || parsedNum;
    const count = Math.max(1, urls.length, explicitCount);
    out.push({
      ...item,
      episodeUrls: urls,
      episodeCount: count,
      episodes: `${count} ភាគ`
    });
  }
  return out;
}

const rawSavedMovies = JSON.parse(localStorage.getItem('pro_movies_v25') || localStorage.getItem('pro_movies_v24') || localStorage.getItem('pro_movies_v23') || 'null');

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

let userState = JSON.parse(localStorage.getItem('pro_user_v25') || localStorage.getItem('pro_user_v24') || localStorage.getItem('pro_user_v23') || 'null') || {
  isLoggedIn: false,
  role: "user",
  name: "សមាជិកថ្មី",
  initials: "SM",
  email: "",
  avatar: "",
  balance: 0.00,
  purchasedIds: []
};

let isAdminAuthenticated = sessionStorage.getItem('admin_auth') === '1';
let isAge18Verified = false;
let currentFilter = 'all';
let pendingAction = null;
let selectedBankMethod = 'ABA';
let tempAvatarData = null;
let uploadedReceiptName = '';

let uploadedPosterData = null;
let uploadedVideoFileBlob = null;
let uploadedVideoFileName = null;
let addedEpisodeVideoBlob = null;
let addedEpisodeVideoName = null;

let activePlayerMovieId = null;
let activePlayerEpisodeIndex = 0;

let heroSlideIndex = 0;
let heroSlideTimer = null;

function getMovieReaction(movieId) {
  const key = String(movieId);
  if (!movieReactions[key]) {
    movieReactions[key] = { likes: 0, liked: false, hearts: 0 };
  }
  return movieReactions[key];
}

function saveReactions() {
  try {
    localStorage.setItem('pro_movie_reactions_v1', JSON.stringify(movieReactions));
  } catch (e) {}
}

function updateReactionUI(movieId) {
  const rx = getMovieReaction(movieId);
  const likeCountEl = document.getElementById('movie-like-count');
  const heartCountEl = document.getElementById('movie-heart-count');
  const likeBtn = document.getElementById('btn-movie-like');

  if (likeCountEl) likeCountEl.textContent = rx.likes;
  if (heartCountEl) heartCountEl.textContent = rx.hearts;

  if (likeBtn) {
    likeBtn.className = rx.liked
      ? 'reaction-btn px-3.5 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/60 text-sky-200 text-xs font-extrabold flex items-center gap-2 shadow-lg shadow-sky-500/15'
      : 'reaction-btn px-3.5 py-2 rounded-xl bg-zinc-950 hover:bg-zinc-800 border border-zinc-700/80 text-zinc-200 text-xs font-bold flex items-center gap-2';
  }
}

function spawnFloatingHeart(clientX, clientY) {
  const el = document.createElement('div');
  el.className = 'floating-heart';
  const drift = (Math.random() * 44 - 22).toFixed(0) + 'px';
  el.style.setProperty('--drift', drift);
  const x = typeof clientX === 'number' && clientX > 0 ? clientX : window.innerWidth / 2;
  const y = typeof clientY === 'number' && clientY > 0 ? clientY : window.innerHeight / 2;
  el.style.left = x + 'px';
  el.style.top = y + 'px';
  el.textContent = '❤️';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 980);
}

function toggleMovieLike() {
  if (!activePlayerMovieId) return;
  const rx = getMovieReaction(activePlayerMovieId);
  rx.liked = !rx.liked;
  rx.likes = Math.max(0, rx.likes + (rx.liked ? 1 : -1));
  saveReactions();
  updateReactionUI(activePlayerMovieId);
  showToast(rx.liked ? 'អ្នកបាន Like រឿងនេះ!' : 'បានដក Like រឿងនេះ', 'info');
}

function giveMovieHeart(e) {
  if (!activePlayerMovieId) return;
  const rx = getMovieReaction(activePlayerMovieId);
  rx.hearts = (rx.hearts || 0) + 1;
  saveReactions();
  updateReactionUI(activePlayerMovieId);

  const wrap = document.getElementById('heart-icon-wrap');
  if (wrap) {
    wrap.classList.remove('heart-pop');
    void wrap.offsetWidth;
    wrap.classList.add('heart-pop');
  }

  spawnFloatingHeart(e?.clientX, e?.clientY);
  showToast('❤️ អរគុណដែលបានឲ្យបេះដូងដល់រឿងនេះ!', 'success');
}

function shareCurrentMovie() {
  if (!activePlayerMovieId) return;
  const movie = movies.find(m => m.id === activePlayerMovieId);
  const shareText = `${movie ? movie.title : 'មើលរឿង Pro'} • ${window.location.href}`;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(shareText).catch(() => {});
  }
  showToast('បានចម្លងតំណភ្ជាប់ Share រឿងរួចរាល់!', 'success');
}

function triggerNewMovieUpload() {
  if (isAdminAuthenticated) {
    openMovieFormModal(null);
  } else {
    pendingAction = { type: 'open_new_movie_form' };
    document.getElementById('admin-pass-input').value = '';
    openModal('admin-login-modal');
  }
}

function getActiveHeroSlides() {
  const fromMovies = sanitizeMoviesList(movies).slice(0, 4).map(m => ({
    movieId: m.id,
    title: m.title,
    desc: m.desc,
    poster: m.poster,
    badge: m.category === 'ai18' ? 'AI 18+ • និយាយខ្មែរ' : (m.price === 0 ? 'ឥតគិតថ្លៃ (FREE)' : `VIP • ${formatPostedEpisodesLabel(m)}`)
  }));
  return fromMovies.length ? fromMovies : DEFAULT_MOVIES;
}

function renderHeroSlide(index) {
  const slides = getActiveHeroSlides();
  heroSlideIndex = ((index % slides.length) + slides.length) % slides.length;
  const slide = slides[heroSlideIndex];

  document.getElementById('hero-slide-title').textContent = slide.title;
  document.getElementById('hero-slide-desc').textContent = slide.desc;
  document.getElementById('hero-carousel-img').src = slide.poster;
  document.getElementById('hero-carousel-badge').textContent = `Slide ${heroSlideIndex + 1}/${slides.length} • ${slide.badge}`;
  document.getElementById('hero-carousel-caption').textContent = slide.title;

  const dotsEl = document.getElementById('hero-carousel-dots');
  dotsEl.innerHTML = slides.map((_, idx) => `
    <button type="button" onclick="goToHeroSlide(${idx})" aria-label="Slide ${idx + 1}"
      class="h-2 rounded-full transition-all ${idx === heroSlideIndex ? 'w-5 bg-violet-400' : 'w-2 bg-white/40 hover:bg-white/75'}"></button>
  `).join('');
}

function nextHeroSlide() {
  renderHeroSlide(heroSlideIndex + 1);
  restartHeroAutoSlide();
}

function prevHeroSlide() {
  renderHeroSlide(heroSlideIndex - 1);
  restartHeroAutoSlide();
}

function goToHeroSlide(idx) {
  renderHeroSlide(idx);
  restartHeroAutoSlide();
}

function openCurrentHeroSlide() {
  const slides = getActiveHeroSlides();
  const slide = slides[heroSlideIndex];
  if (slide && slide.movieId) {
    handleMovieClick(slide.movieId);
  }
}

function restartHeroAutoSlide() {
  if (heroSlideTimer) clearInterval(heroSlideTimer);
  heroSlideTimer = setInterval(() => {
    renderHeroSlide(heroSlideIndex + 1);
  }, 4500);
}

function getPostedEpisodesCount(movie) {
  const urls = Array.isArray(movie.episodeUrls) ? movie.episodeUrls.filter(Boolean) : [];
  const match = String(movie.episodes || '').match(/\d+/);
  const parsedNum = match ? parseInt(match[0], 10) : 1;
  const explicitCount = Number(movie.episodeCount) || parsedNum;
  return Math.max(1, Math.min(500, Math.max(urls.length, explicitCount)));
}

function formatPostedEpisodesLabel(movie) {
  const count = getPostedEpisodesCount(movie);
  return `${count} ភាគ`;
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

function saveState() {
  movies = sanitizeMoviesList(movies);
  try {
    localStorage.setItem('pro_movies_v25', JSON.stringify(movies));
  } catch (err) {
    showToast('កំពុងរក្សាទុកទិន្នន័យរឿងក្នុង IndexedDB និង Session', 'info');
  }
  try {
    localStorage.setItem('pro_user_v25', JSON.stringify(userState));
  } catch (err) {
    showToast('រូបភាព Profile ធំ — កំពុងប្រើក្នុង Session បច្ចុប្បន្ន', 'info');
  }
  renderNavbarRight();
  updateQuickUploadButton();
  updateProfileModalUI();
  renderHeroSlide(heroSlideIndex);
  syncAdminQrUploadVisibility();
}

function updateQuickUploadButton() {
  const btn = document.getElementById('home-quick-upload-btn');
  if (!btn) return;
  if (isAdminAuthenticated) {
    btn.classList.remove('hidden');
    btn.classList.add('flex');
  } else {
    btn.classList.add('hidden');
    btn.classList.remove('flex');
  }
  lucide.createIcons();
}

function selectUploadSection(section) {
  document.getElementById('movie-target-section').value = section;
  const btnFree = document.getElementById('btn-sec-free');
  const btnVip = document.getElementById('btn-sec-vip');
  const btnAi18 = document.getElementById('btn-sec-ai18');
  const priceInput = document.getElementById('movie-price');

  btnFree.className = 'px-3 py-2.5 rounded-xl text-xs font-bold border transition flex items-center justify-center gap-1.5 bg-zinc-950 text-emerald-300 border-zinc-700 hover:border-emerald-500/50';
  btnVip.className = 'px-3 py-2.5 rounded-xl text-xs font-bold border transition flex items-center justify-center gap-1.5 bg-zinc-950 text-amber-300 border-zinc-700 hover:border-amber-500/50';
  btnAi18.className = 'px-3 py-2.5 rounded-xl text-xs font-bold border transition flex items-center justify-center gap-1.5 bg-zinc-950 text-rose-300 border-zinc-700 hover:border-rose-500/50';

  if (section === 'free') {
    btnFree.className = 'px-3 py-2.5 rounded-xl text-xs font-bold border transition flex items-center justify-center gap-1.5 bg-emerald-500 text-zinc-950 border-emerald-400 shadow-lg shadow-emerald-500/20';
    priceInput.value = '0';
  } else if (section === 'vip') {
    btnVip.className = 'px-3 py-2.5 rounded-xl text-xs font-bold border transition flex items-center justify-center gap-1.5 bg-amber-500 text-zinc-950 border-amber-400 shadow-lg shadow-amber-500/20';
    priceInput.value = '0.50'; // 2,000 ៛ ក្នុង ១ រឿង
  } else if (section === 'ai18') {
    btnAi18.className = 'px-3 py-2.5 rounded-xl text-xs font-bold border transition flex items-center justify-center gap-1.5 bg-rose-600 text-white border-rose-400 shadow-lg shadow-rose-600/25';
    priceInput.value = '5.00'; // 20,000 ៛ កញ្ចប់ AI 18+ ទាំងអស់
  }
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
  const adminBtnHtml = `
    <button onclick="handleAdminButtonClick()" class="nav-pill-motion flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-xs font-bold text-amber-300">
      <i data-lucide="shield-check" class="w-4 h-4"></i>
      <span>Admin</span>
    </button>
  `;

  if (userState.isLoggedIn) {
    container.innerHTML = `
      ${adminBtnHtml}
      <button onclick="openModal('profile-modal')" class="nav-pill-motion flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-xs">
        <span class="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center">
          <i data-lucide="wallet" class="w-3.5 h-3.5"></i>
        </span>
        <div class="text-left leading-tight">
          <div class="text-[9px] text-zinc-400">កាបូបលុយ</div>
          <div class="font-bold text-amber-300">$${Number(userState.balance || 0).toFixed(2)}</div>
        </div>
        <span class="w-5 h-5 rounded-full bg-amber-500/20 text-amber-300 flex items-center justify-center ml-0.5">+</span>
      </button>

      <button onclick="openModal('profile-modal')" class="nav-pill-motion flex items-center gap-2.5 pl-1.5 pr-3 py-1 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/80">
        ${renderAvatarBadge("w-8 h-8 text-xs")}
        <div class="hidden sm:block text-left leading-tight">
          <div class="text-xs font-bold text-white">${userState.name}</div>
          <div class="text-[10px] text-amber-400">${isAdminAuthenticated ? 'Admin (Free All)' : 'សមាជិក'}</div>
        </div>
        <i data-lucide="chevron-down" class="w-3.5 h-3.5 text-zinc-400"></i>
      </button>
    `;
  } else {
    container.innerHTML = `
      ${adminBtnHtml}
      <button onclick="openAuthModal('login')" class="nav-pill-motion px-4 py-2 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-white text-xs font-semibold">
        Login Gmail
      </button>
      <button onclick="openAuthModal('register')" class="btn-shimmer px-4 py-2 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 text-white text-xs font-bold shadow-lg shadow-violet-600/25">
        ចុះឈ្មោះ
      </button>
    `;
  }
  lucide.createIcons();
}

function handleAdult18NavClick() {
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
  showToast('បានផ្ទៀងផ្ទាត់អាយុ ១៨+ រួចរាល់!', 'success');
}

function handleAdminButtonClick() {
  if (isAdminAuthenticated) {
    switchView('admin');
    return;
  }
  document.getElementById('admin-pass-input').value = '';
  openModal('admin-login-modal');
}

window.addEventListener('keydown', (e) => {
  if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
    e.preventDefault();
    handleAdminButtonClick();
  }
});

function setFilter(filter) {
  if (filter === 'ai18' && !isAge18Verified) {
    handleAdult18NavClick();
    return;
  }

  currentFilter = filter;
  document.querySelectorAll('.nav-link').forEach(el => {
    el.classList.remove('text-white', 'font-semibold', 'active-nav');
    if (!el.id.includes('ai18')) el.classList.add('text-zinc-400');
  });
  const activeNav = document.getElementById(`nav-link-${filter}`);
  if (activeNav) {
    activeNav.classList.add('text-white', 'font-semibold', 'active-nav');
    activeNav.classList.remove('text-zinc-400');
  }

  document.querySelectorAll('.filter-pill').forEach(btn => {
    const isAiPill = btn.id === 'pill-ai18';
    btn.className = `filter-pill px-4 py-2 rounded-full text-xs font-semibold bg-zinc-900 border border-zinc-800 ${isAiPill ? 'text-rose-300 hover:border-rose-500/40' : 'text-zinc-300 hover:border-violet-500/40'} flex items-center gap-1.5 transition`;
  });
  const activePill = document.getElementById(`pill-${filter}`);
  if (activePill) {
    const activeBg = filter === 'ai18' ? 'bg-rose-600 shadow-rose-600/25' : 'bg-violet-600 shadow-violet-600/25';
    activePill.className = `filter-pill px-4 py-2 rounded-full text-xs font-bold ${activeBg} text-white shadow-lg flex items-center gap-1.5 transition`;
  }

  const heading = document.getElementById('section-heading-text');
  if (filter === 'all') heading.textContent = 'បញ្ជីរឿងថ្មីៗទាំងអស់';
  if (filter === 'free') heading.textContent = 'បញ្ជីរឿងឥតគិតថ្លៃ (Free)';
  if (filter === 'vip') heading.textContent = 'បញ្ជីរឿង VIP ពិសេស (ទិញ ១ ដង បានគ្រប់ភាគ)';
  if (filter === 'purchased') heading.textContent = 'រឿងដែលអ្នកបានទិញរួច';
  if (filter === 'ai18') heading.textContent = 'រឿង AI 18+ និយាយខ្មែរ';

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
  const search = (document.getElementById('search-input')?.value || '').toLowerCase();
  const list = sanitizeMoviesList(movies);

  const filtered = list.filter(m => {
    const matchText = m.title.toLowerCase().includes(search) || m.genre.toLowerCase().includes(search);
    const isPurchased = userState.isLoggedIn && userState.purchasedIds.includes(m.id);
    const isAi18 = m.category === 'ai18';

    if (!matchText) return false;
    if (currentFilter === 'ai18') return isAi18 && isAge18Verified;
    if (currentFilter === 'all') return !isAi18;
    if (currentFilter === 'free') return !isAi18 && m.price === 0;
    if (currentFilter === 'vip') return !isAi18 && m.price > 0;
    if (currentFilter === 'purchased') return isPurchased;
    return true;
  });

  document.getElementById('movies-count-badge').textContent = `បង្ហាញ ${filtered.length} រឿង`;

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="col-span-full text-center py-16 text-zinc-500 text-sm">មិនមានរឿងក្នុងផ្នែកនេះទេ។</div>`;
    return;
  }

  grid.innerHTML = filtered.map(movie => `
    <div onclick="handleMovieClick(${movie.id})"
      class="movie-card glass-card rounded-none overflow-hidden cursor-pointer bg-zinc-950 group">
      <img src="${movie.poster}" alt="Movie Poster" class="poster-img rounded-none w-full h-full object-cover" />
    </div>
  `).join('');

  lucide.createIcons();
}

function handleMovieClick(movieId) {
  const movie = movies.find(m => m.id === movieId);
  if (!movie) return;

  if (movie.category === 'ai18' && !isAge18Verified) {
    handleAdult18NavClick();
    return;
  }

  const isFree = movie.price === 0;
  const isPurchased = userState.isLoggedIn && userState.purchasedIds.includes(movie.id);

  if (isAdminAuthenticated || isFree || isPurchased) {
    watchFullMovie(movie.id, 0);
    return;
  }

  if (!userState.isLoggedIn) {
    pendingAction = { type: 'open_movie', movieId: movie.id };
    openAuthModal('login', 'សូម Login ជាមួយ Gmail ដើម្បីចាក់មើលរឿងពេញគ្រប់ភាគ');
    return;
  }

  promptPurchase(movie.id);
}

function openAuthModal(tab = 'login', customSubtitle = null) {
  switchAuthTab(tab);
  document.getElementById('auth-subtitle').textContent = customSubtitle || 'ចូលគណនី ឬចុះឈ្មោះជាមួយ Gmail (កាបូបលុយចាប់ផ្តើម $0.00)';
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
  userState.role = "user";
  userState.email = email;
  if (!userState.name || userState.name === "សមាជិកថ្មី") {
    userState.name = email.split('@')[0] || "សមាជិក";
  }
  userState.initials = getInitials(userState.name);
  if (typeof userState.balance !== 'number') userState.balance = 0.00;
  completeAuthSuccess();
}

function handleRegisterSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('reg-name').value.trim() || "សមាជិកថ្មី";
  const email = document.getElementById('reg-email').value.trim();

  userState.isLoggedIn = true;
  userState.role = "user";
  userState.name = name;
  userState.initials = getInitials(name);
  userState.email = email;
  userState.avatar = "";
  userState.balance = 0.00;
  userState.purchasedIds = [];
  completeAuthSuccess();
}

function completeAuthSuccess() {
  saveState();
  renderMovies();
  closeModal('auth-modal');
  showToast(`ចូលគណនីបានជោគជ័យ! សមតុល្យបច្ចុប្បន្ន៖ $${userState.balance.toFixed(2)}`, 'success');

  if (pendingAction) {
    const act = pendingAction;
    pendingAction = null;
    if (act.type === 'open_movie') {
      const m = movies.find(item => item.id === act.movieId);
      if (m) {
        if (isAdminAuthenticated || m.price === 0 || userState.purchasedIds.includes(m.id)) {
          watchFullMovie(m.id, 0);
        } else {
          promptPurchase(m.id);
        }
      }
    } else if (act.type === 'my_movies') {
      setFilter('purchased');
    }
  }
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

function handleProfileAvatarSelect(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(evt) {
    tempAvatarData = evt.target.result;
  };
  reader.readAsDataURL(file);
}

function saveUserProfile(e) {
  e.preventDefault();
  const newName = document.getElementById('edit-profile-name').value.trim();
  if (newName) {
    userState.name = newName;
    userState.initials = getInitials(newName);
  }
  if (tempAvatarData) {
    userState.avatar = tempAvatarData;
    tempAvatarData = null;
  }
  saveState();
  showToast('បានកែប្រែប្រវត្តិរូបរួចរាល់!', 'success');
}

function selectBankMethod(method) {
  selectedBankMethod = method;
  const abaBtn = document.getElementById('bank-btn-aba');
  const aclBtn = document.getElementById('bank-btn-acleda');
  if (method === 'ABA') {
    abaBtn.className = 'py-2 px-3 rounded-xl text-xs font-extrabold border bg-sky-600 text-white border-sky-400 transition';
    aclBtn.className = 'py-2 px-3 rounded-xl text-xs font-extrabold border bg-zinc-900 text-amber-300 border-zinc-700 hover:border-amber-500/50 transition';
  } else {
    aclBtn.className = 'py-2 px-3 rounded-xl text-xs font-extrabold border bg-amber-500 text-zinc-950 border-amber-300 transition';
    abaBtn.className = 'py-2 px-3 rounded-xl text-xs font-extrabold border bg-zinc-900 text-sky-300 border-zinc-700 hover:border-sky-500/50 transition';
  }
  updateBankQrPreview();
}

function setTopupAmount(val) {
  document.getElementById('topup-amount-input').value = val;
  updateBankQrPreview();
}

function updateBankQrPreview() {
  const amt = parseFloat(document.getElementById('topup-amount-input')?.value) || 0;
  const labelEl = document.getElementById('bank-qr-label');
  const imgEl = document.getElementById('bank-qr-image');
  const accEl = document.getElementById('bank-account-info');

  if (labelEl) {
    labelEl.textContent = `${selectedBankMethod} • $${amt.toFixed(2)}`;
  }
  if (imgEl) {
    imgEl.src = getActiveQrSrc(selectedBankMethod);
  }
  if (accEl) {
    accEl.textContent = BANK_ACCOUNT_DETAILS[selectedBankMethod] || '';
  }
  syncAdminQrUploadVisibility();
}

function handleCustomQrFileUpload(e) {
  if (!isAdminAuthenticated) {
    e.target.value = '';
    showAccessDeniedPopup('មានតែ Admin ប៉ុណ្ណោះដែលមានសិទ្ធិ Upload ឬប្តូររូប QR Code!');
    return;
  }

  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(evt) {
    personalQrMap[selectedBankMethod] = evt.target.result;
    try {
      localStorage.setItem('pro_personal_qr_v2', JSON.stringify(personalQrMap));
    } catch (err) {}
    updateBankQrPreview();
    showToast(`Admin បានរក្សាទុករូប QR ថ្មីសម្រាប់ ${selectedBankMethod} រួចរាល់!`, 'success');
  };
  reader.readAsDataURL(file);
}

function handleReceiptSelect(e) {
  const file = e.target.files[0];
  if (!file) {
    uploadedReceiptName = '';
    document.getElementById('topup-receipt-status').textContent = '';
    return;
  }
  uploadedReceiptName = file.name;
  document.getElementById('topup-receipt-status').textContent = `✓ បានភ្ជាប់វិក្កយបត្រ៖ ${file.name}`;
  document.getElementById('topup-receipt-status').className = 'text-[11px] text-emerald-400 font-semibold mt-1';
}

function openBankScanModal(defaultAmt = 5) {
  if (!userState.isLoggedIn && !isAdminAuthenticated) {
    openAuthModal('login', 'សូម Login Gmail ជាមុនដើម្បីបញ្ចូលលុយ');
    return;
  }
  uploadedReceiptName = '';
  document.getElementById('topup-txn-id').value = '';
  document.getElementById('topup-receipt-file').value = '';
  document.getElementById('topup-receipt-status').textContent = '';
  document.getElementById('topup-amount-input').value = defaultAmt;
  updateBankQrPreview();
  openModal('bank-scan-modal');
}

function isValidBankTxnId(txn) {
  const clean = (txn || '').trim();
  if (clean.length < 6) return false;
  const digitsOnly = clean.replace(/\D/g, '');
  return digitsOnly.length >= 4 && /^[A-Za-z0-9\-_]+$/.test(clean);
}

function confirmVerifiedBankTopUp(e) {
  e.preventDefault();
  const amt = parseFloat(document.getElementById('topup-amount-input').value);
  const txnId = document.getElementById('topup-txn-id').value.trim();

  if (isNaN(amt) || amt <= 0) {
    showToast('សូមបញ្ចូលចំនួនទឹកប្រាក់ត្រឹមត្រូវ!', 'error');
    return;
  }
  if (!isValidBankTxnId(txnId)) {
    showToast('សូមបញ្ជាក់លេខប្រតិបត្តិការធនាគារត្រឹមត្រូវ (ឧ. ABA-849201 មានលេខយ៉ាងតិច ៤ ខ្ទង់)!', 'error');
    return;
  }
  if (!uploadedReceiptName) {
    showToast('សូម Upload រូបភាពវិក្កយបត្រ ជាមុនសិន!', 'error');
    return;
  }

  userState.balance = Number((Number(userState.balance || 0) + amt).toFixed(2));
  saveState();
  closeModal('bank-scan-modal');
  showToast(`បានផ្ទៀងផ្ទាត់លេខប្រតិបត្តិការ (${txnId}) និងបញ្ចូល +$${amt.toFixed(2)} រួចរាល់!`, 'success');
}

function watchFullMovie(movieId, epIndex = 0) {
  const movie = movies.find(m => m.id === movieId);
  if (!movie) return;

  activePlayerMovieId = movie.id;
  const totalEps = getPostedEpisodesCount(movie);
  activePlayerEpisodeIndex = Math.max(0, Math.min(totalEps - 1, epIndex));

  const posterUrl = movie.poster || 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=80';
  document.getElementById('player-top-poster').src = posterUrl;
  document.getElementById('player-title').textContent = movie.title;
  document.getElementById('player-subtitle').textContent = `${movie.genre} • ${totalEps} ភាគ • និយាយខ្មែរ`;
  document.getElementById('player-movie-desc').textContent = movie.desc || '';
  document.getElementById('player-ep-heading').textContent = `គ្រប់ភាគទាំងអស់ (${totalEps})`;
  document.getElementById('player-ep-count-badge').textContent = `${totalEps} ភាគ`;

  updateReactionUI(movie.id);
  renderPlayerEpisodesList(movie, totalEps);
  playEpisodeSource(movie, activePlayerEpisodeIndex);
  openModal('player-modal');
}

function renderPlayerEpisodesList(movie, totalEps) {
  const listEl = document.getElementById('player-episodes-list');
  let html = '';
  for (let i = 0; i < totalEps; i++) {
    const isActive = i === activePlayerEpisodeIndex;
    html += `
      <button type="button" onclick="selectEpisode(${i})"
        class="ep-btn-motion px-2.5 py-2 rounded-xl text-xs font-extrabold border ${isActive
          ? 'bg-violet-600 text-white border-violet-400 shadow-lg shadow-violet-600/30'
          : 'bg-zinc-950 text-zinc-300 border-zinc-800 hover:border-violet-500/50 hover:text-white'}">
        ភាគ ${i + 1}
      </button>
    `;
  }
  listEl.innerHTML = html;
}

function selectEpisode(index) {
  const movie = movies.find(m => m.id === activePlayerMovieId);
  if (!movie) return;
  activePlayerEpisodeIndex = index;
  const totalEps = getPostedEpisodesCount(movie);
  renderPlayerEpisodesList(movie, totalEps);
  playEpisodeSource(movie, index);
}

function normalizeEmbedUrl(url, epNum = 1) {
  if (!url) return '';
  const trimmed = url.trim();
  const startSec = (epNum - 1) * 15;
  const watchMatch = trimmed.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
  if (watchMatch) {
    return `https://www.youtube.com/embed/${watchMatch[1]}?autoplay=1&start=${startSec}&ep=${epNum}`;
  }
  const sep = trimmed.includes('?') ? '&' : '?';
  return `${trimmed}${sep}ep=${epNum}&t=${startSec}`;
}

async function resolveVideoSource(rawSource) {
  if (rawSource && rawSource.startsWith('idb://')) {
    const key = rawSource.replace('idb://', '');
    const persistedUrl = await getVideoUrlFromDB(key);
    if (persistedUrl) return { url: persistedUrl, isFile: true };
  }
  const isFile = Boolean(rawSource) && (
    /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(rawSource) ||
    rawSource.startsWith('blob:') ||
    rawSource.startsWith('data:video/')
  );
  return { url: rawSource, isFile };
}

async function playEpisodeSource(movie, index) {
  const epNum = index + 1;
  document.getElementById('player-active-ep-label').textContent = `កំពុងចាក់៖ ភាគទី ${epNum}`;

  const epMediaMap = movie.episodeMedia || {};
  const customUrls = Array.isArray(movie.episodeUrls) ? movie.episodeUrls.filter(Boolean) : [];
  const hasCustomEpUrl = Boolean(customUrls[index] && customUrls[index].trim());
  const hasEpMedia = Boolean(epMediaMap[index]);

  const rawSource = hasEpMedia
    ? epMediaMap[index]
    : (hasCustomEpUrl
      ? customUrls[index].trim()
      : (movie.video || 'https://www.youtube.com/embed/dQw4w9WgXcQ'));

  const resolved = await resolveVideoSource(rawSource);
  const epSource = resolved.url;
  const epIsFile = hasEpMedia || (hasCustomEpUrl ? resolved.isFile : (movie.videoType === 'file' || resolved.isFile));

  const container = document.getElementById('player-media-container');
  const epTagBadge = `
    <div class="ep-badge-overlay pointer-events-none absolute top-3 left-3 z-10 px-3 py-1 rounded-full bg-violet-600/90 text-white text-xs font-extrabold shadow-lg">
      ភាគទី ${epNum}
    </div>
  `;

  if (epIsFile) {
    const targetTime = (hasEpMedia || hasCustomEpUrl) ? 0 : index * 15;
    container.innerHTML = `
      ${epTagBadge}
      <video id="local-video-player" data-ep="${epNum}" class="w-full h-full bg-black" src="${epSource}#ep=${epNum}" controls autoplay playsinline></video>
    `;
    const vid = document.getElementById('local-video-player');
    if (vid && targetTime > 0) {
      vid.addEventListener('loadedmetadata', () => {
        if (vid.duration && targetTime < vid.duration - 2) {
          vid.currentTime = targetTime;
        }
      }, { once: true });
    }
  } else {
    const finalEmbedUrl = normalizeEmbedUrl(epSource, epNum);
    container.innerHTML = `
      ${epTagBadge}
      <iframe id="video-frame" class="w-full h-full" src="${finalEmbedUrl}" frameborder="0" allowfullscreen allow="autoplay; encrypted-media"></iframe>
    `;
  }
}

function closePlayer() {
  const vid = document.getElementById('local-video-player');
  if (vid) vid.pause();
  document.getElementById('player-media-container').innerHTML = '';
  activePlayerMovieId = null;
  closeModal('player-modal');
}

function promptPurchase(movieId) {
  if (isAdminAuthenticated) {
    watchFullMovie(movieId, 0);
    return;
  }
  const movie = movies.find(m => m.id === movieId);
  if (!movie) return;
  const epLabel = formatPostedEpisodesLabel(movie);
  const remaining = Number(userState.balance || 0) - movie.price;
  const canAfford = remaining >= 0;

  document.getElementById('purchase-details').innerHTML = `
    <div class="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-2.5 text-sm">
      <div class="flex justify-between"><span class="text-zinc-400">រឿង៖</span><span class="font-bold text-white">${movie.title}</span></div>
      <div class="flex justify-between"><span class="text-zinc-400">កញ្ចប់ទទួលបាន៖</span><span class="font-bold text-sky-300">គ្រប់ទាំង ${epLabel}</span></div>
      <div class="flex justify-between"><span class="text-zinc-400">តម្លៃបង់ ១ ដង៖</span><span class="font-bold text-amber-400">$${movie.price.toFixed(2)}</span></div>
      <div class="flex justify-between"><span class="text-zinc-400">លុយក្នុងកាបូប៖</span><span class="font-bold text-emerald-400">$${Number(userState.balance || 0).toFixed(2)}</span></div>
      <hr class="border-zinc-800" />
      <div class="flex justify-between">
        <span class="text-zinc-300">នៅសល់បន្ទាប់ពីទិញ៖</span>
        <span class="font-bold ${canAfford ? 'text-white' : 'text-rose-400'}">${canAfford ? '$' + remaining.toFixed(2) : 'លុយមិនគ្រប់គ្រាន់'}</span>
      </div>
    </div>
    ${canAfford
      ? `<button onclick="confirmPurchase(${movie.id})" class="btn-shimmer w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white font-bold text-sm">បញ្ជាក់ការទូទាត់ & មើលគ្រប់ ${epLabel}</button>`
      : `<button onclick="closeModal('purchase-modal'); openBankScanModal(${Math.max(5, Number(movie.price.toFixed(2)))})" class="btn-shimmer w-full py-3 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-600 text-zinc-950 font-extrabold text-sm">ស្កេនបញ្ចូលលុយ (ABA / ACLEDA)</button>`
    }
  `;
  openModal('purchase-modal');
}

function confirmPurchase(movieId) {
  const movie = movies.find(m => m.id === movieId);
  if (!movie || Number(userState.balance || 0) < movie.price) return;
  userState.balance = Number((Number(userState.balance || 0) - movie.price).toFixed(2));
  if (!userState.purchasedIds.includes(movie.id)) userState.purchasedIds.push(movie.id);
  saveState();
  renderMovies();
  closeModal('purchase-modal');
  showToast(`ទិញ "${movie.title}" បានគ្រប់ទាំង ${formatPostedEpisodesLabel(movie)} រួចរាល់!`, 'success');
  watchFullMovie(movie.id, 0);
}

function updateProfileModalUI() {
  document.getElementById('profile-hero-display').innerHTML = `
    ${renderAvatarBadge("w-20 h-20 text-2xl")}
    <div class="space-y-1">
      <h3 class="text-xl font-extrabold text-white">${userState.name}</h3>
      <p class="text-xs text-amber-400 font-semibold">${isAdminAuthenticated ? 'Admin (មើលបានគ្រប់រឿងដោយឥតគិតថ្លៃ)' : 'សមាជិក'}</p>
    </div>
  `;
  document.getElementById('edit-profile-name').value = userState.name || '';
  document.getElementById('profile-wallet-amount').textContent = `$${Number(userState.balance || 0).toFixed(2)}`;

  const purchased = movies.filter(m => userState.purchasedIds.includes(m.id) && m.price > 0);
  const freeList = movies.filter(m => m.price === 0 && m.category !== 'ai18');

  document.getElementById('purchased-count').textContent = purchased.length;
  document.getElementById('free-count').textContent = freeList.length;

 document.getElementById('profile-purchased-list').innerHTML = purchased.length
  ? purchased.map(m => `
      <div onclick="closeModal('profile-modal'); watchFullMovie(${m.id}, 0);"
           class="cursor-pointer bg-zinc-950 border border-zinc-800 hover:border-violet-500/70 transition">
        <img src="${m.poster || m.thumbnail || ''}" alt="${m.title}" loading="lazy" />
        <div class="p-2 flex items-center justify-between gap-2">
          <span class="text-xs font-semibold text-white truncate">${m.title} (${formatPostedEpisodesLabel(m)})</span>
          <span class="px-2 py-0.5 rounded bg-violet-600 text-white text-[10px] font-bold shrink-0">មើល</span>
        </div>
      </div>
    `).join('')
  : `<p class="text-xs text-zinc-500 col-span-full">មិនទាន់មានរឿងដែលបានទិញទេ។</p>`;

document.getElementById('profile-free-list').innerHTML = freeList.length
  ? freeList.map(m => `
      <div onclick="closeModal('profile-modal'); watchFullMovie(${m.id}, 0);"
           class="cursor-pointer bg-zinc-950 border border-zinc-800 hover:border-emerald-500/70 transition">
        <img src="${m.poster || m.thumbnail || ''}" alt="${m.title}" loading="lazy" />
        <div class="p-2 flex items-center justify-between gap-2">
          <span class="text-xs font-semibold text-white truncate">${m.title}</span>
          <span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold shrink-0">Free</span>
        </div>
      </div>
    `).join('')
  : `<p class="text-xs text-zinc-500 col-span-full">មិនទាន់មានរឿង Free ទេ។</p>`;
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
    userState.name = 'Admin';
    userState.initials = 'AD';
    saveState();

    const act = pendingAction;
    pendingAction = null;
    if (act && act.type === 'open_new_movie_form') {
      openMovieFormModal(null);
    } else {
      switchView('admin');
    }
    showToast('ស្វាគមន៍ Admin! អាច Upload រឿងថ្មី ឬបន្ថែមភាគបានភ្លាមៗ។', 'success');
  } else {
    pendingAction = null;
    showAccessDeniedPopup('អ្នកគ្មានសិទ្ធិចូលទំព័រនេះទេ! Password Admin មិនត្រឹមត្រូវទេ។');
  }
}

function lockAdminSession() {
  isAdminAuthenticated = false;
  sessionStorage.removeItem('admin_auth');
  if (userState.role === 'admin') {
    userState.role = 'user';
    userState.name = userState.email ? (userState.email.split('@')[0] || 'សមាជិក') : 'សមាជិក';
    userState.initials = getInitials(userState.name);
    saveState();
  }
  switchView('home');
  showToast('បានចាកចេញពីផ្ទាំង Admin រួចរាល់។', 'info');
}

function switchView(view) {
  if (view === 'admin') {
    if (!isAdminAuthenticated) {
      showAccessDeniedPopup('អ្នកគ្មានសិទ្ធិចូលទំព័រនេះទេ! ត្រូវការ Password Admin ជាមុន។');
      return;
    }
    document.getElementById('home-view').classList.add('hidden');
    document.getElementById('admin-view').classList.remove('hidden');
    renderAdminTable();
  } else {
    document.getElementById('admin-view').classList.add('hidden');
    document.getElementById('home-view').classList.remove('hidden');
    renderMovies();
  }
  updateQuickUploadButton();
  syncAdminQrUploadVisibility();
}

function renderAdminTable() {
  document.getElementById('admin-movies-tbody').innerHTML = movies.map(m => {
    const epLabel = formatPostedEpisodesLabel(m);
    return `
      <tr class="hover:bg-zinc-900/50 transition">
        <td class="py-3.5 px-5">
          <div class="flex items-center gap-3">
            <img src="${m.poster}" class="w-12 h-12 rounded-none object-cover bg-zinc-800 shrink-0" />
            <span class="font-bold text-white">${m.title}</span>
          </div>
        </td>
        <td class="py-3.5 px-5 text-xs text-zinc-400">${m.genre} • <span class="text-sky-300 font-bold">${epLabel}</span></td>
        <td class="py-3.5 px-5">${m.category === 'ai18' ? '<span class="text-rose-400 font-bold text-xs">AI 18+</span>' : m.price === 0 ? '<span class="text-emerald-400 font-bold text-xs">FREE</span>' : `<span class="text-amber-400 font-bold text-xs">$${m.price.toFixed(2)} (គ្រប់ ${epLabel})</span>`}</td>
        <td class="py-3.5 px-5 text-right space-x-2">
          <button onclick="openAddEpisodeModal(${m.id})" class="px-3 py-1 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/40 text-sky-300 text-xs font-bold">+ បន្ថែមភាគ</button>
          <button onclick="watchFullMovie(${m.id}, 0)" class="px-3 py-1 rounded-lg bg-emerald-600/20 text-emerald-300 text-xs font-semibold">មើល</button>
          <button onclick="openMovieFormModal(${m.id})" class="px-3 py-1 rounded-lg bg-violet-600/20 text-violet-300 text-xs font-semibold">កែប្រែ</button>
          <button onclick="deleteMovie(${m.id})" class="px-3 py-1 rounded-lg bg-rose-600/20 text-rose-300 text-xs font-semibold">លុប</button>
        </td>
      </tr>
    `;
  }).join('');
}

function openAddEpisodeModal(movieId) {
  const m = movies.find(x => x.id === movieId);
  if (!m) return;
  addedEpisodeVideoBlob = null;
  addedEpisodeVideoName = null;
  const currentCount = getPostedEpisodesCount(m);
  document.getElementById('add-ep-target-movie-id').value = String(m.id);
  document.getElementById('add-ep-movie-info').textContent = `រឿង៖ ${m.title} (បច្ចុប្បន្នមាន ${currentCount} ភាគ — នឹងបន្ថែមភាគទី ${currentCount + 1})`;
  document.getElementById('add-ep-video-file').value = '';
  document.getElementById('add-ep-video-status').textContent = '';
  document.getElementById('add-ep-urls-input').value = '';
  document.getElementById('add-ep-total-count-input').value = String(currentCount + 1);
  openModal('add-episode-modal');
}

function handleAddEpVideoSelect(e) {
  const file = e.target.files[0];
  if (!file) return;
  addedEpisodeVideoBlob = file;
  addedEpisodeVideoName = file.name;
  const sizeMB = (file.size / (1024 * 1024)).toFixed(1);
  document.getElementById('add-ep-video-status').textContent = `✓ បានជ្រើសរើសវីដេអូ៖ ${file.name} (${sizeMB} MB)`;
  document.getElementById('add-ep-video-status').className = 'text-[11px] text-emerald-400 font-semibold';
}

async function saveNewEpisodeToMovie(e) {
  e.preventDefault();
  const movieId = Number(document.getElementById('add-ep-target-movie-id').value);
  const idx = movies.findIndex(x => x.id === movieId);
  if (idx === -1) return;

  const movie = movies[idx];
  const existingUrls = Array.isArray(movie.episodeUrls) ? [...movie.episodeUrls] : [];
  const existingMedia = movie.episodeMedia ? { ...movie.episodeMedia } : {};
  const oldCount = getPostedEpisodesCount(movie);

  const newUrls = document.getElementById('add-ep-urls-input').value
    .split('\n')
    .map(s => s.trim())
    .filter(Boolean);

  let nextEpIndex = oldCount;
  for (const u of newUrls) {
    existingUrls[nextEpIndex] = u;
    nextEpIndex += 1;
  }

  if (addedEpisodeVideoBlob) {
    const epKey = `movie_${movieId}_ep_${nextEpIndex + 1}_${Date.now()}`;
    await saveVideoBlobToDB(epKey, addedEpisodeVideoBlob);
    existingMedia[nextEpIndex] = `idb://${epKey}`;
    nextEpIndex += 1;
  }

  const inputTotalCount = parseInt(document.getElementById('add-ep-total-count-input').value, 10) || oldCount;
  const finalCount = Math.max(1, Math.min(500, Math.max(nextEpIndex, inputTotalCount)));

  movies[idx] = {
    ...movie,
    episodeUrls: existingUrls,
    episodeMedia: existingMedia,
    episodeCount: finalCount,
    episodes: `${finalCount} ភាគ`
  };

  addedEpisodeVideoBlob = null;
  addedEpisodeVideoName = null;
  saveState();
  renderAdminTable();
  renderMovies();
  closeModal('add-episode-modal');
  showToast(`បានបន្ថែមភាគចូល "${movie.title}" (ឥឡូវមាន ${finalCount} ភាគ — Poster នៅតែ ១ ដដែល)!`, 'success');
}

function handlePosterFileSelect(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(evt) {
    uploadedPosterData = evt.target.result;
    document.getElementById('poster-file-preview').src = uploadedPosterData;
    document.getElementById('poster-preview-box').classList.remove('hidden');
  };
  reader.readAsDataURL(file);
}

function handleVideoFileSelect(e) {
  const file = e.target.files[0];
  if (!file) return;
  uploadedVideoFileBlob = file;
  uploadedVideoFileName = file.name;
  const sizeMB = (file.size / (1024 * 1024)).toFixed(1);
  document.getElementById('video-file-status').textContent = `✓ បានជ្រើសរើស៖ ${file.name} (${sizeMB} MB — នឹងរក្សាទុកជាប់ក្នុង IndexedDB)`;
  document.getElementById('video-file-status').className = 'text-[11px] text-emerald-400 font-semibold';
}

function openMovieFormModal(id = null) {
  uploadedPosterData = null;
  uploadedVideoFileBlob = null;
  uploadedVideoFileName = null;
  document.getElementById('poster-file-input').value = '';
  document.getElementById('video-file-input').value = '';
  document.getElementById('video-file-status').textContent = '';

  if (id !== null && id !== undefined && id !== '') {
    const m = movies.find(x => x.id === id);
    if (!m) return;
    document.getElementById('form-modal-title').innerHTML = `<i data-lucide="edit-3" class="w-5 h-5 text-amber-400"></i> <span>កែប្រែព័ត៌មានរឿង</span>`;
    document.getElementById('edit-movie-id').value = String(m.id);
    document.getElementById('movie-title').value = m.title;
    document.getElementById('movie-genre').value = m.genre;
    document.getElementById('movie-episodes').value = m.episodes || '1 ភាគ';
    document.getElementById('movie-price').value = m.price;
    document.getElementById('movie-rating').value = m.rating || '9.5';
    document.getElementById('movie-poster-url').value = m.poster.startsWith('data:') ? '' : m.poster;
    document.getElementById('movie-video-url').value = (m.videoType === 'file' || String(m.video).startsWith('idb://')) ? '' : m.video;
    document.getElementById('movie-episode-urls').value = Array.isArray(m.episodeUrls) ? m.episodeUrls.join('\n') : '';
    document.getElementById('movie-desc').value = m.desc;

    if (String(m.video).startsWith('idb://')) {
      document.getElementById('video-file-status').textContent = `✓ មានវីដេអូរក្សាទុករួចរាល់ក្នុងប្រព័ន្ធ (${m.videoFileName || 'Uploaded Video'})`;
      document.getElementById('video-file-status').className = 'text-[11px] text-emerald-400 font-semibold';
    }

    const sec = m.category === 'ai18' ? 'ai18' : (m.price > 0 ? 'vip' : 'free');
    selectUploadSection(sec);

    document.getElementById('poster-file-preview').src = m.poster;
    document.getElementById('poster-preview-box').classList.remove('hidden');
  } else {
    document.getElementById('form-modal-title').innerHTML = `<i data-lucide="upload-cloud" class="w-5 h-5 text-violet-400"></i> <span>Upload Poster & រឿងថ្មីពី Computer</span>`;
    document.getElementById('edit-movie-id').value = '';
    document.getElementById('movie-title').value = '';
    document.getElementById('movie-genre').value = 'វាយប្រហារ / ផ្សងព្រេង';
    document.getElementById('movie-episodes').value = '1 ភាគ';
    document.getElementById('movie-price').value = '0';
    document.getElementById('movie-rating').value = '9.5';
    document.getElementById('movie-poster-url').value = '';
    document.getElementById('movie-video-url').value = '';
    document.getElementById('movie-episode-urls').value = '';
    document.getElementById('movie-desc').value = '';
    document.getElementById('poster-preview-box').classList.add('hidden');
    selectUploadSection('free');
  }
  openModal('movie-form-modal');
}

async function saveMovieForm(e) {
  e.preventDefault();
  const rawEditId = document.getElementById('edit-movie-id').value.trim();
  const isEditing = rawEditId !== '';
  const titleInput = document.getElementById('movie-title').value.trim();
  const newTitleKey = normalizeTitleKey(titleInput);

  const duplicateByTitle = movies.find(x =>
    normalizeTitleKey(x.title) === newTitleKey &&
    (!isEditing || Number(x.id) !== Number(rawEditId))
  );

  if (!isEditing && duplicateByTitle) {
    const idx = movies.findIndex(x => x.id === duplicateByTitle.id);
    const existingMovie = duplicateByTitle;
    const movieId = existingMovie.id;
    const targetSection = document.getElementById('movie-target-section').value;

    let finalPrice = parseFloat(document.getElementById('movie-price').value) || 0;
    let finalCategory = 'standard';
    if (targetSection === 'free') { finalPrice = 0; finalCategory = 'standard'; }
    else if (targetSection === 'vip') { if (finalPrice <= 0) finalPrice = 5.00; finalCategory = 'standard'; }
    else if (targetSection === 'ai18') { finalCategory = 'ai18'; }

    const posterInputUrl = document.getElementById('movie-poster-url').value.trim();
    const finalPoster = uploadedPosterData || posterInputUrl || existingMovie.poster;

    const videoInputUrl = document.getElementById('movie-video-url').value.trim();
    let finalVideo = existingMovie.video;
    let finalVideoType = existingMovie.videoType || 'embed';
    let finalVideoFileName = existingMovie.videoFileName || '';

    if (uploadedVideoFileBlob) {
      const dbKey = `movie_video_${movieId}`;
      await saveVideoBlobToDB(dbKey, uploadedVideoFileBlob);
      finalVideo = `idb://${dbKey}`;
      finalVideoType = 'file';
      finalVideoFileName = uploadedVideoFileName || 'uploaded_video';
    } else if (videoInputUrl) {
      finalVideo = videoInputUrl;
      finalVideoType = /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(videoInputUrl) ? 'file' : 'embed';
      finalVideoFileName = '';
    }

    const epUrlsRaw = document.getElementById('movie-episode-urls').value.split('\n').map(s => s.trim()).filter(Boolean);
    const episodesText = document.getElementById('movie-episodes').value.trim();
    const epCount = Math.max(1, epUrlsRaw.length, getPostedEpisodesCount({ episodes: episodesText, episodeUrls: [] }));

    movies[idx] = {
      ...existingMovie,
      title: titleInput,
      genre: document.getElementById('movie-genre').value.trim(),
      episodes: `${epCount} ភាគ`,
      episodeCount: epCount,
      episodeUrls: epUrlsRaw.length > 0 ? epUrlsRaw : (existingMovie.episodeUrls || []),
      price: finalPrice,
      rating: document.getElementById('movie-rating').value.trim(),
      category: finalCategory,
      poster: finalPoster,
      video: finalVideo,
      videoType: finalVideoType,
      videoFileName: finalVideoFileName,
      desc: document.getElementById('movie-desc').value.trim() || existingMovie.desc
    };

    document.getElementById('edit-movie-id').value = '';
    uploadedPosterData = null;
    uploadedVideoFileBlob = null;
    uploadedVideoFileName = null;
    saveState();
    renderAdminTable();
    renderMovies();
    closeModal('movie-form-modal');
    showToast(`រឿង "${titleInput}" មានរួចហើយ — រក្សា Poster តែ ១ ដដែល!`, 'success');
    return;
  }

  const movieId = isEditing ? Number(rawEditId) : generateUniqueMovieId();
  const existingMovie = isEditing ? movies.find(x => x.id === Number(rawEditId)) : null;
  const targetSection = document.getElementById('movie-target-section').value;

  let finalPrice = parseFloat(document.getElementById('movie-price').value) || 0;
  let finalCategory = 'standard';

  if (targetSection === 'free') {
    finalPrice = 0;
    finalCategory = 'standard';
  } else if (targetSection === 'vip') {
    if (finalPrice <= 0) finalPrice = 5.00;
    finalCategory = 'standard';
  } else if (targetSection === 'ai18') {
    finalCategory = 'ai18';
  }

  const posterInputUrl = document.getElementById('movie-poster-url').value.trim();
  const finalPoster = uploadedPosterData
    || posterInputUrl
    || (existingMovie ? existingMovie.poster : 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80');

  const videoInputUrl = document.getElementById('movie-video-url').value.trim();
  let finalVideo = 'https://www.youtube.com/embed/dQw4w9WgXcQ';
  let finalVideoType = 'embed';
  let finalVideoFileName = existingMovie?.videoFileName || '';

  if (uploadedVideoFileBlob) {
    const dbKey = `movie_video_${movieId}`;
    await saveVideoBlobToDB(dbKey, uploadedVideoFileBlob);
    finalVideo = `idb://${dbKey}`;
    finalVideoType = 'file';
    finalVideoFileName = uploadedVideoFileName || 'uploaded_video';
  } else if (videoInputUrl) {
    finalVideo = videoInputUrl;
    finalVideoType = /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(videoInputUrl) ? 'file' : 'embed';
    finalVideoFileName = '';
  } else if (existingMovie) {
    finalVideo = existingMovie.video;
    finalVideoType = existingMovie.videoType || 'embed';
  }

  const epUrlsRaw = document.getElementById('movie-episode-urls').value.split('\n').map(s => s.trim()).filter(Boolean);
  const episodesText = document.getElementById('movie-episodes').value.trim();
  const epCount = Math.max(1, epUrlsRaw.length, getPostedEpisodesCount({ episodes: episodesText, episodeUrls: [] }));

  const data = {
    id: movieId,
    title: titleInput,
    genre: document.getElementById('movie-genre').value.trim(),
    episodes: `${epCount} ភាគ`,
    episodeCount: epCount,
    episodeUrls: epUrlsRaw,
    episodeMedia: existingMovie?.episodeMedia || {},
    price: finalPrice,
    rating: document.getElementById('movie-rating').value.trim(),
    category: finalCategory,
    poster: finalPoster,
    video: finalVideo,
    videoType: finalVideoType,
    videoFileName: finalVideoFileName,
    desc: document.getElementById('movie-desc').value.trim()
  };

  if (isEditing) {
    const idx = movies.findIndex(x => x.id === Number(rawEditId));
    if (idx !== -1) movies[idx] = data;
  } else {
    movies.unshift(data);
  }

  document.getElementById('edit-movie-id').value = '';
  uploadedPosterData = null;
  uploadedVideoFileBlob = null;
  uploadedVideoFileName = null;

  saveState();
  renderAdminTable();
  closeModal('movie-form-modal');

  if (!isEditing) {
    document.getElementById('admin-view').classList.add('hidden');
    document.getElementById('home-view').classList.remove('hidden');
    if (targetSection === 'ai18' && isAge18Verified) setFilter('ai18');
    else if (targetSection === 'vip') setFilter('vip');
    else if (targetSection === 'free') setFilter('free');
    else setFilter('all');
  } else {
    renderMovies();
  }

  showToast(isEditing ? 'បានកែប្រែរឿងរួចរាល់!' : 'បានបង្ហោះរឿងថ្មី ១ ដាច់ដោយឡែករួចរាល់!', 'success');
}

function deleteMovie(id) {
  if (!confirm('តើអ្នកពិតជាចង់លុបរឿងនេះមែនទេ?')) return;
  movies = movies.filter(m => m.id !== id);
  saveState();
  renderAdminTable();
  renderMovies();
}

function resetDemoData() {
  ['pro_movies_v15', 'pro_movies_v16', 'pro_movies_v17', 'pro_movies_v18', 'pro_movies_v19', 'pro_movies_v20', 'pro_movies_v21', 'pro_movies_v22', 'pro_movies_v23', 'pro_movies_v24', 'pro_movies_v25', 'pro_user_v15', 'pro_user_v16', 'pro_user_v17', 'pro_user_v18', 'pro_user_v19', 'pro_user_v20', 'pro_user_v21', 'pro_user_v22', 'pro_user_v23', 'pro_user_v24', 'pro_user_v25', 'pro_personal_qr_v2'].forEach(k => localStorage.removeItem(k));
  sessionStorage.removeItem('admin_auth');
  if (window.indexedDB) {
    indexedDB.deleteDatabase(MEDIA_DB_NAME);
  }
  location.reload();
}

function openModal(id) {
  const el = document.getElementById(id);
  el.classList.remove('hidden');
  el.classList.add('flex');
  lucide.createIcons();
}

function closeModal(id) {
  const el = document.getElementById(id);
  el.classList.add('hidden');
  el.classList.remove('flex');
}

function showToast(msg, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  const styleClass = type === 'success'
    ? 'bg-emerald-950/95 border-emerald-500/50 text-emerald-200'
    : type === 'error'
      ? 'bg-rose-950/95 border-rose-500/50 text-rose-200'
      : 'bg-violet-950/95 border-violet-500/50 text-violet-200';
  const iconName = type === 'error' ? 'shield-alert' : 'sparkles';

  toast.className = `pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-2xl border backdrop-blur-md shadow-xl text-xs font-semibold ${styleClass}`;
  toast.innerHTML = `<i data-lucide="${iconName}" class="w-4 h-4 shrink-0"></i><span>${msg}</span>`;
  container.appendChild(toast);
  lucide.createIcons();
  setTimeout(() => toast.remove(), 3500);
}

window.addEventListener('click', (e) => {
  ['profile-modal', 'purchase-modal', 'admin-login-modal', 'movie-form-modal', 'add-episode-modal', 'age18-modal', 'access-denied-modal', 'bank-scan-modal'].forEach(id => {
    if (e.target === document.getElementById(id)) closeModal(id);
  });
  if (e.target === document.getElementById('auth-modal')) closeAuthModal();
  if (e.target === document.getElementById('player-modal')) closePlayer();
});

openMediaDB();
saveState();
renderNavbarRight();
updateQuickUploadButton();
updateProfileModalUI();
renderMovies();
renderHeroSlide(0);
restartHeroAutoSlide();
updateBankQrPreview();
if (isAdminAuthenticated) switchView('admin');
lucide.createIcons();
