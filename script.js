(function () {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    const setExpanded = (expanded) => {
      navToggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      navLinks.classList.toggle('is-open', expanded);
    };

    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      setExpanded(!expanded);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setExpanded(false);
    });
  }
})();

// Pengalih bahasa ID / EN
(function () {
  const I18N = {
  "id": {
    "nav.brand": "Portofolio",
    "nav.about": "Profil",
    "nav.education": "Pendidikan",
    "nav.skills": "Skill",
    "nav.work": "Karya",
    "nav.certs": "Sertifikat",
    "hero.subtitle": "Saya adalah seorang web developer yang fokus di bidang <strong>Front-End</strong> (HTML, CSS, JavaScript). Saya telah berhasil membuat website <strong>company profile</strong> dengan fitur <strong>booking</strong> terintegrasi dalam satu website.",
    "hero.work": "Lihat Karya",
    "hero.certs": "Lihat Sertifikat",
    "about.title": "Profil",
    "about.desc": "Ringkas, jelas, dan profesional.",
    "about.body": "Saya adalah seorang web developer bidang yang saya geluti adalah front-end developer (HTML, CSS, JS) yang telah berhasil membuat karya website company profil yang dilengkapi fitur booking terintegrasi dalam satu website.",
    "edu.title": "Riwayat Pendidikan",
    "edu.desc": "Perjalanan pendidikan saya.",
    "edu.now": "2023 - sekarang",
    "skills.desc": "Keahlian utama yang saya gunakan dalam project.",
    "skills.resp": "Layout Desktop, Tablet, Mobile",
    "work.title": "Karyaku",
    "work.desc": "Company profile + booking, responsive, dan animasi di homescreen.",
    "work.body": "Responsive design 3 layout (Desktop, Tablet, Mobile) dengan homescreen animation (3 triggered) yang bergerak secara otomatis.",
    "work.b1": "Booking Terintegrasi",
    "work.b3": "Animasi",
    "cert.desc": "Klik tombol untuk melihat file sertifikat.",
    "cert.html": "Sertifikat HTML",
    "cert.css": "Sertifikat CSS",
    "cert.js": "Sertifikat JavaScript",
    "cert.btn": "Klik disini",
    "footer.top": "Kembali ke atas",
    "nav.menu": "Buka menu",
    "img.portrait": "Foto latar belakang",
    "img.work": "Preview karya website",
    "meta.title": "Portofolio | Front-End Developer"
  },
  "en": {
    "nav.brand": "Portfolio",
    "nav.about": "Profile",
    "nav.education": "Education",
    "nav.skills": "Skills",
    "nav.work": "Projects",
    "nav.certs": "Certifications",
    "hero.subtitle": "Web developer specializing in <strong>front-end</strong> development with HTML, CSS, and JavaScript. I built a <strong>company profile</strong> website with an integrated <strong>booking</strong> system.",
    "hero.work": "View Projects",
    "hero.certs": "View Certifications",
    "about.title": "Profile",
    "about.desc": "My professional profile.",
    "about.body": "I am a front-end web developer skilled in HTML, CSS, and JavaScript. My project experience includes building a company profile website with a built-in booking system.",
    "edu.title": "Education",
    "edu.desc": "My academic background.",
    "edu.now": "2023 - Present",
    "skills.desc": "Core competencies I apply to my projects.",
    "skills.resp": "Desktop, tablet, and mobile layouts",
    "work.title": "Featured Project",
    "work.desc": "A responsive company profile website with online booking and homepage animation.",
    "work.body": "Designed with responsive layouts for desktop, tablet, and mobile. The homepage features a three-stage animation that plays automatically.",
    "work.b1": "Integrated Booking",
    "work.b3": "Animation",
    "cert.desc": "Select a certification to view the document.",
    "cert.html": "HTML Essentials",
    "cert.css": "CSS Essentials",
    "cert.js": "JavaScript Essentials 2",
    "cert.btn": "View Certificate",
    "footer.top": "Back to top",
    "nav.menu": "Open menu",
    "img.portrait": "Portrait of Julius Kevin Hutomo",
    "img.work": "Website project preview",
    "meta.title": "Portfolio | Front-End Developer"
  }
};

  const STORAGE_KEY = 'portfolio-lang';
  const buttons = document.querySelectorAll('.lang__btn');

  const getSaved = () => {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  };
  const save = (lang) => {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* abaikan */ }
  };

  function applyLang(lang) {
    const dict = I18N[lang] || I18N.id;
    document.documentElement.lang = lang;
    document.title = dict['meta.title'];

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const v = dict[el.dataset.i18n];
      if (v != null) el.innerHTML = v;
    });
    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const v = dict[el.dataset.i18nAlt];
      if (v != null) el.setAttribute('alt', v);
    });
    document.querySelectorAll('[data-i18n-label]').forEach((el) => {
      const v = dict[el.dataset.i18nLabel];
      if (v != null) el.setAttribute('aria-label', v);
    });

    buttons.forEach((b) => {
      const active = b.dataset.lang === lang;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    save(lang);
  }

  buttons.forEach((b) => b.addEventListener('click', () => applyLang(b.dataset.lang)));
  applyLang(getSaved() === 'en' ? 'en' : 'id');
})();
