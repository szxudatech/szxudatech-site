(function () {
  var btn = document.getElementById('langToggle');
  var main = document.getElementById('mainContent');
  var menuBtn = document.getElementById('mobileMenuBtn');
  var navLinks = document.getElementById('navLinks');

  function syncLanguageAccessibility(isEn) {
    document.documentElement.lang = isEn ? 'en' : 'zh-CN';
    document.querySelectorAll('[data-lang="zh"]').forEach(function (el) {
      el.setAttribute('aria-hidden', isEn ? 'true' : 'false');
    });
    document.querySelectorAll('[data-lang="en"]').forEach(function (el) {
      el.setAttribute('aria-hidden', isEn ? 'false' : 'true');
    });
    document.querySelectorAll('[data-aria-zh][data-aria-en]').forEach(function (el) {
      el.setAttribute('aria-label', isEn ? el.getAttribute('data-aria-en') : el.getAttribute('data-aria-zh'));
    });
    if (menuBtn) {
      var isOpen = navLinks && navLinks.classList.contains('open');
      menuBtn.setAttribute('aria-label', isEn ? (isOpen ? 'Close menu' : 'Open menu') : (isOpen ? '关闭菜单' : '打开菜单'));
    }
    var titleZh = document.documentElement.getAttribute('data-title-zh');
    var titleEn = document.documentElement.getAttribute('data-title-en');
    if (titleZh && titleEn) {
      document.title = isEn ? titleEn : titleZh;
    }
  }

  var saved = localStorage.getItem('xuda_lang');
  var initialEn = saved === 'en';
  if (initialEn) {
    document.body.classList.add('lang-en');
  }
  syncLanguageAccessibility(initialEn);

  if (btn) {
    btn.addEventListener('click', function () {
      if (main) main.style.opacity = '0.45';
      setTimeout(function () {
        var isEn = document.body.classList.toggle('lang-en');
        localStorage.setItem('xuda_lang', isEn ? 'en' : 'zh');
        syncLanguageAccessibility(isEn);
        if (main) main.style.opacity = '1';
      }, 90);
    });
  }

  function setMenuOpen(open) {
    if (!navLinks || !menuBtn) return;
    var isEn = document.body.classList.contains('lang-en');
    navLinks.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', isEn ? (open ? 'Close menu' : 'Open menu') : (open ? '关闭菜单' : '打开菜单'));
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
    var feedback = copyBtn.parentElement ? copyBtn.parentElement.querySelector('.copy-feedback') : null;
    function showFeedback(isSuccess) {
      var isEn = document.body.classList.contains('lang-en');
      if (isSuccess) {
        copyBtn.classList.add('copied');
        if (feedback) {
          feedback.classList.remove('error');
          feedback.textContent = isEn ? 'Copied to clipboard' : '已复制到剪贴板';
        }
      } else if (feedback) {
        feedback.classList.add('error');
        feedback.textContent = isEn ? 'Copy failed, please copy manually' : '复制失败，请手动复制邮箱';
      }
      setTimeout(function () {
        copyBtn.classList.remove('copied');
        if (feedback) feedback.textContent = '';
      }, 2600);
    }

    copyBtn.addEventListener('click', function () {
      var email = copyBtn.getAttribute('data-copy-email');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(
          function () { showFeedback(true); },
          function () { showFeedback(false); }
        );
      } else {
        showFeedback(false);
      }
    });
  });
})();
