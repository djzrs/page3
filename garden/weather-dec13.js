(() => {
  const temperatures = [1.3, 1.3, 1.3, 1.6, 1.8, 1.3, 1.3, 1.1, 1.0, 1.0, 1.0, 1.1, 0.9, 0.9, 0.8, 0.7, 0.7, 0.6, 0.7, 0.7, 0.8, 0.9, 0.9, 0.9];
  const section = document.createElement('section');
  section.innerHTML = '<div class="heading"><div><p class="eyebrow">HOURLY TEMPERATURE</p><h2>12 月 13 日天气实况</h2></div><p>阜阳 · 截至 20:00（其后时段为预报）</p></div><p>整点气温最低 0.6°C，最高 1.8°C；20 时气温 0.8°C。实测时段（00—20 时）内小毛毛雨转强阵雪、小毛毛雨，21 个整点记录到降水，累计 19.4 mm。</p><div style="overflow-x:auto"><svg viewBox="0 0 800 260" role="img" aria-label="12月13日0时至23时整点气温变化曲线" style="width:100%;min-width:550px;height:auto"></svg></div><p class="note">根据<a href="https://open-meteo.com/">Open-Meteo 历史天气数据</a>（阜阳经纬度）绘制，整点气温为模式观测值，非全天极值。</p>';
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
  const pts = [[45.0, 300.7], [77.5, 300.7], [110.0, 300.7], [142.5, 297.4], [175.0, 295.2], [207.5, 300.7], [240.0, 300.7], [272.5, 302.9], [305.0, 304.0], [337.5, 304.0], [370.0, 304.0], [402.5, 302.9], [435.0, 305.1], [467.5, 305.1], [500.0, 306.2], [532.5, 307.3], [565.0, 307.3], [597.5, 308.4], [630.0, 307.3], [662.5, 307.3], [695.0, 306.2], [727.5, 305.1], [760.0, 305.1], [792.5, 305.1]];
  add('polyline', { points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: '#e4874d', 'stroke-width': 3 });
  pts.forEach(([x, y], i) => {
    add('circle', { cx: x, cy: y, r: 3, fill: '#e4874d' });
    if (i % 3 === 0 || i === 23) {
      add('text', { x, y: 232, 'text-anchor': 'middle', fill: '#64776a', 'font-size': 12 }, String(i).padStart(2, '0') + ':00');
    }
  });
})();
