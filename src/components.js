export function renderHeader() {
  const headerHtml = `
    <header class="site-header">
      <div class="header-inner">
        <h1 class="logo">
          <a href="/">
            <svg viewBox="0 0 100 40" width="100" height="40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <text x="0" y="30" font-family="'Noto Sans JP', sans-serif" font-weight="900" font-size="30" fill="#222">GJC</text>
            </svg>
          </a>
        </h1>
        
        <nav class="site-nav">
          <ul>
            <li><a href="/">ホーム</a></li>
            <li><a href="/features/">GJCの特徴/強み</a></li>
            <li><a href="/case/" class="has-dropdown">制作ジャンル</a></li>
            <li><a href="/works/">制作実績</a></li>
            <li><a href="/price/">料金</a></li>
            <li><a href="/process/">制作の流れ</a></li>
            <li><a href="/method/">制作メソッド</a></li>
            <li><a href="/cl/">お客様の声</a></li>
            <li><a href="/question/">よくある質問</a></li>
            <li><a href="/company/" class="has-dropdown">会社情報</a></li>
          </ul>
        </nav>

        <div class="header-contact-info" style="display: flex; flex-direction: column; align-items: flex-end; margin-right: 15px; font-size: 12px; font-weight: bold;">
            <a href="tel:0120-116-191" style="color: #222; display: flex; align-items: center; gap: 5px; text-decoration: none;">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18">
                    <path fill="#222" d="M6.62,10.79a15.149,15.149,0,0,0,6.59,6.59l2.2-2.2a.994.994,0,0,1,1.02-.24,11.407,11.407,0,0,0,3.57.57,1,1,0,0,1,1,1V20a1,1,0,0,1-1,1A17,17,0,0,1,3,4,1,1,0,0,1,4,3H7.5a1,1,0,0,1,1,1,11.36,11.36,0,0,0,.57,3.57,1,1,0,0,1-.25,1.02Z" transform="translate(-3 -3)"/>
                </svg>
                <span style="font-size: 18px; font-family: Oswald, sans-serif;">0120-116-191</span>
            </a>
            <p style="margin: 0; color: #666; font-size: 10px;">お電話でのご相談（平日 9:00～19:00）</p>
        </div>

        <div class="header-ctas">
          <a href="#" class="cta-btn btn-doc">
            <span class="icon">📄</span>
            <span class="text">資料請求</span>
          </a>
          <a href="#" class="cta-btn btn-contact">
            <span class="icon">✉️</span>
            <span class="text">お問い合わせ</span>
          </a>
        </div>
        
        <button class="burger-menu" aria-label="Menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  `;
  document.body.insertAdjacentHTML('afterbegin', headerHtml);

  // Re-attach listeners
  setTimeout(() => {
    const burger = document.querySelector('.burger-menu');
    const nav = document.querySelector('.site-nav');
    if (burger && nav) {
      burger.addEventListener('click', () => {
        nav.classList.toggle('active');
        burger.classList.toggle('active');
      });
    }

    const header = document.querySelector('.site-header');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });

    // Highlight current page
    const currentPath = window.location.pathname;
    const links = document.querySelectorAll('.site-nav a');
    links.forEach(link => {
      if (link.getAttribute('href') === currentPath || (currentPath === '/' && link.getAttribute('href') === '/')) {
        link.classList.add('current');
      }
    });

  }, 0);
}

export function renderFooter() {
  const footerHtml = `
  <footer class="site-footer bg-light section-padding" style="border-top: 1px solid #ddd;">
    <div class="container">
      <div class="footer-content" style="text-align: center;">
        <h2 class="footer-logo" style="margin-bottom: 20px; font-weight: 900; font-size: 2rem;">GJC</h2>
        <nav class="footer-nav" style="margin-bottom: 30px;">
            <ul style="display: flex; justify-content: center; gap: 20px; flex-wrap: wrap;">
                <li><a href="/features/">GJCの特徴</a></li>
                <li><a href="/works/">制作実績</a></li>
                <li><a href="/price/">料金表</a></li>
                <li><a href="/process/">制作の流れ</a></li>
                <li><a href="/company/">会社概要</a></li>
            </ul>
        </nav>
        <p>〒104-0061 東京都中央区銀座1-16-7 銀座大栄ビル5階<br>
        TEL: 03-6263-0591 / FAX: 03-6263-0592</p>
        <p class="copyright" style="margin-top: 20px; font-size: 0.8rem; color: #666;">© Global Japan Corporation. All Rights Reserved.</p>
      </div>
    </div>
  </footer>
  `;
  document.body.insertAdjacentHTML('beforeend', footerHtml);
}
