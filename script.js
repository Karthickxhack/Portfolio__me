/* =============================================
   KARTHICK M — PORTFOLIO JAVASCRIPT
   Modular, clean, no duplicates
   ============================================= */

(function () {
  'use strict';

  /* ===================== DOM READY ===================== */
  document.addEventListener('DOMContentLoaded', init);

  function init() {
    initThemeToggle();
    initMobileNav();
    initTypewriter();
    initScrollReveal();
    initSkillsFilter();
    initProjectModal();
    initActiveNav();
    initHeaderScroll();
    initBackToTop();
    initContactForm();
    initChatbot();
    initSmoothScroll();
    initTiltCards();
  }


  /* ===================== FIREBASE ===================== */
  let firebaseDb = null;

  function getFirebaseDb() {
    if (firebaseDb) return firebaseDb;
    const firebaseConfig = {
      apiKey: "AIzaSyBhGnGXpndp8wIGFeietiFDkpt9Sg7q3tc",
      authDomain: "portfolio-ca217.firebaseapp.com",
      projectId: "portfolio-ca217",
      storageBucket: "portfolio-ca217.firebasestorage.app",
      messagingSenderId: "767396415943",
      appId: "1:767396415943:web:31caac55bb60fb931531e2"
    };
    try {
      if (typeof firebase === 'undefined') return null;
      if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
      firebaseDb = firebase.firestore();
      return firebaseDb;
    } catch (error) {
      return null;
    }
  }

  /* ===================== 1. THEME TOGGLE ===================== */
  function initThemeToggle() {
    const toggle = document.getElementById('theme-toggle');
    const icon = document.getElementById('theme-icon');
    const body = document.body;
    if (!toggle || !icon) return;

    // Load saved theme (dark mode shows sun icon; light mode shows moon icon)
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme === 'light') {
      body.classList.remove('dark-mode');
      body.classList.add('light-mode');
      icon.classList.remove('fa-sun');
      icon.classList.add('fa-moon');
    } else {
      icon.classList.remove('fa-moon');
      icon.classList.add('fa-sun');
    }

    toggle.addEventListener('click', () => {
      const isLight = body.classList.contains('light-mode');

      body.classList.toggle('dark-mode', isLight);
      body.classList.toggle('light-mode', !isLight);

      icon.classList.toggle('fa-sun', isLight);
      icon.classList.toggle('fa-moon', !isLight);

      localStorage.setItem('portfolio-theme', isLight ? 'dark' : 'light');
    });
  }

  /* ===================== 2. MOBILE NAV ===================== */
  function initMobileNav() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    if (!hamburger || !navLinks) return;

    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('open');
    });

    // Close on link click
    navLinks.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
      }
    });
  }

  /* ===================== 3. TYPEWRITER EFFECT ===================== */
  function initTypewriter() {
    const el = document.getElementById('typewriter');
    if (!el) return;

    const roles = [
      'Network Engineer | Network Security',
      'Junior Cloud Engineer | AWS Cloud',
      'AWS Cloud & IAM Security Engineer',
      'AI Cloud & Network Security Engineer',
      'AI Cloud Security Engineer | IAM Security',
      'Cybersecurity Analyst | Ethical Hacking',
      'Junior Penetration Tester | Offensive Security',
      'SOC Analyst | Defensive Security',
      'AI Cyber Security Engineer',
      'AI CloudIAMSec & Network Cyber Security Engineer'
    ];

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = roles[0];
      return;
    }

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typeSpeed = 80;
    const deleteSpeed = 40;
    const pauseTime = 2000;

    function type() {
      const currentRole = roles[roleIndex];

      if (isDeleting) {
        el.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
      } else {
        el.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
      }

      let delay = isDeleting ? deleteSpeed : typeSpeed;

      if (!isDeleting && charIndex === currentRole.length) {
        delay = pauseTime;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 300;
      }

      setTimeout(type, delay);
    }

    type();
  }

  /* ===================== 4. SCROLL REVEAL ===================== */
  function initScrollReveal() {
    const items = document.querySelectorAll('.reveal-item');
    if (!items.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          // Staggered delay
          setTimeout(() => {
            entry.target.classList.add('revealed');
          }, index * 80);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

    items.forEach(item => observer.observe(item));
  }

  /* ===================== 6. SKILLS FILTER ===================== */
  function initSkillsFilter() {
    const filterBar = document.getElementById('skills-filter');
    const cards = Array.from(document.querySelectorAll('.skill-category[data-category]'));
    if (!filterBar || !cards.length) return;

    const buttons = Array.from(filterBar.querySelectorAll('.filter-btn[data-filter]'));

    // Hide filter tabs whose category has no active cards in the DOM
    buttons.forEach((btn) => {
      const cat = btn.dataset.filter;
      if (cat === 'all') return;
      const hasMatch = cards.some((card) => (card.dataset.category || '').split(/\s+/).includes(cat));
      if (!hasMatch) btn.hidden = true;
    });

    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn[data-filter]');
      if (!btn || btn.hidden) return;
      const filter = btn.dataset.filter;

      buttons.forEach((b) => b.classList.toggle('active', b === btn));
      cards.forEach((card) => {
        const categories = (card.dataset.category || '').split(/\s+/);
        const match = filter === 'all' || categories.includes(filter);
        card.hidden = !match;
        if (match) card.classList.add('revealed');
      });
    });
  }

  /* ===================== 7. PROJECT DETAIL MODAL ===================== */
  function initProjectModal() {
    const modal = document.getElementById('project-modal');
    if (!modal) return;

    const closeBtn = document.getElementById('project-modal-close');
    const titleEl = document.getElementById('modal-project-title');
    const categoryEl = document.getElementById('modal-project-category');
    const iconEl = document.getElementById('modal-project-icon');
    const overviewEl = document.getElementById('modal-project-overview');
    const problemEl = document.getElementById('modal-project-problem');
    const solutionEl = document.getElementById('modal-project-solution');
    const archEl = document.getElementById('modal-project-architecture');
    const workflowEl = document.getElementById('modal-project-workflow');
    const techEl = document.getElementById('modal-project-tech');
    const featuresEl = document.getElementById('modal-project-features');
    const implEl = document.getElementById('modal-project-implementation');
    const outputEl = document.getElementById('modal-project-output');
    const shotsSection = document.getElementById('modal-project-screenshots-section');
    const shotsEl = document.getElementById('modal-project-screenshots');
    const repoBtn = document.getElementById('modal-project-repo');
    const demoBtn = document.getElementById('modal-project-demo');
    const linksNote = document.getElementById('modal-project-links-note');

    const projectsData = {
      'network-analyzer': {
        title: 'Network Analyzer',
        category: 'Security Tool · Packet & Traffic Analysis',
        iconClass: 'fas fa-shield-alt',
        overview: 'A Python and Scapy-based packet capture and traffic analysis utility designed for security monitoring, protocol inspection, and identifying anomalous host activity.',
        problem: 'Raw network interfaces generate high volumes of traffic where suspicious connections, unencrypted DNS/HTTP activity, and unusual talkers are hard to spot manually.',
        solution: 'Automate packet sniffing and protocol categorization in Python so traffic flows, top talkers, and potential anomalies can be inspected cleanly.',
        architecture: 'CLI capture engine using Scapy packet sniffing -> protocol/IP parser -> structured traffic summary & alert view.',
        workflow: [
          'Select target network interface and capture filter scope.',
          'Sniff live frames and decode Ethernet, IP, TCP, UDP, ICMP, and DNS headers via Scapy.',
          'Aggregate packet counts, bandwidth/flow patterns, and top talking endpoints.',
          'Flag suspicious patterns such as port-sweep bursts or unexpected port usage.'
        ],
        technologies: ['Python', 'Scapy', 'TCP/IP', 'Packet Capture', 'Wireshark Concepts'],
        features: [
          'Live packet sniffing and protocol breakdown (TCP, UDP, ICMP, DNS).',
          'Top-talker and source/destination IP flow aggregation.',
          'Modular Python design suitable for home-lab security monitoring.'
        ],
        implementation: 'Built in Python using Scapy packet dissection callbacks to inspect L3/L4 headers and summarize active flows for home-lab traffic verification.',
        output: 'Produces structured protocol and flow summaries in local lab exercises (concept dashboard visual shown above; dedicated public GitHub repo URL pending user link).',
        screenshots: [
          { src: 'network_analyzer.png', alt: 'Network Analyzer traffic monitoring concept', caption: 'Network Traffic Analysis concept visual (network_analyzer.png)' }
        ],
        repoUrl: '',
        demoUrl: '',
        linksNote: 'Dedicated repository and live demo URLs are not yet published; visit github.com/Karthickxhack for Karthick\'s GitHub profile.'
      },
      'vuln-scanner': {
        title: 'Vulnerability Scanner',
        category: 'Security Tool · Automated Enumeration',
        iconClass: 'fas fa-bug',
        overview: 'An automated vulnerability scanning and reporting utility built with Python and Nmap to enumerate open ports, detect running services, and highlight security exposure.',
        problem: 'Manual port scanning and service verification across lab targets is time-consuming and prone to missed services or inconsistent reporting.',
        solution: 'Orchestrate Nmap scanning workflows from Python to parse open ports, service versions, and potential exposure into a unified summary.',
        architecture: 'Target input & validation -> Python Nmap orchestration -> XML/structured result parser -> severity-grouped scan report.',
        workflow: [
          'Validate authorized target IP/subnet range inside the home lab.',
          'Execute Nmap TCP/service/version detection scans via Python.',
          'Parse discovered open ports, banners, and NSE findings.',
          'Summarize risk indicators and export structured scan output.'
        ],
        technologies: ['Python', 'Nmap', 'Service Enumeration', 'NSE Scripts', 'Security Automation'],
        features: [
          'Automated host discovery and port/service version enumeration.',
          'Structured parsing of Nmap scan results for repeatable lab audits.',
          'Risk-oriented summary highlighting exposed services and next verification steps.'
        ],
        implementation: 'Python automation wrapper around Nmap designed for authorized home-lab reconnaissance and vulnerability assessment practice.',
        output: 'Outputs host port/service findings and prioritized exposure summaries in lab testing (concept visual shown above; dedicated public GitHub repo URL pending user link).',
        screenshots: [
          { src: 'vuln_scanner.png', alt: 'Vulnerability Scanner concept interface', caption: 'Vulnerability Scanner concept visual (vuln_scanner.png)' }
        ],
        repoUrl: '',
        demoUrl: '',
        linksNote: 'Dedicated repository and live demo URLs are not yet published; visit github.com/Karthickxhack for Karthick\'s GitHub profile.'
      },
      'cyber-portfolio': {
        title: '3D AI Cloud & Cybersecurity Portfolio',
        category: 'Web Architecture · 3D & Cloud Integration',
        iconClass: 'fas fa-cube',
        overview: 'Personal cybersecurity portfolio built with vanilla HTML5, CSS3, JavaScript, Three.js WebGL 3D geometry, and Firebase Firestore.',
        problem: 'Static portfolios often lack interactive 3D presentation, responsive security-focused design, and structured contact persistence.',
        solution: 'Combine a zero-framework Three.js + Canvas 2D frontend with Firebase Firestore storage and a mailto fallback.',
        architecture: 'Static Frontend (HTML5/CSS3/JS + Three.js) -> Cloud Firestore (messages & optional chat logs) + mailto fallback.',
        workflow: [
          'Render responsive 3D hero frame, matrix canvas, and Three.js education model with reduced-motion support.',
          'Provide interactive filtering for skills and detailed modal case studies for security projects.',
          'Validate contact submissions client-side and enforce schema rules in Firestore with mailto fallback.'
        ],
        technologies: ['HTML5', 'CSS3', 'JavaScript', 'Three.js', 'Firebase Firestore'],
        features: [
          'Interactive Three.js 3D geometric model and 3D glassmorphism cards.',
          'Dark/light theme persistence, skills filter, and accessible project modal.',
          'Validated Firebase contact form with duplicate-submission guard and email fallback.',
          'Interactive portfolio chatbot with session history, voice input, and TTS.'
        ],
        implementation: 'Modular vanilla JavaScript architecture using IntersectionObserver, Canvas 2D, WebGL via Three.js, and Firebase Firestore Compat SDK.',
        output: 'Static HTML-based web portfolio ready for GitHub hosting and browser preview.',
        screenshots: [],
        repoUrl: '',
        demoUrl: '',
        linksNote: 'Portfolio source lives in this workspace; public repository URL can be linked once uploaded to github.com/Karthickxhack.'
      }
    };

    let lastFocused = null;

    function isSafeHttpsUrl(url) {
      if (typeof url !== 'string') return false;
      const trimmed = url.trim();
      return /^https:\/\//i.test(trimmed);
    }

    function fillList(ul, items) {
      ul.innerHTML = '';
      items.forEach((text) => {
        const li = document.createElement('li');
        li.textContent = text;
        ul.appendChild(li);
      });
    }

    function openProject(key) {
      const data = projectsData[key];
      if (!data) return;

      lastFocused = document.activeElement;
      titleEl.textContent = data.title;
      categoryEl.textContent = data.category;
      iconEl.innerHTML = '';
      const icon = document.createElement('i');
      icon.className = data.iconClass;
      iconEl.appendChild(icon);

      overviewEl.textContent = data.overview;
      problemEl.textContent = data.problem;
      solutionEl.textContent = data.solution;
      archEl.textContent = data.architecture;
      fillList(workflowEl, data.workflow);

      techEl.innerHTML = '';
      data.technologies.forEach((tech) => {
        const span = document.createElement('span');
        span.textContent = tech;
        techEl.appendChild(span);
      });

      fillList(featuresEl, data.features);
      implEl.textContent = data.implementation;
      outputEl.textContent = data.output;

      shotsEl.innerHTML = '';
      if (data.screenshots && data.screenshots.length) {
        data.screenshots.forEach((shot) => {
          const figure = document.createElement('figure');
          figure.className = 'project-shot-figure';
          const img = document.createElement('img');
          img.src = shot.src;
          img.alt = shot.alt;
          img.loading = 'lazy';
          const cap = document.createElement('figcaption');
          cap.textContent = shot.caption;
          figure.append(img, cap);
          shotsEl.appendChild(figure);
        });
        shotsSection.hidden = false;
      } else {
        shotsSection.hidden = true;
      }

      if (isSafeHttpsUrl(data.repoUrl)) {
        repoBtn.href = data.repoUrl;
        repoBtn.hidden = false;
      } else {
        repoBtn.removeAttribute('href');
        repoBtn.hidden = true;
      }

      if (isSafeHttpsUrl(data.demoUrl)) {
        demoBtn.href = data.demoUrl;
        demoBtn.hidden = false;
      } else {
        demoBtn.removeAttribute('href');
        demoBtn.hidden = true;
      }

      if (!data.repoUrl && !data.demoUrl && data.linksNote) {
        linksNote.textContent = data.linksNote;
        linksNote.hidden = false;
      } else {
        linksNote.hidden = true;
      }

      modal.hidden = false;
      requestAnimationFrame(() => modal.classList.add('active'));
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeProject() {
      modal.classList.remove('active');
      document.body.style.overflow = '';
      setTimeout(() => {
        if (!modal.classList.contains('active')) modal.hidden = true;
      }, 250);
      if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
    }

    document.querySelectorAll('.project-details-btn[data-project]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openProject(btn.dataset.project);
      });
    });

    document.querySelectorAll('.project-3d-card[data-project]').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('a, button')) return;
        openProject(card.dataset.project);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeProject);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProject();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) closeProject();
    });
  }

  /* ===================== 8. ACTIVE NAV HIGHLIGHT ===================== */
  let sectionPulseTimer = null;

  function activateSection(sectionEl, triggerPulse) {
    if (!sectionEl) return;
    const sections = document.querySelectorAll('section[id]');
    sections.forEach((sec) => sec.classList.toggle('section-active', sec === sectionEl));

    const id = sectionEl.getAttribute('id');
    if (id) {
      document.querySelectorAll('.nav-link').forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + id);
      });
    }

    if (triggerPulse && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      sections.forEach((sec) => sec.classList.remove('section-focus-pulse'));
      void sectionEl.offsetWidth;
      sectionEl.classList.add('section-focus-pulse');
      clearTimeout(sectionPulseTimer);
      sectionPulseTimer = setTimeout(() => {
        sectionEl.classList.remove('section-focus-pulse');
      }, 950);
    }
  }

  function initActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!sections.length || !navLinks.length) return;

    // Activate initial section on load
    activateSection(sections[0], false);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          activateSection(entry.target, false);
        }
      });
    }, { threshold: 0, rootMargin: '-45% 0px -50% 0px' });

    sections.forEach((section) => {
      observer.observe(section);
      section.addEventListener('pointerdown', () => {
        if (!section.classList.contains('section-active')) {
          activateSection(section, false);
        }
      });
    });
  }

  /* ===================== 9. HEADER SCROLL EFFECT ===================== */
  function initHeaderScroll() {
    const header = document.getElementById('main-header');
    if (!header) return;

    let ticking = false;

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          header.classList.toggle('scrolled', window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    });
  }

  /* ===================== 10. BACK TO TOP ===================== */
  function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;

    let ticking = false;

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          btn.classList.toggle('visible', window.scrollY > 200);
          ticking = false;
        });
        ticking = true;
      }
    });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ===================== 11. CONTACT FORM ===================== */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const fallback = document.getElementById('form-fallback');
    const mailtoLink = document.getElementById('form-mailto');
    const messageEl = document.getElementById('form-message');
    const countEl = document.getElementById('form-message-count');

    const COOLDOWN_KEY = 'portfolio-contact-last-sent';
    const COOLDOWN_MS = 30000;
    const honeypot = document.getElementById('form-website');

    let isSubmitting = false;
    let lastSubmittedSignature = '';
    let lastSubmittedAt = Number(sessionStorage.getItem(COOLDOWN_KEY) || 0);

    if (messageEl && countEl) {
      const updateCount = () => {
        countEl.textContent = messageEl.value.length + ' / 5000';
      };
      messageEl.addEventListener('input', updateCount);
      updateCount();
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (isSubmitting) return;

      const name = document.getElementById('form-name');
      const email = document.getElementById('form-email');
      const subject = document.getElementById('form-subject');
      const message = document.getElementById('form-message');
      const status = document.getElementById('form-status');
      const submitBtn = document.getElementById('form-submit');

      clearErrors();
      hideFallback();

      // Silent bot trap: abort without hitting Firestore if hidden honeypot is filled
      if (honeypot && honeypot.value.trim() !== '') {
        status.textContent = 'Message sent successfully. Karthick will get back to you soon.';
        status.className = 'form-status success';
        form.reset();
        if (countEl) countEl.textContent = '0 / 5000';
        return;
      }

      let valid = true;
      const nameValue = name.value.trim();
      const emailValue = email.value.trim();
      const subjectValue = subject ? subject.value.trim() : '';
      const messageValue = message.value.trim();

      if (!nameValue) {
        showError('error-name', 'Please enter your name');
        valid = false;
      } else if (nameValue.length < 2) {
        showError('error-name', 'Name must be at least 2 characters');
        valid = false;
      } else if (nameValue.length > 100) {
        showError('error-name', 'Name must be 100 characters or fewer');
        valid = false;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailValue) {
        showError('error-email', 'Please enter your email');
        valid = false;
      } else if (emailValue.length > 200 || !emailRegex.test(emailValue)) {
        showError('error-email', 'Please enter a valid email (max 200 characters)');
        valid = false;
      }

      if (subjectValue.length > 150) {
        showError('error-subject', 'Subject must be 150 characters or fewer');
        valid = false;
      }

      if (!messageValue) {
        showError('error-message', 'Please enter a message');
        valid = false;
      } else if (messageValue.length < 10) {
        showError('error-message', 'Message must be at least 10 characters');
        valid = false;
      } else if (messageValue.length > 5000) {
        showError('error-message', 'Message must be 5000 characters or fewer');
        valid = false;
      }

      if (!valid) return;

      const signature = [nameValue, emailValue, subjectValue, messageValue].join('|');
      const now = Date.now();
      if (lastSubmittedAt && now - lastSubmittedAt < COOLDOWN_MS) {
        const msg = signature === lastSubmittedSignature
          ? 'This message was already submitted. Please wait 30 seconds before sending again.'
          : 'Please wait a few seconds before sending another message.';
        status.textContent = msg;
        status.className = 'form-status error';
        return;
      }

      const db = getFirebaseDb();
      if (!db || typeof firebase === 'undefined') {
        status.textContent = 'Firebase SDK is unavailable right now. You can still send this message by email.';
        status.className = 'form-status error';
        showFallback(nameValue, emailValue, subjectValue, messageValue);
        return;
      }

      isSubmitting = true;
      const originalBtnHtml = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      status.textContent = 'Transmitting your message securely...';
      status.className = 'form-status';

      const payload = {
        name: nameValue,
        email: emailValue,
        subject: subjectValue || 'Portfolio Contact',
        message: messageValue,
        timestamp: firebase.firestore.FieldValue.serverTimestamp(),
        createdAt: new Date().toISOString(),
        read: false,
        source: 'portfolio-contact',
        page: window.location.href.slice(0, 500),
        userAgent: navigator.userAgent.slice(0, 300)
      };

      try {
        await db.collection('messages').add(payload);
        lastSubmittedSignature = signature;
        lastSubmittedAt = Date.now();
        try { sessionStorage.setItem(COOLDOWN_KEY, String(lastSubmittedAt)); } catch (storageErr) {}
        status.textContent = 'Message sent successfully. Karthick will get back to you soon.';
        status.className = 'form-status success';
        form.reset();
        if (countEl) countEl.textContent = '0 / 5000';
        hideFallback();
        setTimeout(() => {
          status.textContent = '';
          status.className = 'form-status';
        }, 7000);
      } catch (err) {
        const code = err && err.code ? String(err.code) : '';
        if (code === 'unavailable') {
          status.textContent = 'Messaging service is temporarily unreachable. Please try again or use the email option below.';
        } else {
          status.textContent = 'Unable to deliver your message online right now. You can send this message by email instead.';
        }
        status.className = 'form-status error';
        showFallback(nameValue, emailValue, subjectValue, messageValue);
      } finally {
        isSubmitting = false;
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
      }
    });

    function showError(id, msg) {
      const el = document.getElementById(id);
      if (el) el.textContent = msg;
    }

    function clearErrors() {
      document.querySelectorAll('.form-error').forEach(el => { el.textContent = ''; });
    }

    function showFallback(name, email, subject, message) {
      if (!fallback || !mailtoLink) return;
      const subjectText = subject || 'Portfolio message from ' + name;
      const bodyText = 'Name: ' + name + '\nEmail: ' + email + '\n\n' + message;
      mailtoLink.href = 'mailto:karthickm1906@email.com' +
        '?subject=' + encodeURIComponent(subjectText) +
        '&body=' + encodeURIComponent(bodyText);
      fallback.hidden = false;
    }

    function hideFallback() {
      if (fallback) fallback.hidden = true;
    }
  }

  /* ===================== 12. AI CHATBOT ===================== */
  function initChatbot() {
    const toggleBtn = document.getElementById('chatbot-toggle');
    const closeBtn = document.getElementById('chatbot-close');
    const clearBtn = document.getElementById('chat-clear-btn');
    const chatWindow = document.getElementById('chatbot-window');
    const messagesContainer = document.getElementById('chatbot-messages');
    const input = document.getElementById('chatbot-input');
    const sendBtn = document.getElementById('chatbot-send');
    const suggestionsContainer = document.getElementById('chatbot-suggestions');
    const voiceBtn = document.getElementById('chat-voice-btn');
    const ttsBtn = document.getElementById('chat-tts-btn');
    const errorBanner = document.getElementById('chatbot-error');
    const statusEl = chatWindow ? chatWindow.querySelector('.chatbot-status') : null;

    if (!toggleBtn || !chatWindow || !messagesContainer || !input || !sendBtn) return;

    const db = getFirebaseDb();
    const HISTORY_KEY = 'karthick-chat-history-v2';
    let ttsOn = localStorage.getItem('karthick-tts') === 'on';
    let recognition = null;
    let chatFirebaseBlocked = false;
    let isSending = false;

    if (ttsOn && ttsBtn) ttsBtn.classList.add('active');
    if (statusEl) statusEl.textContent = 'Online • Portfolio Assistant';

    function setChatStatus(text) {
      if (statusEl) statusEl.textContent = text;
    }

    function showChatNotice(msg) {
      if (!errorBanner) return;
      if (!msg) {
        errorBanner.textContent = '';
        errorBanner.hidden = true;
        return;
      }
      errorBanner.textContent = msg;
      errorBanner.hidden = false;
    }

    function initSession() {
      const id = sessionStorage.getItem('chatSession') || ('session_' + Math.random().toString(36).slice(2, 11));
      sessionStorage.setItem('chatSession', id);
      return id;
    }

    function saveChatToFirebase(text, sender) {
      if (!db || typeof firebase === 'undefined' || chatFirebaseBlocked) return;
      const chatDataVar = {
        text: text.slice(0, 2000),
        sender: sender,
        timestamp: firebase.firestore.FieldValue.serverTimestamp(),
        createdAt: new Date().toISOString(),
        sessionId: initSession(),
        pageUrl: window.location.href.slice(0, 500)
      };
      db.collection('chats').add(chatDataVar)
        .then(() => setChatStatus('Online • Firebase Connected'))
        .catch(() => {
          chatFirebaseBlocked = true;
        });
    }

    const knowledge = {
      about: "I'm Karthick M, an aspiring AI Cloud & Network Cyber Security Engineer pursuing B.Sc Computer Science with Cyber Security (2025–Present) at DR SNS Rajalakshmi College of Arts and Science, Coimbatore. I focus on cybersecurity, Linux, networking, AWS cloud/IAM, and security automation.",
      education: "Education:\n• B.Sc Computer Science with Cyber Security\n• DR SNS Rajalakshmi College of Arts and Science, Coimbatore (drsnsrcas.ac.in)\n• 2025 – Present",
      aws: "AWS Cloud & Security Focus:\nKarthick's skills and learning track include AWS Cloud, EC2, S3, VPC, IAM Policies, IAM Roles, MFA, Least Privilege, Security Groups, Network ACLs, and CloudWatch.",
      skills: "Technical Skills:\n• Programming: Python, C; Databases: DBMS, MySQL, MongoDB\n• Linux: Admin, Ubuntu, Kali, SSH, Shell Scripting, Systemd, Firewall\n• Networking: TCP/IP, OSI, Subnetting, Routing, Switching, VLAN, DNS, DHCP, VPN, Firewall, ACL\n• Cloud & IAM: AWS, EC2, S3, VPC, IAM Policies/Roles, MFA, Security Groups, CloudWatch\n• DevOps & Tools: Git, GitHub, Docker, Terraform, Ansible, VMware, VirtualBox",
      projects: "Projects:\n• Network Analyzer (Python, Scapy) — packet capture & traffic analysis utility\n• Vulnerability Scanner (Python, Nmap) — automated port/service enumeration & reporting\n• 3D AI Cloud & Cybersecurity Portfolio (HTML5, CSS3, JS, Three.js, Firebase)\nGitHub Profile: github.com/Karthickxhack",
      certifications: "Certification:\n• Mastering Linux: Beginner to System Administration — ByteLyn.com, November 2025\nVerify: bytelyn.com/certificate/8e17db4d-546f-4136-bb1e-a0fe21f10657",
      interests: "Career Interests:\n• AI Cloud & Network Cyber Security Engineer\n• AWS Cloud & IAM Security\n• Network Security & Ethical Hacking\n• Security Automation",
      contact: "Contact Karthick:\n• Email: karthickm1906@email.com\n• LinkedIn: linkedin.com/in/karthick-m-2243bb2a7\n• GitHub: github.com/Karthickxhack\n• Instagram: @mighty_karthick_96_\n• Location: India",
      hire: "Use the Contact section or email karthickm1906@email.com to reach Karthick.",
      tools: "Cybersecurity & Lab Toolkit:\nKali Linux, Ubuntu, Wireshark, Nmap, Burp Suite, Metasploit, Packet Tracer, GNS3, VMware, VirtualBox, PuTTY, WinSCP, Git, and GitHub.",
      resume: "You can download the resume using the Resume button in the hero section or the PDF icon in this chat.",
      github: "GitHub: github.com/Karthickxhack — see the GitHub Activity section right before Contact.",
      location: "Karthick is based in Coimbatore, India.",
      help: "I can help with:\n• About Karthick\n• Education & Certificates\n• Technical Skills & Cybersecurity Tools\n• Projects & GitHub Activity\n• Career Interests & Contact\n\nCommands: /help, /clear, /resume, /contact, /education, /projects",
      hello: "Hi! I'm Karthick's portfolio assistant. Ask me about his education, skills, projects, certificates, tools, or how to contact him."
    };

    const followUps = {
      about: ['skills', 'aws', 'contact'],
      education: ['certifications', 'skills', 'projects'],
      aws: ['skills', 'projects', 'interests'],
      skills: ['tools', 'aws', 'projects'],
      projects: ['github', 'skills', 'contact'],
      certifications: ['education', 'projects', 'skills'],
      interests: ['aws', 'contact', 'skills'],
      contact: ['resume', 'interests', 'github'],
      hire: ['resume', 'contact', 'skills'],
      resume: ['contact', 'interests', 'projects'],
      github: ['projects', 'skills', 'contact'],
      tools: ['skills', 'projects', 'certifications'],
      location: ['contact', 'interests', 'about'],
      help: ['about', 'skills', 'aws'],
      hello: ['about', 'skills', 'aws']
    };

    const defaultResponse = "I can answer about Karthick's background, education, technical skills, projects, certificates, cybersecurity tools, or contact details. Try asking: \"What are his technical skills?\"";

    function renderSuggestions(keys) {
      if (!suggestionsContainer) return;
      const labels = {
        about: 'Tell me about Karthick.',
        skills: 'What are his technical skills?',
        aws: 'Explain his AWS security projects.',
        tools: 'What cybersecurity tools does he know?',
        interests: 'What are his career interests?',
        contact: 'How can I contact him?',
        education: 'Education',
        projects: 'Projects',
        certifications: 'Certificates',
        resume: 'Resume',
        github: 'GitHub',
        hire: 'Hiring Info',
        location: 'Location',
        help: 'Help'
      };
      suggestionsContainer.innerHTML = '';
      keys.forEach((key) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'suggestion-btn';
        btn.dataset.query = String(key);
        btn.textContent = labels[key] || String(key);
        suggestionsContainer.appendChild(btn);
      });
    }

    function loadHistory() {
      try {
        return JSON.parse(sessionStorage.getItem(HISTORY_KEY) || '[]');
      } catch (err) {
        return [];
      }
    }

    function persist(entry) {
      const history = loadHistory();
      history.push(entry);
      sessionStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(-40)));
    }

    function appendFormattedText(container, text) {
      const lines = String(text).split('\n');
      lines.forEach((line, lineIdx) => {
        if (lineIdx > 0) container.appendChild(document.createElement('br'));
        const parts = line.split(/(\*\*.*?\*\*)/g);
        parts.forEach((part) => {
          if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
            const strong = document.createElement('strong');
            strong.textContent = part.slice(2, -2);
            container.appendChild(strong);
          } else if (part) {
            container.appendChild(document.createTextNode(part));
          }
        });
      });
    }

    function addMessage(text, sender, options) {
      const opts = options || {};
      const msg = document.createElement('div');
      msg.className = 'chat-message ' + (sender === 'user' ? 'user' : 'bot');
      const bubble = document.createElement('div');
      bubble.className = 'chat-bubble';

      const textDiv = document.createElement('div');
      textDiv.className = 'chat-text';
      appendFormattedText(textDiv, text);

      const metaDiv = document.createElement('div');
      metaDiv.className = 'chat-meta';
      const timeSpan = document.createElement('span');
      timeSpan.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      metaDiv.appendChild(timeSpan);

      let copyBtn = null;
      if (sender === 'bot') {
        copyBtn = document.createElement('button');
        copyBtn.type = 'button';
        copyBtn.className = 'chat-copy';
        copyBtn.textContent = 'Copy';
        metaDiv.appendChild(copyBtn);
      } else {
        metaDiv.appendChild(document.createElement('span'));
      }

      bubble.append(textDiv, metaDiv);
      msg.appendChild(bubble);
      messagesContainer.appendChild(msg);
      messagesContainer.scrollTop = messagesContainer.scrollHeight;

      if (copyBtn) {
        copyBtn.addEventListener('click', async () => {
          try {
            await navigator.clipboard.writeText(text);
            copyBtn.textContent = 'Copied';
            setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1200);
          } catch (err) {
            copyBtn.textContent = 'Failed';
            setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1200);
          }
        });
      }

      if (!opts.silent) {
        saveChatToFirebase(text, sender);
        if (sender === 'user' || sender === 'bot') persist({ text: text, sender: sender, at: Date.now() });
      }
      if (sender === 'bot' && !opts.silent && ttsOn) speak(text);
      return msg;
    }

    function addTypingIndicator() {
      const msg = document.createElement('div');
      msg.className = 'chat-message bot';
      const indicator = document.createElement('div');
      indicator.className = 'typing-indicator';
      indicator.innerHTML = '<span></span><span></span><span></span>';
      msg.appendChild(indicator);
      messagesContainer.appendChild(msg);
      messagesContainer.scrollTop = messagesContainer.scrollHeight;
      return msg;
    }

    function handleCommand(raw) {
      const cmd = raw.trim().toLowerCase();
      if (cmd === '/clear') { resetChat(); return true; }
      if (cmd === '/help') { addMessage(knowledge.help, 'bot'); renderSuggestions(followUps.help); return true; }
      if (cmd === '/resume') { addMessage(knowledge.resume, 'bot'); renderSuggestions(followUps.resume); return true; }
      if (cmd === '/contact') { addMessage(knowledge.contact, 'bot'); renderSuggestions(followUps.contact); return true; }
      if (cmd === '/education') { addMessage(knowledge.education, 'bot'); renderSuggestions(followUps.education); return true; }
      if (cmd === '/projects') { addMessage(knowledge.projects, 'bot'); renderSuggestions(followUps.projects); return true; }
      return false;
    }

    function getResponse(query) {
      const q = query.toLowerCase().trim();
      if (!q) return { text: defaultResponse, topic: 'hello' };

      const intents = [
        { topic: 'help', keys: ['help', 'commands', 'what can you do', 'options'], response: knowledge.help },
        { topic: 'resume', keys: ['resume', 'cv', 'curriculum vitae', 'download resume'], response: knowledge.resume },
        { topic: 'github', keys: ['github', 'repo', 'repository', 'contribution', 'git hub'], response: knowledge.github },
        { topic: 'interests', keys: ['interest', 'career', 'goal', 'goals', 'future', 'aim'], response: knowledge.interests },
        { topic: 'hire', keys: ['hire', 'hiring', 'job', 'intern', 'internship', 'freelance', 'available', 'opportunity', 'role'], response: knowledge.hire },
        { topic: 'location', keys: ['location', 'where', 'india', 'remote', 'based'], response: knowledge.location },
        { topic: 'aws', keys: ['aws', 'iam', 'vpc', 'cloudtrail', 'cloudwatch', 'cloud security', 'ec2', 's3'], response: knowledge.aws },
        { topic: 'education', keys: ['education', 'study', 'degree', 'college', 'university', 'b.sc', 'bsc', 'sns'], response: knowledge.education },
        { topic: 'skills', keys: ['skill', 'skills', 'technical', 'know', 'can do', 'ability', 'stack', 'expertise'], response: knowledge.skills },
        { topic: 'projects', keys: ['project', 'projects', 'portfolio', 'built', 'build', 'analyzer', 'scanner'], response: knowledge.projects },
        { topic: 'certifications', keys: ['cert', 'certificate', 'certification', 'qualification', 'linux admin'], response: knowledge.certifications },
        { topic: 'contact', keys: ['contact', 'reach', 'email', 'phone', 'linkedin', 'instagram', 'message'], response: knowledge.contact },
        { topic: 'tools', keys: ['tool', 'tools', 'software', 'kali', 'wireshark', 'nmap', 'burp', 'vmware', 'virtualbox', 'cybersecurity tools'], response: knowledge.tools },
        { topic: 'hello', keys: ['hello', 'hi', 'hey', 'sup', 'greetings', 'good morning', 'good evening'], response: knowledge.hello },
        { topic: 'about', keys: ['who are you', 'who is', 'about', 'karthick', 'your name', 'introduce', 'tell me about'], response: knowledge.about },
        { topic: 'hello', keys: ['thank', 'thanks', 'awesome', 'great'], response: "You're welcome! Ask anytime about Karthick's skills, projects, certificates, or contact details." }
      ];

      let best = null;
      let maxScore = 0;
      intents.forEach((intent) => {
        let score = 0;
        intent.keys.forEach((key) => {
          if (q.includes(key)) score += key.length > 5 ? 3 : key.length > 3 ? 2 : 1;
        });
        if (q === intent.topic) score += 4;
        if (score > maxScore) {
          maxScore = score;
          best = intent;
        }
      });

      if (!best || maxScore === 0) return { text: defaultResponse, topic: 'help' };
      return { text: best.response, topic: best.topic };
    }

    function replyTo(text, fallbackKey) {
      if (isSending) return;
      isSending = true;
      sendBtn.disabled = true;
      showChatNotice('');
      const typingEl = addTypingIndicator();
      const delay = 280 + Math.min(text.length * 6, 360);

      setTimeout(() => {
        typingEl.remove();
        if (fallbackKey && knowledge[fallbackKey]) {
          addMessage(knowledge[fallbackKey], 'bot');
          renderSuggestions(followUps[fallbackKey] || followUps.hello);
        } else {
          const result = getResponse(text);
          addMessage(result.text, 'bot');
          renderSuggestions(followUps[result.topic] || followUps.hello);
        }
        isSending = false;
        sendBtn.disabled = false;
      }, delay);
    }

    function sendMessage() {
      if (isSending) return;
      const textValue = input.value.trim();
      if (!textValue) return;
      if (textValue.length > 1000) {
        showChatNotice('Please keep messages under 1000 characters.');
        return;
      }
      addMessage(textValue, 'user');
      input.value = '';
      if (handleCommand(textValue)) return;
      replyTo(textValue);
    }

    function speak(text) {
      if (!window.speechSynthesis) return;
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text.replace(/\*\*/g, '').replace(/\n/g, '. '));
      utter.rate = 1;
      window.speechSynthesis.speak(utter);
    }

    function resetChat() {
      sessionStorage.removeItem(HISTORY_KEY);
      showChatNotice('');
      messagesContainer.innerHTML = '';
      addMessage("Hi! I'm Karthick's AI assistant. Ask me about his education, skills, projects, certificates, tools, or how to contact him.", 'bot', { silent: true });
      renderSuggestions(['about', 'skills', 'aws', 'tools', 'interests', 'contact']);
    }

    const saved = loadHistory();
    if (saved.length) {
      messagesContainer.innerHTML = '';
      saved.forEach((item) => addMessage(item.text, item.sender, { silent: true }));
      const lastBot = [...saved].reverse().find((m) => m.sender === 'bot');
      renderSuggestions(lastBot ? (followUps[getResponse(lastBot.text).topic] || followUps.hello) : ['about', 'skills', 'aws', 'tools', 'interests', 'contact']);
    } else {
      renderSuggestions(['about', 'skills', 'aws', 'tools', 'interests', 'contact']);
    }

    toggleBtn.addEventListener('click', () => {
      chatWindow.classList.toggle('open');
      if (chatWindow.classList.contains('open')) input.focus();
    });
    closeBtn.addEventListener('click', () => {
      chatWindow.classList.remove('open');
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    });
    if (clearBtn) clearBtn.addEventListener('click', resetChat);

    sendBtn.addEventListener('click', sendMessage);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') sendMessage();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') chatWindow.classList.remove('open');
    });

    suggestionsContainer.addEventListener('click', (e) => {
      if (isSending) return;
      const btn = e.target.closest('.suggestion-btn');
      if (!btn) return;
      const query = btn.dataset.query;
      const label = btn.textContent || query;
      addMessage(label, 'user');
      if (handleCommand('/' + query)) return;
      replyTo(label, query);
    });

    if (ttsBtn) {
      ttsBtn.addEventListener('click', () => {
        ttsOn = !ttsOn;
        ttsBtn.classList.toggle('active', ttsOn);
        localStorage.setItem('karthick-tts', ttsOn ? 'on' : 'off');
        if (!ttsOn && window.speechSynthesis) window.speechSynthesis.cancel();
      });
    }

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (voiceBtn && SpeechRec) {
      recognition = new SpeechRec();
      recognition.lang = 'en-IN';
      recognition.interimResults = false;
      recognition.onresult = (event) => {
        input.value = event.results[0][0].transcript;
        sendMessage();
      };
      recognition.onend = () => voiceBtn.classList.remove('listening');
      recognition.onerror = () => voiceBtn.classList.remove('listening');
      voiceBtn.addEventListener('click', () => {
        if (voiceBtn.classList.contains('listening')) {
          try { recognition.stop(); } catch (err) {}
          return;
        }
        voiceBtn.classList.add('listening');
        try { recognition.start(); } catch (err) { voiceBtn.classList.remove('listening'); }
      });
    } else if (voiceBtn) {
      voiceBtn.addEventListener('click', () => {
        addMessage('Voice input needs a browser that supports the Web Speech API, such as Chrome or Edge.', 'bot', { silent: true });
      });
    }
  }

  /* ===================== 13. SMOOTH SCROLL ===================== */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          if (anchor.classList.contains('nav-link')) {
            anchor.classList.remove('nav-clicked');
            void anchor.offsetWidth;
            anchor.classList.add('nav-clicked');
            setTimeout(() => anchor.classList.remove('nav-clicked'), 450);
          }
          activateSection(target, true);
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  

  /* ===================== 14. 3D TILT ===================== */
  function initTiltCards() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const cards = document.querySelectorAll('[data-tilt]');
    cards.forEach((card) => {
      card.addEventListener('mousemove', (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        const rotateX = (0.5 - y) * 12;
        const rotateY = (x - 0.5) * 16;
        card.style.transform = 'rotateX(' + rotateX.toFixed(2) + 'deg) rotateY(' + rotateY.toFixed(2) + 'deg)';
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

})();
