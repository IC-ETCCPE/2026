/* =============================================
   IC-ETCCPE 2026 — Interactive Scripts
   Department of Chemical Engineering, IIT Jodhpur
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
  // Display committee subsections in the requested order.
  const committee = document.getElementById('committee');
  const committeeContainer = committee?.querySelector('.container');
  if (committeeContainer) {
    const order = ['comm-core', 'comm-international', 'comm-national', 'comm-local', 'comm-website', 'comm-logistics'];
    order.forEach(id => {
      const subsection = document.getElementById(id);
      if (subsection) committeeContainer.appendChild(subsection);
    });
  }

  // 1. Sticky Navigation Bar
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });

  // 2. Mobile Drawer Toggle
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      hamburger.classList.toggle('active');
    });

    // Close menu when link clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.classList.remove('active');
      });
    });
  }

  // ========================================================
  // SINGLE SECTION / HEADER-AT-A-TIME VIEW SWITCHER
  // (Mimics ICEMD site where clicking a nav item shows only that section)
  // ========================================================
  const SECTION_MAP = {
    'home': ['hero', 'home-highlights', 'about'],
    'hero': ['hero', 'home-highlights', 'about'],
    'about': ['about'],
    'themes': ['themes'],
    'publication': ['publication'],
    'dates': ['dates'],
    'speakers': ['speakers'],
    'plenary-speakers': ['speakers'],
    'foreign-speakers': ['speakers'],
    'committee': ['committee'],
    'comm-international': ['committee'],
    'comm-national': ['committee'],
    'comm-core': ['committee'],
    'comm-local': ['committee'],
    'comm-logistics': ['committee'],
    'comm-website': ['committee'],
    'abstract': ['abstract'],
    'registration': ['registration'],
    'sponsorship': ['sponsorship'],
    'logistics': ['logistics'],
    'programme': ['programme'],
    'campus': ['campus'],
    'jodhpur': ['jodhpur', 'dept-slideshow'],
    'contact': ['contact']
  };

  const ALL_SECTIONS = [
    'hero',
    'home-highlights',
    'about',
    'themes',
    'publication',
    'dates',
    'programme',
    'speakers',
    'committee',
    'abstract',
    'registration',
    'sponsorship',
    'logistics',
    'campus',
    'jodhpur',
    'dept-slideshow',
    'contact'
  ];

  function showSection(targetKey, scrollSubId = null) {
    const cleanKey = (targetKey || 'home').toLowerCase().replace(/^#/, '');
    const activeSectionIds = SECTION_MAP[cleanKey] || ['hero', 'home-highlights', 'about'];

    // Toggle display of each section
    ALL_SECTIONS.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      if (activeSectionIds.includes(id)) {
        el.classList.remove('is-section-hidden');
        el.classList.add('is-active-section');
        // Ensure reveal elements in the activated section are shown immediately
        el.querySelectorAll('.reveal').forEach(r => r.classList.add('visible'));
      } else {
        el.classList.add('is-section-hidden');
        el.classList.remove('is-active-section');
      }
    });

    const countdownSection = document.querySelector('.countdown-section');
    const countdownHost = document.getElementById(activeSectionIds[activeSectionIds.length - 1]);
    document.querySelectorAll('.countdown-host').forEach(el => {
      el.classList.remove('countdown-host');
    });
    if (countdownSection && countdownHost) {
      countdownHost.appendChild(countdownSection);
      countdownHost.classList.add('countdown-host');
    }

    // Update active nav links
    const allNavLinks = document.querySelectorAll('.nav-links a');
    allNavLinks.forEach(link => {
      link.classList.remove('active');
    });

    // Highlight the active parent link
    let activeHref = '#' + cleanKey;
    if (cleanKey === 'plenary-speakers' || cleanKey === 'foreign-speakers') {
      activeHref = '#speakers';
    } else if (cleanKey.startsWith('comm-')) {
      activeHref = '#committee';
      const subLink = document.querySelector(`.dropdown-menu a[href="#${cleanKey}"]`);
      if (subLink) subLink.classList.add('active');
    } else if (cleanKey === 'hero') {
      activeHref = '#home';
    }

    const currentNavLink = document.querySelector(`.nav-links a[href="${activeHref}"]`);
    if (currentNavLink) {
      currentNavLink.classList.add('active');
    }

    // Scroll to subsection or top
    const scrollToId = scrollSubId || (cleanKey.startsWith('comm-') || cleanKey === 'plenary-speakers' || cleanKey === 'foreign-speakers' ? cleanKey : null);
    if (scrollToId) {
      const subEl = document.getElementById(scrollToId);
      if (subEl) {
        setTimeout(() => {
          subEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // Handle in-page navigation links
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (!href || href === '#') return;
    const targetKey = href.replace(/^#/, '');

    if (SECTION_MAP[targetKey]) {
      e.preventDefault();
      history.pushState(null, '', href);
      showSection(targetKey);

      // Close mobile drawer if open
      if (navLinks && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        if (hamburger) hamburger.classList.remove('active');
      }
    }
  });

  // Handle browser back / forward buttons
  window.addEventListener('popstate', () => {
    const hash = window.location.hash.replace(/^#/, '');
    showSection(hash || 'home');
  });

  // Activate initial section based on URL hash or default to home
  const initialHash = window.location.hash.replace(/^#/, '');
  showSection(initialHash || 'home');

  // 3. Scroll Reveal Animations (Intersection Observer)
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
  });

  const speakerGrid = document.querySelector('.speakers .speaker-grid-all');
  if (speakerGrid) {
    const speakerCards = Array.from(speakerGrid.querySelectorAll(':scope > .speaker-card'));
    const keynoteNames = [
      'Prof. Ewa Kowalska',
      'Prof. Marcin Kobielusz',
      'Prof. Sonil Nanda',
      'Prof. Vimal C. Srivastava',
      'Prof. Debasis Sarkar',
      'Prof. Sridharakumar Narasimhan',
      'Prof. Sudhanshu Sharma',
      'Prof. Mani Bhushan',
      'Eran Edri',
      'Harishchandra Singh',
      'Dr. V. N. Lad',
      'Dr. Vinoth Kumar Raja'
    ];
    const plenaryNames = ['Prof. K. Suresh Akkihebbal'];
    const getCardName = card => card.querySelector('.speaker-name').textContent.trim();
    const findCards = names => names.map(name => speakerCards.find(card => getCardName(card) === name)).filter(Boolean);
    const categoryDefinitions = [
      { id: 'plenary-speakers', title: 'Plenary Talk', cards: findCards(plenaryNames) },
      { title: 'Keynote Talk', cards: findCards(keynoteNames) },
      { title: 'Invited Talk', cards: speakerCards.filter(card => !plenaryNames.includes(getCardName(card)) && !keynoteNames.includes(getCardName(card))) }
    ];
    const speakerGroups = document.createElement('div');
    speakerGroups.className = 'speaker-groups reveal visible';

    categoryDefinitions.forEach(({ id, title, cards }) => {
      const category = document.createElement('section');
      category.className = 'speaker-category';
      if (id) category.id = id;
      const heading = document.createElement('h3');
      heading.className = 'speaker-category-title';
      heading.textContent = title;
      const grid = document.createElement('div');
      grid.className = 'speaker-grid-all';
      grid.append(...cards);
      category.append(heading, grid);
      speakerGroups.append(category);
    });

    speakerGrid.replaceWith(speakerGroups);
  }

  const localCommittee = document.querySelector('#comm-local .comm-multi-row');
  if (localCommittee) {
    const localMemberOrder = [
      'Prof. Pradip Kumar Tewari',
      'Dr. Angan Sengupta',
      'Dr. Praveen Kumar Sappidi',
      'Dr. Tara Chand Kumawat',
      'Dr. Krunal Gangawane',
      'Dr. Varanasi Santhosh Kumar',
      'Dr. Halpati Jigar Shaileshkumar',
      'Dr. Prateek Dwivedi',
      'Dr. Rakshit Kumar Jain',
      'Dr. Manokaran V.',
      'Dr. Swati Jindal',
      'Dr. Chandana N.',
      'Dr. Saran Aadhar',
      'Dr. Hardik Kothadia',
      'Dr. Vinod Vijay Kumar'
    ];
    const localCards = Array.from(localCommittee.querySelectorAll('.comm-card'));
    const cardsByName = new Map(localCards.map(card => [card.querySelector('.comm-name').textContent.trim(), card]));
    localMemberOrder.forEach(name => {
      const card = cardsByName.get(name);
      if (card) localCommittee.append(card);
    });
  }

  // 4. Invited Speaker Carousel
  const speakerStage = document.querySelector('.speaker-stage');
  const speakerSlides = Array.from(document.querySelectorAll('.speaker-slide'));
  const speakerPages = Array.from(document.querySelectorAll('.speaker-page'));
  if (speakerStage && speakerSlides.length && speakerPages.length > 0) {
    const speakerCards = speakerSlides.flatMap(slide => Array.from(slide.querySelectorAll('.speaker-card')));
    const speakerTrack = document.createElement('div');
    speakerTrack.className = 'speaker-track';
    speakerCards.forEach(card => speakerTrack.append(card));
    speakerCards.slice(0, 4).forEach(card => {
      const copy = card.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      copy.inert = true;
      speakerTrack.append(copy);
    });
    speakerStage.replaceChildren(speakerTrack);

    let currentPosition = 0;
    let speakerResetTimer;

    function showSpeakerPosition(position, animate = true) {
      currentPosition = position;
      const mobileLayout = window.matchMedia('(max-width: 768px)').matches;
      if (mobileLayout) {
        Array.from(speakerTrack.children).forEach((card, cardIndex) => {
          const isVisible = cardIndex >= position && cardIndex < position + 4;
          const wasVisible = card.classList.contains('is-visible');
          card.classList.toggle('is-visible', isVisible);
          card.classList.toggle('is-entering', isVisible && animate && !wasVisible);
          card.setAttribute('aria-hidden', String(!isVisible));
          card.inert = !isVisible;
        });
      } else {
        const offset = speakerTrack.children[position].offsetLeft;
        if (!animate) speakerTrack.style.transition = 'none';
        speakerTrack.style.transform = `translateX(-${offset}px)`;
        if (!animate) {
          speakerTrack.offsetHeight;
          speakerTrack.style.removeProperty('transition');
        }

        Array.from(speakerTrack.children).forEach((card, cardIndex) => {
          const isVisible = cardIndex >= position && cardIndex < position + 4;
          card.setAttribute('aria-hidden', String(!isVisible));
          card.inert = !isVisible;
        });
      }

      const activePage = Math.floor((position % speakerCards.length) / 3);
      speakerPages.forEach((page, pageIndex) => {
        const isActive = pageIndex === activePage;
        page.classList.toggle('is-active', isActive);
        if (isActive) page.setAttribute('aria-current', 'true');
        else page.removeAttribute('aria-current');
      });
    }

    function advanceSpeakerPosition() {
      if (currentPosition === speakerCards.length - 1) {
        showSpeakerPosition(speakerCards.length, true);
        speakerResetTimer = window.setTimeout(() => showSpeakerPosition(0, false), 620);
      } else {
        showSpeakerPosition(currentPosition + 1);
      }
    }

    showSpeakerPosition(0, false);
    let speakerTimer = window.setInterval(advanceSpeakerPosition, 3000);
    speakerPages.forEach((page, pageIndex) => {
      page.addEventListener('click', () => {
        window.clearTimeout(speakerResetTimer);
        showSpeakerPosition(pageIndex * 3);
        window.clearInterval(speakerTimer);
        speakerTimer = window.setInterval(advanceSpeakerPosition, 3000);
      });
    });

    window.addEventListener('resize', () => showSpeakerPosition(currentPosition, false));
  }

  // 4. Live Countdown Timer to December 19, 2026
  const conferenceDate = new Date('2026-12-19T09:00:00+05:30').getTime();

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = conferenceDate - now;

    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');
    const minsEl = document.getElementById('cd-mins');
    const secsEl = document.getElementById('cd-secs');

    if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

    if (distance <= 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minsEl.textContent = '00';
      secsEl.textContent = '00';
      const label = document.querySelector('.countdown-label');
      if (label) label.textContent = '🎉 IC-ETCCPE 2026 is Live Now!';
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minsEl.textContent = pad(minutes);
    secsEl.textContent = pad(seconds);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // 5. Hero Particle Canvas Animation (Molecular Nodes & Connections)
  const canvas = document.getElementById('hero-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = Math.min(Math.floor(width / 22), 65);

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.8;
        this.vy = (Math.random() - 0.5) * 0.8;
        this.radius = Math.random() * 2.5 + 1.5;
        this.color = Math.random() > 0.4 ? 'rgba(6, 182, 212, ' : 'rgba(13, 148, 136, ';
        this.alpha = Math.random() * 0.5 + 0.3;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color + this.alpha + ')';
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#06b6d4';
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);

      // Connect near particles with chemical bond lines
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(6, 182, 212, ${0.35 * (1 - dist / 130)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(animate);
    }
    animate();
  }

  // 5. Interactive Key Attractions Popup Modal
  const ATTRACTIONS_DATA = {
    mehrangarh: {
      title: "Mehrangarh Fort",
      tag: "Historic Fort · 15th Century",
      image: "Jodhpur/mehrangarh%20fort.jpg",
      distance: "Distance: ~26 km from IIT Jodhpur Campus",
      history: "Founded in 1459 AD by Rao Jodha, the 15th chief of the Rathore clan, Mehrangarh Fort stands majestically atop a 410-foot-high perpendicular cliff. Spanning over 1,200 acres, it is one of the largest and best-preserved fortresses in India. Within its thick 36-meter-high walls lie opulent palaces including Phool Mahal (Flower Palace), Sheesh Mahal (Mirror Palace), and Moti Mahal (Pearl Palace). The fort museum houses an unmatched collection of royal palanquins, howdahs, miniature paintings, musical instruments, and historic weaponry."
    },
    jaswant: {
      title: "Jaswant Thada",
      tag: "Royal Cenotaph · Marble Marvel",
      image: "Jodhpur/Jaswant%20Thada.jpg",
      distance: "Distance: ~25 km from IIT Jodhpur Campus",
      history: "Built in 1899 AD by Maharaja Sardar Singh in loving memory of his father Maharaja Jaswant Singh II, Jaswant Thada is celebrated as the 'Taj Mahal of Marwar'. The monument is built out of extremely thin, intricately carved sheets of polished white Makrana marble that filter sunlight to glow with a translucent golden warmth. The complex features a tiered garden, carved gazebos, a serene lake, and portraits of Marwar rulers dating back to the 13th century."
    },
    umaid: {
      title: "Umaid Bhawan Palace",
      tag: "Royal Palace · Art Deco",
      image: "Jodhpur/Umaid%20Bhawan%20Place.jpg",
      distance: "Distance: ~22 km from IIT Jodhpur Campus",
      history: "Constructed between 1928 and 1943 under the reign of Maharaja Umaid Singh, Umaid Bhawan Palace is one of the world's largest private residences. Built using golden-yellow Chittar sandstone without mortar, it was commissioned as a large-scale relief project to employ thousands of citizens during a severe drought. Designed by renowned British architect Henry Vaughan Lanchester, it merges Beaux-Arts, Art Deco, and classical Hindu architectural elements across 347 rooms."
    },
    mandore: {
      title: "Mandore Gardens",
      tag: "Ancient Capital · Cenotaphs",
      image: "Jodhpur/Mandore%20Gardan.jpg",
      distance: "Distance: ~16 km from IIT Jodhpur Campus",
      history: "Mandore was the ancient capital of the Parihar Rajputs and Marwar state before Rao Jodha relocated the seat of power to Mehrangarh Fort in 1459. Located just 16 km from IIT Jodhpur, Mandore Gardens is famed for its grand red sandstone devals (cenotaphs) built in the style of Hindu temples rather than traditional umbrella-shaped chhatris. The garden complex features the Hall of Heroes containing 16 statues carved out of single rocks and historic ruined fortifications on high rocky ridges."
    }
  };

  const modalBackdrop = document.getElementById('attractionModal');
  const modalImg = document.getElementById('modalAttractionImg');
  const modalTag = document.getElementById('modalAttractionTag');
  const modalTitle = document.getElementById('modalAttractionTitle');
  const modalDistance = document.getElementById('modalAttractionDistance');
  const modalHistory = document.getElementById('modalAttractionHistory');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalDoneBtn = document.getElementById('modalDoneBtn');

  function openAttractionModal(attractionKey) {
    const data = ATTRACTIONS_DATA[attractionKey];
    if (!data || !modalBackdrop) return;

    modalImg.src = data.image;
    modalImg.alt = data.title;
    modalTag.textContent = data.tag;
    modalTitle.textContent = data.title;
    modalDistance.textContent = data.distance;
    modalHistory.textContent = data.history;

    modalBackdrop.classList.add('open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function openCustomNotification(title, tag, message) {
    if (!modalBackdrop) return;
    modalImg.src = "Background%20images/image%20(3).png";
    modalImg.alt = title;
    modalTag.textContent = tag;
    modalTitle.textContent = title;
    modalDistance.textContent = "IC-ETCPE 2026 Announcement";
    modalHistory.textContent = message;

    modalBackdrop.classList.add('open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeAttractionModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove('open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.attraction-card[data-attraction]').forEach(card => {
    const key = card.getAttribute('data-attraction');
    card.addEventListener('click', () => openAttractionModal(key));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openAttractionModal(key);
      }
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeAttractionModal);
  if (modalDoneBtn) modalDoneBtn.addEventListener('click', closeAttractionModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeAttractionModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop && modalBackdrop.classList.contains('open')) {
      closeAttractionModal();
    }
  });

  // 6. Department Photos Slideshow Auto-Rotation (3s per slide)
  const deptSlides = Array.from(document.querySelectorAll('.dept-slide'));
  const deptDots = Array.from(document.querySelectorAll('.dept-dot'));
  const deptPrevBtn = document.getElementById('deptSlidePrev');
  const deptNextBtn = document.getElementById('deptSlideNext');

  if (deptSlides.length > 0) {
    let currentDeptSlide = 0;
    let deptSlideTimer;

    function showDeptSlide(index) {
      currentDeptSlide = (index + deptSlides.length) % deptSlides.length;

      deptSlides.forEach((slide, i) => {
        slide.classList.toggle('active', i === currentDeptSlide);
      });

      deptDots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentDeptSlide);
      });
    }

    function nextDeptSlide() {
      showDeptSlide(currentDeptSlide + 1);
    }

    function startDeptTimer() {
      stopDeptTimer();
      deptSlideTimer = setInterval(nextDeptSlide, 3000); // 3 seconds per photo
    }

    function stopDeptTimer() {
      if (deptSlideTimer) clearInterval(deptSlideTimer);
    }

    if (deptNextBtn) {
      deptNextBtn.addEventListener('click', () => {
        nextDeptSlide();
        startDeptTimer();
      });
    }

    if (deptPrevBtn) {
      deptPrevBtn.addEventListener('click', () => {
        showDeptSlide(currentDeptSlide - 1);
        startDeptTimer();
      });
    }

    deptDots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        showDeptSlide(i);
        startDeptTimer();
      });
    });

    // Start auto slideshow
    startDeptTimer();
  }
});
