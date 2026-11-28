/* ============================================================
   CODING MANTIS GAMES — WEBSITE JS
   ============================================================ */

(function () {
  'use strict';

  // ============================================================
  // DATA
  // ============================================================
  const GAMES = [
    {
      id: 'wheel-you-drive',
      name: 'Wheel You Drive?',
      description: 'Grab a friend and take control of the same RC car in this chaotic 2-player co-op game! Each player controls a different part of the car.',
      image: '/assets/games/WheelYouDrive_hero-web.jpg',
      menuImage: '/assets/games/WheelYouDrive_menu-card-web.jpg',
      href: '/wheel-you-drive/',
      links: [
        { label: 'Game Page', url: '/wheel-you-drive/' },
        { label: 'Wishlist', url: 'https://store.steampowered.com/app/5245830?utm_source=cmgwebsite' }
      ]
    }
  ];

  const SOCIALS = [
    { label: 'Facebook',  icon: '/assets/icons/facebook.png',  href: 'https://www.facebook.com/CodingMantisGames' },
    { label: 'X (Twitter)', icon: '/assets/icons/x.png',      href: 'https://twitter.com/CodingMantis' },
    { label: 'Instagram', icon: '/assets/icons/instagram.png', href: 'https://www.instagram.com/codingmantisgames/' },
    { label: 'YouTube',   icon: '/assets/icons/youtube.png',   href: 'https://www.youtube.com/@CodingMantisGames' },
    { label: 'Discord',   icon: '/assets/icons/discord.png',   href: 'https://discord.gg/CodingMantisGames' },
    { label: 'Steam',     icon: '/assets/icons/steam.png',     href: 'https://store.steampowered.com/developer/cmg' },
    { label: 'LinkedIn',  icon: '/assets/icons/linkedin.png',  href: 'https://www.linkedin.com/company/coding-mantis-games' },
    { label: 'itch.io',   icon: '/assets/icons/itchio.png',    href: 'https://codingmantisgames.itch.io/' }
  ];

  const FOOTER_LINKS = [
    { label: 'Home',          href: '/' },
    { label: 'Games',         href: '/wheel-you-drive/' },
    { label: 'Press Kit',     href: '/press-kit/' },
    { label: 'Careers',       href: '/careers/' },
    { label: 'Contact',       href: '/contact/' },
    { label: 'Privacy Policy', href: '/privacy-policy/' }
  ];

  const STUDIO_LINKS = [
    { label: 'Contact',  href: '/contact/' },
    { label: 'Careers',  href: '/careers/' },
    { label: 'Gallery',  href: '/gallery/' }
  ];

  const RESOURCE_LINKS = [
    { label: 'Press Kit',       href: '/press-kit/' },
    { label: 'Privacy Policy',  href: '/privacy-policy/' }
  ];

  const MENU_COLUMNS = [
    { title: 'Studio',    links: STUDIO_LINKS },
    { title: 'Resources', links: RESOURCE_LINKS }
  ];

  // Old one-page links (codingmantisgames.com/#press etc.) → new page addresses
  const OLD_HASH_ROUTES = {
    home: '/', game: '/wheel-you-drive/', press: '/press-kit/',
    gamekit: '/press-kit/wheel-you-drive/', careers: '/careers/',
    contact: '/contact/', privacy: '/privacy-policy/', gallery: '/gallery/'
  };

  const SUBJECT_OPTIONS = [
    'Game enquiry',
    'Business / collaboration',
    'Press enquiry',
    'Creator program',
    'General'
  ];

  const PRESS_SUBJECTS = [
    'Creator program',
    'Press enquiry',
    'Game coverage',
    'Other'
  ];

  const LOGOS = [
    { label: 'Horiz Black', name: 'Horizontal black logo',   src: '/assets/company-logo/Logo_Horizontal_Black.svg', dark: false },
    { label: 'Horiz White', name: 'Horizontal white logo',   src: '/assets/company-logo/Logo_Horizontal_White.svg', dark: true  },
    { label: 'Vert Black',  name: 'Vertical black logo',     src: '/assets/company-logo/Logo_Vertical_Black.svg',   dark: false },
    { label: 'Vert White',  name: 'Vertical white logo',     src: '/assets/company-logo/Logo_Vertical_White.svg',   dark: true  },
    { label: 'Symbol Black', name: 'Symbol black logo',      src: '/assets/company-logo/Logo_Symbol_Black.svg',     dark: false },
    { label: 'Symbol White', name: 'Symbol white logo',      src: '/assets/company-logo/Logo_Symbol_White.svg',     dark: true  }
  ];

  const STUDIO_FACTS = [
    { label: 'Company',       value: 'Coding Mantis Games (OPC) Private Limited' },
    { label: 'Location',      value: 'Thiruvananthapuram, Kerala, India' },
    { label: 'Press Contact', value: 'studio@codingmantisgames.com' },
    { label: 'Phone',         value: '+91 9061279095' }
  ];

  const GAME_FACTS = [
    { label: 'Platforms', value: 'PC' },
    { label: 'Genres',    value: 'Casual, Indie, Adventure' },
    { label: 'Steam Tags', value: 'Co-op, Multiplayer, Platformer, Funny' },
    { label: 'Developer', value: 'Coding Mantis Games' },
    { label: 'Release',   value: 'Q1 2027' }
  ];

  const SCREENSHOTS = [
    { src: '/assets/games/Screenshots/WheelYouDrive_screenshot-1.jpg', alt: 'Wheel You Drive? gameplay screenshot 1' },
    { src: '/assets/games/Screenshots/WheelYouDrive_screenshot-2.jpg', alt: 'Wheel You Drive? gameplay screenshot 2' },
    { src: '/assets/games/Screenshots/WheelYouDrive_screenshot-3.jpg', alt: 'Wheel You Drive? gameplay screenshot 3' },
    { src: '/assets/games/Screenshots/WheelYouDrive_screenshot-5.jpg', alt: 'Wheel You Drive? gameplay screenshot 4' },
    { src: '/assets/games/Screenshots/WheelYouDrive_screenshot-6.jpg', alt: 'Wheel You Drive? gameplay screenshot 5' },
    { src: '/assets/games/Screenshots/WheelYouDrive_screenshot-7.jpg', alt: 'Wheel You Drive? gameplay screenshot 6' }
  ];

  const GALLERY_PHOTOS = [
    { src: '/assets/gallery/IGDC 2026/G1793418879_826973090.jpg', tag: 'IGDC 2026', caption: 'IGDC 2026' },
    { src: '/assets/gallery/IGDC 2026/G1793419235_449910845.jpg', tag: 'IGDC 2026', caption: 'IGDC 2026' },
    { src: '/assets/gallery/IGDC 2026/G1793419239_421588980.jpg', tag: 'IGDC 2026', caption: 'IGDC 2026' },
    { src: '/assets/gallery/IGDC 2026/G1794809129_231706365.jpg', tag: 'IGDC 2026', caption: 'IGDC 2026' },
    { src: '/assets/gallery/IGDC 2026/G1794810421_629780741.jpg', tag: 'IGDC 2026', caption: 'IGDC 2026' },
    { src: '/assets/gallery/IGDC 2026/G1794811464_517075099.jpg', tag: 'IGDC 2026', caption: 'IGDC 2026' },
    { src: '/assets/gallery/IGDC 2026/photo (1).jpg',             tag: 'IGDC 2026', caption: 'IGDC 2026' },
    { src: '/assets/gallery/IGDC 2026/photo (4).jpg',             tag: 'IGDC 2026', caption: 'IGDC 2026' },
    { src: '/assets/gallery/IGDC 2026/photo(4).jpg',              tag: 'IGDC 2026', caption: 'IGDC 2026' },
    { src: '/assets/gallery/IGDC 2026/photo(7).jpg',              tag: 'IGDC 2026', caption: 'IGDC 2026' },
    { src: '/assets/gallery/IGDC 2026/photo(8).jpg',              tag: 'IGDC 2026', caption: 'IGDC 2026' },
    { src: '/assets/gallery/IGDC 2026/photo(9).jpg',              tag: 'IGDC 2026', caption: 'IGDC 2026' },
    { src: '/assets/gallery/IGDC 2026/Photo_1.png',               tag: 'IGDC 2026', caption: 'IGDC 2026' },
    { src: '/assets/gallery/IGDC 2026/Photo_2.png',               tag: 'IGDC 2026', caption: 'IGDC 2026' },
  ];

  const ASSET_SETS = {
    videos:      [],
    screenshots: SCREENSHOTS.map((s, i) => ({ ...s, label: `Screenshot 0${i+1}`, fit: 'cover' })),
    keyart:      [{ src: '/assets/games/WheelYouDrive_hero.png',        alt: 'Key art',       label: 'Key Art',     fit: 'cover' }],
    logos:       [{ src: '/assets/games/wheel-you-drive.png',           alt: 'Game logo',     label: 'Game Logo',   fit: 'contain' }],
    icons:       [{ src: '/assets/games/WheelYouDrive_icon.png',    alt: 'Game icon',     label: 'Game Icon',   fit: 'contain' }]
  };

  const ABOUT_BLOCKS = [
    {
      title: 'About Wheel You Drive?',
      body: 'Grab a friend and take control of the same RC car in this chaotic 2-player co-op game! Each player controls a different part of the car, so you\'ll need to communicate, coordinate your movement, and somehow make it through every obstacle together.'
    },
    {
      title: 'Two Players, One RC Car!',
      body: 'You and your friend share control of the same RC car. Work together, coordinate your movements, and try to reach the end of each level without driving straight off the track!'
    },
    {
      title: 'Drive Together!',
      body: 'Controlling the car is a team effort. Communicate with your friend, time your movements, and learn how to drive together.'
    },
    {
      title: 'Overcome Obstacles!',
      body: 'Make your way through ramps, narrow paths, jumps, moving obstacles, and other challenges designed to test your teamwork.'
    },
    {
      title: 'Mistakes Will Happen!',
      body: 'One wrong move can send your RC car flying off the course. Try again, improve your coordination, and see if you can finally make it to the end.'
    }
  ];

  const PRIVACY_SECTIONS = [
    { title: 'Who We Are', body: 'Coding Mantis Games (OPC) Private Limited operates this website. This policy explains how we handle personal data collected through the website and links to third-party services.' },
    { title: 'Information You Choose to Provide', body: 'If you contact us by email or through one of the forms on this website, we receive the information you provide, such as your name, email address, phone number, message, résumé or portfolio links, and any other details you include.' },
    { title: 'How Our Forms Work', body: 'The contact, press, and careers forms on this website are submitted through Formspree, a third-party form service that receives the information you enter and forwards it to us by email. Formspree processes this information on our behalf under its own privacy policy.' },
    { title: 'How We Use Information', body: 'When we receive personal information from you, we use it to respond to your enquiry, assess an application, discuss a collaboration, provide requested support, maintain our records, and comply with legal obligations. We do not sell personal information.' },
    { title: 'Cookies, Analytics, and Embedded Content', body: 'This website does not use its own analytics or advertising cookies. Some pages load content from third parties, which may receive your IP address and may set their own cookies: fonts from Google Fonts, trailer videos from YouTube (using its privacy-enhanced embed, only after you press play), and a Steam store widget from Valve on the game press kit page. Links to services such as Steam, Calendly, and our social media pages take you to websites governed by their own privacy policies.' },
    { title: 'Sharing and Service Providers', body: 'We may share personal information only with service providers that help us operate the website or respond to enquiries, when required by law, or when necessary to protect the rights, property, or safety of Coding Mantis Games.' },
    { title: 'Retention and Security', body: 'We keep personal information only for as long as it is reasonably needed for the purpose it was collected, including responding to your request or meeting legal requirements.' },
    { title: 'Your Choices and Rights', body: 'You can ask us to access, correct, update, or delete personal information you have provided, or withdraw consent where processing is based on consent. To make a request, email us using the contact details below.' },
    { title: "Children's Privacy", body: 'Our website is not directed to children. Please do not send us personal information relating to a child unless you are authorised to do so.' },
    { title: 'Changes to This Policy', body: 'We may update this policy when our website, data practices, or legal obligations change. The latest version will always be posted on this page with an updated date.' }
  ];

  // ============================================================
  // STATE
  // ============================================================
  const currentPage = document.body.dataset.page || 'home';
  let activeGame = 0;
  let openMenu = null; // 'games' | 'menu' | null
  let activeLogo = 0;
  let activeAssetTab = 'screenshots';
  let aboutOpen = false;
  let lightboxIndex = null;
  let lightboxItems = [];
  let mobileMenuOpen = false;
  let carouselTimer = null;

  // ============================================================
  // DOM HELPERS
  // ============================================================
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const el = (tag, attrs = {}, ...children) => {
    const e = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (k === 'className') e.className = v;
      else if (k === 'innerHTML') e.innerHTML = v;
      else if (k === 'textContent') e.textContent = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2).toLowerCase(), v);
      else e.setAttribute(k, v);
    });
    children.forEach(c => {
      if (typeof c === 'string') e.appendChild(document.createTextNode(c));
      else if (c) e.appendChild(c);
    });
    return e;
  };

  // ============================================================
  // RENDER: SOCIAL LINKS
  // ============================================================
  function renderSocialLinks(container, dark = false) {
    container.innerHTML = '';
    SOCIALS.forEach(s => {
      const a = el('a', { href: s.href, 'aria-label': s.label, target: '_blank', rel: 'noopener noreferrer' });
      const img = el('img', { src: s.icon, alt: '' });
      if (dark) img.style.filter = 'brightness(0)';
      a.appendChild(img);
      container.appendChild(a);
    });
  }

  // ============================================================
  // RENDER: FOOTER
  // ============================================================
  function renderFooter() {
    const footerNavEl = $('#footer-nav');
    if (footerNavEl) {
      footerNavEl.innerHTML = '';
      FOOTER_LINKS.forEach(l => {
        footerNavEl.appendChild(el('a', { href: l.href, textContent: l.label }));
      });
    }

    const footerSocials = $('#footer-socials');
    if (footerSocials) renderSocialLinks(footerSocials, false);
  }

  // ============================================================
  // RENDER: MEGA MENU — GAMES
  // ============================================================
  function renderGamesMenu() {
    const grid = $('#games-menu-grid');
    if (!grid) return;
    grid.innerHTML = '';

    GAMES.forEach(g => {
      const card = el('a', { href: g.href, className: 'game-card' });

      const artImg = el('img', { src: g.menuImage || g.image, alt: g.name, className: 'card-art' });
      const scrim = el('div', { className: 'card-scrim' });
      const content = el('div', { className: 'card-content' });
      const title = el('h3', { className: 'card-title', textContent: g.name });
      content.appendChild(title);
      card.append(artImg, scrim, content);
      grid.appendChild(card);
    });

    // Coming soon card
    const soon = el('div', { className: 'coming-soon-card' });
    const kicker = el('span', { className: 'kicker tone-paper', textContent: 'In development' });
    const title = el('p', { innerHTML: '<strong>More games<br>coming soon</strong>' });
    title.style.cssText = 'margin:0; font: 800 clamp(20px,1.65vw,25px)/1.06 var(--font-headline); letter-spacing: var(--tracking-display); text-transform: uppercase;';
    const sub = el('span', { textContent: "Stay tuned for what's next." });
    sub.style.cssText = 'font: 400 var(--text-body-sm)/1.35 var(--font-body); color: var(--mantis-300);';
    soon.append(kicker, title, sub);
    grid.appendChild(soon);
  }

  // ============================================================
  // RENDER: MEGA MENU — SITE
  // ============================================================
  function renderSiteMenu() {
    const cols = $('#menu-cols');
    if (!cols) return;
    cols.innerHTML = '';

    MENU_COLUMNS.forEach(col => {
      const colEl = el('div', { className: 'menu-col' });
      const heading = el('h3', { textContent: col.title });
      colEl.appendChild(heading);
      col.links.forEach(l => {
        colEl.appendChild(el('a', { href: l.href, textContent: l.label }));
      });
      cols.appendChild(colEl);
    });

    const menuSocials = $('#menu-socials');
    if (menuSocials) renderSocialLinks(menuSocials, false);
  }

  // ============================================================
  // RENDER: HOME GALLERY PREVIEW
  // ============================================================
  function renderHomeGalleryPreview() {
    const grid = document.getElementById('home-gallery-grid');
    if (!grid || grid.hasChildNodes()) return;

    // Pick first 5 photos
    const preview = GALLERY_PHOTOS.slice(0, 5);
    preview.forEach((photo, i) => {
      const item = document.createElement('div');
      item.className = 'hg-item';
      const img = document.createElement('img');
      img.src = photo.src;
      img.alt = `Coding Mantis Games at ${photo.caption}, photo ${i + 1}`;
      img.loading = i === 0 ? 'eager' : 'lazy';
      img.draggable = false;
      const tag = document.createElement('span');
      tag.className = 'hg-tag';
      tag.textContent = photo.tag;
      item.appendChild(img);
      item.appendChild(tag);
      item.addEventListener('click', () => { window.location.href = '/gallery/'; });
      grid.appendChild(item);
    });
  }

  // RENDER: HOME GAMES SECTION
  // ============================================================
  function renderHomeGames() {
    updateGameDisplay();
    startCarousel();
  }

  function updateGameDisplay() {
    const game = GAMES[activeGame];
    if (!game) return;

    const bgImg = $('#home-game-bg-img');
    if (bgImg) bgImg.src = game.image;

    const nameEl = $('#home-game-name');
    if (nameEl) nameEl.textContent = game.name;

    const descEl = $('#home-game-desc');
    if (descEl) descEl.textContent = game.description;

    const btnsEl = $('#home-game-btns');
    if (btnsEl) {
      btnsEl.innerHTML = '';
      game.links.forEach(l => {
        const a = el('a', { href: l.url, className: 'btn btn-paper', textContent: l.label });
        if (!l.url.startsWith('/')) {
          a.setAttribute('target', '_blank');
          a.setAttribute('rel', 'noopener noreferrer');
        }
        btnsEl.appendChild(a);
      });
    }
  }

  function startCarousel() {
    clearInterval(carouselTimer);
    if (GAMES.length <= 1) return;
    carouselTimer = setInterval(() => {
      activeGame = (activeGame + 1) % GAMES.length;
      updateGameDisplay();
    }, 6000);
  }

  function stopCarousel() { clearInterval(carouselTimer); }

  // ============================================================
  // FORM VALIDATION (shared by all forms)
  // ============================================================
  function validateForm(form, errorEl) {
    // Accept links typed without https:// (e.g. "www.site.com")
    form.querySelectorAll('input[type="url"]').forEach(f => {
      const v = f.value.trim();
      if (v && !/^[a-z][a-z0-9+.-]*:\/\//i.test(v)) f.value = 'https://' + v;
    });

    let message = '';
    const fields = Array.from(form.querySelectorAll('input, select, textarea'));
    if (fields.some(f => f.required && !f.value.trim())) {
      message = 'Please fill in all required fields.';
    } else if (fields.some(f => f.type === 'email' && f.value.trim() && !f.checkValidity())) {
      message = 'Please enter a valid email address.';
    } else if (fields.some(f => f.type === 'url' && f.value.trim() && !f.checkValidity())) {
      message = 'Please enter a valid link (for example https://drive.google.com/...).';
    }

    if (errorEl) {
      const p = errorEl.querySelector('p');
      if (p && message) p.textContent = message;
      errorEl.classList.toggle('visible', !!message);
    }
    return !message;
  }

  // ============================================================
  // RENDER: CONTACT FORM
  // ============================================================
  function renderContactForm(formId, subjects, successId) {
    const selectEl = $(`#${formId} select[name="subject"]`);
    if (selectEl) {
      selectEl.innerHTML = '<option value="" disabled selected>Choose one</option>';
      subjects.forEach(s => {
        selectEl.appendChild(el('option', { value: s, textContent: s }));
      });
    }

    const form = document.getElementById(formId);
    if (form) {
      const errorId = successId.replace('success', 'error');
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!validateForm(form, document.getElementById(errorId))) return;
        const data = new FormData(form);
        const submitBtn = form.querySelector('[type="submit"]');
        if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Sending…'; }
        try {
          const res = await fetch('https://formspree.io/f/xyeevrbk', {
            method: 'POST', body: data, headers: { Accept: 'application/json' }
          });
          if (res.ok) {
            form.reset();
            const success = document.getElementById(successId);
            if (success) success.classList.add('visible');
            setTimeout(() => { if (success) success.classList.remove('visible'); }, 6000);
          } else {
            alert('Something went wrong. Please try again.');
          }
        } catch {
          alert('Network error. Please check your connection and try again.');
        } finally {
          if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = 'Send'; }
        }
      });
    }
  }

  // ============================================================
  // RENDER: PRESS KIT LOGO SELECTOR
  // ============================================================
  function renderLogoSelector() {
    const picker = $('#logo-picker');
    const stageImg = $('#logo-stage-img');
    const stageWrap = $('#logo-stage-wrap');
    const dlBtn = $('#logo-dl-btn');
    const logoName = $('#logo-stage-name');

    if (!picker || !stageImg) return;

    function update(idx) {
      activeLogo = idx;
      const logo = LOGOS[idx];
      stageImg.src = logo.src;
      stageImg.alt = logo.name;
      if (stageWrap) stageWrap.classList.toggle('dark', logo.dark);
      if (dlBtn) {
        dlBtn.href = logo.src;
        dlBtn.download = logo.src.split('/').pop();
      }
      if (logoName) logoName.textContent = logo.name;

      $$('button', picker).forEach((b, i) => b.classList.toggle('active', i === idx));
    }

    picker.innerHTML = '';
    LOGOS.forEach((logo, i) => {
      const btn = el('button', { type: 'button', textContent: logo.label });
      btn.addEventListener('click', () => update(i));
      picker.appendChild(btn);
    });

    update(0);
  }

  // ============================================================
  // RENDER: STUDIO FACTS
  // ============================================================
  function renderStudioFacts(listId) {
    const list = document.getElementById(listId);
    if (!list) return;
    list.innerHTML = '';
    STUDIO_FACTS.forEach(f => {
      const li = el('li');
      li.innerHTML = `<span class="fact-label">${f.label}</span><span class="fact-value">${f.value}</span>`;
      list.appendChild(li);
    });
  }

  function renderGameFacts(listId) {
    const list = document.getElementById(listId);
    if (!list) return;
    list.innerHTML = '';
    GAME_FACTS.forEach(f => {
      const li = el('li');
      li.innerHTML = `<span class="fact-label">${f.label}</span><span class="fact-value">${f.value}</span>`;
      list.appendChild(li);
    });
  }

  // ============================================================
  // RENDER: SCREENSHOTS (game page)
  // ============================================================
  function renderScreenshots() {
    const grid = $('#game-screenshots-grid');
    if (!grid) return;
    grid.innerHTML = '';
    SCREENSHOTS.forEach((shot, i) => {
      const plate = el('div', { className: 'screenshot-plate', tabindex: '0', 'aria-label': `View ${shot.alt}` });
      const img = el('img', { src: shot.src, alt: shot.alt, loading: 'lazy' });
      plate.appendChild(img);
      plate.addEventListener('click', () => openLightbox(SCREENSHOTS, i));
      plate.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') openLightbox(SCREENSHOTS, i); });
      grid.appendChild(plate);
    });
  }

  // ============================================================
  // RENDER: ASSET TABS (game press kit)
  // ============================================================
  function renderAssetTabs() {
    const tabBar = $('#asset-tab-bar');
    if (!tabBar) return;

    const tabs = [
      { id: 'videos',      label: 'Videos (1)' },
      { id: 'screenshots', label: `Screenshots (${SCREENSHOTS.length})` },
      { id: 'keyart',      label: 'Key Art (1)' },
      { id: 'logos',       label: 'Logos (1)' },
      { id: 'icons',       label: 'Icons (1)' }
    ];

    tabBar.innerHTML = '';
    tabs.forEach(t => {
      const btn = el('button', { type: 'button', textContent: t.label });
      btn.classList.toggle('active', t.id === activeAssetTab);
      btn.addEventListener('click', () => switchAssetTab(t.id));
      tabBar.appendChild(btn);
    });

    renderAssetContent();
  }

  function switchAssetTab(tabId) {
    activeAssetTab = tabId;
    $$('#asset-tab-bar button').forEach(b => b.classList.remove('active'));
    const activeBtn = $(`#asset-tab-bar button:nth-child(${['videos','screenshots','keyart','logos','icons'].indexOf(tabId)+1})`);
    if (activeBtn) activeBtn.classList.add('active');
    renderAssetContent();
  }

  function renderAssetContent() {
    const content = $('#asset-content');
    if (!content) return;
    content.innerHTML = '';

    if (activeAssetTab === 'videos') {
      const frame = el('div', { className: 'video-frame' });
      frame.style.maxWidth = '100%';
      const placeholder = el('div', { className: 'video-placeholder' });
      const posterImg = el('img', { src: '/assets/games/WheelYouDrive_hero-web.jpg', alt: '' });
      const playBtn = el('div', { className: 'video-play-btn', innerHTML: '▶' });
      placeholder.append(posterImg, playBtn);
      placeholder.addEventListener('click', () => {
        frame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/s7fbn5qViWA?autoplay=1" title="Wheel You Drive? trailer" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
      });
      frame.appendChild(placeholder);
      content.appendChild(frame);
      return;
    }

    const items = ASSET_SETS[activeAssetTab] || [];
    if (items.length === 0) {
      content.innerHTML = '<p style="color: var(--text-muted); padding: 20px 0;">No assets in this category yet.</p>';
      return;
    }

    const grid = el('div', { className: 'asset-grid' });
    items.forEach((item, i) => {
      const tile = el('div', { className: 'asset-tile' });
      const thumb = el('div', { className: 'asset-thumb' });
      const img = el('img', { src: item.src, alt: '', loading: 'lazy' });
      if (item.fit === 'contain') img.className = 'contain';
      const viewBtn = el('button', { type: 'button', className: 'view-btn', 'aria-label': `View ${item.label}` });
      viewBtn.innerHTML = `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><line x1="10.5" y1="7.6" x2="10.5" y2="13.4"/><line x1="7.6" y1="10.5" x2="13.4" y2="10.5"/><line x1="15.4" y1="15.4" x2="20" y2="20"/></svg>`;
      const dlBtn = el('a', { href: item.src, download: item.src.split('/').pop(), className: 'asset-dl', 'aria-label': `Download ${item.label}` });
      dlBtn.innerHTML = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 3v12"/><path d="M6.5 10.5 12 16l5.5-5.5"/><path d="M4 20h16"/></svg>`;

      viewBtn.addEventListener('click', () => openLightbox(items, i));
      thumb.append(img, viewBtn, dlBtn);

      const label = el('p', { className: 'asset-label', textContent: item.label });
      tile.append(thumb, label);
      grid.appendChild(tile);
    });
    content.appendChild(grid);
  }

  // ============================================================
  // LIGHTBOX
  // ============================================================
  function openLightbox(items, index) {
    lightboxItems = items;
    lightboxIndex = index;
    updateLightbox();
    const lb = $('#lightbox');
    if (lb) {
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeLightbox() {
    const lb = $('#lightbox');
    if (lb) lb.classList.remove('open');
    document.body.style.overflow = '';
    lightboxIndex = null;
    lightboxItems = [];
  }

  function updateLightbox() {
    if (lightboxIndex === null || !lightboxItems.length) return;
    const item = lightboxItems[lightboxIndex];
    const img = $('#lightbox-img');
    const label = $('#lightbox-label');
    const meta = $('#lightbox-meta');
    const dlBtn = $('#lightbox-dl');
    const thumbs = $('#lightbox-thumbs');

    if (img) img.src = item.src || item.image || '';
    if (img) img.alt = item.alt || item.label || '';
    if (label) label.textContent = item.alt || item.label || '';
    if (meta) meta.textContent = (item.src || item.image || '').split('/').pop() || '';
    if (dlBtn) {
      dlBtn.href = item.src || item.image || '';
      dlBtn.download = (item.src || item.image || '').split('/').pop();
    }

    if (thumbs) {
      thumbs.innerHTML = '';
      lightboxItems.forEach((t, i) => {
        const btn = el('button', { type: 'button', 'aria-label': `View ${t.alt || t.label || ''}` });
        btn.classList.toggle('active', i === lightboxIndex);
        const tImg = el('img', { src: t.src || t.image || '', alt: '' });
        btn.appendChild(tImg);
        btn.addEventListener('click', () => { lightboxIndex = i; updateLightbox(); });
        thumbs.appendChild(btn);
      });
    }
  }

  // ============================================================
  // ABOUT GAME TOGGLE
  // ============================================================
  function renderAboutGame() {
    const container = $('#about-game-blocks');
    if (!container) return;

    function render() {
      container.innerHTML = '';
      const visible = aboutOpen ? ABOUT_BLOCKS : ABOUT_BLOCKS.slice(0, 2);
      visible.forEach(b => {
        const block = el('div', { className: 'about-block' });
        block.innerHTML = `<h3>${b.title}</h3><p>${b.body}</p>`;
        container.appendChild(block);
      });
      if (aboutOpen) {
        const callout = el('p');
        callout.style.cssText = 'margin: 0 0 var(--space-6); max-width: var(--width-prose); font: 700 var(--text-lead)/1.35 var(--font-heading); color: var(--text-strong); text-wrap: pretty;';
        callout.textContent = 'Grab a friend, take control of the RC car, and find out how good your teamwork really is. Two players. One RC car. Good luck!';
        container.appendChild(callout);
      }
    }

    render();

    const toggleBtn = $('#about-toggle');
    if (toggleBtn) {
      toggleBtn.textContent = aboutOpen ? 'Show less' : 'Show more';
      toggleBtn.addEventListener('click', () => {
        aboutOpen = !aboutOpen;
        render();
        const btn = $('#about-toggle');
        if (btn) btn.textContent = aboutOpen ? 'Show less' : 'Show more';
      });
    }
  }

  // ============================================================
  // NAVIGATION (MENUS)
  // ============================================================
  function closeAllMenus() {
    openMenu = null;
    updateMenuState();
    updateHeaderStyle();
  }

  let menuOpenScrollY = 0;

  function toggleMenu(which) {
    openMenu = openMenu === which ? null : which;
    menuOpenScrollY = window.scrollY;
    updateMenuState();
    updateHeaderStyle();
  }

  const PAGE_ACCENT = {
    home: 'friends', game: 'family', press: 'family',
    gamekit: 'good-times', careers: 'couples',
    contact: 'friends', privacy: 'family', gallery: 'friends', '404': 'friends'
  };

  function updateMenuState() {
    const gamesMenu = $('#mega-menu-games');
    const siteMenu  = $('#mega-menu-site');
    const gamesBtn  = $('#btn-games-menu');
    const menuBtn   = $('#btn-site-menu');

    if (gamesMenu) gamesMenu.classList.toggle('open', openMenu === 'games');
    if (siteMenu)  siteMenu.classList.toggle('open', openMenu === 'menu');
    if (gamesBtn)  gamesBtn.setAttribute('aria-expanded', String(openMenu === 'games'));
    if (menuBtn)   menuBtn.setAttribute('aria-expanded', String(openMenu === 'menu'));

    if (siteMenu) {
      siteMenu.setAttribute('data-accent', PAGE_ACCENT[currentPage] || 'friends');
    }
  }

  function updateHeaderStyle() {
    const header = $('.site-header');
    if (!header) return;

    // Pages whose top section has a dark background — use white logo/text
    const darkTopPages = ['game', 'gamekit'];
    if (darkTopPages.includes(currentPage) || openMenu) {
      header.classList.add('over-dark');
    } else {
      header.classList.remove('over-dark');
    }

    if (openMenu) {
      header.classList.add('menu-open');
    } else {
      header.classList.remove('menu-open');
    }
  }

  // ============================================================
  // MOBILE MENU
  // ============================================================
  function renderMobileMenu() {
    const nav = $('#mobile-nav');
    if (!nav) return;
    nav.innerHTML = '';

    const sections = [
      {
        heading: 'Games',
        links: GAMES.map(g => ({ label: g.name, href: g.href }))
      },
      {
        heading: 'Studio',
        links: STUDIO_LINKS
      },
      {
        heading: 'Resources',
        links: RESOURCE_LINKS
      }
    ];

    sections.forEach(section => {
      const heading = el('p', { className: 'mobile-nav-heading', textContent: section.heading });
      nav.appendChild(heading);
      section.links.forEach(l => {
        nav.appendChild(el('a', { href: l.href, className: 'mobile-nav-link', textContent: l.label }));
      });
    });

    const mSocials = $('#mobile-socials');
    if (mSocials) renderSocialLinks(mSocials, false);
  }

  function openMobileMenu() {
    mobileMenuOpen = true;
    const menu = $('#mobile-menu');
    if (menu) menu.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    mobileMenuOpen = false;
    const menu = $('#mobile-menu');
    if (menu) menu.classList.remove('open');
    document.body.style.overflow = '';
  }

  // ============================================================
  // RENDER: GALLERY PAGE
  // ============================================================
  let galleryInitDone = false;
  let galleryLightboxPhotos = [];
  let galleryLightboxIndex = 0;

  function renderGallery() {
    if (galleryInitDone) return;
    galleryInitDone = true;

    const filterBar = document.getElementById('gallery-filter-bar');
    const grid = document.getElementById('gallery-grid');
    if (!filterBar || !grid) return;

    // Build unique tag list
    const tags = [];
    GALLERY_PHOTOS.forEach(p => { if (!tags.includes(p.tag)) tags.push(p.tag); });

    // Filter buttons with counts
    filterBar.innerHTML = '';
    const allBtn = el('button', { type: 'button', textContent: 'All (' + GALLERY_PHOTOS.length + ')', className: 'gallery-filter-btn active' });
    allBtn.addEventListener('click', () => setGalleryFilter(null));
    filterBar.appendChild(allBtn);
    tags.forEach(tag => {
      const count = GALLERY_PHOTOS.filter(p => p.tag === tag).length;
      const btn = el('button', { type: 'button', textContent: tag + ' (' + count + ')', className: 'gallery-filter-btn' });
      btn.dataset.tag = tag;
      btn.addEventListener('click', () => setGalleryFilter(tag));
      filterBar.appendChild(btn);
    });

    // Build grid items
    grid.innerHTML = '';
    GALLERY_PHOTOS.forEach((photo, i) => {
      const item = el('div', { className: 'gallery-item', 'data-tag': photo.tag });
      const img = el('img', { src: photo.src, alt: `Coding Mantis Games at ${photo.caption}, photo ${i + 1}`, loading: 'lazy', draggable: 'false' });
      const info = el('div', { className: 'gallery-item-info' });
      info.innerHTML = `<span class="gallery-item-tag">${photo.tag}</span><span class="gallery-item-caption">${photo.caption}</span>`;
      item.appendChild(img);
      item.appendChild(info);
      item.addEventListener('click', () => openGalleryLightbox(i));
      item.addEventListener('contextmenu', e => e.preventDefault());
      img.addEventListener('contextmenu', e => e.preventDefault());
      grid.appendChild(item);
    });

    galleryLightboxPhotos = GALLERY_PHOTOS.slice();
    setupGalleryLightbox();
  }

  function setGalleryFilter(tag) {
    $$('.gallery-filter-btn').forEach(btn => {
      btn.classList.toggle('active', tag === null ? !btn.dataset.tag : btn.dataset.tag === tag);
    });
    $$('.gallery-item').forEach(item => {
      item.style.display = (!tag || item.dataset.tag === tag) ? '' : 'none';
    });
    galleryLightboxPhotos = tag ? GALLERY_PHOTOS.filter(p => p.tag === tag) : GALLERY_PHOTOS.slice();
  }

  function openGalleryLightbox(globalIndex) {
    const activeBtnTag = document.querySelector('.gallery-filter-btn.active[data-tag]');
    galleryLightboxPhotos = activeBtnTag
      ? GALLERY_PHOTOS.filter(p => p.tag === activeBtnTag.dataset.tag)
      : GALLERY_PHOTOS.slice();
    const src = GALLERY_PHOTOS[globalIndex].src;
    const idx = galleryLightboxPhotos.findIndex(p => p.src === src);
    galleryLightboxIndex = idx >= 0 ? idx : 0;
    updateGalleryLightboxPhoto();
    document.getElementById('gallery-lightbox').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function updateGalleryLightboxPhoto() {
    const photo = galleryLightboxPhotos[galleryLightboxIndex];
    document.getElementById('lightbox-img').src = photo.src;
    document.getElementById('lightbox-img').alt = photo.caption;
    document.getElementById('lightbox-tag').textContent = photo.tag;
    document.getElementById('lightbox-text').textContent = photo.caption;
    document.getElementById('lightbox-counter').textContent =
      (galleryLightboxIndex + 1) + ' / ' + galleryLightboxPhotos.length;
  }

  function closeGalleryLightbox() {
    document.getElementById('gallery-lightbox').classList.add('hidden');
    document.body.style.overflow = '';
  }

  function setupGalleryLightbox() {
    const lb = document.getElementById('gallery-lightbox');
    if (!lb || lb.dataset.ready) return;
    lb.dataset.ready = '1';

    document.getElementById('lightbox-close-gallery').addEventListener('click', closeGalleryLightbox);
    document.getElementById('lightbox-prev-gallery').addEventListener('click', () => {
      galleryLightboxIndex = (galleryLightboxIndex - 1 + galleryLightboxPhotos.length) % galleryLightboxPhotos.length;
      updateGalleryLightboxPhoto();
    });
    document.getElementById('lightbox-next-gallery').addEventListener('click', () => {
      galleryLightboxIndex = (galleryLightboxIndex + 1) % galleryLightboxPhotos.length;
      updateGalleryLightboxPhoto();
    });
    lb.addEventListener('click', e => { if (e.target === lb) closeGalleryLightbox(); });
    document.getElementById('lightbox-img').addEventListener('contextmenu', e => e.preventDefault());
    document.addEventListener('keydown', e => {
      if (lb.classList.contains('hidden')) return;
      if (e.key === 'Escape') closeGalleryLightbox();
      if (e.key === 'ArrowLeft') {
        galleryLightboxIndex = (galleryLightboxIndex - 1 + galleryLightboxPhotos.length) % galleryLightboxPhotos.length;
        updateGalleryLightboxPhoto();
      }
      if (e.key === 'ArrowRight') {
        galleryLightboxIndex = (galleryLightboxIndex + 1) % galleryLightboxPhotos.length;
        updateGalleryLightboxPhoto();
      }
    });
  }

  // ============================================================
  // PAGE SETUP (each page is its own HTML file; <body data-page="...">)
  // ============================================================
  function setupCurrentPage() {
    if (currentPage === 'home') { renderHomeGames(); renderHomeGalleryPreview(); }

    if (currentPage === 'press') {
      renderLogoSelector();
      renderStudioFacts('studio-facts-list');
    }

    if (currentPage === 'gamekit') {
      renderAboutGame();
      renderAssetTabs();
      renderGameFacts('game-facts-list');
    }

    if (currentPage === 'contact') {
      const contactSocials = $('#contact-socials');
      if (contactSocials) renderSocialLinks(contactSocials, true);
    }

    if (currentPage === 'gallery') renderGallery();
  }

  // Send visitors with old links (e.g. /#press) to the new page address
  function redirectOldHashLink() {
    const hash = window.location.hash.replace('#', '');
    const target = OLD_HASH_ROUTES[hash];
    if (currentPage === 'home' && target && target !== '/') {
      window.location.replace(target);
      return true;
    }
    return false;
  }

  // ============================================================
  // SCROLL REVEAL (Intersection Observer)
  // ============================================================
  let revealObserver;

  function observeReveals() {
    const reveals = $$('.reveal');
    if (!revealObserver) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
    }
    reveals.forEach(r => {
      if (!r.classList.contains('in-view')) {
        revealObserver.observe(r);
      }
    });
  }

  // ============================================================
  // PAGE SWITCHER
  // ============================================================
  // ============================================================
  // INIT FORMS
  // ============================================================
  function initForms() {
    renderContactForm('contact-form-home', SUBJECT_OPTIONS, 'contact-success-home');
    renderContactForm('contact-form-page', SUBJECT_OPTIONS, 'contact-success-page');
    renderContactForm('press-contact-form', PRESS_SUBJECTS, 'press-contact-success');

    // Careers form
    const careersForm = $('#careers-form');
    if (careersForm) {
      careersForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!validateForm(careersForm, $('#careers-error'))) return;
        const data = new FormData(careersForm);
        const submitBtn = careersForm.querySelector('[type="submit"]');
        if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Sending…'; }
        try {
          const res = await fetch('https://formspree.io/f/xzeewnke', {
            method: 'POST', body: data, headers: { Accept: 'application/json' }
          });
          if (res.ok) {
            careersForm.reset();
            const success = $('#careers-success');
            if (success) success.classList.add('visible');
            setTimeout(() => { if (success) success.classList.remove('visible'); }, 6000);
          } else {
            alert('Something went wrong. Please try again.');
          }
        } catch {
          alert('Network error. Please check your connection and try again.');
        } finally {
          if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = 'Send Application'; }
        }
      });
    }
  }

  // ============================================================
  // INIT PRIVACY
  // ============================================================
  function renderPrivacy() {
    const article = $('#privacy-article');
    if (!article) return;
    article.innerHTML = '';
    PRIVACY_SECTIONS.forEach(sec => {
      const section = el('section', { className: 'policy-section' });
      section.innerHTML = `<h2>${sec.title}</h2><p>${sec.body}</p>`;
      article.appendChild(section);
    });
    // Add contact section
    const contactSec = el('section', { className: 'policy-section' });
    contactSec.innerHTML = `<h2>Contact Us</h2><p>For privacy questions or requests, email <a href="mailto:studio@codingmantisgames.com" style="color:var(--text-strong);font-weight:700;text-decoration:underline;text-decoration-color:var(--accent);text-decoration-thickness:2px;text-underline-offset:3px;">studio@codingmantisgames.com</a> or use our <a href="/contact/" style="color:var(--text-strong);font-weight:700;text-decoration:underline;text-decoration-color:var(--accent);text-decoration-thickness:2px;text-underline-offset:3px;">contact page</a>.</p>`;
    article.appendChild(contactSec);
  }

  // ============================================================
  // EVENT LISTENERS
  // ============================================================
  function bindEvents() {
    // Games menu button
    const gamesMenuBtn = $('#btn-games-menu');
    if (gamesMenuBtn) gamesMenuBtn.addEventListener('click', () => toggleMenu('games'));

    // Site menu button
    const siteMenuBtn = $('#btn-site-menu');
    if (siteMenuBtn) siteMenuBtn.addEventListener('click', () => toggleMenu('menu'));

    // Close menus on overlay click (click on main content)
    document.addEventListener('click', (e) => {
      if (openMenu && !e.target.closest('.mega-menu') && !e.target.closest('.site-header')) {
        closeAllMenus();
      }
    });

    // Close menus once the page is scrolled a little
    window.addEventListener('scroll', () => {
      if (openMenu && Math.abs(window.scrollY - menuOpenScrollY) > 40) closeAllMenus();
    }, { passive: true });

    // Escape key to close menus / lightbox / mobile menu
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (lightboxIndex !== null) closeLightbox();
        else if (openMenu) closeAllMenus();
        else if (mobileMenuOpen) closeMobileMenu();
      }
    });

    // Mobile hamburger
    const hamburger = $('#hamburger');
    if (hamburger) hamburger.addEventListener('click', () => {
      if (mobileMenuOpen) closeMobileMenu();
      else openMobileMenu();
    });

    // Mobile menu close
    const mobileClose = $('#mobile-close');
    if (mobileClose) mobileClose.addEventListener('click', closeMobileMenu);

    // Home: pause carousel on hover
    const homeGames = $('.home-games');
    if (homeGames) {
      homeGames.addEventListener('mouseenter', stopCarousel);
      homeGames.addEventListener('mouseleave', () => { if (currentPage === 'home') startCarousel(); });
    }

    // Carousel prev/next
    const prevBtn = $('#carousel-prev');
    const nextBtn = $('#carousel-next');
    if (prevBtn) prevBtn.addEventListener('click', () => {
      stopCarousel();
      activeGame = (activeGame - 1 + GAMES.length) % GAMES.length;
      updateGameDisplay();
      startCarousel();
    });
    if (nextBtn) nextBtn.addEventListener('click', () => {
      stopCarousel();
      activeGame = (activeGame + 1) % GAMES.length;
      updateGameDisplay();
      startCarousel();
    });

    // Lightbox close/nav
    const lbClose = $('#lightbox-close');
    if (lbClose) lbClose.addEventListener('click', closeLightbox);

    const lbPrev = $('#lightbox-prev');
    if (lbPrev) lbPrev.addEventListener('click', () => {
      lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
      updateLightbox();
    });

    const lbNext = $('#lightbox-next');
    if (lbNext) lbNext.addEventListener('click', () => {
      lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
      updateLightbox();
    });

    // Game page trailer
    const trailerPlaceholder = $('#trailer-placeholder');
    const trailerFrame = $('#trailer-frame');
    if (trailerPlaceholder && trailerFrame) {
      trailerPlaceholder.addEventListener('click', () => {
        trailerFrame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/s7fbn5qViWA?autoplay=1" title="Wheel You Drive? trailer" allow="autoplay; encrypted-media" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0;"></iframe>`;
        trailerPlaceholder.style.display = 'none';
      });
    }
  }

  // ============================================================
  // INIT
  // ============================================================
  function init() {
    if (redirectOldHashLink()) return;
    window.addEventListener('hashchange', redirectOldHashLink);

    // Set up social links in footer
    renderFooter();

    // Set up mega menus
    renderGamesMenu();
    renderSiteMenu();

    // Set up mobile menu
    renderMobileMenu();

    // Set up privacy content
    renderPrivacy();

    // Init forms
    initForms();

    // Set up screenshots on game page
    renderScreenshots();

    // Bind all events
    bindEvents();

    // Page-specific content
    setupCurrentPage();
    updateMenuState();
    updateHeaderStyle();

    // Scroll reveals
    observeReveals();
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
