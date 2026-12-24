(() => {
  const temperatures = [1.9, 1.5, 1.1, 0.6, 0.3, -0.0, 0.8, 0.6, 1.4, 2.4, 3.6, 4.8, 5.1, 6.6, 6.9, 7.5, 7.5, 6.4, 4.6, 3.5, 2.6, 2.7, 2.5, 1.8];
  const section = document.createElement('section');
  section.innerHTML = '<div class="heading"><div><p class="eyebrow">HOURLY TEMPERATURE</p><h2>12 月 24 日天气实况</h2></div><p>阜阳 · 截至 08:00（其后时段为预报）</p></div><p>整点气温最低 -0.0°C，最高 7.5°C；8 时气温 1.4°C。实测时段（00—08 时）内晴转阴，0 个整点记录到降水，累计 0.0 mm。</p><div style="overflow-x:auto"><svg viewBox="0 0 800 260" role="img" aria-label="12月24日0时至23时整点气温变化曲线" style="width:100%;min-width:550px;height:auto"></svg></div><p class="note">根据<a href="https://open-meteo.com/">Open-Meteo 历史天气数据</a>（阜阳经纬度）绘制，整点气温为模式观测值，非全天极值。</p>';
  const anchor = document.querySelector('#archive');
  if (anchor) anchor.before(section);
  const svg = section.querySelector('svg'), ns = 'http://www.w3.org/2000/svg';
  function add(name, attrs, text) {
    const node = document.createElementNS(ns, name);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    if (text !== undefined) node.textContent = text;
    svg.appendChild(node);
  }
    add('line', { x1: 40, y1: 315.0, x2: 770, y2: 315.0, stroke: '#dce5dd' });
    add('text', { x: 8, y: 319.0, fill: '#64776a', 'font-size': 12 }, '0°');
    add('line', { x1: 40, y1: 260.0, x2: 770, y2: 260.0, stroke: '#dce5dd' });
    add('text', { x: 8, y: 264.0, fill: '#64776a', 'font-size': 12 }, '5°');
    add('line', { x1: 40, y1: 205.0, x2: 770, y2: 205.0, stroke: '#dce5dd' });
    add('text', { x: 8, y: 209.0, fill: '#64776a', 'font-size': 12 }, '10°');
    add('line', { x1: 40, y1: 150.0, x2: 770, y2: 150.0, stroke: '#dce5dd' });
    add('text', { x: 8, y: 154.0, fill: '#64776a', 'font-size': 12 }, '15°');
  const pts = [[45.0, 294.1], [77.5, 298.5], [110.0, 302.9], [142.5, 308.4], [175.0, 311.7], [207.5, 315.0], [240.0, 306.2], [272.5, 308.4], [305.0, 299.6], [337.5, 288.6], [370.0, 275.4], [402.5, 262.2], [435.0, 258.9], [467.5, 242.4], [500.0, 239.1], [532.5, 232.5], [565.0, 232.5], [597.5, 244.6], [630.0, 264.4], [662.5, 276.5], [695.0, 286.4], [727.5, 285.3], [760.0, 287.5], [792.5, 295.2]];
  add('polyline', { points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: '#e4874d', 'stroke-width': 3 });
  pts.forEach(([x, y], i) => {
    add('circle', { cx: x, cy: y, r: 3, fill: '#e4874d' });
    if (i % 3 === 0 || i === 23) {
      add('text', { x, y: 232, 'text-anchor': 'middle', fill: '#64776a', 'font-size': 12 }, String(i).padStart(2, '0') + ':00');
    }
  });
})();
