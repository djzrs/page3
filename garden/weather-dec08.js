(() => {
  const temperatures = [2.4, 2.3, 2.0, 1.9, 1.7, 1.4, 1.3, 1.3, 1.8, 2.3, 3.0, 3.8, 4.3, 3.9, 2.6, 1.8, 1.6, 1.3, 1.2, 1.2, 1.0, 1.0, 0.8, 1.0];
  const section = document.createElement('section');
  section.innerHTML = '<div class="heading"><div><p class="eyebrow">HOURLY TEMPERATURE</p><h2>12 月 8 日天气实况</h2></div><p>阜阳 · 截至 23:00</p></div><p>整点气温最低 0.8°C，最高 4.3°C；23 时气温 1.0°C。全天中雪，17 个整点记录到降水，累计 8.0 mm。</p><div style="overflow-x:auto"><svg viewBox="0 0 800 260" role="img" aria-label="12月8日0时至23时整点气温变化曲线" style="width:100%;min-width:550px;height:auto"></svg></div><p class="note">根据<a href="https://open-meteo.com/">Open-Meteo 历史天气数据</a>（阜阳经纬度）绘制，整点气温为模式观测值，非全天极值。</p>';
  const anchor = document.querySelector('#archive');
  if (anchor) anchor.before(section);
  const svg = section.querySelector('svg'), ns = 'http://www.w3.org/2000/svg';
  function add(name, attrs, text) {
    const node = document.createElementNS(ns, name);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    if (text !== undefined) node.textContent = text;
    svg.appendChild(node);
  }
    add('line', { x1: 40, y1: 240.0, x2: 770, y2: 240.0, stroke: '#dce5dd' });
    add('text', { x: 8, y: 244.0, fill: '#64776a', 'font-size': 12 }, '0°');
    add('line', { x1: 40, y1: 40.0, x2: 770, y2: 40.0, stroke: '#dce5dd' });
    add('text', { x: 8, y: 44.0, fill: '#64776a', 'font-size': 12 }, '5°');
  const pts = [[45.0, 144.0], [77.5, 148.0], [110.0, 160.0], [142.5, 164.0], [175.0, 172.0], [207.5, 184.0], [240.0, 188.0], [272.5, 188.0], [305.0, 168.0], [337.5, 148.0], [370.0, 120.0], [402.5, 88.0], [435.0, 68.0], [467.5, 84.0], [500.0, 136.0], [532.5, 168.0], [565.0, 176.0], [597.5, 188.0], [630.0, 192.0], [662.5, 192.0], [695.0, 200.0], [727.5, 200.0], [760.0, 208.0], [792.5, 200.0]];
  add('polyline', { points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: '#e4874d', 'stroke-width': 3 });
  pts.forEach(([x, y2], i) => {
    add('circle', { cx: x, cy: y2, r: 3, fill: '#e4874d' });
    if (i % 3 === 0 || i === 23) {
      add('text', { x, y: 232, 'text-anchor': 'middle', fill: '#64776a', 'font-size': 12 }, String(i).padStart(2, '0') + ':00');
    }
  });
})();
