/* ==========================================================================
   NexusAdmin Pro - Core Layout, Theme, Command Palette & UI Helpers
   ========================================================================== */

const NexusApp = {
  init() {
    this.initTheme();
    this.renderShell();
    this.bindGlobalEvents();
  },

  initTheme() {
    const savedTheme = localStorage.getItem('nexus_theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    if (localStorage.getItem('nexus_sidebar_collapsed') === 'true') {
      document.body.classList.add('sidebar-collapsed');
    }
  },

  toggleTheme() {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('nexus_theme', isDark ? 'dark' : 'light');
    this.updateThemeIcon();
    window.dispatchEvent(new CustomEvent('nexus:themeChanged', { detail: { isDark } }));
  },

  updateThemeIcon() {
    const icon = document.getElementById('theme-toggle-icon');
    if (!icon) return;
    const isDark = document.documentElement.classList.contains('dark');
    icon.setAttribute('data-lucide', isDark ? 'sun' : 'moon');
    if (window.lucide) lucide.createIcons();
  },

  toggleSidebar() {
    if (window.innerWidth < 1024) {
      document.body.classList.toggle('sidebar-mobile-open');
      const backdrop = document.getElementById('mobile-sidebar-backdrop');
      if (backdrop) backdrop.classList.toggle('hidden');
    } else {
      const collapsed = document.body.classList.toggle('sidebar-collapsed');
      localStorage.setItem('nexus_sidebar_collapsed', collapsed);
    }
  },

  renderShell() {
    const currentPage = document.body.dataset.page || 'dashboard';
    const navItems = [
      { section: 'UTAMA' },
      { id: 'dashboard', label: 'Dashboard Overview', href: 'index.html', icon: 'layout-dashboard' },
      { id: 'analytics', label: 'Laporan & Analitik', href: 'analytics.html', icon: 'bar-chart-3', badge: 'Pro' },
      { section: 'MANAJEMEN DATA' },
      { id: 'users', label: 'Pengguna & Hak Akses', href: 'users.html', icon: 'users' },
      { id: 'products', label: 'Produk & Inventaris', href: 'products.html', icon: 'package' },
      { id: 'orders', label: 'Pesanan & Invoice', href: 'orders.html', icon: 'shopping-bag', badge: '12' },
      { section: 'KOMPONEN & SISTEM' },
      { id: 'forms', label: 'UI Kit & Form Wizard', href: 'forms.html', icon: 'file-check-2' },
      { id: 'settings', label: 'Pengaturan Sistem', href: 'settings.html', icon: 'settings' },
      { id: 'login', label: 'Halaman Autentikasi', href: 'login.html', icon: 'lock' }
    ];

    const sidebarHTML = `
      <div id="mobile-sidebar-backdrop" onclick="NexusApp.toggleSidebar()" class="fixed inset-0 z-30 bg-slate-900/50 backdrop-blur-xs hidden lg:hidden"></div>
      <aside id="sidebar" class="fixed top-0 left-0 z-40 h-screen bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between select-none">
        <div>
          <!-- Brand Header -->
          <div class="h-16 flex items-center justify-between px-4 border-b border-slate-200 dark:border-slate-800">
            <a href="index.html" class="flex items-center gap-3 overflow-hidden">
              <div class="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold shadow-md shadow-indigo-600/20 shrink-0">
                <i data-lucide="layers" class="w-5 h-5"></i>
              </div>
              <div class="sidebar-text">
                <span class="font-bold text-slate-900 dark:text-white tracking-tight text-base block leading-none">NexusAdmin</span>
                <span class="text-[11px] font-medium text-indigo-600 dark:text-indigo-400">Enterprise v2.4</span>
              </div>
            </a>
            <button onclick="NexusApp.toggleSidebar()" class="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>

          <!-- Navigation -->
          <nav class="p-3 space-y-1 overflow-y-auto max-h-[calc(100vh-140px)]">
            ${navItems.map(item => {
              if (item.section) {
                return `<div class="sidebar-section-title px-3 pt-4 pb-1.5 text-[11px] font-semibold tracking-wider text-slate-400 dark:text-slate-500 uppercase">${item.section}</div>`;
              }
              const isActive = currentPage === item.id;
              return `
                <a href="${item.href}" title="${item.label}" class="sidebar-link flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors ${isActive ? 'active' : ''}">
                  <div class="flex items-center gap-3">
                    <i data-lucide="${item.icon}" class="w-4 h-4 shrink-0"></i>
                    <span class="sidebar-text truncate">${item.label}</span>
                  </div>
                  ${item.badge ? `<span class="sidebar-badge text-[10px] font-semibold px-2 py-0.5 rounded-full ${item.badge === 'Pro' ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300' : 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300'}">${item.badge}</span>` : ''}
                </a>
              `;
            }).join('')}
          </nav>
        </div>

        <!-- Sidebar Footer -->
        <div class="p-3 border-t border-slate-200 dark:border-slate-800">
          <div class="flex items-center gap-3 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60">
            <img src="https://ui-avatars.com/api/?name=Admin+Utama&background=4f46e5&color=fff&bold=true" alt="Avatar" class="w-9 h-9 rounded-lg shrink-0">
            <div class="sidebar-text overflow-hidden">
              <p class="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">Admin Utama</p>
              <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate">Super Administrator</p>
            </div>
          </div>
        </div>
      </aside>
    `;

    const topbarHTML = `
      <header class="sticky top-0 z-20 h-16 bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 lg:px-8 flex items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <button onclick="NexusApp.toggleSidebar()" class="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" title="Toggle Sidebar">
            <i data-lucide="panel-left" class="w-5 h-5"></i>
          </button>
          <!-- Quick Command Search Trigger -->
          <button onclick="NexusApp.openCommandPalette()" class="hidden sm:flex items-center justify-between w-64 md:w-80 px-3 py-1.5 text-sm text-slate-400 bg-slate-100/80 dark:bg-slate-800/80 hover:bg-slate-200/70 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-lg transition-colors">
            <span class="flex items-center gap-2">
              <i data-lucide="search" class="w-4 h-4"></i>
              <span>Cari menu, data, atau fitur...</span>
            </span>
            <kbd class="text-[11px] font-mono px-1.5 py-0.5 bg-white dark:bg-slate-900 text-slate-500 rounded border border-slate-200 dark:border-slate-700">Ctrl K</kbd>
          </button>
        </div>

        <div class="flex items-center gap-2 sm:gap-3">
          <!-- Theme Toggle -->
          <button onclick="NexusApp.toggleTheme()" class="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" title="Ganti Tema Terang/Gelap">
            <i id="theme-toggle-icon" data-lucide="moon" class="w-5 h-5"></i>
          </button>

          <!-- Notifications Dropdown -->
          <div class="relative">
            <button onclick="NexusApp.toggleDropdown('notif-dropdown')" class="relative p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" title="Notifikasi">
              <i data-lucide="bell" class="w-5 h-5"></i>
              <span class="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900"></span>
            </button>
            <div id="notif-dropdown" class="hidden absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 py-2 z-50">
              <div class="px-4 py-2 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span class="text-xs font-bold uppercase tracking-wider text-slate-500">Notifikasi Sistem</span>
                <button onclick="NexusApp.toast('Semua notifikasi ditandai sudah dibaca', 'success')" class="text-xs text-indigo-600 dark:text-indigo-400 hover:underline">Tandai dibaca</button>
              </div>
              <div class="divide-y divide-slate-100 dark:divide-slate-800 max-h-64 overflow-y-auto">
                <div class="px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <p class="text-xs font-medium text-slate-800 dark:text-slate-200">Pesanan baru #INV-2026-089</p>
                  <p class="text-[11px] text-slate-500 mt-0.5">PT Maju Bersama melakukan pembayaran Rp 4.850.000</p>
                  <span class="text-[10px] text-indigo-500 mt-1 block">2 menit yang lalu</span>
                </div>
                <div class="px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <p class="text-xs font-medium text-slate-800 dark:text-slate-200">Peringatan Stok Menipis</p>
                  <p class="text-[11px] text-slate-500 mt-0.5">SKU-042 (Mechanical Keyboard Pro) tersisa 4 unit</p>
                  <span class="text-[10px] text-amber-500 mt-1 block">28 menit yang lalu</span>
                </div>
                <div class="px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <p class="text-xs font-medium text-slate-800 dark:text-slate-200">Backup Database Otomatis</p>
                  <p class="text-[11px] text-slate-500 mt-0.5">Snapshot harian berhasil disimpan ke Cloud Storage</p>
                  <span class="text-[10px] text-slate-400 mt-1 block">3 jam yang lalu</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Profile Menu -->
          <div class="relative">
            <button onclick="NexusApp.toggleDropdown('profile-dropdown')" class="flex items-center gap-2 pl-2 pr-1 py-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              <img src="https://ui-avatars.com/api/?name=Admin+Utama&background=4f46e5&color=fff&bold=true" alt="Admin" class="w-8 h-8 rounded-full">
              <span class="hidden md:block text-sm font-medium text-slate-700 dark:text-slate-200">Admin</span>
              <i data-lucide="chevron-down" class="w-4 h-4 text-slate-400"></i>
            </button>
            <div id="profile-dropdown" class="hidden absolute right-0 mt-2 w-52 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 py-1.5 z-50">
              <a href="settings.html" class="flex items-center gap-2.5 px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">
                <i data-lucide="user-cog" class="w-4 h-4"></i> Profil & Akun
              </a>
              <a href="settings.html" class="flex items-center gap-2.5 px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">
                <i data-lucide="shield-check" class="w-4 h-4"></i> Keamanan & 2FA
              </a>
              <div class="my-1 border-t border-slate-100 dark:border-slate-800"></div>
              <a href="login.html" class="flex items-center gap-2.5 px-4 py-2 text-sm text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10">
                <i data-lucide="log-out" class="w-4 h-4"></i> Keluar (Logout)
              </a>
            </div>
          </div>
        </div>
      </header>
    `;

    const commandPaletteHTML = `
      <div id="command-palette" class="hidden fixed inset-0 z-50 modal-backdrop flex items-start justify-center pt-20 px-4">
        <div class="bg-white dark:bg-slate-900 w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div class="flex items-center px-4 border-b border-slate-200 dark:border-slate-800">
            <i data-lucide="search" class="w-5 h-5 text-slate-400"></i>
            <input id="cmd-input" type="text" placeholder="Ketik tujuan halaman atau perintah cepat..." class="w-full px-3 py-3.5 text-sm bg-transparent text-slate-800 dark:text-slate-100 focus:outline-none">
            <button onclick="NexusApp.closeCommandPalette()" class="text-xs px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-500">ESC</button>
          </div>
          <div id="cmd-results" class="p-2 max-h-72 overflow-y-auto space-y-1">
            <a href="index.html" class="cmd-item flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-indigo-500/15">
              <i data-lucide="layout-dashboard" class="w-4 h-4 text-indigo-500"></i> Dashboard Overview
            </a>
            <a href="users.html" class="cmd-item flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-indigo-500/15">
              <i data-lucide="users" class="w-4 h-4 text-emerald-500"></i> Manajemen Pengguna & RBAC
            </a>
            <a href="products.html" class="cmd-item flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-indigo-500/15">
              <i data-lucide="package" class="w-4 h-4 text-amber-500"></i> Katalog Produk & Inventaris
            </a>
            <a href="orders.html" class="cmd-item flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-indigo-500/15">
              <i data-lucide="shopping-bag" class="w-4 h-4 text-sky-500"></i> Pesanan & Cetak Invoice
            </a>
            <a href="analytics.html" class="cmd-item flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-indigo-500/15">
              <i data-lucide="bar-chart-3" class="w-4 h-4 text-purple-500"></i> Laporan Analitik & Keuangan
            </a>
            <a href="forms.html" class="cmd-item flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-indigo-500/15">
              <i data-lucide="file-check-2" class="w-4 h-4 text-rose-500"></i> UI Kit & Multi-Step Form Wizard
            </a>
            <a href="settings.html" class="cmd-item flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-indigo-50 dark:hover:bg-indigo-500/15">
              <i data-lucide="settings" class="w-4 h-4 text-slate-500"></i> Pengaturan Sistem & API Keys
            </a>
          </div>
        </div>
      </div>
      <div id="toast-container" class="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 pointer-events-none"></div>
    `;

    const sidebarMount = document.getElementById('app-sidebar');
    const topbarMount = document.getElementById('app-topbar');
    if (sidebarMount) sidebarMount.innerHTML = sidebarHTML;
    if (topbarMount) topbarMount.innerHTML = topbarHTML;
    document.body.insertAdjacentHTML('beforeend', commandPaletteHTML);

    this.updateThemeIcon();
    if (window.lucide) lucide.createIcons();
  },

  toggleDropdown(id) {
    const target = document.getElementById(id);
    if (!target) return;
    const isHidden = target.classList.contains('hidden');
    document.querySelectorAll('#notif-dropdown, #profile-dropdown').forEach(el => el.classList.add('hidden'));
    if (isHidden) target.classList.remove('hidden');
  },

  openCommandPalette() {
    const modal = document.getElementById('command-palette');
    const input = document.getElementById('cmd-input');
    if (!modal) return;
    modal.classList.remove('hidden');
    if (input) {
      input.value = '';
      input.focus();
    }
  },

  closeCommandPalette() {
    const modal = document.getElementById('command-palette');
    if (modal) modal.classList.add('hidden');
  },

  bindGlobalEvents() {
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.relative')) {
        document.querySelectorAll('#notif-dropdown, #profile-dropdown').forEach(el => el.classList.add('hidden'));
      }
      const cmdModal = document.getElementById('command-palette');
      if (cmdModal && e.target === cmdModal) {
        this.closeCommandPalette();
      }
    });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        this.openCommandPalette();
      }
      if (e.key === 'Escape') {
        this.closeCommandPalette();
      }
    });

    const cmdInput = document.getElementById('cmd-input');
    if (cmdInput) {
      cmdInput.addEventListener('input', (e) => {
        const q = e.target.value.toLowerCase();
        document.querySelectorAll('.cmd-item').forEach(item => {
          item.style.display = item.textContent.toLowerCase().includes(q) ? 'flex' : 'none';
        });
      });
    }
  },

  toast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const colors = {
      success: 'bg-emerald-600 text-white border-emerald-500',
      error: 'bg-rose-600 text-white border-rose-500',
      warning: 'bg-amber-500 text-white border-amber-400',
      info: 'bg-slate-900 dark:bg-indigo-600 text-white border-slate-700'
    };
    const toastEl = document.createElement('div');
    toastEl.className = `toast-enter pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium ${colors[type] || colors.info}`;
    toastEl.innerHTML = `<span>${message}</span>`;
    container.appendChild(toastEl);
    setTimeout(() => {
      toastEl.style.opacity = '0';
      toastEl.style.transform = 'translateX(20px)';
      toastEl.style.transition = 'all 0.25s ease';
      setTimeout(() => toastEl.remove(), 250);
    }, 3200);
  },

  exportTableToCSV(filename, rows) {
    const csvContent = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    this.toast(`File ${filename} berhasil diunduh!`, 'success');
  }
};

document.addEventListener('DOMContentLoaded', () => {
  if (document.body.dataset.layout !== 'blank') {
    NexusApp.init();
  } else {
    NexusApp.initTheme();
    if (window.lucide) lucide.createIcons();
  }
});
