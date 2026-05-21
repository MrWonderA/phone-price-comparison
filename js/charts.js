/**
 * 图表相关逻辑 - ECharts 价格走势图
 * 依赖：ECharts 5 CDN
 */

var chartInstances = {};

/**
 * 渲染价格走势图
 * @param {string} domId - 容器DOM ID
 * @param {Array} priceHistory - 价格历史数据 [{month, price}]
 * @param {string} phoneName - 手机名称（用于标题）
 */
function renderPriceChart(domId, priceHistory, phoneName) {
  var dom = document.getElementById(domId);
  if (!dom) return;

  // 清理旧实例
  if (chartInstances[domId]) {
    chartInstances[domId].dispose();
  }

  var chart = echarts.init(dom);
  chartInstances[domId] = chart;

  var months = priceHistory.map(function(item) { return item.month; });
  var prices = priceHistory.map(function(item) { return item.price; });

  var minPrice = Math.min.apply(null, prices);
  var maxPrice = Math.max.apply(null, prices);
  var padding = Math.round((maxPrice - minPrice) * 0.1);

  var option = {
    title: {
      text: phoneName + ' 价格走势',
      textStyle: { fontSize: 14, fontWeight: 600 },
      left: 'center',
      top: 5
    },
    tooltip: {
      trigger: 'axis',
      formatter: function(params) {
        var p = params[0];
        return '<strong>' + p.axisValue + '</strong><br/>价格：<span style="color:#165DFF;font-weight:bold">¥' + p.value.toLocaleString() + '</span>';
      }
    },
    grid: { left: 50, right: 20, top: 50, bottom: 30 },
    xAxis: {
      type: 'category',
      data: months,
      axisLine: { lineStyle: { color: '#e0e0e0' } },
      axisLabel: { color: '#999', fontSize: 11 }
    },
    yAxis: {
      type: 'value',
      min: Math.max(0, minPrice - padding),
      max: maxPrice + padding,
      splitLine: { lineStyle: { color: '#f0f0f0', type: 'dashed' } },
      axisLabel: {
        color: '#999', fontSize: 11,
        formatter: function(val) { return '¥' + (val / 1000).toFixed(0) + 'K'; }
      }
    },
    series: [{
      type: 'line',
      data: prices,
      smooth: true,
      symbol: 'circle',
      symbolSize: 8,
      lineStyle: { color: '#165DFF', width: 3 },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(22,93,255,0.3)' },
          { offset: 1, color: 'rgba(22,93,255,0.02)' }
        ])
      },
      itemStyle: {
        color: function(params) {
          var val = params.value;
          if (val === minPrice) return '#22C55E';
          if (val === maxPrice) return '#EF4444';
          return '#165DFF';
        }
      },
      markLine: {
        silent: true,
        data: [
          { yAxis: minPrice, label: { formatter: '最低 ¥' + minPrice, color: '#22C55E', fontSize: 11 }, lineStyle: { color: '#22C55E', type: 'dashed' } },
          { yAxis: maxPrice, label: { formatter: '最高 ¥' + maxPrice, color: '#EF4444', fontSize: 11 }, lineStyle: { color: '#EF4444', type: 'dashed' } }
        ]
      }
    }]
  };

  chart.setOption(option);
  // 响应式
  window.addEventListener('resize', function() {
    if (chartInstances[domId]) {
      chartInstances[domId].resize();
    }
  });
}

/**
 * 渲染对比图表
 * @param {string} domId - 容器DOM ID
 * @param {Array} phones - 手机数组
 */
