// 공통 레이아웃 + 유틸리티

const NAV_ITEMS = [
  { href: "index.html",               label: "대시보드",            icon: "grid" },
  { href: "students.html",            label: "신규 교육생 관리",     icon: "users" },
  { href: "cohorts.html",             label: "기수 관리",           icon: "layers" },
  { href: "practices.html",           label: "실습 일정 관리",       icon: "calendar" },
  { href: "exams.html",               label: "시험지 관리",         icon: "file-text" },
  { href: "mobile-exam.html",         label: "모바일 시험 참여",     icon: "smartphone" },
  { href: "documents.html",           label: "문서 양식 관리",       icon: "file" },
  { href: "document-automation.html", label: "문서 자동화",         icon: "zap" }
];

const ICONS = {
  grid:       '<path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z"/>',
  users:      '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  layers:     '<path d="M12 2 2 7l10 5 10-5-10-5z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
  calendar:   '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  "file-text":'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
  smartphone: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
  file:       '<path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M13 2v7h7"/>',
  zap:        '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
  search:     '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>',
  plus:       '<path d="M12 5v14M5 12h14"/>',
  x:          '<path d="M18 6 6 18M6 6l12 12"/>',
  copy:       '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  eye:        '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
  printer:    '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
  download:   '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  link:       '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  edit:       '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',
  check:      '<polyline points="20 6 9 17 4 12"/>'
};

function icon(name, cls = "w-5 h-5") {
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ''}</svg>`;
}

function renderLayout({ title, subtitle, actions = '' }) {
  const path = location.pathname.split('/').pop() || 'index.html';
  const links = NAV_ITEMS.map(it => `
    <a href="${it.href}" class="sidebar-link ${path === it.href ? 'active' : ''}">
      <span class="sidebar-icon">${icon(it.icon, 'w-4 h-4')}</span>
      <span>${it.label}</span>
    </a>
  `).join('');

  document.body.insertAdjacentHTML('afterbegin', `
    <div class="flex min-h-screen">
      <aside class="w-64 shrink-0 bg-white border-r border-slate-200 flex flex-col">
        <div class="px-5 py-5 border-b border-slate-100">
          <div class="flex items-center gap-2.5">
            <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center shrink-0 shadow-sm">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M17 18a5 5 0 0 0-10 0"/>
                <line x1="12" y1="2" x2="12" y2="9"/>
                <line x1="4.22" y1="10.22" x2="5.64" y2="11.64"/>
                <line x1="1" y1="18" x2="3" y2="18"/>
                <line x1="21" y1="18" x2="23" y2="18"/>
                <line x1="18.36" y1="11.64" x2="19.78" y2="10.22"/>
                <line x1="23" y1="22" x2="1" y2="22"/>
              </svg>
            </div>
            <div class="text-[15px] font-semibold text-slate-900 leading-tight">새빛 요양보호사 교육원</div>
          </div>
        </div>
        <nav class="flex-1 px-3 py-4 space-y-1 overflow-y-auto scrollbar-thin">${links}</nav>
        <div class="p-4 border-t border-slate-100">
          <div class="text-xs text-slate-500 leading-relaxed">
            본 화면은 시연용 데모입니다.<br/>실제 저장은 동작하지 않습니다.
          </div>
        </div>
      </aside>
      <main class="flex-1 min-w-0 flex flex-col">
        <header class="bg-white border-b border-slate-200 px-8 py-5 flex items-center justify-between gap-4">
          <div>
            <h1 class="text-xl font-bold text-slate-900">${title}</h1>
            ${subtitle ? `<p class="text-sm text-slate-500 mt-0.5">${subtitle}</p>` : ''}
          </div>
          <div class="flex items-center gap-2">${actions}</div>
        </header>
        <div id="page-content" class="flex-1 p-8 overflow-y-auto"></div>
      </main>
    </div>
    <div id="toast" class="toast"></div>
    <div id="modal-root"></div>
  `);
}

function showToast(message) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = message;
  t.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

function openModal({ title, body, footer }) {
  const root = document.getElementById('modal-root');
  root.innerHTML = `
    <div class="modal-backdrop" id="modal-backdrop">
      <div class="modal-panel" role="dialog">
        <div class="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <h3 class="text-lg font-semibold text-slate-900">${title}</h3>
          <button class="btn btn-ghost p-1.5" onclick="closeModal()">${icon('x','w-4 h-4')}</button>
        </div>
        <div class="px-6 py-5">${body}</div>
        ${footer ? `<div class="px-6 py-4 border-t border-slate-200 bg-slate-50 flex justify-end gap-2 rounded-b-[0.875rem]">${footer}</div>` : ''}
      </div>
    </div>`;
  requestAnimationFrame(() => document.getElementById('modal-backdrop').classList.add('show'));
}
function closeModal() {
  const b = document.getElementById('modal-backdrop');
  if (b) { b.classList.remove('show'); setTimeout(() => (document.getElementById('modal-root').innerHTML = ''), 150); }
}

function copyToClipboard(text, successMsg = '복사되었습니다.') {
  navigator.clipboard?.writeText(text).then(() => showToast(successMsg)).catch(() => {
    const ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); showToast(successMsg); } catch(_) {}
    document.body.removeChild(ta);
  });
}

function el(html) {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}
