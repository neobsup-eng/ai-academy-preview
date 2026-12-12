// 모든 페이지 공통: 로그인 상태, 위쪽 회원 메뉴, 로그인·로그아웃
(() => {
  const cfg = window.NEOB_CONFIG || {};
  const ready = !!(cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY && window.supabase);
  const sb = ready ? window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY) : null;

  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const displayName = user => {
    const m = (user && user.user_metadata) || {};
    return m.full_name || m.name || m.nickname || m.preferred_username || (user && user.email ? user.email.split('@')[0] : '회원');
  };

  // 로그인 후 돌아올 주소 (같은 사이트 안의 주소만 허용)
  const backUrl = next => {
    const u = new URL(next || location.href, location.href);
    return u.origin === location.origin ? u.href : location.origin + '/';
  };

  async function signIn(provider, next) {
    if (!sb) { alertBox('아직 로그인 연결 전입니다. (Supabase 설정 필요)'); return; }
    const { error } = await sb.auth.signInWithOAuth({ provider, options: { redirectTo: backUrl(next) } });
    if (error) alertBox('로그인을 시작하지 못했습니다. 잠시 뒤 다시 시도해 주세요.');
  }

  // 로그인 화면으로 보내기 (로그인 뒤 next 로 돌아옴)
  function goLogin(next) {
    location.href = 'login.html?next=' + encodeURIComponent(next || 'index.html');
  }

  async function signOut() {
    if (sb) await sb.auth.signOut();
    location.href = 'index.html';
  }

  async function getUser() {
    if (!sb) return null;
    const { data } = await sb.auth.getSession();
    return data.session ? data.session.user : null;
  }

  async function isAdmin() {
    if (!sb) return false;
    const { data, error } = await sb.rpc('is_admin');
    return !error && data === true;
  }

  // 알림 대신 화면 아래 안내 띠 (브라우저 경고창은 쓰지 않음)
  function alertBox(msg) {
    let el = document.getElementById('neob-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'neob-toast';
      el.setAttribute('role', 'status');
      el.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:100;max-width:calc(100% - 32px);background:#222;color:#fff;font-size:16px;line-height:1.5;padding:14px 20px;border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.2);text-align:center';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(el._t);
    el._t = setTimeout(() => { el.hidden = true; }, 4000);
  }

  // 위쪽 회원 메뉴 채우기: <span data-auth-slot></span>
  async function renderAuthSlots() {
    const slots = document.querySelectorAll('[data-auth-slot]');
    if (!slots.length) return;
    const user = await getUser();
    const admin = user ? await isAdmin() : false;
    const html = user
      ? `<a href="my.html">${esc(displayName(user))}님</a>${admin ? '<a href="admin.html">관리자</a>' : ''}<a href="#" data-sign-out>로그아웃</a>`
      : `<a href="login.html">로그인</a><a href="login.html">회원가입</a>`;
    slots.forEach(s => { s.innerHTML = html; });
  }

  document.addEventListener('click', e => {
    if (e.target.closest('[data-sign-out]')) { e.preventDefault(); signOut(); }
    const b = e.target.closest('[data-login]');
    if (b) { e.preventDefault(); signIn(b.dataset.login, b.dataset.next); }
  });

  if (sb) sb.auth.onAuthStateChange(() => renderAuthSlots());
  document.addEventListener('DOMContentLoaded', renderAuthSlots);

  window.NEOB = { sb, ready, esc, displayName, signIn, signOut, goLogin, getUser, isAdmin, alertBox };
})();
