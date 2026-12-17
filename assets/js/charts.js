(function() {
  'use strict';

  var charts = [];

  function cssVar(name, fallback) {
    var value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return value || fallback;
  }

  function rgba(hex, alpha) {
    var h = String(hex).replace('#', '').trim();
    if (h.length === 3) {
      h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    }
    var n = parseInt(h, 16);
    if (h.length !== 6 || isNaN(n)) {
      return hex;
    }
    var r = (n >> 16) & 255;
    var g = (n >> 8) & 255;
    var b = n & 255;
    return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';
  }

  function readColors() {
    return {
      accent: cssVar('--accent', '#0b6e5f'),
      muted: cssVar('--muted', '#55606e'),
      grid: cssVar('--grid', 'rgba(13,21,32,0.07)'),
      border: cssVar('--border', '#dfe4ea'),
      warn: cssVar('--warn', '#b45309')
    };
  }

  function baseOptions(colors) {
    return {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 450, easing: 'easeOutQuart' },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: function(context) {
              return Number(context.parsed.y).toFixed(1) + '%';
            }
          }
        }
      },
      scales: {
        x: {
          grid: { display: false },
          border: { color: colors.border },
          ticks: { color: colors.muted, font: { size: 11 } }
        },
        y: {
          beginAtZero: true,
          max: 100,
          grid: { color: colors.grid },
          border: { display: false },
          ticks: {
            color: colors.muted,
            font: { size: 11 },
            callback: function(value) {
              return value + '%';
            }
          }
        }
      }
    };
  }

  function barColors(values, colors, highlight, warn, baseline) {
    if (typeof baseline === 'number') {
      baseline = [baseline];
    }
    return values.map(function(_, i) {
      if (warn && warn.indexOf(i) !== -1) {
        return colors.warn;
      }
      if (highlight && highlight.indexOf(i) !== -1) {
        return colors.accent;
      }
      if (baseline && baseline.indexOf(i) !== -1) {
        return rgba(colors.muted, 0.55);
      }
      return rgba(colors.accent, 0.62);
    });
  }

  function destroyCharts() {
    charts.forEach(function(chart) {
      chart.destroy();
    });
    charts = [];
  }

  function draw(results) {
    if (typeof window.Chart === 'undefined') {
      return false;
    }
    var canvasA = document.querySelector('[data-chartA] canvas');
    var canvasB = document.querySelector('[data-chartB] canvas');
    if (!canvasA || !canvasB) {
      return false;
    }

    destroyCharts();
    var colors = readColors();
    var a = results.chartA;
    var b = results.chartB;

    charts.push(new window.Chart(canvasA, {
      type: 'bar',
      data: {
        labels: a.labels,
        datasets: [{
          label: a.title,
          data: a.values.map(function(v) { return v * 100; }),
          backgroundColor: barColors(a.values, colors, a.highlight, null, a.baseline),
          borderRadius: 6,
          maxBarThickness: 88
        }]
      },
      options: baseOptions(colors)
    }));

    charts.push(new window.Chart(canvasB, {
      type: 'bar',
      data: {
        labels: b.labels,
        datasets: [{
          label: b.title,
          data: b.values.map(function(v) { return v * 100; }),
          backgroundColor: barColors(b.values, colors, b.highlight, b.warn, b.baseline),
          borderRadius: 6,
          maxBarThickness: 64
        }]
      },
      options: baseOptions(colors)
    }));

    return true;
  }

  function showFallback() {
    document.querySelectorAll('.chart-container').forEach(function(container) {
      container.innerHTML = '<p style="color:var(--muted);font-size:0.9rem;">' +
        'Chart.js could not load (no network). The same numbers are in the table below.</p>';
    });
  }

  function initCharts(results) {
    if (!results) {
      return;
    }
    window.__chartResults = results;
    if (!draw(results)) {
      showFallback();
    }
  }

  document.addEventListener('theme-changed', function() {
    if (window.__chartResults) {
      draw(window.__chartResults);
    }
  });

  window.initCharts = initCharts;
})();
