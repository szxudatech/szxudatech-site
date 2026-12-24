(function () {
  var btn = document.getElementById('langToggle');
  var main = document.getElementById('mainContent');
  var menuBtn = document.getElementById('mobileMenuBtn');
  var navLinks = document.getElementById('navLinks');

  var saved = localStorage.getItem('xuda_lang');
  if (saved === 'en') {
    document.body.classList.add('lang-en');
    document.documentElement.lang = 'en';
  }

  if (btn) {
    btn.addEventListener('click', function () {
      if (main) main.style.opacity = '0.45';
      setTimeout(function () {
        var isEn = document.body.classList.toggle('lang-en');
        document.documentElement.lang = isEn ? 'en' : 'zh-CN';
        localStorage.setItem('xuda_lang', isEn ? 'en' : 'zh');
        if (main) main.style.opacity = '1';
      }, 90);
    });
  }

  function setMenuOpen(open) {
    if (!navLinks || !menuBtn) return;
    navLinks.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    var iconOpen = menuBtn.querySelector('.icon-open');
    var iconClose = menuBtn.querySelector('.icon-close');
    if (iconOpen && iconClose) {
      iconOpen.style.display = open ? 'none' : 'block';
      iconClose.style.display = open ? 'block' : 'none';
    }
  }

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      setMenuOpen(!navLinks.classList.contains('open'));
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener('click', function (e) {
      if (navLinks.classList.contains('open') && !navLinks.contains(e.target) && !menuBtn.contains(e.target)) {
        setMenuOpen(false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        setMenuOpen(false);
        menuBtn.focus();
      }
    });
  }

  document.querySelectorAll('[data-copy-email]').forEach(function (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var email = copyBtn.getAttribute('data-copy-email');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () {
          copyBtn.classList.add('copied');
          var zhSpan = copyBtn.querySelector('[data-lang="zh"]');
          var enSpan = copyBtn.querySelector('[data-lang="en"]');
          if (zhSpan) zhSpan.textContent = '已复制';
          if (enSpan) enSpan.textContent = 'Copied';
          setTimeout(function () {
            copyBtn.classList.remove('copied');
            if (zhSpan) zhSpan.textContent = '复制';
            if (enSpan) enSpan.textContent = 'Copy';
          }, 1800);
        });
      }
    });
  });
})();
