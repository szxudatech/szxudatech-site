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

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
      });
    });
  }
})();
