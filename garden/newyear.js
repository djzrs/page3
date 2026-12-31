(function () {
  if (window.__GARDEN_NEWYEAR__) return;
  window.__GARDEN_NEWYEAR__ = true;

  // 北京时间的日期：仅在 12 月 31 日 / 1 月 1 日生效
  var now = new Date();
  var cst = new Date(now.getTime() + (now.getTimezoneOffset() + 480) * 60000);
  var m = cst.getMonth() + 1, d = cst.getDate();
  var isNYE = (m === 12 && d === 31), isNYD = (m === 1 && d === 1);
  if (!isNYE && !isNYD) return;

  // 播种日 2026-11-19 为第 0 天：次日跨年后是第 43 天
  var nextDay = 43;

  var style = document.createElement('style');
  style.setAttribute('data-ny', '1');
  style.textContent = [
    '.ny-note{display:inline-flex;align-items:center;gap:10px;margin:22px 0 0;padding:9px 16px;border:1px solid #dcbf8c;border-radius:26px;background:linear-gradient(120deg,#fbf3e2,#f7efe0);color:#7a5a2b;font:12px/1.5 var(--sans);letter-spacing:.06em;cursor:pointer;user-select:none;transition:transform .2s ease,box-shadow .2s ease}',
    '.ny-note:hover{transform:translateY(-1px);box-shadow:0 6px 18px -12px rgba(150,108,45,.9)}',
    '.ny-note b{font:500 13px/1 var(--serif);letter-spacing:.08em;color:#a4763a}',
    '.ny-note i{font-style:normal;color:#6d8a6d}',
    '.ny-note span.ny-dot{width:5px;height:5px;border-radius:50%;background:#d8a25a;box-shadow:0 0 0 3px rgba(216,162,90,.18)}',
    '.ny-rain{position:fixed;inset:0;z-index:60;pointer-events:none;overflow:hidden;animation:ny-fade 3.2s ease forwards}',
    '.ny-rain span{position:absolute;top:-4vh;width:6px;height:6px;border-radius:1px;background:#d8a25a;opacity:0;transform:rotate(45deg);animation:ny-fall linear forwards,ny-twinkle ease-in-out infinite alternate}',
    '.ny-rain span.leaf{background:#789676}',
    '@keyframes ny-fall{0%{opacity:0;transform:translateY(-6vh) rotate(0deg)}12%{opacity:.85}100%{opacity:0;transform:translateY(108vh) rotate(360deg)}}',
    '@keyframes ny-twinkle{from{box-shadow:0 0 0 rgba(216,162,90,0)}to{box-shadow:0 0 10px 2px rgba(216,162,90,.55)}}',
    '@keyframes ny-fade{0%,72%{opacity:1}100%{opacity:0}}',
    '@media (prefers-reduced-motion: reduce){.ny-rain{display:none}}'
  ].join('');
  (document.head || document.documentElement).appendChild(style);

  var badge = document.createElement('p');
  badge.className = 'ny-note';
  badge.setAttribute('role', 'note');
  badge.innerHTML = isNYE
    ? '<span class="ny-dot"></span><b>2026 &rarr; 2027</b><i>跨过今夜，菜园进入第 ' + nextDay + ' 天</i>'
    : '<span class="ny-dot"></span><b>2027</b><i>新年第一缕光，菜园第 ' + nextDay + ' 天</i>';

  function rain() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (document.querySelector('.ny-rain')) return;
    var host = document.createElement('div');
    host.className = 'ny-rain';
    for (var i = 0; i < 22; i++) {
      var s = document.createElement('span');
      if (i % 3 === 0) s.className = 'leaf';
      s.style.left = (Math.random() * 100).toFixed(2) + '%';
      s.style.width = s.style.height = (4 + Math.random() * 5).toFixed(1) + 'px';
      s.style.animationDuration = (5.5 + Math.random() * 4).toFixed(2) + 's, ' + (1.6 + Math.random() * 1.4).toFixed(2) + 's';
      s.style.animationDelay = (-Math.random() * 4).toFixed(2) + 's, ' + (-Math.random()).toFixed(2) + 's';
      host.appendChild(s);
    }
    document.body.appendChild(host);
    setTimeout(function () { host.remove(); }, 8400);
  }

  badge.addEventListener('click', rain);
  window.addEventListener('load', function () {
    var intro = document.querySelector('.hero-intro');
    if (intro) intro.after(badge);
    else (document.querySelector('.hero-copy') || document.body).appendChild(badge);
    try {
      if (!sessionStorage.getItem('garden-ny-shown')) {
        sessionStorage.setItem('garden-ny-shown', '1');
        setTimeout(rain, 700);
      }
    } catch (e) { setTimeout(rain, 700); }
  });
})();
