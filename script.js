'use strict';

// ---------------------------------------------------------------------------
// ORVIONAR -- script.js
// Production-quality vanilla JavaScript. No frameworks. No libraries.
// Features: Active navigation, Theme toggle, Mobile menu, Scroll reveal,
// Dynamic Category Tabs, Workable Real-time Program Search, Contact form validation
// ---------------------------------------------------------------------------

(function () {

  // -------------------------------------------------------------------------
  // Program dataset
  // -------------------------------------------------------------------------
  var programData = {
    developer: [
      {
        category: 'developer',
        icon: '&#128187;',
        title: 'Full Stack Web Development',
        desc: 'Build modern end-to-end web applications and develop industry-ready frontend and backend skills.',
        skills: ['HTML', 'CSS', 'JavaScript', 'Backend', 'Database'],
        level: 'Beginner &#8594; Advanced'
      },
      {
        category: 'developer',
        icon: '&#128241;',
        title: 'Application Development',
        desc: 'Learn to design and build powerful applications across modern platforms.',
        skills: ['Java', 'Kotlin', 'Flutter', 'APIs'],
        level: 'Beginner &#8594; Advanced'
      },
      {
        category: 'developer',
        icon: '&#129489;',
        title: 'Data Structures &amp; Algorithms',
        desc: 'Strengthen problem-solving skills and prepare for technical interviews.',
        skills: ['Arrays', 'Linked Lists', 'Stacks', 'Trees', 'Graphs'],
        level: 'Intermediate &#8594; Advanced'
      },
      {
        category: 'developer',
        icon: '&#128013;',
        title: 'Python Programming',
        desc: 'Learn Python from fundamentals to practical development and automation.',
        skills: ['Python', 'OOP', 'Automation', 'Projects'],
        level: 'Beginner &#8594; Advanced'
      },
      {
        category: 'developer',
        icon: '&#9881;',
        title: 'DevOps',
        desc: 'Learn deployment pipelines, containerization and cloud infrastructure management.',
        skills: ['Linux', 'Docker', 'Git', 'CI/CD'],
        level: 'Intermediate &#8594; Advanced'
      },
      {
        category: 'developer',
        icon: '&#128196;',
        title: 'Embedded Systems',
        desc: 'Develop programming and design skills for embedded hardware and systems.',
        skills: ['C', 'Microcontrollers', 'RTOS', 'Hardware'],
        level: 'Beginner &#8594; Advanced'
      }
    ],
    aiml: [
      {
        category: 'aiml',
        icon: '&#129302;',
        title: 'Artificial Intelligence &amp; Machine Learning',
        desc: 'Build intelligent systems using machine learning algorithms and AI frameworks.',
        skills: ['Python', 'ML', 'Neural Networks', 'TensorFlow'],
        level: 'Intermediate &#8594; Advanced'
      },
      {
        category: 'aiml',
        icon: '&#128202;',
        title: 'Deep Learning',
        desc: 'Study advanced neural network architectures for vision, language and pattern recognition.',
        skills: ['CNNs', 'RNNs', 'Transformers', 'Keras'],
        level: 'Advanced'
      },
      {
        category: 'aiml',
        icon: '&#128227;',
        title: 'Generative AI',
        desc: 'Explore large language models, generative systems and AI application development.',
        skills: ['LLMs', 'Prompting', 'APIs', 'RAG'],
        level: 'Intermediate &#8594; Advanced'
      }
    ],
    data: [
      {
        category: 'data',
        icon: '&#128202;',
        title: 'Data Science',
        desc: 'Analyze and interpret complex data to extract meaningful insights and build predictive models.',
        skills: ['Python', 'Pandas', 'NumPy', 'ML', 'Statistics'],
        level: 'Beginner &#8594; Advanced'
      },
      {
        category: 'data',
        icon: '&#128200;',
        title: 'Data Analytics',
        desc: 'Turn raw data into actionable business intelligence using analytical tools and techniques.',
        skills: ['SQL', 'Excel', 'Tableau', 'Power BI'],
        level: 'Beginner &#8594; Intermediate'
      },
      {
        category: 'data',
        icon: '&#128203;',
        title: 'Python with Power BI',
        desc: 'Combine Python data processing with Power BI dashboards for end-to-end data reporting.',
        skills: ['Python', 'Power BI', 'DAX', 'Data Viz'],
        level: 'Beginner &#8594; Intermediate'
      }
    ],
    cloud: [
      {
        category: 'cloud',
        icon: '&#9729;',
        title: 'Cloud Computing',
        desc: 'Learn cloud architecture, deployment and management across major cloud platforms.',
        skills: ['AWS', 'Azure', 'GCP', 'Networking'],
        level: 'Beginner &#8594; Advanced'
      },
      {
        category: 'cloud',
        icon: '&#9881;',
        title: 'DevOps &amp; Infrastructure',
        desc: 'Automate infrastructure and streamline deployment pipelines using modern DevOps practices.',
        skills: ['Docker', 'Kubernetes', 'Terraform', 'CI/CD'],
        level: 'Intermediate &#8594; Advanced'
      }
    ],
    cyber: [
      {
        category: 'cyber',
        icon: '&#128737;',
        title: 'Cyber Security',
        desc: 'Learn to identify vulnerabilities, defend systems and practice ethical hacking techniques.',
        skills: ['Networking', 'Linux', 'Kali', 'Penetration Testing'],
        level: 'Beginner &#8594; Advanced'
      },
      {
        category: 'cyber',
        icon: '&#128272;',
        title: 'Network Security',
        desc: 'Secure networks, manage firewalls and protect digital infrastructure from threats.',
        skills: ['Firewalls', 'VPNs', 'IDS/IPS', 'Protocols'],
        level: 'Intermediate &#8594; Advanced'
      }
    ],
    design: [
      {
        category: 'design',
        icon: '&#127912;',
        title: 'UI/UX Design',
        desc: 'Design user-centered interfaces and experiences using modern design tools and principles.',
        skills: ['Figma', 'Wireframing', 'Prototyping', 'Design Systems'],
        level: 'Beginner &#8594; Advanced'
      }
    ],
    business: [
      {
        category: 'business',
        icon: '&#128188;',
        title: 'Business Analysis',
        desc: 'Bridge technology and business by gathering requirements and developing solution strategies.',
        skills: ['Requirements', 'Agile', 'UML', 'Process Mapping'],
        level: 'Beginner &#8594; Advanced'
      },
      {
        category: 'business',
        icon: '&#128204;',
        title: 'Digital Marketing',
        desc: 'Master SEO, content strategy, social media and performance marketing fundamentals.',
        skills: ['SEO', 'SEM', 'Analytics', 'Content'],
        level: 'Beginner &#8594; Intermediate'
      },
      {
        category: 'business',
        icon: '&#128101;',
        title: 'Human Resource Management',
        desc: 'Understand HR processes, talent management and organizational behavior fundamentals.',
        skills: ['Recruitment', 'L&amp;D', 'HR Systems', 'Culture'],
        level: 'Beginner &#8594; Intermediate'
      },
      {
        category: 'business',
        icon: '&#128176;',
        title: 'Finance &amp; Tally',
        desc: 'Learn financial accounting principles and Tally software for business finance management.',
        skills: ['Accounting', 'Tally', 'GST', 'Financial Statements'],
        level: 'Beginner &#8594; Intermediate'
      }
    ]
  };

  // State
  var currentActiveTab = 'developer';

  // -------------------------------------------------------------------------
  // Helper: build a single program card HTML string
  // -------------------------------------------------------------------------
  function buildCardHTML(p, highlightQuery) {
    var query = (highlightQuery || '').trim().toLowerCase();

    var skillsHTML = p.skills.map(function (s) {
      var isMatched = query && s.toLowerCase().indexOf(query) !== -1;
      var cls = 'pc-skill' + (isMatched ? ' highlight' : '');
      return '<span class="' + cls + '">' + s + '</span>';
    }).join('');

    return (
      '<div class="program-card reveal visible" data-program-title="' + p.title + '">' +
        '<div class="pc-icon">' + p.icon + '</div>' +
        '<h3 class="pc-title">' + p.title + '</h3>' +
        '<p class="pc-desc">' + p.desc + '</p>' +
        '<div class="pc-skills">' + skillsHTML + '</div>' +
        '<span class="pc-level">' + p.level + '</span>' +
        '<div class="pc-btn" role="button" tabindex="0">EXPLORE PROGRAM <span>&#8594;</span></div>' +
      '</div>'
    );
  }

  // -------------------------------------------------------------------------
  // Helper: attach click handlers to Explore Program buttons
  // -------------------------------------------------------------------------
  function bindExploreButtons() {
    var cards = document.querySelectorAll('.program-card');
    cards.forEach(function (card) {
      var btn = card.querySelector('.pc-btn');
      var title = card.getAttribute('data-program-title') || 'Program';
      if (!btn) { return; }

      function handleExplore() {
        var contactSec = document.getElementById('contact');
        var msgBox = document.getElementById('message');
        if (msgBox) {
          msgBox.value = 'Hello Orvionar team,\n\nI am interested in learning more about the ' + title + ' program. Please provide details regarding syllabus, cohorts, and schedules.';
        }
        if (contactSec) {
          contactSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
          var nameInput = document.getElementById('name');
          if (nameInput) {
            setTimeout(function () { nameInput.focus(); }, 600);
          }
        }
      }

      btn.addEventListener('click', handleExplore);
      btn.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleExplore();
        }
      });
    });
  }

  // -------------------------------------------------------------------------
  // renderPrograms(tab, searchQuery)
  // -------------------------------------------------------------------------
  function renderPrograms(tab, searchQuery) {
    var grid = document.getElementById('programsGrid');
    var statsEl = document.getElementById('searchStats');
    if (!grid) { return; }

    var query = (searchQuery || '').trim().toLowerCase();
    var programsToDisplay = [];

    if (query) {
      // Search across all domains
      var allPrograms = [];
      Object.keys(programData).forEach(function (cat) {
        allPrograms = allPrograms.concat(programData[cat]);
      });

      // Filter programs
      programsToDisplay = allPrograms.filter(function (p) {
        var titleMatch = p.title.toLowerCase().indexOf(query) !== -1;
        var descMatch = p.desc.toLowerCase().indexOf(query) !== -1;
        var skillsMatch = p.skills.some(function (s) {
          return s.toLowerCase().indexOf(query) !== -1;
        });
        return titleMatch || descMatch || skillsMatch;
      });

      // Update search stats badge
      if (statsEl) {
        statsEl.style.display = 'block';
        if (programsToDisplay.length > 0) {
          statsEl.innerHTML = 'Found ' + programsToDisplay.length + ' program' + (programsToDisplay.length === 1 ? '' : 's') + ' matching "<strong>' + searchQuery + '</strong>"';
        } else {
          statsEl.innerHTML = 'No matching programs for "<strong>' + searchQuery + '</strong>"';
        }
      }
    } else {
      // Normal category display
      programsToDisplay = programData[tab] || [];
      if (statsEl) {
        statsEl.style.display = 'none';
        statsEl.innerHTML = '';
      }
    }

    // Smooth transition
    grid.style.opacity = '0';
    grid.style.transform = 'translateY(6px)';
    grid.style.transition = 'opacity 0.2s ease, transform 0.2s ease';

    setTimeout(function () {
      if (programsToDisplay.length === 0) {
        grid.innerHTML = (
          '<div class="no-results-card">' +
            '<span class="no-res-icon">&#128269;</span>' +
            '<h3>No programs found</h3>' +
            '<p>We couldn\'t find any programs matching "<strong>' + searchQuery + '</strong>". Try searching for "Python", "Web", "AI", "Cloud", or explore our categories.</p>' +
            '<button type="button" class="btn-outline btn-sm" id="resetSearchBtn">Clear Search &amp; Browse All</button>' +
          '</div>'
        );

        var resetBtn = document.getElementById('resetSearchBtn');
        if (resetBtn) {
          resetBtn.addEventListener('click', function () {
            var searchInput = document.getElementById('programSearch');
            var clearBtn = document.getElementById('searchClear');
            if (searchInput) { searchInput.value = ''; }
            if (clearBtn) { clearBtn.style.display = 'none'; }
            renderPrograms(currentActiveTab, '');
          });
        }
      } else {
        grid.innerHTML = programsToDisplay.map(function (p) {
          return buildCardHTML(p, query);
        }).join('');
        bindExploreButtons();
      }

      requestAnimationFrame(function () {
        grid.style.opacity = '1';
        grid.style.transform = 'none';
      });
    }, 200);
  }

  // -------------------------------------------------------------------------
  // initProgramSearch()
  // -------------------------------------------------------------------------
  function initProgramSearch() {
    var searchInput = document.getElementById('programSearch');
    var clearBtn = document.getElementById('searchClear');
    if (!searchInput) { return; }

    searchInput.addEventListener('input', function () {
      var query = searchInput.value.trim();
      if (clearBtn) {
        clearBtn.style.display = query.length > 0 ? 'inline-block' : 'none';
      }
      renderPrograms(currentActiveTab, query);
    });

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        searchInput.value = '';
        clearBtn.style.display = 'none';
        searchInput.focus();
        renderPrograms(currentActiveTab, '');
      });
    }
  }

  // -------------------------------------------------------------------------
  // initProgramTabs()
  // -------------------------------------------------------------------------
  function initProgramTabs() {
    var tabs = document.querySelectorAll('.tab-btn');
    var searchInput = document.getElementById('programSearch');
    var clearBtn = document.getElementById('searchClear');
    if (!tabs.length) { return; }

    // Render initial category
    renderPrograms('developer', '');

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (t) {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');

        currentActiveTab = tab.dataset.tab;

        // Clear search input on tab change for clean category browsing
        if (searchInput && searchInput.value) {
          searchInput.value = '';
          if (clearBtn) { clearBtn.style.display = 'none'; }
        }

        renderPrograms(currentActiveTab, '');
      });
    });
  }

  // -------------------------------------------------------------------------
  // 1. initNavigation()
  // -------------------------------------------------------------------------
  function initNavigation() {
    var navbar   = document.getElementById('navbar');
    var navLinks = document.querySelectorAll('.nav-link');
    var sections = document.querySelectorAll('section[id]');

    if (navbar) {
      window.addEventListener('scroll', function () {
        if (window.scrollY > 60) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
      }, { passive: true });
    }

    navLinks.forEach(function (link) {
      link.addEventListener('click', function (e) {
        var href = link.getAttribute('href');
        if (!href || href.charAt(0) !== '#') { return; }
        e.preventDefault();

        var target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        closeMobileMenu();
      });
    });

    if (!sections.length || !navLinks.length) { return; }

    var linkMap = {};
    navLinks.forEach(function (link) {
      var href = link.getAttribute('href');
      if (href && href.charAt(0) === '#') {
        linkMap[href.slice(1)] = link;
      }
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.id;
          navLinks.forEach(function (l) { l.classList.remove('active'); });
          if (linkMap[id]) {
            linkMap[id].classList.add('active');
          }
        }
      });
    }, {
      root: null,
      rootMargin: '-40% 0px -55% 0px',
      threshold: 0
    });

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  // -------------------------------------------------------------------------
  // 2. initMobileMenu()
  // -------------------------------------------------------------------------
  function closeMobileMenu() {
    var hamburger = document.querySelector('.hamburger');
    var navLinksEl = document.getElementById('navLinks');

    if (hamburger) {
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
    if (navLinksEl) {
      navLinksEl.classList.remove('open');
    }
  }

  function initMobileMenu() {
    var hamburger  = document.querySelector('.hamburger');
    var navLinksEl = document.getElementById('navLinks');
    var navLinks   = document.querySelectorAll('.nav-link');

    if (!hamburger || !navLinksEl) { return; }

    hamburger.addEventListener('click', function () {
      var isOpen = hamburger.classList.toggle('open');
      navLinksEl.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    navLinks.forEach(function (link) {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('click', function (e) {
      if (
        navLinksEl.classList.contains('open') &&
        !navLinksEl.contains(e.target) &&
        !hamburger.contains(e.target)
      ) {
        closeMobileMenu();
      }
    });
  }

  // -------------------------------------------------------------------------
  // 3. initTheme()
  // -------------------------------------------------------------------------
  function initTheme() {
    var btn = document.getElementById('themeToggle');
    var root = document.documentElement;
    var STORAGE_KEY = 'orv-theme';

    function applyTheme(theme) {
      root.dataset.theme = theme;
      if (btn) {
        btn.innerHTML = theme === 'dark' ? '&#9790;' : '&#9728;';
      }
      localStorage.setItem(STORAGE_KEY, theme);
    }

    var saved = localStorage.getItem(STORAGE_KEY);
    var initial = saved || root.dataset.theme || 'dark';
    applyTheme(initial);

    if (!btn) { return; }

    btn.addEventListener('click', function () {
      var current = root.dataset.theme === 'dark' ? 'dark' : 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  // -------------------------------------------------------------------------
  // 4. initScrollReveal()
  // -------------------------------------------------------------------------
  function initScrollReveal() {
    var elements = document.querySelectorAll('.reveal');
    if (!elements.length) { return; }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.1
    });

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  // -------------------------------------------------------------------------
  // 6. initContactForm()
  // -------------------------------------------------------------------------
  function initContactForm() {
    var form = document.getElementById('contactForm');
    var msg  = document.getElementById('formMsg');
    if (!form || !msg) { return; }

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      msg.className = 'form-msg';
      msg.textContent = '';
      form.querySelectorAll('.error').forEach(function (el) {
        el.classList.remove('error');
      });

      var nameEl    = form.querySelector('#name');
      var emailEl   = form.querySelector('#email');
      var messageEl = form.querySelector('#message');

      var valid = true;

      if (!nameEl || !nameEl.value.trim()) {
        if (nameEl) { nameEl.classList.add('error'); }
        valid = false;
      }
      if (!emailEl || !emailEl.value.trim() || emailEl.value.indexOf('@') === -1) {
        if (emailEl) { emailEl.classList.add('error'); }
        valid = false;
      }
      if (!messageEl || !messageEl.value.trim()) {
        if (messageEl) { messageEl.classList.add('error'); }
        valid = false;
      }

      if (!valid) {
        msg.className = 'form-msg error';
        msg.textContent = 'Please fill in all required fields correctly.';
        return;
      }

      msg.className = 'form-msg success';
      msg.textContent = 'Thank you for your message! We will get back to you soon.';
      form.reset();
    });
  }

  // -------------------------------------------------------------------------
  // 7. initBackToTop()
  // -------------------------------------------------------------------------
  function initBackToTop() {
    var btn = document.getElementById('backToTop');
    if (!btn) { return; }

    window.addEventListener('scroll', function () {
      btn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // -------------------------------------------------------------------------
  // Bootstrap on DOMContentLoaded
  // -------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', function () {
    initNavigation();
    initMobileMenu();
    initTheme();
    initScrollReveal();
    initProgramTabs();
    initProgramSearch();
    initContactForm();
    initBackToTop();
  });

}());