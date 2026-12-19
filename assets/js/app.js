(function () {
  document.documentElement.classList.add('js');
  var D = window.PORTFOLIO_DATA;
  if (!D) return;
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.from((root || document).querySelectorAll(sel)); }
  function renderHero() {
    var p = D.profile;
    var statsHtml = p.stats.map(function (s) {
      return '<div class="stat-tile"><span class="stat-value mono">' + esc(s.value) + '</span><span class="stat-label">' + esc(s.label) + '</span></div>';
    }).join('');
    return '<span class="eyebrow">MSc Artificial Intelligence, Heriot-Watt University Dubai</span>'
      + '<h1>' + esc(p.headline) + '</h1>'
      + '<p style="color:var(--muted)">' + esc(p.summary) + '</p>'
      + '<div class="buttons">'
      + '<a class="btn btn-primary" href="#projects">View projects</a>'
      + '<a class="btn" href="assets/Safwan_Resume.pdf" download>Download CV</a>'
      + '</div>'
      + '<p class="mono" style="color:var(--muted);margin-top:1em;font-size:0.85rem">' + esc(p.location) + '</p>'
      + '<div class="hero-stats">' + statsHtml + '</div>';
  }
  function renderAbout() {
    var p = D.profile;
    var approachHtml = p.approach.map(function (a) {
      return '<li data-approach>' + esc(a) + '</li>';
    }).join('');
    return '<span class="eyebrow">About</span>'
      + '<h2>Baselines first, then claims</h2>'
      + '<div class="about-grid">'
      + '<div>'
      + '<ul class="approach-list">' + approachHtml + '</ul>'
      + '</div>'
      + '<div class="about-meta">'
      + '<dl>'
      + '<dt>Based in</dt><dd>' + esc(p.location) + '</dd>'
      + '<dt>Studying</dt><dd>' + esc(p.role) + ' at ' + esc(p.university) + '</dd>'
      + '<dt>Open to</dt><dd>' + esc(p.status) + '</dd>'
      + '</dl>'
      + '</div>'
      + '</div>';
  }
  function renderProjects() {
    var projects = D.projects;
    var cats = [];
    projects.forEach(function (p) { if (!cats.includes(p.category)) cats.push(p.category); });
    var chipsHtml = '<button class="chip" type="button" data-cat="all" aria-pressed="true">All (' + projects.length + ')</button>';
    cats.forEach(function (c) {
      var n = projects.filter(function (p) { return p.category === c; }).length;
      chipsHtml += '<button class="chip" type="button" data-cat="' + esc(c) + '" aria-pressed="false">' + esc(c) + ' (' + n + ')</button>';
    });
    var cardsHtml = projects.map(function (p) {
      var featured = p.featured ? ' featured' : '';
      var catTag = '<span class="cat-tag">' + esc(p.category) + '</span>';
      var period = p.period ? '<span class="period">' + esc(p.period) + '</span>' : '';
      var badge = p.badge ? '<p class="badge">' + esc(p.badge) + '</p>' : '';
      var bullets = '';
      if (p.featured && p.bullets && p.bullets.length) {
        bullets = '<ul class="bullets">' + p.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>';
      }
      var stack = (p.stack || []).map(function (s) { return '<span class="chip">' + esc(s) + '</span>'; }).join('');
      var links = (p.links || []).map(function (l) {
        return '<a class="btn btn-sm" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.label) + '</a>';
      }).join('');
      if (p.featured && p.resultsAnchor) {
        links += '<a class="btn btn-sm" href="#results">See the results</a>';
      }
      var note = p.note ? '<p class="note">' + esc(p.note) + '</p>' : '';
      return '<article class="project-card' + featured + '" data-category="' + esc(p.category) + '">'
        + '<div class="card-top">' + catTag + period + '</div>'
        + '<h3>' + esc(p.title) + '</h3>'
        + badge
        + '<p class="summary">' + esc(p.summary) + '</p>'
        + bullets
        + '<div class="stack">' + stack + '</div>'
        + '<div class="links">' + links + '</div>'
        + note
        + '</article>';
    }).join('');
    return '<span class="eyebrow">Projects</span>'
      + '<h2>Things I have built and tested</h2>'
      + '<div class="filters" data-filters>' + chipsHtml + '</div>'
      + '<div class="project-grid">' + cardsHtml + '</div>';
  }
  function renderResults() {
    var r = D.results;
    var cardsHtml = r.cards.map(function (c) {
      return '<div class="metric-tile"><span class="value mono">' + esc(c.value) + '</span><span class="label">' + esc(c.label) + '</span></div>';
    }).join('');
    var chartA = r.chartA;
    var chartB = r.chartB;
    var chartAHtml = '<div class="chart-card">'
      + '<h3>' + esc(chartA.title) + '</h3>'
      + '<p class="subtitle">' + esc(chartA.subtitle) + '</p>'
      + '<div class="chart-box"><canvas id="chartAcc" role="img" aria-label="' + esc(chartA.title + '. ' + chartA.subtitle) + '"></canvas></div>'
      + '<details><summary>View the numbers as a table</summary>'
      + '<table><thead><tr><th>Label</th><th>Accuracy</th></tr></thead><tbody>'
      + chartA.labels.map(function (l, i) { return '<tr><td>' + esc(l) + '</td><td class="value mono">' + (chartA.values[i] * 100).toFixed(1) + '%</td></tr>'; }).join('')
      + '</tbody></table>'
      + '</details>'
      + '</div>';
    var chartBHtml = '<div class="chart-card">'
      + '<h3>' + esc(chartB.title) + '</h3>'
      + '<p class="subtitle">' + esc(chartB.subtitle) + '</p>'
      + '<div class="chart-box"><canvas id="chartGen" role="img" aria-label="' + esc(chartB.title + '. ' + chartB.subtitle) + '"></canvas></div>'
      + '<details><summary>View the numbers as a table</summary>'
      + '<table><thead><tr><th>Label</th><th>Accuracy</th></tr></thead><tbody>'
      + chartB.labels.map(function (l, i) { return '<tr><td>' + esc(l) + '</td><td class="value mono">' + (chartB.values[i] * 100).toFixed(1) + '%</td></tr>'; }).join('')
      + '</tbody></table>'
      + '</details>'
      + '</div>';
    var takeaway = r.takeaway;
    if (!/^Limitation\b/.test(takeaway)) takeaway = 'Limitation. ' + takeaway;
    var pub = r.publication;
    var pubHtml = '<div class="publication-card">'
      + '<span class="pub-eyebrow">Publication</span>'
      + '<h3 class="pub-title">' + esc(pub.title) + '</h3>'
      + '<p class="pub-meta">' + esc(pub.venue) + ' / ' + esc(pub.date) + '</p>'
      + '<p class="pub-summary">' + esc(pub.summary) + '</p>'
      + '<a class="btn btn-sm" href="' + esc(pub.link.url) + '" target="_blank" rel="noopener noreferrer">' + esc(pub.link.label) + '</a>'
      + '</div>';
    return '<span class="eyebrow">' + esc(r.eyebrow) + '</span>'
      + '<h2>' + esc(r.title) + '</h2>'
      + '<p style="color:var(--muted)">' + esc(r.lead) + '</p>'
      + '<div class="metric-row">' + cardsHtml + '</div>'
      + '<div class="chart-grid">' + chartAHtml + chartBHtml + '</div>'
      + '<div class="takeaway"><strong>Limitation.</strong> ' + esc(r.takeaway.replace(/^Limitation\.\s*/, '')) + '</div>'
      + pubHtml;
  }
  function renderSkills() {
    var s = D.skills;
    var groupsHtml = s.groups.map(function (g) {
      var chips = g.items.map(function (i) { return '<span class="chip">' + esc(i) + '</span>'; }).join('');
      return '<div class="skill-group"><h3>' + esc(g.name) + '</h3><div class="items">' + chips + '</div></div>';
    }).join('');
    var learningChips = s.learning.map(function (l) { return '<span class="chip">' + esc(l) + '</span>'; }).join('');
    return '<span class="eyebrow">Skills</span>'
      + '<h2>Tools I can use today</h2>'
      + '<div class="skills-grid">' + groupsHtml + '</div>'
      + '<p class="skills-note mono">' + esc(s.note) + '</p>'
      + '<div class="learning-now">'
      + '<h3>Learning now</h3>'
      + '<div class="learning-chips">' + learningChips + '</div>'
      + '<p class="learning-note">' + esc(s.learningNote) + '</p>'
      + '</div>';
  }
  function renderExperience() {
    var e = D.experience;
    var workHtml = e.work.map(function (w) {
      var bullets = (w.bullets || []).map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('');
      var bl = bullets ? '<ul class="bullets">' + bullets + '</ul>' : '';
      return '<div class="exp-entry">'
        + '<div class="title">' + esc(w.title) + '</div>'
        + '<div class="org">' + esc(w.org) + '</div>'
        + '<div class="period mono">' + esc(w.period) + '</div>'
        + (w.note ? '<div class="note mono">' + esc(w.note) + '</div>' : '')
        + bl
        + '</div>';
    }).join('');
    var eduHtml = e.education.map(function (ed) {
      return '<div class="exp-entry">'
        + '<div class="title">' + esc(ed.title) + '</div>'
        + '<div class="org">' + esc(ed.org) + '</div>'
        + '<div class="period mono">' + esc(ed.period) + '</div>'
        + (ed.note ? '<div class="note mono">' + esc(ed.note) + '</div>' : '')
        + '</div>';
    }).join('');
    var awardsHtml = e.awards.map(function (a) {
      return '<div class="award-row">'
        + '<div class="award-left">'
        + '<div class="award-title">' + esc(a.title) + '</div>'
        + '<div class="award-org">' + esc(a.org) + '</div>'
        + '</div>'
        + '<div class="award-period mono">' + esc(a.period) + '</div>'
        + '</div>';
    }).join('');
    return '<span class="eyebrow">Experience and education</span>'
      + '<h2>Where I have worked and studied</h2>'
      + '<div class="experience-grid">'
      + '<div class="exp-col"><h3>Experience</h3>' + workHtml + '</div>'
      + '<div class="exp-col"><h3>Education</h3>' + eduHtml + '</div>'
      + '</div>'
      + '<div class="awards-section"><h3>Awards and certifications</h3>' + awardsHtml + '</div>';
  }
  function renderContact() {
    var p = D.profile;
    var buttons = '<a class="btn btn-primary" href="mailto:' + esc(p.email) + '">Email me</a>'
      + '<a class="btn" href="' + esc(p.linkedin) + '" target="_blank" rel="noopener noreferrer">LinkedIn</a>'
      + '<a class="btn" href="' + esc(p.github) + '" target="_blank" rel="noopener noreferrer">GitHub</a>'
      + '<a class="btn" href="assets/Safwan_Resume.pdf" download>Download CV</a>';
    return '<span class="eyebrow">Contact</span>'
      + '<h2>Get in touch</h2>'
      + '<p>I am looking for an entry-level AI, machine learning or software role in the UAE, where I can learn from a team and contribute to real products. If you think I would fit, send me an email or reach out on LinkedIn.</p>'
      + '<div class="contact-buttons">' + buttons + '</div>'
      + '<p class="public-repos mono" data-public-repos>Public repositories on GitHub: <span>loading…</span></p>';
  }
  function renderAll() {
    var slots = {
      hero: renderHero(),
      about: renderAbout(),
      projects: renderProjects(),
      results: renderResults(),
      skills: renderSkills(),
      experience: renderExperience(),
      contact: renderContact()
    };
    Object.keys(slots).forEach(function (k) {
      var el = document.querySelector('[data-slot="' + k + '"]');
      if (el) el.innerHTML = slots[k];
    });
    document.querySelector('[data-last-updated]').textContent = D.profile.lastUpdated;
    document.title = 'Shaik Shah Ali Safwan | MSc Artificial Intelligence portfolio';
  }
  function wireFilters() {
    var filters = document.querySelector('[data-filters]');
    if (!filters) return;
    filters.addEventListener('click', function (e) {
      var chip = e.target.closest('button.chip');
      if (!chip) return;
      var cat = chip.dataset.cat;
      $$('[data-filters] .chip').forEach(function (c) {
        c.setAttribute('aria-pressed', c === chip ? 'true' : 'false');
      });
      $$('#projects .project-card').forEach(function (card) {
        if (cat === 'all' || card.dataset.category === cat) {
          card.hidden = false;
        } else {
          card.hidden = true;
        }
      });
    });
  }
  function wireNavHighlight() {
    var sections = ['hero', 'about', 'projects', 'results', 'skills', 'experience', 'contact'];
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.id;
          $$('.nav-links a').forEach(function (a) {
            a.setAttribute('aria-current', a.getAttribute('href') === '#' + id ? 'true' : 'false');
          });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
    sections.forEach(function (id) { var el = document.getElementById(id); if (el) observer.observe(el); });
  }
  function wireReveal() {
    var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) { $$('section').forEach(function (s) { s.classList.add('in-view'); }); return; }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    $$('section').forEach(function (s) { s.classList.add('hidden'); observer.observe(s); });
  }
  function wirePrint() {
    var closedDetails = [];
    window.addEventListener('beforeprint', function () {
      closedDetails = $$('details').filter(function (d) { return !d.open; });
      closedDetails.forEach(function (d) { d.open = true; });
    });
    window.addEventListener('afterprint', function () {
      closedDetails.forEach(function (d) { d.open = false; });
    });
  }
  function fetchGitHubRepos() {
    var wrap = document.querySelector('[data-public-repos]');
    if (!wrap) return;
    var controller = new AbortController();
    var timeout = setTimeout(function () { controller.abort(); }, 5000);
    fetch('https://api.github.com/users/safwannxyz', { signal: controller.signal })
      .then(function (res) {
        clearTimeout(timeout);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) {
        wrap.textContent = 'Public repositories on GitHub: ' + data.public_repos;
      })
      .catch(function () {
        wrap.innerHTML = '<a href="https://github.com/safwannxyz" target="_blank" rel="noopener noreferrer">GitHub profile</a>';
      });
  }
  function wireThemeToggle() {
    var btn = document.querySelector('.theme-toggle');
    if (!btn) return;
    function updateLabel() {
      var theme = document.documentElement.dataset.theme;
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.content = theme === 'dark' ? '#0a1016' : '#f6f7f9';
      if (typeof window.updateChartsTheme === 'function') window.updateChartsTheme();
    }
    btn.addEventListener('click', function () {
      var current = document.documentElement.dataset.theme;
      var next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      localStorage.setItem('theme', next);
      updateLabel();
    });
    updateLabel();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
  function init() {
    renderAll();
    wireFilters();
    wireNavHighlight();
    wireReveal();
    wirePrint();
    fetchGitHubRepos();
    wireThemeToggle();
    if (typeof window.initCharts === 'function') {
      window.initCharts(D.results);
    }
  }
})();