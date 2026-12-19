(function () {
  function getCSS(varName) {
    return getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
  }
  function makeDataset(chartDef, type) {
    var labels = chartDef.labels;
    var values = chartDef.values;
    var highlight = chartDef.highlight || [];
    var warn = chartDef.warn || [];
    var baseline = chartDef.baseline || [];
    var accent = getCSS('--accent');
    var warnColor = getCSS('--warn');
    var muted = getCSS('--muted');
    var surface2 = getCSS('--surface-2');
    var border = getCSS('--border');
    var isChartA = type === 'A';
    var bg = [];
    var borderArr = [];
    var borderWidth = [];
    for (var i = 0; i < values.length; i++) {
      if (highlight.includes(i)) {
        bg.push(accent);
        borderArr.push(accent);
        borderWidth.push(0);
      } else if (warn.includes(i)) {
        bg.push(warnColor);
        borderArr.push(warnColor);
        borderWidth.push(0);
      } else if (baseline.includes(i)) {
        bg.push(muted + '99');
        borderArr.push(muted);
        borderWidth.push(0);
      } else if (isChartA) {
        bg.push(accent + 'A6');
        borderArr.push(accent);
        borderWidth.push(0);
      } else {
        bg.push(surface2);
        borderArr.push(border);
        borderWidth.push(1);
      }
    }
    return {
      labels: labels,
      datasets: [{
        data: values,
        backgroundColor: bg,
        borderColor: borderArr,
        borderWidth: borderWidth,
        borderRadius: 6,
        barPercentage: 0.6,
        categoryPercentage: 0.8
      }]
    };
  }
  function makeOptions(title, subtitle) {
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var gridColor = getCSS('--border');
    var tickColor = getCSS('--muted');
    var fontFamily = getCSS('--font-mono').split(',')[0].replace(/"/g, '').trim();
    return {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: reduced ? 0 : 500 },
      plugins: {
        legend: { display: false },
        title: { display: false },
        tooltip: {
          enabled: true,
          backgroundColor: getCSS('--surface'),
          titleColor: getCSS('--text'),
          bodyColor: getCSS('--text'),
          borderColor: gridColor,
          borderWidth: 1,
          padding: 10,
          displayColors: false,
          callbacks: {
            label: function (ctx) {
              return (ctx.parsed.y * 100).toFixed(1) + '%';
            }
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: tickColor, font: { family: fontFamily, size: 11 } }
        },
        y: {
          min: 0, max: 1,
          grid: { color: gridColor, drawBorder: false },
          ticks: {
            color: tickColor,
            font: { family: fontFamily, size: 11 },
            stepSize: 0.25,
            callback: function (v) { return (v * 100) + '%'; }
          }
        }
      }
    };
  }
  var chartA = null;
  var chartB = null;
  var chartResults = null;
  window.initCharts = function (results) {
    chartResults = results;
    if (typeof Chart !== 'function') {
      var boxes = document.querySelectorAll('.chart-box');
      boxes.forEach(function (box) {
        var msg = document.createElement('p');
        msg.style.color = 'var(--muted)';
        msg.style.fontSize = '0.85rem';
        msg.textContent = 'Interactive charts need a network connection. The values are in the table below.';
        box.replaceWith(msg);
      });
      return;
    }
    var ctxA = document.getElementById('chartAcc');
    var ctxB = document.getElementById('chartGen');
    if (ctxA) {
      chartA = new Chart(ctxA, { type: 'bar', data: makeDataset(results.chartA, 'A'), options: makeOptions(results.chartA.title, results.chartA.subtitle) });
    }
    if (ctxB) {
      chartB = new Chart(ctxB, { type: 'bar', data: makeDataset(results.chartB, 'B'), options: makeOptions(results.chartB.title, results.chartB.subtitle) });
    }
  };
  window.updateChartsTheme = function () {
    if (!chartA || !chartB || !chartResults) return;
    var results = chartResults;
    var accent = getCSS('--accent');
    var warnColor = getCSS('--warn');
    var muted = getCSS('--muted');
    var surface2 = getCSS('--surface-2');
    var border = getCSS('--border');
    var gridColor = getCSS('--border');
    var tickColor = getCSS('--muted');
    var dataA = chartA.data.datasets[0].data;
    var dataB = chartB.data.datasets[0].data;
    chartA.data.datasets[0].backgroundColor.forEach(function (_, i) {
      var hA = results.chartA.highlight || [];
      var bA = results.chartA.baseline || [];
      if (hA.includes(i)) chartA.data.datasets[0].backgroundColor[i] = accent;
      else if (bA.includes(i)) chartA.data.datasets[0].backgroundColor[i] = muted + '99';
      else chartA.data.datasets[0].backgroundColor[i] = accent + 'A6';
      chartA.data.datasets[0].borderColor[i] = hA.includes(i) || bA.includes(i) ? chartA.data.datasets[0].backgroundColor[i] : accent;
    });
    chartB.data.datasets[0].backgroundColor.forEach(function (_, i) {
      var hB = results.chartB.highlight || [];
      var wB = results.chartB.warn || [];
      if (hB.includes(i)) chartB.data.datasets[0].backgroundColor[i] = accent;
      else if (wB.includes(i)) chartB.data.datasets[0].backgroundColor[i] = warnColor;
      else chartB.data.datasets[0].backgroundColor[i] = surface2;
      chartB.data.datasets[0].borderColor[i] = hB.includes(i) || wB.includes(i) ? chartB.data.datasets[0].backgroundColor[i] : border;
      chartB.data.datasets[0].borderWidth[i] = hB.includes(i) || wB.includes(i) ? 0 : 1;
    });
    chartA.options.scales.y.grid.color = gridColor;
    chartA.options.scales.x.ticks.color = tickColor;
    chartA.options.scales.y.ticks.color = tickColor;
    chartB.options.scales.y.grid.color = gridColor;
    chartB.options.scales.x.ticks.color = tickColor;
    chartB.options.scales.y.ticks.color = tickColor;
    chartA.update('none');
    chartB.update('none');
  };
})();