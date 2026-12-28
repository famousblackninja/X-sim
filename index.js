```html
<!DOCTYPE html>
<html lang="id" class="theme-lights-out">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>X Simulator — Beranda / X</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg-primary: #000000;
      --bg-secondary: #16181c;
      --bg-tertiary: #202327;
      --bg-hover: rgba(231, 233, 234, 0.08);
      --bg-header: rgba(0, 0, 0, 0.72);
      --border-color: #2f3336;
      --text-primary: #e7e9ea;
      --text-secondary: #71767b;
      --accent: #1d9bf0;
      --accent-hover: #1a8cd8;
      --like: #f91880;
      --repost: #00ba7c;
      --danger: #f4212e;
    }

    html.theme-dim {
      --bg-primary: #15202b;
      --bg-secondary: #1e2732;
      --bg-tertiary: #273340;
      --bg-hover: rgba(247, 249, 249, 0.08);
      --bg-header: rgba(21, 32, 43, 0.78);
      --border-color: #38444d;
      --text-primary: #f7f9f9;
      --text-secondary: #8b98a5;
    }

    html.theme-light {
      --bg-primary: #ffffff;
      --bg-secondary: #f7f9f9;
      --bg-tertiary: #eff3f4;
      --bg-hover: rgba(15, 20, 25, 0.06);
      --bg-header: rgba(255, 255, 255, 0.85);
      --border-color: #eff3f4;
      --text-primary: #0f1419;
      --text-secondary: #536471;
    }

    * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }

    body {
      margin: 0;
      background-color: var(--bg-primary);
      color: var(--text-primary);
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      overflow-x: hidden;
      transition: background-color 0.2s ease, color 0.2s ease;
    }

    .x-border { border-color: var(--border-color); }
    .x-bg-primary { background-color: var(--bg-primary); }
    .x-bg-secondary { background-color: var(--bg-secondary); }
    .x-bg-tertiary { background-color: var(--bg-tertiary); }
    .x-text-primary { color: var(--text-primary); }
    .x-text-secondary { color: var(--text-secondary); }
    .x-hover:hover { background-color: var(--bg-hover); }

    .sticky-header {
      background-color: var(--bg-header);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
    }

    @keyframes heartPop {
      0% { transform: scale(1); }
      35% { transform: scale(1.38); }
      65% { transform: scale(0.92); }
      100% { transform: scale(1); }
    }
    .animate-heart { animation: heartPop 0.35s ease-out; }

    @keyframes toastIn {
      from { opacity: 0; transform: translate(-50%, 16px); }
      to { opacity: 1; transform: translate(-50%, 0); }
    }
    .toast-enter { animation: toastIn 0.22s ease-out forwards; }

    @keyframes modalSlideUp {
      from { opacity: 0; transform: translateY(20px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    .modal-enter { animation: modalSlideUp 0.2s ease-out forwards; }

    .poll-bar { transition: width 0.45s cubic-bezier(0.22, 1, 0.36, 1); }
    .no-scrollbar::-webkit-scrollbar { display: none; }
    .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
  </style>
</head>
<body class="min-h-screen">

  <div id="app" class="max-w-[1280px] mx-auto flex justify-center min-h-screen">
    <!-- LEFT SIDEBAR -->
    <header class="hidden sm:flex flex-col justify-between sticky top-0 h-screen w-[72px] xl:w-[275px] px-2 xl:px-3 pb-4 shrink-0 z-30">
      <div class="flex flex-col items-center xl:items-start pt-1">
        <button onclick="navigate('home')" class="w-12 h-12 rounded-full flex items-center justify-center x-hover transition mb-1" title="Beranda">
          <svg viewBox="0 0 24 24" class="w-7 h-7 fill-current x-text-primary">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
          </svg>
        </button>

        <nav id="desktop-nav" class="flex flex-col gap-0.5 w-full items-center xl:items-start mt-1"></nav>

        <button onclick="openComposeModal()" class="mt-4 bg-[#1d9bf0] hover:bg-[#1a8cd8] text-white font-bold rounded-full transition shadow-lg flex items-center justify-center w-12 h-12 xl:w-[92%] xl:h-[50px] text-[16px]">
          <svg viewBox="0 0 24 24" class="w-6 h-6 fill-current xl:hidden">
            <path d="M23 3c-6.62-.1-10.38 2.421-13.05 6.03C7.29 12.61 6 17.331 6 22h2c0-1.007.07-2.012.19-3H12c4.1 0 7.48-3.082 7.94-7.054C22.79 10.147 23.17 6.359 23 3zm-7 8h-1.5v2H16c.63-.016 1.2-.08 1.72-.188C16.95 15.24 14.68 17 12 17H8.55c.57-2.512 1.57-4.851 3-6.78 2.16-2.912 5.29-4.911 9.45-5.187C20.95 8.079 19.9 11 16 11zM4 9V6H1V4h3V1h2v3h3v2H6v3H4z"/>
          </svg>
          <span class="hidden xl:inline">Post</span>
        </button>
      </div>

      <div id="sidebar-profile-card" class="w-full"></div>
    </header>

    <!-- CENTER MAIN COLUMN -->
    <main class="w-full max-w-[600px] min-h-screen border-x x-border pb-20 sm:pb-10 relative">
      <div id="main-content"></div>
    </main>

    <!-- RIGHT SIDEBAR -->
    <aside class="hidden lg:block w-[320px] xl:w-[350px] pl-6 xl:pl-8 pr-2 pt-2 pb-10 shrink-0">
      <div class="sticky top-0 pt-1 flex flex-col gap-4 max-h-screen overflow-y-auto no-scrollbar pb-8">
        <!-- Search -->
        <div class="sticky top-0 pt-1 pb-2 x-bg-primary z-20">
          <div class="relative flex items-center">
            <svg viewBox="0 0 24 24" class="w-5 h-5 fill-current x-text-secondary absolute left-4 pointer-events-none">
              <path d="M10.25 3.75c-3.59 0-6.5 2.91-6.5 6.5s2.91 6.5 6.5 6.5c1.795 0 3.419-.726 4.596-1.904 1.178-1.177 1.904-2.801 1.904-4.596 0-3.59-2.91-6.5-6.5-6.5zm-8.5 6.5c0-4.694 3.806-8.5 8.5-8.5s8.5 3.806 8.5 8.5c0 1.986-.682 3.815-1.824 5.262l4.781 4.781-1.414 1.414-4.781-4.781c-1.447 1.142-3.276 1.824-5.262 1.824-4.694 0-8.5-3.806-8.5-8.5z"/>
            </svg>
            <input id="global-search-input" type="text" placeholder="Cari di X" oninput="handleSearch(this.value)"
              class="w-full x-bg-tertiary x-text-primary placeholder-[#71767b] rounded-full py-2.5 pl-12 pr-10 text-[15px] border border-transparent focus:border-[#1d9bf0] focus:outline-none transition" />
            <button id="clear-search-btn" onclick="clearSearch()" class="hidden absolute right-3 w-5 h-5 rounded-full bg-[#1d9bf0] text-white flex items-center justify-center text-xs font-bold">×</button>
          </div>
        </div>

        <!-- Simulator Controls Card -->
        <div class="x-bg-secondary rounded-2xl p-4 border x-border">
          <div class="flex items-center justify-between mb-2">
            <h3 class="font-extrabold text-[17px]">Kontrol Simulator AI</h3>
            <span id="ai-mode-badge" class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#1d9bf0]/15 text-[#1d9bf0]">AI Lokal</span>
          </div>
          <p class="text-[13px] x-text-secondary leading-snug mb-3">
            Simulasikan postingan berita/NPC otomatis atau kelola relasi akun teman Anda.
          </p>
          <div class="flex flex-col gap-2">
            <button onclick="simulateTimelinePost()" class="w-full bg-[#1d9bf0] hover:bg-[#1a8cd8] text-white font-bold text-[13px] py-2 rounded-full transition">
              ↻ Simulasi Post Berita / NPC
            </button>
            <button onclick="navigate('relationships')" class="w-full border x-border x-hover font-bold text-[13px] py-2 rounded-full transition">
              Kelola Teman & Relasi
            </button>
          </div>
        </div>

        <!-- Trends -->
        <div id="sidebar-trends" class="x-bg-secondary rounded-2xl border x-border overflow-hidden"></div>

        <!-- Who to follow -->
        <div id="sidebar-who-to-follow" class="x-bg-secondary rounded-2xl border x-border overflow-hidden"></div>

        <div class="px-3 text-[12px] x-text-secondary flex flex-wrap gap-x-3 gap-y-1">
          <span>X Simulator Pro</span>
          <span>Vercel Ready</span>
          <span>© 2026</span>
        </div>
      </div>
    </aside>
  </div>

  <!-- MOBILE FLOATING POST BUTTON -->
  <button onclick="openComposeModal()" class="sm:hidden fixed right-4 bottom-20 w-14 h-14 rounded-full bg-[#1d9bf0] hover:bg-[#1a8cd8] text-white shadow-xl flex items-center justify-center z-40 active:scale-95 transition">
    <svg viewBox="0 0 24 24" class="w-6 h-6 fill-current">
      <path d="M23 3c-6.62-.1-10.38 2.421-13.05 6.03C7.29 12.61 6 17.331 6 22h2c0-1.007.07-2.012.19-3H12c4.1 0 7.48-3.082 7.94-7.054C22.79 10.147 23.17 6.359 23 3zm-7 8h-1.5v2H16c.63-.016 1.2-.08 1.72-.188C16.95 15.24 14.68 17 12 17H8.55c.57-2.512 1.57-4.851 3-6.78 2.16-2.912 5.29-4.911 9.45-5.187C20.95 8.079 19.9 11 16 11zM4 9V6H1V4h3V1h2v3h3v2H6v3H4z"/>
    </svg>
  </button>

  <!-- MOBILE BOTTOM NAV -->
  <nav id="mobile-bottom-nav" class="sm:hidden fixed bottom-0 left-0 right-0 h-14 sticky-header border-t x-border flex items-center justify-around z-40 px-1"></nav>

  <!-- MODAL ROOT -->
  <div id="modal-root" class="hidden fixed inset-0 z-50 flex items-end sm:items-start justify-center sm:pt-10 px-0 sm:px-3 bg-black/65 backdrop-blur-[2px] overflow-y-auto"></div>

  <!-- TOAST ROOT -->
  <div id="toast-root" class="fixed bottom-20 sm:bottom-6 left-1/2 -translate-x-1/2 z-[100] flex flex-col items-center gap-2 pointer-events-none"></div>

  <!-- HIDDEN FILE INPUT FOR JSON IMPORT -->
  <input id="import-json-input" type="file" accept="application/json" class="hidden" onchange="importBackupJSON(event)" />

  <script>
    /*****************************************************************
     * KONSTANTA & KONFIGURASI RELASI
     *****************************************************************/
    const STORAGE_KEY = 'x_sim_pro_vercel_v2';

    const RELATIONSHIP_META = {
      pacar:   { label: 'Pacar',         badge: '♥ Pacar',   bg: 'rgba(249,24,128,0.16)', text: '#f91880' },
      sahabat: { label: 'Sahabat',       badge: '★ Sahabat', bg: 'rgba(226,183,25,0.18)', text: '#e2b719' },
      teman:   { label: 'Teman',         badge: 'Teman',     bg: 'rgba(29,155,240,0.16)', text: '#1d9bf0' },
      rival:   { label: 'Rival',         badge: '⚔ Rival',   bg: 'rgba(244,33,46,0.16)',  text: '#f4212e' },
      berita:  { label: 'Berita / News', badge: 'NEWS',      bg: 'rgba(0,186,124,0.16)',  text: '#00ba7c' },
      npc:     { label: 'NPC / Netizen', badge: 'Netizen',   bg: 'rgba(113,118,123,0.2)', text: '#a0a6ac' }
    };

    const PRESET_IMAGES = [
      { label: 'Kopi Pagi', url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80' },
      { label: 'Coding', url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80' },
      { label: 'Pantai', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80' },
      { label: 'Malam Kota', url: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=900&q=80' }
    ];

    const QUICK_EMOJIS = ['🔥', '😂', '❤️', '🥰', '🚀', '✨', '🇮🇩', '👏', '🤔', '💯', '☕', '😭', '😤', '👀', '🎯'];

    function createSeedState() {
      const now = Date.now();
      return {
        theme: 'lights-out',
        activeRoute: 'home',
        activeTab: 'for-you',
        exploreCategory: 'For you',
        notifTab: 'all',
        profileTab: 'posts',
        searchQuery: '',
        selectedPostId: null,
        selectedThreadId: 'dm-u1',
        autoPostEnabled: false,
        geminiApiKey: '',
        currentUser: {
          id: 'me',
          name: 'Raka Pratama',
          handle: 'rakapratama',
          avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Raka&backgroundColor=1d9bf0',
          banner: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
          bio: 'Frontend dev & coffee lover 🇮🇩 | Suka eksperimen UI, AI, dan ngobrol santai di timeline.',
          location: 'Makassar, Indonesia',
          website: 'rakapratama.vercel.app',
          joined: 'Bergabung Maret 2021',
          verified: 'blue',
          followersCount: 125400,
          followingCount: 342,
          followingIds: ['u1', 'u2', 'u4', 'u5']
        },
        users: {
          u1: {
            id: 'u1',
            name: 'Nadia Aulia',
            handle: 'nadiaaulia',
            avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Nadia&backgroundColor=f91880',
            bio: 'Your favorite notification ❤️ | Suka es kopi susu & sunset.',
            verified: 'blue',
            relation: 'pacar'
          },
          u2: {
            id: 'u2',
            name: 'Bima Saputra',
            handle: 'bimasap',
            avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Bima&backgroundColor=e2b719',
            bio: 'Day one homie 🔥 Mabar tiap malam, ngopi tiap sore.',
            verified: 'none',
            relation: 'sahabat'
          },
          u3: {
            id: 'u3',
            name: 'Arga Wijaya',
            handle: 'argawjy',
            avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Arga&backgroundColor=f4212e',
            bio: 'Selalu satu langkah di depan. Jangan baper ya 😏',
            verified: 'blue',
            relation: 'rival'
          },
          u4: {
            id: 'u4',
            name: 'IndoNews Breaking',
            handle: 'indonews_id',
            avatar: 'https://api.dicebear.com/9.x/identicon/svg?seed=IndoNews&backgroundColor=00ba7c',
            bio: 'Berita terkini, cepat, dan terpercaya dari Indonesia & dunia.',
            verified: 'gold',
            relation: 'berita'
          },
          u5: {
            id: 'u5',
            name: 'Siti Rahma',
            handle: 'sitirahma_',
            avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Siti&backgroundColor=1d9bf0',
            bio: 'Mahasiswa & pecinta kucing 🐱',
            verified: 'none',
            relation: 'teman'
          },
          u6: {
            id: 'u6',
            name: 'Netizen Gabut',
            handle: 'netizengabut',
            avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Netizen&backgroundColor=71767b',
            bio: 'Cuma lewat di timeline kamu.',
            verified: 'none',
            relation: 'npc'
          }
        },
        posts: [
          {
            id: 'p1',
            authorId: 'u4',
            content: 'BREAKING: Tren aplikasi web berbasis AI dan simulasi interaktif meningkat pesat di kalangan developer muda Indonesia sepanjang 2026. Banyak kreator memilih deploy langsung melalui GitHub dan Vercel karena praktis dan cepat. #Teknologi #AI',
            image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
            createdAt: now - 1000 * 60 * 14,
            likes: ['me', 'u1', 'u2', 'u3'],
            reposts: ['u2', 'u6'],
            bookmarks: ['me'],
            views: 48200,
            poll: null,
            replies: [
              { id: 'r1', authorId: 'u2', content: 'Gila sih sekarang bikin app sehari langsung online di Vercel!', createdAt: now - 1000 * 60 * 9 },
              { id: 'r2', authorId: 'u3', content: 'Biasa aja sih, aku udah deploy dari tahun lalu 😎', createdAt: now - 1000 * 60 * 6 }
            ]
          },
          {
            id: 'p2',
            authorId: 'u1',
            content: 'Semangat hari ini ya semuanya, terutama buat seseorang yang lagi baca post ini ❤️ Jangan lupa makan dan istirahat!',
            image: '',
            createdAt: now - 1000 * 60 * 52,
            likes: ['me', 'u5'],
            reposts: [],
            bookmarks: [],
            views: 2150,
            poll: null,
            replies: []
          },
          {
            id: 'p3',
            authorId: 'u3',
            content: 'Lagi lihat timeline kok isinya orang pada santai semua ya. Padahal kompetisi makin ketat loh, yuk gas lagi 😏🔥',
            image: '',
            createdAt: now - 1000 * 60 * 140,
            likes: ['u6'],
            reposts: [],
            bookmarks: [],
            views: 5340,
            poll: {
              options: [
                { id: 'o1', text: 'Tim Gas Kerja Keras', votes: 84 },
                { id: 'o2', text: 'Tim Rebahan Santai', votes: 149 }
              ],
              votedOptionId: null,
              endsIn: '12 jam lagi'
            },
            replies: []
          }
        ],
        trends: [
          { id: 't1', category: 'Teknologi · Sedang tren', topic: 'Vercel & GitHub', postsCount: '41,2 rb post' },
          { id: 't2', category: 'Sedang tren di Indonesia', topic: '#AISimulator', postsCount: '28,9 rb post' },
          { id: 't3', category: 'Kuliner · Populer', topic: 'Kopi Susu', postsCount: '19,4 rb post' },
          { id: 't4', category: 'Olahraga · Sedang tren', topic: 'Timnas Indonesia', postsCount: '112 rb post' }
        ],
        notifications: [
          { id: 'n1', type: 'like', actorId: 'u1', text: 'menyukai post Anda', postId: 'p1', time: '5m', read: false, verified: true },
          { id: 'n2', type: 'reply', actorId: 'u2', text: 'membalas: "Gila sih sekarang bikin app sehari langsung online!"', postId: 'p1', time: '9m', read: false, verified: false, mention: true }
        ],
        messages: [
          {
            id: 'dm-u1',
            userId: 'u1',
            unread: 1,
            items: [
              { id: 'm1', fromMe: false, text: 'Sayang, lagi sibuk gak? Jangan lupa makan ya ❤️', time: '10:05' },
              { id: 'm2', fromMe: true, text: 'Baru mau istirahat nih, kamu udah makan?', time: '10:06' }
            ]
          },
          {
            id: 'dm-u2',
            userId: 'u2',
            unread: 0,
            items: [
              { id: 'm3', fromMe: false, text: 'Woy bro, nanti malam jadi mabar gak?', time: 'Kemarin' }
            ]
          }
        ]
      };
    }

    let state = loadState();
    let composeState = { image: '', showPoll: false, pollOptions: ['', ''], showEmoji: false };
    let modalComposeState = { image: '', showPoll: false, pollOptions: ['', ''], showEmoji: false };
    let autoPostTimer = null;

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return createSeedState();
        const parsed = JSON.parse(raw);
        if (!parsed || !parsed.currentUser || !parsed.users || !parsed.posts) return createSeedState();
        return parsed;
      } catch (e) {
        return createSeedState();
      }
    }

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {
        console.warn('localStorage penuh atau tidak tersedia', e);
      }
    }

    /*****************************************************************
     * HELPER FUNCTIONS
     *****************************************************************/
    function getUser(id) {
      if (id === 'me' || id === state.currentUser.id) return state.currentUser;
      return state.users[id] || { id: 'npc-x', name: 'Netizen', handle: 'netizen', avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=X', verified: 'none', relation: 'npc' };
    }

    function formatCount(num) {
      const n = Number(num) || 0;
      if (n >= 1000000) return (n / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
      if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
      return String(n);
    }

    function formatTime(ts) {
      const diff = Math.max(0, Math.floor((Date.now() - ts) / 1000));
      if (diff < 60) return `${diff || 1}d`;
      if (diff < 3600) return `${Math.floor(diff / 60)}m`;
      if (diff < 86400) return `${Math.floor(diff / 3600)}j`;
      return new Date(ts).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
    }

    function escapeHTML(str) {
      return String(str || '')
        .replace(/&/g, '&amp;').replace(/</g, '&lt;')
        .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    function formatPostText(text) {
      return escapeHTML(text)
        .replace(/(#[a-zA-Z0-9_]+)/g, '<span class="text-[#1d9bf0] hover:underline cursor-pointer" onclick="event.stopPropagation(); searchFromTag(\'$1\')">$1</span>')
        .replace(/(@[a-zA-Z0-9_]+)/g, '<span class="text-[#1d9bf0] hover:underline cursor-pointer" onclick="event.stopPropagation(); searchFromTag(\'$1\')">$1</span>')
        .replace(/\n/g, '<br>');
    }

    function verifiedBadge(type) {
      if (!type || type === 'none') return '';
      const color = type === 'gold' ? '#e2b719' : type === 'gray' ? '#8b98a5' : '#1d9bf0';
      return `<svg viewBox="0 0 22 22" class="w-[16px] h-[16px] shrink-0 inline-block ml-0.5 align-text-bottom" fill="${color}"><path d="M20.396 11c-.018-.646-.215-1.275-.57-1.816-.354-.54-.852-.972-1.438-1.246.223-.607.27-1.264.14-1.897-.131-.634-.437-1.218-.882-1.687-.47-.445-1.053-.75-1.687-.882-.633-.13-1.29-.083-1.897.14-.273-.587-.704-1.086-1.245-1.44S11.647 1.62 11 1.604c-.646.017-1.273.213-1.813.568s-.969.854-1.24 1.44c-.608-.223-1.267-.272-1.902-.14-.635.13-1.22.436-1.69.882-.445.47-.749 1.055-.878 1.688-.13.633-.08 1.29.144 1.896-.587.274-1.087.705-1.443 1.245-.356.54-.555 1.17-.574 1.817.02.647.218 1.276.574 1.817.356.54.856.972 1.443 1.245-.224.606-.274 1.263-.144 1.896.13.634.433 1.218.877 1.688.47.443 1.054.747 1.687.878.633.132 1.29.084 1.897-.136.274.586.705 1.084 1.246 1.439.54.354 1.17.551 1.816.569.647-.016 1.276-.213 1.817-.567s.972-.854 1.245-1.44c.604.239 1.266.296 1.903.164.636-.132 1.22-.447 1.68-.907.46-.46.776-1.044.908-1.681s.075-1.299-.165-1.903c.586-.274 1.084-.705 1.439-1.246.354-.54.551-1.17.569-1.816zM9.662 14.85l-3.429-3.428 1.293-1.302 2.072 2.072 4.4-4.794 1.347 1.246z"/></svg>`;
    }

    function relationBadge(relation) {
      if (!relation || !RELATIONSHIP_META[relation]) return '';
      const m = RELATIONSHIP_META[relation];
      return `<span class="text-[10px] font-bold px-1.5 py-0.5 rounded-full ml-1 shrink-0" style="background:${m.bg}; color:${m.text}">${m.badge}</span>`;
    }

    function applyTheme() {
      const h = document.documentElement;
      h.classList.remove('theme-lights-out', 'theme-dim', 'theme-light');
      if (state.theme === 'dim') h.classList.add('theme-dim');
      else if (state.theme === 'light') h.classList.add('theme-light');
      else h.classList.add('theme-lights-out');

      const badge = document.getElementById('ai-mode-badge');
      if (badge) {
        badge.textContent = state.geminiApiKey ? 'Gemini AI' : 'AI Lokal';
      }
    }

    function setTheme(theme) {
      state.theme = theme;
      saveState();
      applyTheme();
      renderAll();
      showToast(`Tema diubah ke ${theme === 'lights-out' ? 'Lights Out' : theme === 'dim' ? 'Dim' : 'Default'}`);
    }

    function showToast(msg) {
      const root = document.getElementById('toast-root');
      const el = document.createElement('div');
      el.className = 'toast-enter bg-[#1d9bf0] text-white text-[13px] font-semibold px-4 py-2.5 rounded-lg shadow-xl max-w-[90vw] text-center';
      el.textContent = msg;
      root.appendChild(el);
      setTimeout(() => {
        el.style.opacity = '0';
        el.style.transition = 'opacity 0.25s';
        setTimeout(() => el.remove(), 260);
      }, 2500);
    }

    function copyText(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast('Tautan disalin ke clipboard');
      } catch (e) {
        showToast('Gagal menyalin');
      }
      document.body.removeChild(ta);
    }

    function pick(arr) {
      return arr[Math.floor(Math.random() * arr.length)];
    }

    /*****************************************************************
     * CONTEXTUAL AI COMMENT ENGINE (LOCAL SMART + OPTIONAL GEMINI)
     *****************************************************************/
    function detectTopic(text) {
      const t = (text || '').toLowerCase();
      if (/(makan|lapar|kopi|nasi|bakso|mie|eskrim|jajan|minum|cafe)/.test(t)) return 'makanan';
      if (/(galau|sedih|capek|lelah|pusing|stress|nangis|kangen|sepi|rindu)/.test(t)) return 'galau';
      if (/(tugas|kuliah|sekolah|ujian|skripsi|kampus|kerja|deadline|kantor|bos)/.test(t)) return 'kerja';
      if (/(game|mabar|ml|valo|rank|main|ps5|steam|gaming)/.test(t)) return 'game';
      if (/(coding|kode|ai|github|vercel|html|js|app|website|tech|hp|laptop)/.test(t)) return 'tech';
      if (/(foto|selfie|ganteng|cantik|ootd|liburan|pantai|jalan|sunset)/.test(t)) return 'foto';
      if (/(lagu|musik|konser|nyanyi|playlist|spotify)/.test(t)) return 'musik';
      if (/(bola|timnas|gol|menang|kalah|liga|olahraga|gym|lari)/.test(t)) return 'olahraga';
      if (/(berita|viral|trending|gempa|hujan|cuaca|panas|macet)/.test(t)) return 'berita';
      return 'umum';
    }

    function generateLocalReply(userObj, postText) {
      const topic = detectTopic(postText);
      const rel = userObj.relation || 'npc';

      const bank = {
        pacar: {
          makanan: ['Enak banget keliatannya 🥰 Bagi dong sayang!', 'Jangan lupa minum air putih juga ya ❤️', 'Besok kita makan itu bareng yuk!'],
          galau: ['Sini peluk dulu 🥺 Kamu udah hebat banget hari ini ❤️', 'Jangan dipendem sendiri ya, cerita ke aku kapan aja.', 'Semangat terus sayang, aku selalu di samping kamu!'],
          kerja: ['Jangan terlalu diforsir ya sayang 🥺 Istirahat sebentar juga penting.', 'Aku yakin kamu pasti bisa ngerjain itu semua! Proud of you ❤️'],
          game: ['Jangan lupa waktu ya kalau main 😆 Habis ini temenin aku ngobrol!', 'Gasken, semoga winstreak terus sayang!'],
          tech: ['Keren banget sih pacarku 😍 Jago banget!', 'Semangat ngodingnya yaa, jangan begadang terus ❤️'],
          foto: ['MasyaAllah cakep banget sih punyaku ini 🥰', 'Seneng banget lihat kamu happy kayak gini ❤️'],
          musik: ['Lagu ini cocok banget buat suasana sekarang 😍', 'Share playlist-nya dong sayang!'],
          olahraga: ['Semangat olahraganya sayang! Biar makin sehat 💪❤️'],
          berita: ['Hati-hati ya di luar sana sayang 🥺 Kabari aku kalau udah sampai rumah.'],
          umum: ['Selalu suka lihat update dari kamu ❤️', 'Gemes banget sih! Lagi ngapain sekarang sayang? 🥰', 'Aku setuju banget sama kamu ✨']
        },
        sahabat: {
          makanan: ['Woy jangan bikin ngiler tengah malam gini! 😂', 'Ajak-ajak kek kalau mau makan enak, parah bgt 🙄'],
          galau: ['Udah bro, tarik napas dulu. Nanti malam kita nongkrong sambil ngopi!', 'Sabar ya bestie, namanya juga hidup. Sini cerita!'],
          kerja: ['Anjir semangat amat lu, istirahat woy nanti tumbang 😂', 'Deadline? Santai, SKS (Sistem Kebut Semalam) adalah jalan ninja kita 🔥'],
          game: ['MABAR GAK?! Gas login sekarang! 🎮', 'Jangan solo terus, ayo party biar gak lose streak!'],
          tech: ['Gokil lu sekarang udah level sepuh 🔥 Ajarin gw dong!', 'Deploy terus bro, jangan kasih kendor 🚀'],
          foto: ['Wihhh keren banget nih temen gw! Menyala abangku 🔥', 'Cakep nih, fess-worthy banget 😂'],
          musik: ['Wih selera musik lu masih yang terbaik emang 💯'],
          olahraga: ['Gas terus! Jangan cuma wacana doang ya 😆'],
          berita: ['Bener banget tuh, lagi rame banget di timeline gw juga!'],
          umum: ['Real banget nih, gw setuju 100% 😂', 'Hahaha valid no debat!', 'Ada aja gebrakan lu hari ini 🔥']
        },
        rival: {
          makanan: ['Segitu doang? Aku kemarin nemu tempat yang lebih enak lagi 😏', 'Nikmatin aja deh sebelum kalah saing sama aku.'],
          galau: ['Baru segitu aja udah ngeluh? Kirain sekuat apa 😏', 'Makanya jangan kebanyakan santai, biar gak ketinggalan.'],
          kerja: ['Oh masih ngerjain? Punyaku udah selesai dari tadi pagi loh 😎', 'Gas terus deh, lumayan buat ngejar aku.'],
          game: ['Cuma berani main? Ayo by one kalau berani! ⚔', 'Rank masih segitu aja nih? Santai, aku tunggu di atas.'],
          tech: ['Lumayan lah buat pemula, tapi masih jauh dari buatan aku 😏', 'Bagus sih, tapi aku bisa bikin versi lebih kencangnya.'],
          foto: ['Hmpf, lumayan keren lah... sedikit.', 'Not bad, tapi angle-ku masih lebih bagus 😎'],
          umum: ['Oh gitu doang? Kirain bakal lebih heboh 😏', 'Menarik sih, tapi masih belum bisa ngalahin aku.', 'Hati-hati ya, aku masih pantau progres kamu 👀']
        },
        berita: {
          makanan: ['[INFO] Tren kuliner lokal kembali meningkat seiring tingginya minat generasi muda terhadap konten makanan di media sosial.'],
          galau: ['[CATATAN] Pentingnya menjaga kesehatan mental dan istirahat cukup di tengah rutinitas harian yang padat.'],
          tech: ['[UPDATE] Inovasi teknologi dan pengembangan web mandiri terus mencatatkan pertumbuhan signifikan di Indonesia.'],
          umum: ['BREAKING: Pernyataan ini langsung menarik perhatian warganet dan menjadi perbincangan hangat di timeline hari ini.', 'UPDATE: Warganet memberikan berbagai tanggapan terkait topik yang baru saja dibagikan.']
        },
        teman: {
          makanan: ['Wah kelihatannya enak banget! Beli di mana tuh?', 'Jadi pengen ikutan makan juga nih 😋'],
          galau: ['Semangat ya! Semoga harimu segera membaik ✨', 'Jangan lupa istirahat yang cukup ya!'],
          kerja: ['Semangat kerjanya! Semoga cepat beres tanpa kendala.', 'Good luck ya buat tugas/kerjanya!'],
          tech: ['Keren banget hasilnya! Ditunggu update selanjutnya 👍'],
          umum: ['Wah seru banget! Setuju nih sama pendapatmu.', 'Asik banget infonya, makasih udah share! 😊', 'Relate banget sih ini!']
        },
        npc: {
          makanan: ['Enak banget keliatannya, langsung laper liat ini 🤤', 'Info lokasi dong kak'],
          galau: ['Same energy kak, semangat buat kita semua 🥺', 'Peluk jauh dari timeline!'],
          tech: ['Mantap banget kak, izin bookmark ya!', 'Keren sih ini, berguna banget.'],
          umum: ['Lewat di FYP ku nih 👀', 'Valid banget sih ini 👌', 'Wkwk bener juga ya dipikir-pikir', 'Setuju! Up banget! 🔥']
        }
      };

      const relBank = bank[rel] || bank.npc;
      const list = relBank[topic] || relBank.umum;
      return pick(list);
    }

    async function generateAIReplyText(userObj, postText) {
      if (state.geminiApiKey && state.geminiApiKey.trim().length > 15) {
        try {
          const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(state.geminiApiKey.trim())}`;
          const prompt = `Kamu adalah karakter media sosial X/Twitter bernama ${userObj.name} (@${userObj.handle}).
Bio: ${userObj.bio || '-'}
Hubungan dengan penulis post: ${RELATIONSHIP_META[userObj.relation]?.label || 'Netizen'}.
Balas postingan berikut secara natural dalam Bahasa Indonesia (singkat, 1-2 kalimat, sesuai gaya hubunganmu, boleh pakai emoji):
"${postText}"`;
          const res = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
          });
          const data = await res.json();
          const txt = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (txt && txt.trim()) return txt.trim().replace(/^["']|["']$/g, '');
        } catch (err) {
          console.warn('Fallback ke AI lokal:', err);
        }
      }
      return generateLocalReply(userObj, postText);
    }

    async function triggerAIComments(postId, count = 2, showFeedback = false) {
      const post = state.posts.find(p => p.id === postId);
      if (!post) return;
      const pool = Object.values(state.users);
      if (!pool.length) return;

      const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(count, pool.length));
      if (showFeedback) showToast('Mengundang teman & AI untuk berkomentar...');

      shuffled.forEach((actor, idx) => {
        setTimeout(async () => {
          const p = state.posts.find(x => x.id === postId);
          if (!p) return;
          const replyText = await generateAIReplyText(actor, p.content);
          p.replies.push({
            id: 'r-ai-' + Date.now() + '-' + idx,
            authorId: actor.id,
            content: replyText,
            createdAt: Date.now()
          });
          if (!p.likes.includes(actor.id) && actor.relation !== 'rival') {
            p.likes.push(actor.id);
          }
          state.notifications.unshift({
            id: 'n-ai-' + Date.now() + '-' + idx,
            type: 'reply',
            actorId: actor.id,
            text: `membalas: "${replyText.slice(0, 80)}${replyText.length > 80 ? '...' : ''}"`,
            postId: p.id,
            time: 'baru saja',
            read: false,
            verified: actor.verified !== 'none',
            mention: true
          });
          saveState();
          renderAll();
        }, 1000 + idx * 1100);
      });
    }

    function simulateTimelinePost() {
      const accounts = Object.values(state.users);
      if (!accounts.length) {
        showToast('Tambahkan akun Teman/News terlebih dahulu!');
        return;
      }
      const newsAccs = accounts.filter(u => u.relation === 'berita');
      const actor = (newsAccs.length && Math.random() < 0.55) ? pick(newsAccs) : pick(accounts);

      const templates = {
        berita: [
          'BREAKING: Riset terbaru menunjukkan waktu layar pengguna media sosial meningkat di akhir pekan. Jangan lupa istirahat mata! #Berita #Lifestyle',
          'UPDATE: Cuaca di beberapa kota besar Indonesia diprediksi cerah berawan hari ini. Aktivitas luar ruang berjalan lancar. #InfoCuaca',
          'TECH NEWS: Platform deploy instan seperti Vercel semakin digemari developer independen untuk merilis aplikasi web tanpa ribet server. #TechNews'
        ],
        pacar: [
          'Lagi kangen banget nih, pengen ketemu dan ngobrol lama ❤️✨',
          'Baru nemu lagu enak banget, langsung inget kamu 🥰'
        ],
        sahabat: [
          'Info tempat nongkrong yang kopinya enak tapi wifi-nya kenceng dong guys! ☕🔥',
          'Hari ini mood banget buat rebahan tapi dompet nyuruh kerja keras 😂'
        ],
        rival: [
          'Baru selesai menyelesaikan target minggu ini lebih cepat dari jadwal. Kalian gimana nih? 😏',
          'Timeline sepi amat, pada sibuk atau lagi bingung mau ngapain? 😎'
        ],
        teman: [
          'Akhirnya sore juga! Ada rencana seru apa hari ini guys?',
          'Baru nyobain resep kopi susu rumahan, ternyata lumayan enak juga 😋'
        ],
        npc: [
          'Ngeliat timeline hari ini bikin sadar betapa cepatnya waktu berjalan 😭',
          'Ada rekomendasi tontonan seru buat malam ini gak?'
        ]
      };

      const content = pick(templates[actor.relation] || templates.npc);
      const newPost = {
        id: 'p-npc-' + Date.now(),
        authorId: actor.id,
        content,
        image: actor.relation === 'berita' && Math.random() < 0.4 ? pick(PRESET_IMAGES).url : '',
        createdAt: Date.now(),
        likes: [],
        reposts: [],
        bookmarks: [],
        views: Math.floor(Math.random() * 12000) + 120,
        poll: null,
        replies: []
      };
      state.posts.unshift(newPost);
      saveState();
      renderAll();
      showToast(`${actor.name} baru saja memposting sesuatu!`);
    }

    function toggleAutoPost() {
      state.autoPostEnabled = !state.autoPostEnabled;
      saveState();
      if (state.autoPostEnabled) {
        if (autoPostTimer) clearInterval(autoPostTimer);
        autoPostTimer = setInterval(() => {
          if (state.autoPostEnabled) simulateTimelinePost();
        }, 35000);
        showToast('Auto-post Berita/NPC diaktifkan (setiap 35 detik)');
      } else {
        if (autoPostTimer) clearInterval(autoPostTimer);
        showToast('Auto-post dinonaktifkan');
      }
      renderMain();
    }

    /*****************************************************************
     * NAVIGATION & POST INTERACTIONS
     *****************************************************************/
    function navigate(route, extra = null) {
      state.activeRoute = route;
      if (route === 'postDetail' && extra) state.selectedPostId = extra;
      if (route === 'notifications') state.notifications.forEach(n => n.read = true);
      if (route === 'messages' && extra) {
        state.selectedThreadId = extra;
        const th = state.messages.find(m => m.id === extra);
        if (th) th.unread = 0;
      }
      saveState();
      renderAll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function handleSearch(val) {
      state.searchQuery = val;
      const btn = document.getElementById('clear-search-btn');
      if (btn) btn.classList.toggle('hidden', !val.trim());
      if (val.trim() && state.activeRoute !== 'explore') state.activeRoute = 'explore';
      renderMain();
      renderNav();
    }

    function clearSearch() {
      state.searchQuery = '';
      const i = document.getElementById('global-search-input');
      if (i) i.value = '';
      const b = document.getElementById('clear-search-btn');
      if (b) b.classList.add('hidden');
      renderMain();
    }

    function searchFromTag(tag) {
      state.searchQuery = tag.replace(/^#/, '');
      const i = document.getElementById('global-search-input');
      if (i) i.value = state.searchQuery;
      const b = document.getElementById('clear-search-btn');
      if (b) b.classList.remove('hidden');
      state.activeRoute = 'explore';
      renderAll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function toggleFollow(userId) {
      const idx = state.currentUser.followingIds.indexOf(userId);
      const u = getUser(userId);
      if (idx === -1) {
        state.currentUser.followingIds.push(userId);
        state.currentUser.followingCount += 1;
        showToast(`Sekarang mengikuti @${u.handle}`);
      } else {
        state.currentUser.followingIds.splice(idx, 1);
        state.currentUser.followingCount = Math.max(0, state.currentUser.followingCount - 1);
        showToast(`Berhenti mengikuti @${u.handle}`);
      }
      saveState();
      renderAll();
    }

    function toggleLike(postId, btn) {
      const p = state.posts.find(x => x.id === postId);
      if (!p) return;
      const i = p.likes.indexOf('me');
      if (i === -1) {
        p.likes.push('me');
        btn?.querySelector('svg')?.classList.add('animate-heart');
      } else p.likes.splice(i, 1);
      saveState();
      renderAll();
    }

    function toggleRepost(postId) {
      const p = state.posts.find(x => x.id === postId);
      if (!p) return;
      const i = p.reposts.indexOf('me');
      if (i === -1) { p.reposts.push('me'); showToast('Berhasil memposting ulang'); }
      else { p.reposts.splice(i, 1); showToast('Batal memposting ulang'); }
      saveState();
      renderAll();
    }

    function toggleBookmark(postId) {
      const p = state.posts.find(x => x.id === postId);
      if (!p) return;
      const i = p.bookmarks.indexOf('me');
      if (i === -1) { p.bookmarks.push('me'); showToast('Ditambahkan ke Marka Buku'); }
      else { p.bookmarks.splice(i, 1); showToast('Dihapus dari Marka Buku'); }
      saveState();
      renderAll();
    }

    function deletePost(postId) {
      state.posts = state.posts.filter(p => p.id !== postId);
      if (state.activeRoute === 'postDetail' && state.selectedPostId === postId) state.activeRoute = 'home';
      saveState();
      renderAll();
      showToast('Post berhasil dihapus');
    }

    function votePoll(postId, optId) {
      const p = state.posts.find(x => x.id === postId);
      if (!p || !p.poll || p.poll.votedOptionId) return;
      const opt = p.poll.options.find(o => o.id === optId);
      if (!opt) return;
      opt.votes += 1;
      p.poll.votedOptionId = optId;
      saveState();
      renderMain();
    }

    function publishPost(source = 'inline') {
      const isModal = source === 'modal';
      const ta = document.getElementById(isModal ? 'modal-compose-text' : 'inline-compose-text');
      const st = isModal ? modalComposeState : composeState;
      if (!ta) return;
      const content = ta.value.trim();
      if (!content && !st.image) { showToast('Tulis sesuatu atau tambahkan gambar.'); return; }

      let poll = null;
      if (st.showPoll) {
        const opts = st.pollOptions.map(o => o.trim()).filter(Boolean);
        if (opts.length >= 2) {
          poll = { options: opts.map((t, i) => ({ id: 'o-' + i, text: t, votes: 0 })), votedOptionId: null, endsIn: '1 hari lagi' };
        }
      }

      const newPost = {
        id: 'p-' + Date.now(),
        authorId: 'me',
        content,
        image: st.image || '',
        createdAt: Date.now(),
        likes: [],
        reposts: [],
        bookmarks: [],
        views: 1,
        poll,
        replies: []
      };

      state.posts.unshift(newPost);
      if (isModal) {
        modalComposeState = { image: '', showPoll: false, pollOptions: ['', ''], showEmoji: false };
        closeModal();
      } else {
        composeState = { image: '', showPoll: false, pollOptions: ['', ''], showEmoji: false };
      }

      saveState();
      if (isModal) state.activeRoute = 'home';
      renderAll();
      showToast('Post dikirim! Teman AI segera merespons...');
      triggerAIComments(newPost.id, 2, false);
    }

    function submitReply(postId, inputId) {
      const inp = document.getElementById(inputId);
      if (!inp) return;
      const content = inp.value.trim();
      if (!content) return;
      const p = state.posts.find(x => x.id === postId);
      if (!p) return;
      p.replies.push({ id: 'r-' + Date.now(), authorId: 'me', content, createdAt: Date.now() });
      inp.value = '';
      saveState();
      renderAll();
      showToast('Balasan terkirim!');

      // AI membalas balik
      const replyActor = p.authorId !== 'me' ? getUser(p.authorId) : pick(Object.values(state.users));
      if (replyActor && replyActor.id !== 'me') {
        setTimeout(async () => {
          const text = await generateAIReplyText(replyActor, content);
          p.replies.push({ id: 'r-back-' + Date.now(), authorId: replyActor.id, content: text, createdAt: Date.now() });
          saveState();
          renderAll();
        }, 1200);
      }
    }

    function sendDM(threadId, userId) {
      const inp = document.getElementById('dm-input');
      if (!inp) return;
      const text = inp.value.trim();
      if (!text) return;
      let th = state.messages.find(m => m.id === threadId);
      if (!th) {
        th = { id: threadId, userId, unread: 0, items: [] };
        state.messages.unshift(th);
      }
      th.items.push({ id: 'm-' + Date.now(), fromMe: true, text, time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) });
      inp.value = '';
      saveState();
      renderMain();

      const partner = getUser(userId);
      setTimeout(async () => {
        const reply = await generateAIReplyText(partner, text);
        th.items.push({ id: 'm-ai-' + Date.now(), fromMe: false, text: reply, time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) });
        saveState();
        if (state.activeRoute === 'messages' && state.selectedThreadId === threadId) {
          renderMain();
          const sc = document.getElementById('dm-messages-scroll');
          if (sc) sc.scrollTop = sc.scrollHeight;
        }
      }, 950);
    }

    function startDMWith(userId) {
      const tid = 'dm-' + userId;
      let th = state.messages.find(m => m.userId === userId);
      if (!th) {
        th = { id: tid, userId, unread: 0, items: [] };
        state.messages.unshift(th);
        saveState();
      }
      navigate('messages', th.id);
    }

    /*****************************************************************
     * FILE UPLOAD (AVATAR / BANNER / POST IMAGE)
     *****************************************************************/
    function readImageAsDataURL(file, callback) {
      const reader = new FileReader();
      reader.onload = () => callback(reader.result);
      reader.readAsDataURL(file);
    }

    /*****************************************************************
     * BACKUP JSON EXPORT / IMPORT
     *****************************************************************/
    function exportBackupJSON() {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `x-simulator-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Backup JSON berhasil diunduh!');
    }

    function importBackupJSON(e) {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!parsed.currentUser || !parsed.posts) throw new Error('Format tidak valid');
          state = parsed;
          saveState();
          applyTheme();
          closeModal();
          renderAll();
          showToast('Backup berhasil dipulihkan!');
        } catch (err) {
          showToast('File JSON tidak valid.');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    }

    /*****************************************************************
     * RENDERING — NAVIGATION & SIDEBARS
     *****************************************************************/
    function getNavItems() {
      const unreadNotif = state.notifications.filter(n => !n.read).length;
      const unreadDM = state.messages.reduce((s, m) => s + (m.unread || 0), 0);
      return [
        { id: 'home', label: 'Beranda', badge: 0, icon: `<svg viewBox="0 0 24 24" class="w-[26px] h-[26px] fill-current"><path d="M12 1.696L.622 8.807l1.06 1.696L3 9.679V19.5C3 20.881 4.119 22 5.5 22h13c1.381 0 2.5-1.119 2.5-2.5V9.679l1.318.824 1.06-1.696L12 1.696zM12 16.5c-1.933 0-3.5-1.567-3.5-3.5s1.567-3.5 3.5-3.5 3.5 1.567 3.5 3.5-1.567 3.5-3.5 3.5z"/></svg>` },
        { id: 'explore', label: 'Jelajahi', badge: 0, icon: `<svg viewBox="0 0 24 24" class="w-[26px] h-[26px] fill-current"><path d="M10.25 3.75c-3.59 0-6.5 2.91-6.5 6.5s2.91 6.5 6.5 6.5c1.795 0 3.419-.726 4.596-1.904 1.178-1.177 1.904-2.801 1.904-4.596 0-3.59-2.91-6.5-6.5-6.5zm-8.5 6.5c0-4.694 3.806-8.5 8.5-8.5s8.5 3.806 8.5 8.5c0 1.986-.682 3.815-1.824 5.262l4.781 4.781-1.414 1.414-4.781-4.781c-1.447 1.142-3.276 1.824-5.262 1.824-4.694 0-8.5-3.806-8.5-8.5z"/></svg>` },
        { id: 'notifications', label: 'Notifikasi', badge: unreadNotif, icon: `<svg viewBox="0 0 24 24" class="w-[26px] h-[26px] fill-current"><path d="M19.993 9.042C19.48 5.017 16.054 2 11.996 2s-7.49 3.021-7.999 7.051L2.866 18H7.1c.463 2.282 2.481 4 4.9 4s4.437-1.718 4.9-4h4.236l-1.143-8.958zM12 20c-1.306 0-2.417-.835-2.829-2h5.658c-.412 1.165-1.523 2-2.829 2zm-6.866-4l.847-6.698C6.364 6.272 8.941 4 11.996 4s5.627 2.268 6.013 5.295L18.864 16H5.134z"/></svg>` },
        { id: 'messages', label: 'Pesan', badge: unreadDM, icon: `<svg viewBox="0 0 24 24" class="w-[26px] h-[26px] fill-current"><path d="M1.998 5.5c0-1.381 1.119-2.5 2.5-2.5h15c1.381 0 2.5 1.119 2.5 2.5v13c0 1.381-1.119 2.5-2.5 2.5h-15c-1.381 0-2.5-1.119-2.5-2.5v-13zm2.5-.5c-.276 0-.5.224-.5.5v2.764l8 3.638 8-3.636V5.5c0-.276-.224-.5-.5-.5h-15zm15.5 5.463l-8 3.636-8-3.638V18.5c0 .276.224.5.5.5h15c.276 0 .5-.224.5-.5v-8.037z"/></svg>` },
        { id: 'relationships', label: 'Teman & NPC', badge: 0, icon: `<svg viewBox="0 0 24 24" class="w-[26px] h-[26px] fill-current"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>` },
        { id: 'bookmarks', label: 'Marka Buku', badge: 0, icon: `<svg viewBox="0 0 24 24" class="w-[26px] h-[26px] fill-current"><path d="M4 4.5C4 3.12 5.119 2 6.5 2h11C18.881 2 20 3.12 20 4.5v18.44l-8-5.71-8 5.71V4.5zM6.5 4c-.276 0-.5.22-.5.5v14.56l6-4.29 6 4.29V4.5c0-.28-.224-.5-.5-.5h-11z"/></svg>` },
        { id: 'profile', label: 'Profil', badge: 0, icon: `<svg viewBox="0 0 24 24" class="w-[26px] h-[26px] fill-current"><path d="M5.651 19h12.698c-.337-1.8-1.023-3.21-1.945-4.19C15.318 13.65 13.838 13 12 13s-3.317.65-4.404 1.81c-.922.98-1.608 2.39-1.945 4.19zm.486-5.56C7.627 11.85 9.648 11 12 11s4.373.85 5.863 2.44c1.477 1.58 2.366 3.8 2.632 6.46l.11 1.1H3.395l.11-1.1c.266-2.66 1.155-4.88 2.632-6.46zM12 4c-1.105 0-2 .9-2 2s.895 2 2 2 2-.9 2-2-.895-2-2-2zM8 6c0-2.21 1.791-4 4-4s4 1.79 4 4-1.791 4-4 4-4-1.79-4-4z"/></svg>` }
      ];
    }

    function renderNav() {
      const items = getNavItems();
      const d = document.getElementById('desktop-nav');
      if (d) {
        d.innerHTML = items.map(it => `
          <button onclick="navigate('${it.id}')" class="flex items-center gap-4 px-3 py-2.5 rounded-full x-hover transition w-fit xl:w-auto">
            <div class="relative">
              ${it.icon}
              ${it.badge > 0 ? `<span class="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#1d9bf0] text-white text-[11px] font-bold flex items-center justify-center border-2" style="border-color:var(--bg-primary)">${it.badge}</span>` : ''}
            </div>
            <span class="hidden xl:inline text-[19px] ${state.activeRoute === it.id ? 'font-bold' : 'font-normal'}">${it.label}</span>
          </button>
        `).join('') + `
          <button onclick="openSettingsModal()" class="flex items-center gap-4 px-3 py-2.5 rounded-full x-hover transition w-fit xl:w-auto">
            <svg viewBox="0 0 24 24" class="w-[26px] h-[26px] fill-current"><path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm-5-9h2v2H7v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2z"/></svg>
            <span class="hidden xl:inline text-[19px]">Pengaturan</span>
          </button>
        `;
      }

      const m = document.getElementById('mobile-bottom-nav');
      if (m) {
        const mItems = items.filter(i => ['home', 'explore', 'relationships', 'notifications', 'messages', 'profile'].includes(i.id));
        m.innerHTML = mItems.map(it => `
          <button onclick="navigate('${it.id}')" class="relative p-2 rounded-full ${state.activeRoute === it.id ? 'text-[#1d9bf0]' : 'x-text-primary'}">
            ${it.icon}
            ${it.badge > 0 ? `<span class="absolute top-1 right-1 min-w-[15px] h-[15px] px-0.5 rounded-full bg-[#1d9bf0] text-white text-[10px] font-bold flex items-center justify-center">${it.badge}</span>` : ''}
          </button>
        `).join('');
      }

      const card = document.getElementById('sidebar-profile-card');
      if (card) {
        card.innerHTML = `
          <button onclick="openSettingsModal()" class="w-full flex items-center justify-between p-2.5 rounded-full x-hover transition">
            <div class="flex items-center gap-3 min-w-0">
              <img src="${state.currentUser.avatar}" class="w-10 h-10 rounded-full object-cover shrink-0 bg-[#1d9bf0]/20" />
              <div class="hidden xl:block text-left min-w-0">
                <div class="font-bold text-[14px] truncate flex items-center">${escapeHTML(state.currentUser.name)} ${verifiedBadge(state.currentUser.verified)}</div>
                <div class="x-text-secondary text-[13px] truncate">@${escapeHTML(state.currentUser.handle)}</div>
              </div>
            </div>
            <span class="hidden xl:inline x-text-secondary font-bold pr-1">···</span>
          </button>
        `;
      }
    }

    function renderRightSidebar() {
      const tr = document.getElementById('sidebar-trends');
      if (tr) {
        tr.innerHTML = `
          <h3 class="font-extrabold text-[19px] px-4 pt-3.5 pb-2">Apa yang sedang terjadi</h3>
          ${state.trends.map(t => `
            <button onclick="searchFromTag('${escapeHTML(t.topic)}')" class="w-full text-left px-4 py-2.5 x-hover transition block">
              <div class="text-[12px] x-text-secondary">${escapeHTML(t.category)}</div>
              <div class="font-bold text-[15px]">${escapeHTML(t.topic)}</div>
              <div class="text-[12px] x-text-secondary">${escapeHTML(t.postsCount)}</div>
            </button>
          `).join('')}
        `;
      }

      const wtf = document.getElementById('sidebar-who-to-follow');
      if (wtf) {
        const list = Object.values(state.users).slice(0, 3);
        wtf.innerHTML = `
          <h3 class="font-extrabold text-[19px] px-4 pt-3.5 pb-2">Teman & Akun</h3>
          ${list.map(u => {
            const fol = state.currentUser.followingIds.includes(u.id);
            return `
              <div class="flex items-center justify-between gap-2 px-4 py-2.5 x-hover transition">
                <div class="flex items-center gap-2.5 min-w-0">
                  <img src="${u.avatar}" class="w-9 h-9 rounded-full object-cover shrink-0" />
                  <div class="min-w-0">
                    <div class="font-bold text-[14px] truncate flex items-center">${escapeHTML(u.name)} ${verifiedBadge(u.verified)}</div>
                    <div class="text-[12px] x-text-secondary truncate">@${escapeHTML(u.handle)}</div>
                  </div>
                </div>
                <button onclick="toggleFollow('${u.id}')" class="shrink-0 px-3.5 py-1 rounded-full text-[12px] font-bold transition ${fol ? 'border x-border x-text-primary' : 'bg-[var(--text-primary)] text-[var(--bg-primary)]'}">
                  ${fol ? 'Mengikuti' : 'Ikuti'}
                </button>
              </div>
            `;
          }).join('')}
        `;
      }
    }

    /*****************************************************************
     * COMPOSER & POST CARD
     *****************************************************************/
    function renderComposer(source = 'inline') {
      const isModal = source === 'modal';
      const st = isModal ? modalComposeState : composeState;
      const tid = isModal ? 'modal-compose-text' : 'inline-compose-text';
      const cid = isModal ? 'modal-char-counter' : 'inline-char-counter';

      return `
        <div class="flex gap-3 ${isModal ? 'p-4' : 'px-4 pt-3 pb-3 border-b x-border'}">
          <img src="${state.currentUser.avatar}" class="w-10 h-10 rounded-full object-cover shrink-0" />
          <div class="flex-1 min-w-0">
            <textarea id="${tid}" rows="${isModal ? 4 : 2}" maxlength="280" oninput="document.getElementById('${cid}').textContent = 280 - this.value.length" placeholder="Apa yang sedang terjadi?" class="w-full bg-transparent x-text-primary placeholder-[#71767b] text-[18px] leading-snug resize-none focus:outline-none mt-1"></textarea>
            ${st.image ? `
              <div class="relative mt-2 rounded-2xl overflow-hidden border x-border">
                <img src="${st.image}" class="w-full max-h-[300px] object-cover" />
                <button onclick="setComposerImage('${source}','')" class="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/75 text-white font-bold">×</button>
              </div>
            ` : ''}
            ${st.showPoll ? `
              <div class="mt-2 p-3 rounded-2xl border x-border flex flex-col gap-2">
                <div class="flex justify-between text-[13px] font-bold"><span>Polling</span><button onclick="toggleComposerPoll('${source}')" class="text-red-500">Hapus</button></div>
                ${st.pollOptions.map((o, idx) => `<input type="text" value="${escapeHTML(o)}" oninput="updatePollOpt('${source}',${idx},this.value)" placeholder="Pilihan ${idx+1}" class="w-full x-bg-secondary border x-border rounded-lg px-3 py-1.5 text-[14px]" />`).join('')}
              </div>
            ` : ''}
            ${st.showEmoji ? `
              <div class="mt-2 p-2 rounded-xl border x-border x-bg-secondary flex flex-wrap gap-1.5">
                ${QUICK_EMOJIS.map(em => `<button onclick="insertEmoji('${tid}','${cid}','${em}')" class="w-8 h-8 rounded-lg x-hover text-lg">${em}</button>`).join('')}
              </div>
            ` : ''}
            <div class="flex items-center justify-between mt-3 pt-2 border-t x-border">
              <div class="flex items-center gap-0.5 text-[#1d9bf0]">
                <button onclick="openImagePicker('${source}')" title="Gambar" class="p-2 rounded-full hover:bg-[#1d9bf0]/15">
                  <svg viewBox="0 0 24 24" class="w-5 h-5 fill-current"><path d="M3 5.5C3 4.119 4.119 3 5.5 3h13C19.881 3 21 4.119 21 5.5v13c0 1.381-1.119 2.5-2.5 2.5h-13C4.119 21 3 19.881 3 18.5v-13zM5.5 5c-.276 0-.5.224-.5.5v9.086l3-3 3 3 5-5 3 3V5.5c0-.276-.224-.5-.5-.5h-13zM19 15.414l-3-3-5 5-3-3-3 3V18.5c0 .276.224.5.5.5h13c.276 0 .5-.224.5-.5v-3.086zM9.75 7C8.784 7 8 7.784 8 8.75s.784 1.75 1.75 1.75 1.75-.784 1.75-1.75S10.716 7 9.75 7z"/></svg>
                </button>
                <button onclick="toggleComposerPoll('${source}')" title="Polling" class="p-2 rounded-full hover:bg-[#1d9bf0]/15">
                  <svg viewBox="0 0 24 24" class="w-5 h-5 fill-current"><path d="M6 5c-1.1 0-2 .895-2 2s.9 2 2 2 2-.895 2-2-.9-2-2-2zM2 7c0-2.209 1.79-4 4-4s4 1.791 4 4-1.79 4-4 4-4-1.791-4-4zm20 1H12V6h10v2zM6 15c-1.1 0-2 .895-2 2s.9 2 2 2 2-.895 2-2-.9-2-2-2zm-4 2c0-2.209 1.79-4 4-4s4 1.791 4 4-1.79 4-4 4-4-1.791-4-4zm20 1H12v-2h10v2z"/></svg>
                </button>
                <button onclick="toggleComposerEmoji('${source}')" title="Emoji" class="p-2 rounded-full hover:bg-[#1d9bf0]/15">
                  <svg viewBox="0 0 24 24" class="w-5 h-5 fill-current"><path d="M8 9.5C8 8.119 8.672 7 9.5 7S11 8.119 11 9.5 10.328 12 9.5 12 8 10.881 8 9.5zm6.5 2.5c.828 0 1.5-1.119 1.5-2.5S15.328 7 14.5 7 13 8.119 13 9.5s.672 2.5 1.5 2.5zM12 16c-2.224 0-3.021-2.227-3.051-2.316l-1.897.633c.05.15 1.271 3.684 4.949 3.684s4.898-3.533 4.949-3.684l-1.896-.638c-.033.095-.83 2.322-3.053 2.322zm10.25-4.001c0 5.652-4.598 10.25-10.25 10.25S1.75 17.652 1.75 12 6.348 1.75 12 1.75 22.25 6.348 22.25 12zm-2 0c0-4.549-3.701-8.25-8.25-8.25S3.75 7.451 3.75 12s3.701 8.25 8.25 8.25 8.25-3.701 8.25-8.25z"/></svg>
                </button>
              </div>
              <div class="flex items-center gap-3">
                <span id="${cid}" class="text-[12px] x-text-secondary">280</span>
                <button onclick="publishPost('${source}')" class="bg-[#1d9bf0] hover:bg-[#1a8cd8] text-white font-bold text-[14px] px-4 py-1.5 rounded-full">Post</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function insertEmoji(tid, cid, em) {
      const ta = document.getElementById(tid);
      if (!ta) return;
      ta.value += em;
      document.getElementById(cid).textContent = 280 - ta.value.length;
    }

    function setComposerImage(source, url) {
      (source === 'modal' ? modalComposeState : composeState).image = url;
      if (source === 'modal') openComposeModal(true); else renderMain();
    }

    function toggleComposerPoll(source) {
      const st = source === 'modal' ? modalComposeState : composeState;
      st.showPoll = !st.showPoll;
      if (source === 'modal') openComposeModal(true); else renderMain();
    }

    function updatePollOpt(source, idx, val) {
      (source === 'modal' ? modalComposeState : composeState).pollOptions[idx] = val;
    }

    function toggleComposerEmoji(source) {
      const st = source === 'modal' ? modalComposeState : composeState;
      st.showEmoji = !st.showEmoji;
      if (source === 'modal') openComposeModal(true); else renderMain();
    }

    function openImagePicker(source) {
      const tid = source === 'modal' ? 'modal-compose-text' : 'inline-compose-text';
      const draft = document.getElementById(tid)?.value || '';
      const root = document.getElementById('modal-root');
      root.classList.remove('hidden');
      root.innerHTML = `
        <div class="modal-enter x-bg-primary border x-border rounded-t-2xl sm:rounded-2xl w-full max-w-[440px] p-4 shadow-2xl">
          <div class="flex justify-between items-center mb-3"><h3 class="font-bold text-[18px]">Pilih / Upload Gambar</h3><button onclick="closeModal()" class="w-8 h-8 rounded-full x-hover font-bold">×</button></div>
          <div class="grid grid-cols-2 gap-2 mb-3">
            ${PRESET_IMAGES.map(i => `<button onclick="applyPickedImg('${source}','${i.url}',\`${escapeHTML(draft)}\`)" class="rounded-xl overflow-hidden border x-border hover:border-[#1d9bf0] text-left"><img src="${i.url}" class="w-full h-24 object-cover"/><div class="text-[12px] font-semibold p-1.5">${i.label}</div></button>`).join('')}
          </div>
          <input type="file" accept="image/*" onchange="readImageAsDataURL(this.files[0], url => applyPickedImg('${source}', url, \`${escapeHTML(draft)}\`))" class="w-full text-[12px] mb-2" />
          <input id="pick-img-url" type="url" placeholder="Atau tempel URL gambar..." class="w-full x-bg-secondary border x-border rounded-xl px-3 py-2 text-[14px] mb-3" />
          <button onclick="applyPickedImg('${source}', document.getElementById('pick-img-url').value.trim(), \`${escapeHTML(draft)}\`)" class="w-full bg-[#1d9bf0] text-white font-bold py-2 rounded-full">Pakai Gambar</button>
        </div>
      `;
    }

    function applyPickedImg(source, url, draft) {
      if (!url) return;
      (source === 'modal' ? modalComposeState : composeState).image = url;
      closeModal();
      if (source === 'modal') { openComposeModal(true); const t = document.getElementById('modal-compose-text'); if (t) t.value = draft; }
      else { renderMain(); const t = document.getElementById('inline-compose-text'); if (t) t.value = draft; }
    }

    function renderPoll(post) {
      if (!post.poll) return '';
      const total = post.poll.options.reduce((s, o) => s + o.votes, 0);
      const voted = post.poll.votedOptionId !== null;
      return `
        <div class="mt-3 flex flex-col gap-2" onclick="event.stopPropagation()">
          ${post.poll.options.map(opt => {
            const pct = total ? Math.round((opt.votes / total) * 100) : 0;
            const ch = post.poll.votedOptionId === opt.id;
            if (!voted) return `<button onclick="votePoll('${post.id}','${opt.id}')" class="w-full py-2 px-4 rounded-full border border-[#1d9bf0] text-[#1d9bf0] font-bold text-[14px] hover:bg-[#1d9bf0]/10">${escapeHTML(opt.text)}</button>`;
            return `<div class="relative overflow-hidden rounded-lg x-bg-tertiary px-3 py-2 flex justify-between text-[14px]"><div class="poll-bar absolute inset-y-0 left-0 ${ch ? 'bg-[#1d9bf0]/40' : 'bg-[#71767b]/25'}" style="width:${pct}%"></div><span class="relative z-10 ${ch ? 'font-bold' : ''}">${escapeHTML(opt.text)} ${ch ? '✓' : ''}</span><span class="relative z-10 font-bold">${pct}%</span></div>`;
          }).join('')}
          <div class="text-[12px] x-text-secondary">${total} suara · ${post.poll.endsIn}</div>
        </div>
      `;
    }

    function renderPostCard(post) {
      const a = getUser(post.authorId);
      const liked = post.likes.includes('me');
      const rep = post.reposts.includes('me');
      const bm = post.bookmarks.includes('me');
      const mine = post.authorId === 'me';

      return `
        <article onclick="navigate('postDetail','${post.id}')" class="px-4 py-3 border-b x-border x-hover transition cursor-pointer flex gap-3">
          <img src="${a.avatar}" class="w-10 h-10 rounded-full object-cover shrink-0 mt-0.5" />
          <div class="flex-1 min-w-0">
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center flex-wrap gap-x-1 text-[15px] leading-tight min-w-0">
                <span class="font-bold hover:underline truncate">${escapeHTML(a.name)}</span>
                ${verifiedBadge(a.verified)}
                ${!mine ? relationBadge(a.relation) : ''}
                <span class="x-text-secondary text-[13px] truncate">@${escapeHTML(a.handle)} · ${formatTime(post.createdAt)}</span>
              </div>
              <div class="flex items-center gap-1 shrink-0" onclick="event.stopPropagation()">
                <button onclick="triggerAIComments('${post.id}', 1, true)" title="Undang AI Komentar" class="text-[11px] font-bold px-2 py-0.5 rounded-full border x-border text-[#1d9bf0] hover:bg-[#1d9bf0]/10">✨ AI</button>
                ${mine ? `<button onclick="deletePost('${post.id}')" class="text-[11px] font-bold px-2 py-0.5 rounded-full text-red-500 hover:bg-red-500/10">Hapus</button>` : ''}
              </div>
            </div>

            <div class="mt-1 text-[15px] leading-[1.45] break-words">${formatPostText(post.content)}</div>

            ${post.image ? `<div class="mt-3 rounded-2xl overflow-hidden border x-border"><img src="${post.image}" class="w-full max-h-[420px] object-cover" /></div>` : ''}
            ${renderPoll(post)}

            <div class="flex items-center justify-between mt-2.5 max-w-[460px] x-text-secondary -ml-2" onclick="event.stopPropagation()">
              <button onclick="navigate('postDetail','${post.id}')" class="flex items-center gap-1 text-[13px] hover:text-[#1d9bf0] p-1.5 rounded-full hover:bg-[#1d9bf0]/10">
                <svg viewBox="0 0 24 24" class="w-[18px] h-[18px] fill-current"><path d="M1.751 10c0-4.42 3.584-8 8.005-8h4.366c4.49 0 8.129 3.64 8.129 8.13 0 2.96-1.607 5.685-4.196 7.11l-8.054 4.46v-3.69h-.067c-4.49.1-8.183-3.51-8.183-8.01zm8.005-6c-3.317 0-6.005 2.69-6.005 6 0 3.37 2.77 6.08 6.138 6.01l.351-.01h1.761v2.3l5.087-2.81c1.951-1.08 3.163-3.13 3.163-5.36 0-3.39-2.744-6.13-6.129-6.13H9.756z"/></svg>
                <span>${post.replies.length || ''}</span>
              </button>
              <button onclick="toggleRepost('${post.id}')" class="flex items-center gap-1 text-[13px] ${rep ? 'text-[#00ba7c]' : ''} hover:text-[#00ba7c] p-1.5 rounded-full hover:bg-[#00ba7c]/10">
                <svg viewBox="0 0 24 24" class="w-[18px] h-[18px] fill-current"><path d="M4.5 3.88l4.432 4.14-1.364 1.46L5.5 7.55V16c0 1.1.896 2 2 2H13v2H7.5c-2.209 0-4-1.79-4-4V7.55L1.432 9.48.068 8.02 4.5 3.88zM16.5 6H11V4h5.5c2.209 0 4 1.79 4 4v8.45l2.068-1.93 1.364 1.46-4.432 4.14-4.432-4.14 1.364-1.46 2.068 1.93V8c0-1.1-.896-2-2-2z"/></svg>
                <span>${post.reposts.length || ''}</span>
              </button>
              <button onclick="toggleLike('${post.id}', this)" class="flex items-center gap-1 text-[13px] ${liked ? 'text-[#f91880]' : ''} hover:text-[#f91880] p-1.5 rounded-full hover:bg-[#f91880]/10">
                <svg viewBox="0 0 24 24" class="w-[18px] h-[18px] fill-current"><path d="M16.697 5.5c-1.222-.06-2.679.51-3.89 2.16l-.805 1.09-.806-1.09C9.984 6.01 8.526 5.44 7.304 5.5c-1.243.07-2.349.78-2.91 1.91-.552 1.12-.633 2.78.479 4.82 1.074 1.97 3.257 4.27 7.129 6.61 3.87-2.34 6.052-4.64 7.126-6.61 1.111-2.04 1.03-3.7.477-4.82-.561-1.13-1.666-1.84-2.908-1.91zm4.187 7.69c-1.351 2.48-4.001 5.12-8.379 7.67l-.503.3-.504-.3c-4.379-2.55-7.029-5.19-8.382-7.67-1.36-2.5-1.41-4.86-.514-6.67.887-1.79 2.647-2.91 4.601-3.01 1.651-.09 3.368.56 4.798 2.01 1.429-1.45 3.146-2.1 4.796-2.01 1.954.1 3.714 1.22 4.601 3.01.896 1.81.846 4.17-.514 6.67z"/></svg>
                <span>${post.likes.length || ''}</span>
              </button>
              <div class="hidden sm:flex items-center gap-1 text-[13px] p-1.5">
                <svg viewBox="0 0 24 24" class="w-[18px] h-[18px] fill-current"><path d="M8.75 21V3h2v18h-2zM18 21V8.5h2V21h-2zM4 21l.004-10h2L6 21H4zm9.248 0v-7h2v7h-2z"/></svg>
                <span>${formatCount(post.views)}</span>
              </div>
              <div class="flex items-center">
                <button onclick="toggleBookmark('${post.id}')" class="p-1.5 rounded-full ${bm ? 'text-[#1d9bf0]' : ''} hover:text-[#1d9bf0]"><svg viewBox="0 0 24 24" class="w-[18px] h-[18px] fill-current"><path d="M4 4.5C4 3.12 5.119 2 6.5 2h11C18.881 2 20 3.12 20 4.5v18.44l-8-5.71-8 5.71V4.5z"/></svg></button>
                <button onclick="copyText('https://x.com/${a.handle}/status/${post.id}')" class="p-1.5 rounded-full hover:text-[#1d9bf0]"><svg viewBox="0 0 24 24" class="w-[18px] h-[18px] fill-current"><path d="M12 2.59l5.7 5.7-1.41 1.42L13 6.41V16h-2V6.41l-3.3 3.3-1.41-1.42L12 2.59zM21 15l-.02 3.51c0 1.38-1.12 2.49-2.5 2.49H5.5C4.11 21 3 19.88 3 18.5V15h2v3.5c0 .28.22.5.5.5h12.98c.28 0 .5-.22.5-.5L19 15h2z"/></svg></button>
              </div>
            </div>
          </div>
        </article>
      `;
    }

    /*****************************************************************
     * MAIN VIEWS
     *****************************************************************/
    function renderMain() {
      const c = document.getElementById('main-content');
      if (!c) return;

      switch (state.activeRoute) {
        case 'home': {
          const feed = state.activeTab === 'for-you'
            ? state.posts
            : state.posts.filter(p => p.authorId === 'me' || state.currentUser.followingIds.includes(p.authorId));
          c.innerHTML = `
            <div class="sticky top-0 z-20 sticky-header border-b x-border flex items-center">
              <button onclick="state.activeTab='for-you'; renderMain()" class="flex-1 py-3.5 text-[15px] font-bold x-hover relative">
                <span class="${state.activeTab === 'for-you' ? 'x-text-primary' : 'x-text-secondary'}">Untuk Anda</span>
                ${state.activeTab === 'for-you' ? '<span class="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-1 rounded-full bg-[#1d9bf0]"></span>' : ''}
              </button>
              <button onclick="state.activeTab='following'; renderMain()" class="flex-1 py-3.5 text-[15px] font-bold x-hover relative">
                <span class="${state.activeTab === 'following' ? 'x-text-primary' : 'x-text-secondary'}">Mengikuti</span>
                ${state.activeTab === 'following' ? '<span class="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-1 rounded-full bg-[#1d9bf0]"></span>' : ''}
              </button>
              <button onclick="simulateTimelinePost()" title="Simulasi Post Berita / NPC" class="px-3.5 py-3 text-[#1d9bf0] font-bold text-lg x-hover">↻</button>
            </div>
            ${renderComposer('inline')}
            ${feed.map(renderPostCard).join('')}
          `;
          break;
        }

        case 'relationships': {
          const usersList = Object.values(state.users);
          c.innerHTML = `
            <div class="sticky top-0 z-20 sticky-header border-b x-border px-4 py-3 flex items-center justify-between">
              <div>
                <div class="font-bold text-[20px]">Teman & NPC</div>
                <div class="text-[12px] x-text-secondary">Atur Pacar, Sahabat, Rival, Berita, & Netizen</div>
              </div>
              <button onclick="openNPCModal()" class="bg-[#1d9bf0] hover:bg-[#1a8cd8] text-white font-bold text-[13px] px-4 py-2 rounded-full">+ Tambah Akun</button>
            </div>
            <div class="px-4 py-3 border-b x-border flex items-center justify-between gap-3 x-bg-secondary">
              <div class="text-[13px]">
                <div class="font-bold">Auto-Post Berita / NPC</div>
                <div class="x-text-secondary text-[12px]">Akun news & teman otomatis update timeline</div>
              </div>
              <button onclick="toggleAutoPost()" class="px-4 py-1.5 rounded-full text-[12px] font-bold ${state.autoPostEnabled ? 'bg-[#00ba7c] text-white' : 'border x-border x-text-primary'}">
                ${state.autoPostEnabled ? 'Aktif' : 'Nonaktif'}
              </button>
            </div>
            <div class="divide-y" style="border-color:var(--border-color)">
              ${usersList.map(u => `
                <div class="p-4 flex items-start justify-between gap-3 x-hover transition">
                  <div class="flex gap-3 min-w-0">
                    <img src="${u.avatar}" class="w-12 h-12 rounded-full object-cover shrink-0" />
                    <div class="min-w-0">
                      <div class="font-bold text-[15px] flex items-center flex-wrap gap-1">
                        ${escapeHTML(u.name)} ${verifiedBadge(u.verified)} ${relationBadge(u.relation)}
                      </div>
                      <div class="text-[13px] x-text-secondary">@${escapeHTML(u.handle)}</div>
                      <p class="text-[13px] mt-1">${escapeHTML(u.bio || '')}</p>
                      <div class="mt-2.5 flex flex-wrap gap-2">
                        <button onclick="startDMWith('${u.id}')" class="text-[12px] font-bold px-3 py-1 rounded-full border x-border x-hover">Kirim DM</button>
                        <button onclick="openNPCModal('${u.id}')" class="text-[12px] font-bold px-3 py-1 rounded-full border x-border x-hover">Edit</button>
                        <button onclick="deleteNPC('${u.id}')" class="text-[12px] font-bold px-3 py-1 rounded-full text-red-500 hover:bg-red-500/10">Hapus</button>
                      </div>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          `;
          break;
        }

        case 'explore': {
          const q = state.searchQuery.trim().toLowerCase();
          const filtered = q ? state.posts.filter(p => p.content.toLowerCase().includes(q) || getUser(p.authorId).name.toLowerCase().includes(q)) : [];
          c.innerHTML = `
            <div class="sticky top-0 z-20 sticky-header border-b x-border px-4 py-3">
              <input type="text" value="${escapeHTML(state.searchQuery)}" oninput="handleSearch(this.value)" placeholder="Cari di X" class="w-full x-bg-tertiary rounded-full py-2 px-4 text-[15px] focus:outline-none focus:ring-1 focus:ring-[#1d9bf0]" />
            </div>
            ${q ? (filtered.length ? filtered.map(renderPostCard).join('') : `<div class="p-10 text-center x-text-secondary">Tidak ada hasil untuk "${escapeHTML(state.searchQuery)}".</div>`) : `
              <div class="border-b x-border">${state.trends.map(t => `<button onclick="searchFromTag('${escapeHTML(t.topic)}')" class="w-full text-left px-4 py-3 x-hover block"><div class="text-[12px] x-text-secondary">${escapeHTML(t.category)}</div><div class="font-bold text-[15px]">${escapeHTML(t.topic)}</div><div class="text-[12px] x-text-secondary">${escapeHTML(t.postsCount)}</div></button>`).join('')}</div>
              ${state.posts.slice(0, 4).map(renderPostCard).join('')}
            `}
          `;
          break;
        }

        case 'notifications': {
          c.innerHTML = `
            <div class="sticky top-0 z-20 sticky-header border-b x-border px-4 py-3 font-bold text-[20px]">Notifikasi</div>
            ${state.notifications.map(n => {
              const a = getUser(n.actorId);
              return `
                <div onclick="${n.postId ? `navigate('postDetail','${n.postId}')` : ''}" class="px-4 py-3.5 border-b x-border x-hover cursor-pointer flex gap-3">
                  <div class="text-[#1d9bf0] pt-1">●</div>
                  <div>
                    <div class="flex items-center gap-2 mb-1"><img src="${a.avatar}" class="w-8 h-8 rounded-full"/><span class="text-[12px] x-text-secondary">${n.time}</span></div>
                    <p class="text-[14px]"><strong>${escapeHTML(a.name)}</strong> ${relationBadge(a.relation)} ${escapeHTML(n.text)}</p>
                  </div>
                </div>
              `;
            }).join('')}
          `;
          break;
        }

        case 'messages': {
          const allNPCs = Object.values(state.users);
          const th = state.messages.find(m => m.id === state.selectedThreadId) || state.messages[0];
          const partner = th ? getUser(th.userId) : allNPCs[0];
          c.innerHTML = `
            <div class="sticky top-0 z-20 sticky-header border-b x-border px-4 py-3 font-bold text-[20px]">Pesan</div>
            <div class="p-2 border-b x-border flex gap-2 overflow-x-auto no-scrollbar">
              ${allNPCs.map(u => `<button onclick="startDMWith('${u.id}')" class="shrink-0 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border x-border x-hover text-[12px] font-bold"><img src="${u.avatar}" class="w-5 h-5 rounded-full"/>${escapeHTML(u.name.split(' ')[0])}</button>`).join('')}
            </div>
            ${partner ? `
              <div class="px-4 py-2.5 border-b x-border flex items-center gap-2.5">
                <img src="${partner.avatar}" class="w-9 h-9 rounded-full" />
                <div>
                  <div class="font-bold text-[14px] flex items-center">${escapeHTML(partner.name)} ${relationBadge(partner.relation)}</div>
                  <div class="text-[12px] x-text-secondary">@${escapeHTML(partner.handle)}</div>
                </div>
              </div>
              <div id="dm-messages-scroll" class="p-4 flex flex-col gap-2.5 min-h-[340px] max-h-[440px] overflow-y-auto">
                ${(th?.items || []).map(m => `
                  <div class="flex flex-col ${m.fromMe ? 'items-end' : 'items-start'}">
                    <div class="max-w-[82%] px-3.5 py-2 rounded-2xl text-[14px] ${m.fromMe ? 'bg-[#1d9bf0] text-white' : 'x-bg-tertiary x-text-primary'}">${escapeHTML(m.text)}</div>
                    <span class="text-[11px] x-text-secondary mt-0.5">${m.time}</span>
                  </div>
                `).join('')}
              </div>
              <form onsubmit="event.preventDefault(); sendDM('${th?.id || 'dm-' + partner.id}','${partner.id}')" class="p-3 border-t x-border flex gap-2">
                <input id="dm-input" type="text" placeholder="Ketik pesan ke ${escapeHTML(partner.name)}..." class="flex-1 x-bg-tertiary rounded-full px-4 py-2 text-[14px] focus:outline-none focus:ring-1 focus:ring-[#1d9bf0]" />
                <button type="submit" class="bg-[#1d9bf0] text-white font-bold text-[13px] px-4 py-2 rounded-full">Kirim</button>
              </form>
            ` : ''}
          `;
          break;
        }

        case 'bookmarks': {
          const saved = state.posts.filter(p => p.bookmarks.includes('me'));
          c.innerHTML = `
            <div class="sticky top-0 z-20 sticky-header border-b x-border px-4 py-3 font-bold text-[20px]">Marka Buku</div>
            ${saved.length ? saved.map(renderPostCard).join('') : `<div class="p-12 text-center x-text-secondary">Belum ada post yang disimpan.</div>`}
          `;
          break;
        }

        case 'profile': {
          const myPosts = state.posts.filter(p => p.authorId === 'me' || p.reposts.includes('me'));
          const myLikes = state.posts.filter(p => p.likes.includes('me'));
          const shown = state.profileTab === 'likes' ? myLikes : myPosts;
          c.innerHTML = `
            <div class="sticky top-0 z-20 sticky-header px-4 py-2 flex items-center gap-4 border-b x-border">
              <button onclick="navigate('home')" class="p-2 -ml-2 rounded-full x-hover">←</button>
              <div>
                <div class="font-bold text-[19px] flex items-center">${escapeHTML(state.currentUser.name)} ${verifiedBadge(state.currentUser.verified)}</div>
                <div class="text-[12px] x-text-secondary">${myPosts.length} post</div>
              </div>
            </div>
            <div class="h-44 sm:h-48 w-full x-bg-tertiary overflow-hidden">
              <img src="${state.currentUser.banner}" class="w-full h-full object-cover" />
            </div>
            <div class="px-4 pb-3 border-b x-border">
              <div class="flex justify-between items-end -mt-14 mb-3">
                <img src="${state.currentUser.avatar}" class="w-28 h-28 rounded-full border-4 object-cover bg-[#1d9bf0]" style="border-color:var(--bg-primary)" />
                <div class="flex gap-2 mb-2">
                  <button onclick="openEditProfileModal()" class="px-4 py-1.5 rounded-full border x-border font-bold text-[13px] x-hover">Edit profil</button>
                  <button onclick="navigate('relationships')" class="px-3.5 py-1.5 rounded-full border x-border font-bold text-[13px] x-hover">Kelola Pengikut</button>
                </div>
              </div>
              <div class="font-extrabold text-[21px] flex items-center">${escapeHTML(state.currentUser.name)} ${verifiedBadge(state.currentUser.verified)}</div>
              <div class="x-text-secondary text-[14px]">@${escapeHTML(state.currentUser.handle)}</div>
              <p class="mt-2 text-[15px] leading-snug">${escapeHTML(state.currentUser.bio)}</p>
              <div class="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[13px] x-text-secondary">
                <span>📍 ${escapeHTML(state.currentUser.location)}</span>
                <span class="text-[#1d9bf0]">🔗 ${escapeHTML(state.currentUser.website)}</span>
                <span>📅 ${escapeHTML(state.currentUser.joined)}</span>
              </div>
              <div class="mt-3 flex gap-4 text-[14px]">
                <span><strong>${formatCount(state.currentUser.followingCount)}</strong> <span class="x-text-secondary">Mengikuti</span></span>
                <span><strong>${formatCount(state.currentUser.followersCount)}</strong> <span class="x-text-secondary">Pengikut</span></span>
              </div>
            </div>
            <div class="flex border-b x-border">
              <button onclick="state.profileTab='posts'; renderMain()" class="flex-1 py-3 font-bold text-[15px] relative ${state.profileTab !== 'likes' ? 'x-text-primary' : 'x-text-secondary'}">Post${state.profileTab !== 'likes' ? '<span class="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-1 rounded-full bg-[#1d9bf0]"></span>' : ''}</button>
              <button onclick="state.profileTab='likes'; renderMain()" class="flex-1 py-3 font-bold text-[15px] relative ${state.profileTab === 'likes' ? 'x-text-primary' : 'x-text-secondary'}">Suka${state.profileTab === 'likes' ? '<span class="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-1 rounded-full bg-[#1d9bf0]"></span>' : ''}</button>
            </div>
            ${shown.map(renderPostCard).join('')}
          `;
          break;
        }

        case 'postDetail': {
          const p = state.posts.find(x => x.id === state.selectedPostId);
          if (!p) { navigate('home'); return; }
          const a = getUser(p.authorId);
          c.innerHTML = `
            <div class="sticky top-0 z-20 sticky-header px-4 py-3 flex items-center justify-between border-b x-border">
              <div class="flex items-center gap-4"><button onclick="navigate('home')" class="p-2 -ml-2 rounded-full x-hover">←</button><span class="font-bold text-[20px]">Post</span></div>
              <button onclick="triggerAIComments('${p.id}', 2, true)" class="text-[12px] font-bold px-3 py-1.5 rounded-full bg-[#1d9bf0]/15 text-[#1d9bf0] hover:bg-[#1d9bf0]/25">✨ Undang AI Komentar</button>
            </div>
            <div class="px-4 py-4 border-b x-border">
              <div class="flex items-center gap-3">
                <img src="${a.avatar}" class="w-11 h-11 rounded-full object-cover" />
                <div>
                  <div class="font-bold flex items-center">${escapeHTML(a.name)} ${verifiedBadge(a.verified)} ${p.authorId !== 'me' ? relationBadge(a.relation) : ''}</div>
                  <div class="x-text-secondary text-[14px]">@${escapeHTML(a.handle)}</div>
                </div>
              </div>
              <div class="mt-3 text-[18px] leading-relaxed">${formatPostText(p.content)}</div>
              ${p.image ? `<div class="mt-3 rounded-2xl overflow-hidden border x-border"><img src="${p.image}" class="w-full max-h-[460px] object-cover"/></div>` : ''}
              ${renderPoll(p)}
              <div class="mt-3 pt-3 border-t x-border text-[13px] x-text-secondary">${formatCount(p.views)} Tayangan · ${p.likes.length} Suka · ${p.reposts.length} Repost</div>
            </div>
            <form onsubmit="event.preventDefault(); submitReply('${p.id}','detail-reply-inp')" class="px-4 py-3 border-b x-border flex gap-3 items-center">
              <img src="${state.currentUser.avatar}" class="w-9 h-9 rounded-full" />
              <input id="detail-reply-inp" type="text" placeholder="Posting balasan Anda" class="flex-1 bg-transparent text-[15px] focus:outline-none" />
              <button type="submit" class="bg-[#1d9bf0] text-white font-bold text-[13px] px-4 py-1.5 rounded-full">Balas</button>
            </form>
            ${p.replies.map(r => {
              const ru = getUser(r.authorId);
              return `
                <div class="px-4 py-3 border-b x-border flex gap-3">
                  <img src="${ru.avatar}" class="w-9 h-9 rounded-full object-cover shrink-0" />
                  <div>
                    <div class="flex items-center flex-wrap gap-1 text-[14px]">
                      <strong>${escapeHTML(ru.name)}</strong> ${verifiedBadge(ru.verified)} ${r.authorId !== 'me' ? relationBadge(ru.relation) : ''}
                      <span class="x-text-secondary text-[12px]">@${escapeHTML(ru.handle)} · ${formatTime(r.createdAt)}</span>
                    </div>
                    <p class="mt-1 text-[15px]">${formatPostText(r.content)}</p>
                  </div>
                </div>
              `;
            }).join('')}
          `;
          break;
        }
      }
    }

    /*****************************************************************
     * MODALS: COMPOSE, EDIT PROFILE, NPC MANAGER, SETTINGS
     *****************************************************************/
    function openComposeModal(keep = false) {
      const root = document.getElementById('modal-root');
      root.classList.remove('hidden');
      root.innerHTML = `
        <div class="modal-enter x-bg-primary border x-border rounded-t-2xl sm:rounded-2xl w-full max-w-[600px] shadow-2xl overflow-hidden">
          <div class="flex items-center justify-between px-4 py-2.5 border-b x-border">
            <button onclick="closeModal()" class="w-8 h-8 rounded-full x-hover text-xl">×</button>
            <span class="text-[13px] font-bold text-[#1d9bf0]">Buat Postingan</span>
          </div>
          ${renderComposer('modal')}
        </div>
      `;
      if (!keep) setTimeout(() => document.getElementById('modal-compose-text')?.focus(), 40);
    }

    function openEditProfileModal() {
      const u = state.currentUser;
      const root = document.getElementById('modal-root');
      root.classList.remove('hidden');
      root.innerHTML = `
        <form onsubmit="saveProfile(event)" class="modal-enter x-bg-primary border x-border rounded-t-2xl sm:rounded-2xl w-full max-w-[540px] max-h-[90vh] overflow-y-auto shadow-2xl">
          <div class="sticky top-0 x-bg-primary z-10 flex items-center justify-between px-4 py-3 border-b x-border">
            <div class="flex items-center gap-3"><button type="button" onclick="closeModal()" class="w-8 h-8 rounded-full x-hover font-bold">×</button><span class="font-bold text-[18px]">Edit Profil</span></div>
            <button type="submit" class="bg-[var(--text-primary)] text-[var(--bg-primary)] font-bold text-[14px] px-4 py-1.5 rounded-full">Simpan</button>
          </div>
          <div class="p-4 flex flex-col gap-3">
            <div class="grid grid-cols-2 gap-3">
              <label class="block"><span class="text-[12px] x-text-secondary">Nama Tampilan</span><input id="ep-name" type="text" value="${escapeHTML(u.name)}" required class="w-full mt-1 x-bg-secondary border x-border rounded-lg px-3 py-2 text-[14px]" /></label>
              <label class="block"><span class="text-[12px] x-text-secondary">@username</span><input id="ep-handle" type="text" value="${escapeHTML(u.handle)}" required class="w-full mt-1 x-bg-secondary border x-border rounded-lg px-3 py-2 text-[14px]" /></label>
            </div>
            <label class="block"><span class="text-[12px] x-text-secondary">Bio</span><textarea id="ep-bio" rows="2" class="w-full mt-1 x-bg-secondary border x-border rounded-lg px-3 py-2 text-[14px]">${escapeHTML(u.bio)}</textarea></label>
            <div class="grid grid-cols-2 gap-3">
              <label class="block"><span class="text-[12px] x-text-secondary">Jumlah Pengikut (Followers)</span><input id="ep-followers" type="number" min="0" value="${u.followersCount}" class="w-full mt-1 x-bg-secondary border x-border rounded-lg px-3 py-2 text-[14px]" /></label>
              <label class="block"><span class="text-[12px] x-text-secondary">Jumlah Mengikuti</span><input id="ep-following" type="number" min="0" value="${u.followingCount}" class="w-full mt-1 x-bg-secondary border x-border rounded-lg px-3 py-2 text-[14px]" /></label>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <label class="block"><span class="text-[12px] x-text-secondary">Lokasi</span><input id="ep-loc" type="text" value="${escapeHTML(u.location)}" class="w-full mt-1 x-bg-secondary border x-border rounded-lg px-3 py-2 text-[14px]" /></label>
              <label class="block"><span class="text-[12px] x-text-secondary">Centang Verifikasi</span>
                <select id="ep-ver" class="w-full mt-1 x-bg-secondary border x-border rounded-lg px-3 py-2 text-[14px]">
                  <option value="blue" ${u.verified === 'blue' ? 'selected' : ''}>Biru (Premium)</option>
                  <option value="gold" ${u.verified === 'gold' ? 'selected' : ''}>Emas (Organisasi)</option>
                  <option value="none" ${u.verified === 'none' ? 'selected' : ''}>Tidak ada</option>
                </select>
              </label>
            </div>
            <label class="block"><span class="text-[12px] x-text-secondary">URL Website</span><input id="ep-web" type="text" value="${escapeHTML(u.website)}" class="w-full mt-1 x-bg-secondary border x-border rounded-lg px-3 py-2 text-[14px]" /></label>
            <label class="block"><span class="text-[12px] x-text-secondary">URL Avatar (atau upload di bawah)</span><input id="ep-avatar" type="text" value="${escapeHTML(u.avatar)}" class="w-full mt-1 x-bg-secondary border x-border rounded-lg px-3 py-2 text-[14px]" />
              <input type="file" accept="image/*" class="mt-1 text-[12px]" onchange="readImageAsDataURL(this.files[0], url => document.getElementById('ep-avatar').value = url)" />
            </label>
            <label class="block"><span class="text-[12px] x-text-secondary">URL Banner (atau upload di bawah)</span><input id="ep-banner" type="text" value="${escapeHTML(u.banner)}" class="w-full mt-1 x-bg-secondary border x-border rounded-lg px-3 py-2 text-[14px]" />
              <input type="file" accept="image/*" class="mt-1 text-[12px]" onchange="readImageAsDataURL(this.files[0], url => document.getElementById('ep-banner').value = url)" />
            </label>
          </div>
        </form>
      `;
    }

    function saveProfile(e) {
      e.preventDefault();
      const u = state.currentUser;
      u.name = document.getElementById('ep-name').value.trim() || u.name;
      u.handle = document.getElementById('ep-handle').value.trim().replace(/^@/, '') || u.handle;
      u.bio = document.getElementById('ep-bio').value.trim();
      u.followersCount = Number(document.getElementById('ep-followers').value) || 0;
      u.followingCount = Number(document.getElementById('ep-following').value) || 0;
      u.location = document.getElementById('ep-loc').value.trim();
      u.verified = document.getElementById('ep-ver').value;
      u.website = document.getElementById('ep-web').value.trim();
      u.avatar = document.getElementById('ep-avatar').value.trim() || u.avatar;
      u.banner = document.getElementById('ep-banner').value.trim() || u.banner;
      saveState();
      closeModal();
      renderAll();
      showToast('Profil & jumlah followers diperbarui!');
    }

    function openNPCModal(editId = null) {
      const existing = editId ? state.users[editId] : null;
      const root = document.getElementById('modal-root');
      root.classList.remove('hidden');
      root.innerHTML = `
        <form onsubmit="saveNPC(event, '${editId || ''}')" class="modal-enter x-bg-primary border x-border rounded-t-2xl sm:rounded-2xl w-full max-w-[460px] shadow-2xl overflow-hidden">
          <div class="flex items-center justify-between px-4 py-3 border-b x-border">
            <div class="flex items-center gap-3"><button type="button" onclick="closeModal()" class="w-8 h-8 rounded-full x-hover font-bold">×</button><span class="font-bold text-[18px]">${existing ? 'Edit Akun' : 'Tambah Teman / NPC'}</span></div>
            <button type="submit" class="bg-[#1d9bf0] text-white font-bold text-[13px] px-4 py-1.5 rounded-full">Simpan</button>
          </div>
          <div class="p-4 flex flex-col gap-3">
            <label class="block"><span class="text-[12px] x-text-secondary">Nama Tampilan</span><input id="npc-name" type="text" required value="${escapeHTML(existing?.name || '')}" placeholder="cth: Clara" class="w-full mt-1 x-bg-secondary border x-border rounded-lg px-3 py-2 text-[14px]" /></label>
            <label class="block"><span class="text-[12px] x-text-secondary">@username</span><input id="npc-handle" type="text" required value="${escapeHTML(existing?.handle || '')}" placeholder="cth: claracantik" class="w-full mt-1 x-bg-secondary border x-border rounded-lg px-3 py-2 text-[14px]" /></label>
            <label class="block"><span class="text-[12px] x-text-secondary">Relasi / Peran</span>
              <select id="npc-rel" class="w-full mt-1 x-bg-secondary border x-border rounded-lg px-3 py-2 text-[14px]">
                ${Object.entries(RELATIONSHIP_META).map(([k, v]) => `<option value="${k}" ${existing?.relation === k ? 'selected' : ''}>${v.label}</option>`).join('')}
              </select>
            </label>
            <label class="block"><span class="text-[12px] x-text-secondary">Bio Singkat</span><input id="npc-bio" type="text" value="${escapeHTML(existing?.bio || '')}" placeholder="Deskripsi singkat akun..." class="w-full mt-1 x-bg-secondary border x-border rounded-lg px-3 py-2 text-[14px]" /></label>
            <label class="block"><span class="text-[12px] x-text-secondary">Centang</span>
              <select id="npc-ver" class="w-full mt-1 x-bg-secondary border x-border rounded-lg px-3 py-2 text-[14px]">
                <option value="none" ${existing?.verified === 'none' ? 'selected' : ''}>Tidak ada</option>
                <option value="blue" ${existing?.verified === 'blue' ? 'selected' : ''}>Biru</option>
                <option value="gold" ${existing?.verified === 'gold' ? 'selected' : ''}>Emas (News/Brand)</option>
              </select>
            </label>
            <label class="block"><span class="text-[12px] x-text-secondary">URL Avatar (kosongkan untuk otomatis)</span><input id="npc-avatar" type="text" value="${escapeHTML(existing?.avatar || '')}" class="w-full mt-1 x-bg-secondary border x-border rounded-lg px-3 py-2 text-[14px]" /></label>
          </div>
        </form>
      `;
    }

    function saveNPC(e, editId) {
      e.preventDefault();
      const id = editId || 'u-' + Date.now();
      const handle = document.getElementById('npc-handle').value.trim().replace(/^@/, '') || 'user';
      const avatar = document.getElementById('npc-avatar').value.trim() || `https://api.dicebear.com/9.x/avataaars/svg?seed=${encodeURIComponent(handle)}&backgroundColor=1d9bf0`;
      state.users[id] = {
        id,
        name: document.getElementById('npc-name').value.trim(),
        handle,
        relation: document.getElementById('npc-rel').value,
        bio: document.getElementById('npc-bio').value.trim(),
        verified: document.getElementById('npc-ver').value,
        avatar
      };
      saveState();
      closeModal();
      renderAll();
      showToast(editId ? 'Akun berhasil diperbarui!' : 'Akun Teman/NPC baru ditambahkan!');
    }

    function deleteNPC(id) {
      delete state.users[id];
      state.currentUser.followingIds = state.currentUser.followingIds.filter(x => x !== id);
      saveState();
      renderAll();
      showToast('Akun dihapus');
    }

    function openSettingsModal() {
      const root = document.getElementById('modal-root');
      root.classList.remove('hidden');
      root.innerHTML = `
        <div class="modal-enter x-bg-primary border x-border rounded-t-2xl sm:rounded-2xl w-full max-w-[440px] p-5 shadow-2xl">
          <div class="flex items-center justify-between mb-4">
            <h3 class="font-bold text-[19px]">Pengaturan & AI</h3>
            <button onclick="closeModal()" class="w-8 h-8 rounded-full x-hover font-bold">×</button>
          </div>

          <div class="text-[13px] x-text-secondary font-semibold mb-2">Tema Tampilan</div>
          <div class="grid grid-cols-3 gap-2 mb-5">
            <button onclick="setTheme('light')" class="py-2 rounded-xl border ${state.theme === 'light' ? 'border-[#1d9bf0]' : 'x-border'} bg-white text-black text-[13px] font-bold">Default</button>
            <button onclick="setTheme('dim')" class="py-2 rounded-xl border ${state.theme === 'dim' ? 'border-[#1d9bf0]' : 'x-border'} bg-[#15202b] text-white text-[13px] font-bold">Dim</button>
            <button onclick="setTheme('lights-out')" class="py-2 rounded-xl border ${state.theme === 'lights-out' ? 'border-[#1d9bf0]' : 'x-border'} bg-black text-white text-[13px] font-bold">Lights Out</button>
          </div>

          <div class="text-[13px] x-text-secondary font-semibold mb-1">Gemini API Key (Opsional)</div>
          <p class="text-[12px] x-text-secondary mb-2">Kosongkan untuk pakai AI lokal bawaan. Isi jika ingin komentar LLM asli saat deploy di Vercel.</p>
          <div class="flex gap-2 mb-5">
            <input id="gemini-key-inp" type="password" value="${escapeHTML(state.geminiApiKey || '')}" placeholder="AIza..." class="flex-1 x-bg-secondary border x-border rounded-lg px-3 py-2 text-[13px]" />
            <button onclick="state.geminiApiKey=document.getElementById('gemini-key-inp').value.trim(); saveState(); applyTheme(); showToast('Pengaturan API disimpan!');" class="bg-[#1d9bf0] text-white font-bold text-[13px] px-4 rounded-lg">Simpan</button>
          </div>

          <div class="text-[13px] x-text-secondary font-semibold mb-2">Backup Data</div>
          <div class="grid grid-cols-2 gap-2 mb-4">
            <button onclick="exportBackupJSON()" class="py-2 rounded-full border x-border font-bold text-[13px] x-hover">Export JSON</button>
            <button onclick="document.getElementById('import-json-input').click()" class="py-2 rounded-full border x-border font-bold text-[13px] x-hover">Import JSON</button>
          </div>

          <button onclick="state = createSeedState(); saveState(); applyTheme(); closeModal(); renderAll(); showToast('Data direset ke awal.');" class="w-full py-2 rounded-full border border-red-500/60 text-red-500 font-bold text-[13px] hover:bg-red-500/10">
            Reset Semua Data
          </button>
        </div>
      `;
    }

    function closeModal() {
      const root = document.getElementById('modal-root');
      root.classList.add('hidden');
      root.innerHTML = '';
    }

    function renderAll() {
      renderNav();
      renderMain();
      renderRightSidebar();
    }

    document.getElementById('modal-root').addEventListener('click', e => {
      if (e.target.id === 'modal-root') closeModal();
    });

    applyTheme();
    renderAll();
  </script>
</body>
</html>
```
