/* ============================================================
   个人税费app完美复刻版站 · 单一数据源与公共交互
   版本 / 安装包信息 / 下载地址只在此处维护
   ============================================================ */
(function () {
  'use strict';

  var CFG = {
    version: '3.1.6',
    versionCode: 62,
    sizeMB: '53.41 MB',
    sizeMiB: '50.94 MiB',
    android: 'Android 7.0+',
    abi: 'arm64-v8a',
    updated: '2026-12-28',
    extractCode: '8888',
    sha256: 'C1E23ADAC70EDECC2ADD1A0308D161D58606814FA02F2459AFB8DF8FAC59177B',
    url: {
      // 主下载走蓝奏云；GitHub/Gitee 保留为备用直链。Gitee 附件可能以 application/zip 下发，
      // 部分浏览器/系统会把它当成压缩包（文件名仍是 .apk）。
      github: 'https://github.com/geshuiapp/geshui2027/releases/download/v3.1.6/geshui-3.1.6-62-arm64-release.apk',
      gitee: 'https://gitee.com/geshuiapp/geshui2027/releases/download/v3.1.6/geshui-3.1.6-62-arm64-release.apk',
      lanzou: 'https://wwbtq.lanzoub.com/irogg4l1rlqb',
      repo: 'https://github.com/geshuiapp/geshui2027'
    }
  };
  window.SITE_CONFIG = CFG;

  var ICON = {
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/></svg>',
    cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19a4.5 4.5 0 0 0 .5-8.97A6 6 0 0 0 6.34 9.5 4 4 0 0 0 7 17.5"/><path d="M12 12v7"/><path d="m9.5 16.5 2.5 2.5 2.5-2.5"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m4.5 12.5 5 5 10-11"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-4"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
    chevron: '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/></svg>',
    top: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5"/><path d="m6 11 6-6 6 6"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m15 6-6 6 6 6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m4 11 8-7 8 7"/><path d="M6 10v9h12v-9"/><path d="M10 19v-5h4v5"/></svg>',
    receipt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg>',
    device: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l4 4v14H7V3Z"/><path d="M14 3v4h4"/><path d="M10 12h5M10 16h5"/></svg>',
    key: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="15" r="4"/><path d="m11 12 9-9"/><path d="m17 6 2 2"/><path d="m14 9 2 2"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 0 0-14-5.3L4 8"/><path d="M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14 5.3L20 16"/><path d="M20 20v-4h-4"/></svg>'
  };
  function icon(name) { return ICON[name] || ''; }

  var page = document.body.getAttribute('data-page') || 'home';
  var prefix = page === 'home' ? '' : 'index.html';
  function homeHash(h) { return prefix + '#' + h; }

  /* ---------- 版本 / 链接数据绑定 ---------- */
  function bindData() {
    var nodes = document.querySelectorAll('[data-cfg]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-cfg');
      if (CFG[key] != null) { nodes[i].textContent = CFG[key]; }
    }
    var links = document.querySelectorAll('[data-dl]');
    for (var j = 0; j < links.length; j++) {
      var kind = links[j].getAttribute('data-dl');
      var linkBox = links[j].closest('.dl-lanzou-row,.dl-github');
      if (CFG.url[kind]) {
        links[j].href = CFG.url[kind];
        if (kind !== 'github') { links[j].target = '_blank'; links[j].rel = 'noopener noreferrer'; }
      } else if (linkBox) {
        linkBox.style.display = 'none';
      } else {
        links[j].style.display = 'none';
      }
    }
    var copies = document.querySelectorAll('[data-copy]');
    for (var k = 0; k < copies.length; k++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          var field = btn.getAttribute('data-copy');
          var text = field === 'sha' ? CFG.sha256 : CFG.extractCode;
          function ok() {
            var old = btn.textContent;
            btn.textContent = '已复制';
            btn.classList.add('ok');
            setTimeout(function () { btn.textContent = old; btn.classList.remove('ok'); }, 2000);
          }
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(ok).catch(function () { fallback(text, ok); });
          } else { fallback(text, ok); }
        });
      })(copies[k]);
    }
  }
  function fallback(text, cb) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); cb(); } catch (e) {}
    document.body.removeChild(ta);
  }

  /* ---------- 导航 ---------- */
  var NAV_ITEMS = [
    { key: 'gestures', label: '交互说明', hash: 'gestures' },
    { key: 'download', label: '下载', hash: 'download' },
    { key: 'preview', label: '界面预览', hash: 'preview' },
    { key: 'faq', label: '常见问题', hash: 'faq' },
    { key: 'guide', label: '使用说明书', href: 'guide.html' }
  ];
  function renderNav() {
    var host = document.getElementById('site-nav');
    if (!host) return;
    var links = NAV_ITEMS.map(function (it) {
      var href = it.href || homeHash(it.hash);
      var active = (it.key === page) ? ' class="active"' : '';
      return '<a href="' + href + '"' + active + '>' + it.label + '</a>';
    }).join('');
    var mobileLinks = NAV_ITEMS.map(function (it) {
      var href = it.href || homeHash(it.hash);
      var active = (it.key === page) ? ' class="active"' : '';
      return '<a href="' + href + '"' + active + '>' + it.label + '</a>';
    }).join('');
    host.innerHTML =
      '<nav class="site-nav" id="mainNav" aria-label="页面主导航">' +
        '<div class="nav-inner">' +
          '<a class="nav-brand" href="' + homeHash('top') + '">' +
            '<span class="nav-logo"><img src="assets/brand-mark.png" alt="个人税费标识" width="34" height="34"></span>' +
            '<span class="nav-name"><b>个人税费</b><small>V' + CFG.version + ' · arm64</small></span>' +
          '</a>' +
          '<div class="nav-links">' + links + '</div>' +
          '<a class="btn btn-primary btn-sm nav-cta" href="' + homeHash('download') + '">立即下载</a>' +
          '<button class="nav-toggle" type="button" aria-label="打开菜单" aria-expanded="false">' + icon('menu') + '</button>' +
        '</div>' +
        '<div class="nav-mobile">' + mobileLinks +
          '<a class="btn btn-primary btn-block" href="' + homeHash('download') + '">' + icon('download') + '立即下载 Android 版</a>' +
        '</div>' +
      '</nav>';

    var nav = document.getElementById('mainNav');
    var toggle = nav.querySelector('.nav-toggle');
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('menu-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.innerHTML = open ? icon('close') : icon('menu');
    });
    nav.querySelectorAll('.nav-mobile a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('menu-open');
        toggle.innerHTML = icon('menu');
      });
    });
  }

  /* ---------- 页脚 ---------- */
  function renderFooter() {
    var host = document.getElementById('site-footer');
    if (!host) return;
    host.innerHTML =
      '<footer class="site-footer">' +
        '<div class="footer-inner">' +
          '<div class="footer-brand">' +
            '<a class="nav-brand" href="' + homeHash('top') + '">' +
              '<span class="nav-logo"><img src="assets/brand-mark.png" alt="个人税费标识" width="34" height="34"></span>' +
              '<span class="nav-name"><b>个人税费app完美复刻版</b><small>V' + CFG.version + ' · Android</small></span>' +
            '</a>' +
            '<p class="footer-disclaim">非官方个人学习演示项目，与国家税务总局及各级税务机关无隶属、合作、授权或认证关系，不能替代官方办税渠道，不提供报税与申报流程。</p>' +
          '</div>' +
          '<div class="footer-cols">' +
            '<a href="' + homeHash('download') + '">下载安装</a>' +
            '<a href="guide.html">使用说明书</a>' +
            '<a href="disclaimer.html">免责声明</a>' +
            '<a href="' + CFG.url.repo + '" target="_blank" rel="noopener noreferrer">GitHub</a>' +
          '</div>' +
        '</div>' +
        '<div class="footer-bottom"><div class="inner">' +
          '<span>© 2026 geshuiapp · 仅供个人学习使用</span>' +
          '<span>V' + CFG.version + '（versionCode ' + CFG.versionCode + '）· ' + CFG.updated + '</span>' +
        '</div></div>' +
      '</footer>';
  }

  /* ---------- 移动吸底下载栏（仅首页） ---------- */
  function renderDlBar() {
    if (page !== 'home') return;
    var host = document.getElementById('dl-bar');
    if (!host) return;
    host.innerHTML =
      '<div class="dl-bar" id="dlBar">' +
        '<div class="dl-bar-info"><b>个人税费 V' + CFG.version + '</b>' +
        '<span>' + CFG.sizeMB + ' · ' + CFG.android + ' · arm64</span></div>' +
        '<a class="btn btn-primary" data-dl="github" href="#">' + icon('download') + '立即下载</a>' +
      '</div>';
    document.body.classList.add('dlbar-on');
    var bar = document.getElementById('dlBar');
    var hero = document.querySelector('.hero');
    var footer = document.querySelector('.site-footer');
    function update() {
      var pastHero = hero ? hero.getBoundingClientRect().bottom < 80 : window.scrollY > 520;
      var nearFooter = footer ? footer.getBoundingClientRect().top < window.innerHeight + 40 : false;
      if (pastHero && !nearFooter) { bar.classList.add('show'); }
      else { bar.classList.remove('show'); }
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* ---------- 回到顶部 ---------- */
  function renderToTop() {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'to-top';
    btn.setAttribute('aria-label', '回到顶部');
    btn.innerHTML = icon('top');
    document.body.appendChild(btn);
    function onScroll() { btn.classList.toggle('show', window.scrollY > 640); }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- 截图灯箱 ---------- */
  function initLightbox() {
    var imgs = Array.prototype.slice.call(document.querySelectorAll('.shot img'));
    if (!imgs.length) return;
    var lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.innerHTML =
      '<button class="lb-close" type="button" aria-label="关闭">' + icon('close') + '</button>' +
      '<button class="lb-prev" type="button" aria-label="上一张">' + icon('prev') + '</button>' +
      '<img alt="界面截图大图">' +
      '<button class="lb-next" type="button" aria-label="下一张">' + icon('next') + '</button>' +
      '<div class="lb-cap"></div>';
    document.body.appendChild(lb);
    var big = lb.querySelector('img'), cap = lb.querySelector('.lb-cap'), idx = 0;
    function show(i) {
      idx = (i + imgs.length) % imgs.length;
      var im = imgs[idx];
      big.src = im.src; big.alt = im.alt || '';
      var fig = im.closest('.shot');
      cap.textContent = fig ? (fig.querySelector('b') ? fig.querySelector('b').textContent : '') : '';
      lb.classList.add('open');
    }
    function hide() { lb.classList.remove('open'); }
    imgs.forEach(function (im, i) {
      im.addEventListener('click', function () { show(i); });
    });
    lb.querySelector('.lb-close').addEventListener('click', hide);
    lb.querySelector('.lb-prev').addEventListener('click', function (e) { e.stopPropagation(); show(idx - 1); });
    lb.querySelector('.lb-next').addEventListener('click', function (e) { e.stopPropagation(); show(idx + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) hide(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') hide();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
  }

  /* ---------- 首页锚点滚动高亮 ---------- */
  function initScrollSpy() {
    var map = {};
    document.querySelectorAll('.nav-links a[href^="#"]').forEach(function (a) {
      var id = a.getAttribute('href').slice(1);
      if (id) map[id] = a;
    });
    var ids = Object.keys(map);
    if (!ids.length || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          ids.forEach(function (id) { map[id].classList.remove('active'); });
          if (map[en.target.id]) map[en.target.id].classList.add('active');
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    ids.forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }

  /* ---------- guide 目录高亮 ---------- */
  function initTocSpy() {
    var tocLinks = document.querySelectorAll('.toc a[href^="#"]');
    if (!tocLinks.length || !('IntersectionObserver' in window)) return;
    var map = {};
    tocLinks.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          tocLinks.forEach(function (a) { a.classList.remove('active'); });
          if (map[en.target.id]) {
            map[en.target.id].classList.add('active');
            var mobileSel = document.querySelector('.toc-mobile select');
            if (mobileSel) mobileSel.value = '#' + en.target.id;
          }
        }
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    Object.keys(map).forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderNav();
    renderFooter();
    renderDlBar();
    renderToTop();
    bindData();
    initLightbox();
    initScrollSpy();
    initTocSpy();
  });
})();
