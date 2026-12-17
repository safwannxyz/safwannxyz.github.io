(function() {
  'use strict';

  // Wait for PORTFOLIO_DATA to be available
  var dataReady = false;

  function waitUntilDataReady() {
    if (dataReady) return;
    dataReady = true;

    // Render all sections
    renderAll();

    // Set up observers
    setupObservers();

    // Fetch GitHub public repos
    fetchGitHubRepos();
  }

  // Render all sections from window.PORTFOLIO_DATA
  function renderAll() {
    var data = window.PORTFOLIO_DATA;
    if (!data) return;

    // Theme
    var theme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.dataset.theme = theme;
    document.querySelector('.theme-toggle').dataset.theme = theme;
    document.querySelector('.theme-toggle').setAttribute('aria-label', theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
    document.querySelector('meta[name="theme-color"]').setAttribute('content', theme === 'light' ? '#f6f7f9' : '#0a1016');

    // Hero section
    var profile = data.profile;
    document.querySelector('[data-headline]').textContent = profile.headline;
    document.querySelector('[data-summary]').textContent = profile.summary;
    document.querySelector('[data-status]').textContent = profile.status;
    document.querySelector('[data-location]').textContent = profile.location;

    // Stats
    var stats = data.profile.stats;
    document.querySelector('[data-stats]').innerHTML = stats.map(function(s) {
      return '<div class="stat-tile"><div class="stat-value mono">' + s.value + '</div><div class="stat-label">' + s.label + '</div></div>';
    }).join('');

    // About section
    document.querySelectorAll('[data-approach]').forEach(function(el, i) {
      el.textContent = profile.approach[i] || '';
    });
    document.querySelector('[data-meta]').innerHTML = '<dl><dt>Based in</dt><dd>' + profile.location + '</dd><dt>Studying</dt><dd>' + profile.university + '</dd><dt>Looking for</dt><dd>' + profile.role + '</dd><dt>Status</dt><dd>' + profile.status + '</dd></dl>';

    // Projects section
    var categories = {};
    data.projects.forEach(function(p) {
      if (!categories[p.category]) categories[p.category] = 0;
      categories[p.category]++;
    });
    var categoryOrder = Object.keys(categories);
    var filtersHtml = '<button type="button" class="chip" data-cat="all" aria-pressed="true">All (' + data.projects.length + ')</button>';
    categoryOrder.forEach(function(cat) {
      filtersHtml += '<button type="button" class="chip" data-cat="' + cat + '" aria-pressed="false">' + cat + ' (' + categories[cat] + ')</button>';
    });
    document.querySelector('[data-filters]').innerHTML = filtersHtml;

    var projectsHtml = data.projects.map(function(p) {
      var period = p.period || '';
      var linksHtml = '';
      if (p.links && p.links.length) {
        linksHtml = p.links.map(function(l) {
          return '<a href="' + l.url + '" target="_blank" rel="noopener">' + l.label + '</a>';
        }).join(' ');
      }
      var noteHtml = p.note ? '<div class="note">' + p.note + '</div>' : '';
      var seeResultsHtml = p.resultsAnchor ? '<a href="#results" class="see-results">See the results below</a>' : '';
      return '<article class="card project-card ' + (p.featured ? 'featured' : '') + '" data-category="' + p.category + '">' +
        '<div class="category">' + p.category + '</div>' +
        (period ? '<div class="period">' + period + '</div>' : '') +
        (p.badge ? '<div class="badge">' + p.badge + '</div>' : '') +
        '<h3>' + p.title + '</h3>' +
        '<p class="summary">' + p.summary + '</p>' +
        '<ul class="bullets">' +
        p.bullets.map(function(b) { return '<li>' + b + '</li>'; }).join('') +
        '</ul>' +
        '<div class="stack">' +
        p.stack.map(function(s) { return '<span class="chip">' + s + '</span>'; }).join(' ') +
        '</div>' +
        linksHtml +
        noteHtml +
        seeResultsHtml +
        '</article>';
    }).join('');
    document.querySelector('[data-projects]').innerHTML = projectsHtml;

    // Results section
    var results = data.results;
    document.querySelector('[data-results-title]').textContent = results.title;
    document.querySelector('[data-results-lead]').textContent = results.lead;
    document.querySelector('[data-results-cards]').innerHTML = results.cards.map(function(c) {
      return '<div class="stat-tile mono"><div class="stat-value">' + c.value + '</div><div class="stat-label">' + c.label + '</div></div>';
    }).join('');
    function chartCardHtml(chart, extraClass) {
      return '<div class="chart-title">' + chart.title + '</div>' +
        '<div class="chart-subtitle">' + chart.subtitle + '</div>' +
        '<div class="chart-container' + (extraClass ? ' ' + extraClass : '') + '"><canvas role="img" aria-label="' + chart.subtitle + '"></canvas></div>' +
        '<details><summary>View the numbers as a table</summary><table><thead><tr><th>Label</th><th>Value</th></tr></thead><tbody>' +
        chart.labels.map(function(l, i) {
          return '<tr><td>' + l + '</td><td>' + (chart.values[i] * 100).toFixed(1) + '%</td></tr>';
        }).join('') +
        '</tbody></table></details>';
    }
    document.querySelector('[data-chartA]').innerHTML = chartCardHtml(results.chartA, '');
    document.querySelector('[data-chartB]').innerHTML = chartCardHtml(results.chartB, 'chart-wrapper');
    if (typeof window.initCharts === 'function') {
      window.initCharts(results);
    }
    document.querySelector('[data-takeaway]').innerHTML = '<span class="takeaway-lead">Limitation</span><p>' + results.takeaway + '</p>';
    document.querySelector('[data-publication]').innerHTML = '<div class="pub-eyebrow">Publication</div><div class="pub-venue">' + results.publication.title + '</div><div class="pub-venue mono">' + results.publication.venue + '</div><div class="pub-date">' + results.publication.date + '</div><p>' + results.publication.summary + '</p><a href="' + results.publication.link.url + '" target="_blank" class="pub-link">' + results.publication.link.label + '</a>';

    // Skills section
    var skills = data.skills;
    var skillsHtml = skills.groups.map(function(g) {
      return '<div class="card skill-group"><div class="group-name">' + g.name + '</div><div class="items">' +
        g.items.map(function(i) { return '<span class="chip">' + i + '</span>'; }).join(' ') +
        '</div></div>';
    }).join('');
    document.querySelector('[data-skills]').innerHTML = skillsHtml;
    document.querySelector('[data-skills-note]').textContent = skills.note;
    document.querySelector('[data-learning]').innerHTML = skills.learning.map(function(l) {
      return '<span class="chip learning-chips">' + l + '</span>';
    }).join('');
    document.querySelector('[data-learning-note]').textContent = skills.learningNote;

    // Experience section
    var exp = data.experience;
    document.querySelector('[data-exp-work]').innerHTML = exp.work.map(function(e) {
      var bulletsHtml = e.bullets ? '<ul class="exp-bullets">' + e.bullets.map(function(b) { return '<li>' + b + '</li>'; }).join('') + '</ul>' : '';
      var noteHtml = e.note ? '<div class="exp-note">' + e.note + '</div>' : '';
      return '<article class="exp-entry">' +
        '<div class="title">' + e.title + '</div>' +
        '<div class="org">' + e.org + '</div>' +
        '<div class="period mono">' + e.period + '</div>' +
        noteHtml +
        bulletsHtml +
        '</article>';
    }).join('');
    document.querySelector('[data-education]').innerHTML = exp.education.map(function(e) {
      var noteHtml = e.note ? '<div class="exp-note">' + e.note + '</div>' : '';
      return '<article class="exp-entry">' +
        '<div class="title">' + e.title + '</div>' +
        '<div class="org">' + e.org + '</div>' +
        '<div class="period mono">' + e.period + '</div>' +
        noteHtml +
        '</article>';
    }).join('');
    document.querySelector('[data-awards]').innerHTML = '<div class="awards-section"><ul class="awards-list">' +
    exp.awards.map(function(a) {
      return '<li>' +
        '<div class="award-title">' + a.title + '</div>' +
        '<div class="award-org">' + a.org + '</div>' +
        '<div class="award-period mono">' + a.period + '</div>' +
        '</li>';
    }).join('') +
    '</ul></div>';

    // Contact section
    document.querySelector('[data-contact-text]').textContent = profile.status + '. If you think I would fit, send me an email or reach out on LinkedIn.';
    document.querySelector('[data-public-repos]').textContent = '';

    // Footer
    document.querySelector('[data-last-updated]').textContent = profile.lastUpdated;

    // Set document title and meta
    document.title = profile.name + ' | ' + profile.role;
    document.querySelector('meta[name="description"]').setAttribute('content', profile.role + ' at ' + profile.university + ': machine learning projects, research results, publication and contact.');
  }

  // Setup IntersectionObserver for section highlighting and reveal animations
  function setupObservers() {
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          // Highlight nav link
          var id = entry.target.id;
          document.querySelectorAll('header nav a').forEach(function(link) {
            if (link.getAttribute('href') === '#' + id) {
              link.setAttribute('aria-current', 'page');
            } else {
              link.removeAttribute('aria-current');
            }
          });
          // Reveal animation
          entry.target.classList.add('in-view');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('main > section').forEach(function(section) {
      observer.observe(section);
    });
  }

  // Fetch GitHub public repos
  function fetchGitHubRepos() {
    var controller = new AbortController();
    var timeout = setTimeout(function() {
      controller.abort();
    }, 5000);

    fetch('https://api.github.com/users/safwannxyz', { signal: controller.signal })
      .then(function(response) {
        clearTimeout(timeout);
        if (response.ok) {
          return response.json();
        }
        throw new Error('API error');
      })
      .then(function(data) {
        var count = data.public_repos;
        document.querySelector('[data-public-repos]').textContent = 'Public repositories on GitHub: ' + count;
      })
      .catch(function() {
        // Fetch failed, show link instead
        document.querySelector('[data-public-repos]').innerHTML = '<a href="https://github.com/safwannxyz" target="_blank" rel="noopener">GitHub profile</a>';
      });
  }

  // Theme toggle handler
  document.querySelector('.theme-toggle').addEventListener('click', function() {
    var current = document.documentElement.dataset.theme;
    var next = current === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    this.dataset.theme = next;
    this.setAttribute('aria-label', next === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
    localStorage.setItem('theme', next);
    document.querySelector('meta[name="theme-color"]').setAttribute('content', next === 'light' ? '#f6f7f9' : '#0a1016');
    // Trigger theme-changed event for charts to update
    document.dispatchEvent(new Event('theme-changed'));
  });

  // Filter projects by category (delegated so chips rendered later still work)
  var filtersEl = document.querySelector('[data-filters]');
  if (filtersEl) {
    filtersEl.addEventListener('click', function(event) {
      var chip = event.target.closest('.chip');
      if (!chip) return;
      var category = chip.dataset.cat;
      filtersEl.querySelectorAll('.chip').forEach(function(c) {
        c.setAttribute('aria-pressed', c === chip ? 'true' : 'false');
      });
      document.querySelectorAll('[data-projects] .project-card').forEach(function(card) {
        var show = category === 'all' || card.dataset.category === category;
        card.style.display = show ? '' : 'none';
      });
    });
  }

  // Wait for data before rendering
  setTimeout(waitUntilDataReady, 100);

})();