function renderCompareChart(domId, phones) {
  var dom = document.getElementById(domId);
  if (!dom || phones.length === 0) return;

  if (chartInstances[domId]) {
    chartInstances[domId].dispose();
  }

  var chart = echarts.init(dom);
  chartInstances[domId] = chart;

  var brandColors = {'华为':'#CC0000','苹果':'#1A1A1A','小米':'#FF6900','OPPO':'#008000','vivo':'#4A00FF','荣耀':'#C41010','一加':'#EB0028','真我':'#FFA500','红米':'#FF6900','iQOO':'#1E90FF','三星':'#1428A0','魅族':'#00B4FF','努比亚':'#D00000','Google':'#4285F4'};
  var colors = phones.map(function(p) { return brandColors[p.brand] || '#165DFF'; });

  var option = {
    tooltip: { trigger: 'axis' },
    legend: {
      data: phones.map(function(p) { return p.model; }),
      bottom: 0,
      textStyle: { fontSize: 11 }
    },
    radar: {
      indicator: [
        { name: '性价比评分', max: 100 },
        { name: '性能', max: 100 },
        { name: '影像', max: 100 },
        { name: '续航', max: 100 },
        { name: '屏幕', max: 100 },
        { name: '充电', max: 100 }
      ],
      shape: 'polygon',
      splitNumber: 5,
      axisName: { color: '#666', fontSize: 11 },
      splitLine: { lineStyle: { color: '#f0f0f0' } },
      splitArea: { areaStyle: { color: ['rgba(22,93,255,0.02)', 'rgba(22,93,255,0.05)'] } },
      axisLine: { lineStyle: { color: '#e0e0e0' } }
    },
    series: [{
      type: 'radar',
      data: phones.map(function(p, i) {
        return {
          value: [
            p.score,
            calcScore(p, 'performance'),
            calcScore(p, 'camera'),
            calcScore(p, 'battery'),
            calcScore(p, 'screen'),
            calcScore(p, 'charging')
          ],
          name: p.model,
          lineStyle: { color: colors[i], width: 2 },
          areaStyle: { color: colors[i], opacity: 0.1 },
          itemStyle: { color: colors[i] }
        };
      })
    }]
  };

  chart.setOption(option);
  window.addEventListener('resize', function() {
    if (chartInstances[domId]) chartInstances[domId].resize();
  });
}

/**
 * 计算各维度分数（模拟算法）
 * @param {Object} phone - 手机数据
 * @param {string} dim - 维度
 */
function calcScore(phone, dim) {
  var base = 60;
  switch (dim) {
    case 'performance':
      // 根据处理器和内存估算
      if (phone.specs.processor.indexOf('骁龙 8 Elite 2') > -1 || phone.specs.processor.indexOf('A19') > -1 || phone.specs.processor.indexOf('麒麟 9100') > -1) base += 30;
      else if (phone.specs.processor.indexOf('骁龙 8 Elite') > -1 || phone.specs.processor.indexOf('麒麟 9010') > -1 || phone.specs.processor.indexOf('A18') > -1) base += 25;
      else if (phone.specs.processor.indexOf('骁龙 8 Gen 4') > -1 || phone.specs.processor.indexOf('天玑 9300') > -1) base += 20;
      else base += 15;
      var ram = parseInt(phone.specs.ram);
      if (ram >= 16) base += 5;
      return Math.min(base, 100);
    case 'camera':
      // 根据摄像头参数估算
      var mp = phone.specs.cameraMP || 50;
      if (mp >= 200) base += 30;
      else if (mp >= 50) base += 20;
      if (phone.specs.camera.indexOf('潜望') > -1) base += 10;
      if (phone.specs.camera.indexOf('1英寸') > -1) base += 10;
      if (phone.tags.indexOf('影像') > -1) base += 5;
      return Math.min(base + Math.round(phone.price / 2000 * 2), 100);
    case 'battery':
      var bat = parseInt(phone.specs.battery);
      if (bat >= 6000) base += 35;
      else if (bat >= 5500) base += 30;
      else if (bat >= 5000) base += 25;
      else if (bat >= 4500) base += 20;
      else base += 10;
      return Math.min(base, 100);
    case 'screen':
      var screenSize = parseFloat(phone.specs.screenSize) || 6.7;
      if (phone.specs.screen.indexOf('144Hz') > -1) base += 25;
      else if (phone.specs.screen.indexOf('120Hz') > -1) base += 20;
      else base += 5;
      if (phone.specs.screen.indexOf('AMOLED') > -1 || phone.specs.screen.indexOf('OLED') > -1) base += 10;
      if (screenSize >= 6.8) base += 5;
      return Math.min(base, 100);
    case 'charging':
      var power = parseInt(phone.specs.charging);
      if (power >= 150) base += 35;
      else if (power >= 120) base += 30;
      else if (power >= 100) base += 25;
      else if (power >= 80) base += 20;
      else if (power >= 67) base += 15;
      else if (power >= 45) base += 10;
      else base += 5;
      return Math.min(base, 100);
    default:
      return base;
  }
}