/**
 * SURAJ PORTFOLIO — script.js
 * Vanilla JS | No frameworks | Light mode only
 */

/* ── 1. SKILL DATA (Font Awesome icons) ──────────────────────── */
const SKILLS = [
  { name: 'Python',       icon: 'fa-brands fa-python',          category: 'data',  tooltip: 'Python 3 — Data Analysis & Scripting' },
  { name: 'SQL',          icon: 'fa-solid fa-database',         category: 'data',  tooltip: 'MySQL, PostgreSQL, SQLite' },
  { name: 'Excel',        icon: 'fa-solid fa-file-excel',       category: 'data',  tooltip: 'Advanced Excel, Pivot Tables, Power Query' },
  { name: 'Power BI',     icon: 'fa-solid fa-chart-pie',        category: 'data',  tooltip: 'Power BI — Dashboards & DAX' },
  { name: 'Tableau',      icon: 'fa-solid fa-chart-area',       category: 'data',  tooltip: 'Tableau — Visual Analytics' },
  { name: 'Pandas',       icon: 'fa-solid fa-table',            category: 'ml',    tooltip: 'Pandas — Data Wrangling' },
  { name: 'NumPy',        icon: 'fa-solid fa-square-root-variable', category: 'ml', tooltip: 'NumPy — Numerical Computing' },
  { name: 'Scikit-learn', icon: 'fa-solid fa-robot',            category: 'ml',    tooltip: 'Scikit-learn — Machine Learning' },
  { name: 'Flask',        icon: 'fa-solid fa-flask',            category: 'web',   tooltip: 'Flask — Python Web Framework' },
  { name: 'HTML',         icon: 'fa-brands fa-html5',           category: 'web',   tooltip: 'HTML5 — Semantic Markup' },
  { name: 'CSS',          icon: 'fa-brands fa-css3-alt',        category: 'web',   tooltip: 'CSS3 — Responsive Design' },
  { name: 'JavaScript',   icon: 'fa-brands fa-js',              category: 'web',   tooltip: 'Vanilla JS — ES6+' },
  { name: 'WordPress',    icon: 'fa-brands fa-wordpress',       category: 'web',   tooltip: 'WordPress CMS & Theme Dev' },
  { name: 'Git',          icon: 'fa-brands fa-git-alt',         category: 'tools', tooltip: 'Git — Version Control' },
  { name: 'GitHub',       icon: 'fa-brands fa-github',          category: 'tools', tooltip: 'GitHub — Collaboration & CI/CD' },
  { name: 'Canva',        icon: 'fa-solid fa-pen-ruler',        category: 'tools', tooltip: 'Canva — Graphic Design' },
];

/* ── 2. PROJECT DATA ─────────────────────────────────────────── */
const PROJECTS = [
  {
    id: 1, category: 'data',
    catLabel: '<i class="fa-solid fa-chart-bar"></i> Data Analytics',
    title: 'HR Analytics Dashboard',
    shortDesc: 'Power BI dashboard to monitor attrition, headcount, and performance across departments.',
    fullDesc: 'Built an end-to-end HR Analytics solution in Power BI using a custom 5-CSV dataset with 1,000 employees and 5 years of data. Includes star schema data modeling, DAX measures for KPIs like attrition rate and avg tenure, and conditional formatting for quick insights.',
    stack: ['Power BI', 'DAX', 'Python', 'SQL'],
    img: 'https://placehold.co/600x360/FFD84D/0a0a0a?text=HR+Analytics+Dashboard&font=playfair-display',
    github: 'https://github.com/surajsingh241205/HR_Analytics_Dashboard', demo: 'https://github.com/surajsingh241205/HR_Analytics_Dashboard',
  },
  {
    id: 2, category: 'data',
    catLabel: '<i class="fa-solid fa-chart-bar"></i> Data Analytics',
    title: 'Student Career & Employability Survey Analysis 2026',
    shortDesc: 'The Student Career & Employability Survey Analysis 2026 is an end-to-end Data Analytics project.',
    fullDesc: 'The project demonstrates a complete analytics workflow, starting from data collection and cleaning to SQL analysis and interactive Power BI dashboard development.',
    stack: ['Power BI', 'Power Query', 'Excel', 'DAX'],
    img: 'https://placehold.co/600x360/0a0a0a/FFD84D?text=Student+Survey+Analysis&font=playfair-display',
    github: 'https://github.com/surajsingh241205/Students-Survey-Analysis-2026', demo: 'https://github.com/surajsingh241205/Students-Survey-Analysis-2026',
  },
  {
    id: 3, category: 'data',
    catLabel: '<i class="fa-solid fa-chart-bar"></i> Data Analytics',
    title: 'Plotly Sales Dashboard',
    shortDesc: 'an interactive sales analytics dashboard built using Python, Seaborn, and Plotly Dash.',
    fullDesc: 'project presents an interactive sales analytics dashboard built using Python, Seaborn, and Plotly Dash.The goal is to analyze sales performance, customer behavior, and regional trends through both statistical visualizations and interactive web-based charts.',
    stack: ['Python', 'Pandas & NumPy', 'Matplotlib', 'Seaborn', 'Plotly Dash'],
    img: 'https://placehold.co/600x360/FFD84D/0a0a0a?text=Sales+Plotly+Dashboard&font=playfair-display',
    github: 'https://github.com/surajsingh241205/sales-dashboard-using-plotly', demo: 'https://github.com/surajsingh241205/sales-dashboard-using-plotly',
  },
  {
    id: 4, category: 'ml',
    catLabel: '<i class="fa-solid fa-robot"></i> Machine Learning',
    title: 'AI Customer Churn Predictor',
    shortDesc: 'ML model deployed as a Flask app to predict telecom churn with 87% accuracy.',
    fullDesc: 'End-to-end ML project: SQL-based churn analysis → feature engineering with Pandas → Scikit-learn models (Logistic Regression, Random Forest, XGBoost) → Flask web app for real-time predictions. Final model achieved 87% accuracy and 0.91 AUC-ROC.',
    stack: ['Python', 'Scikit-learn', 'Flask', 'Pandas', 'SQL'],
    img: 'https://placehold.co/600x360/FFD84D/0a0a0a?text=Custora+AI&font=playfair-display',
    github: 'https://github.com/surajsingh241205/Custora-Ai', demo: 'https://custora-ai-1hs6.onrender.com/',
  },
  // {
  //   id: 5, category: 'ml',
  //   catLabel: '<i class="fa-solid fa-robot"></i> Machine Learning',
  //   title: 'Sales Forecasting Model',
  //   shortDesc: 'Time-series forecasting for retail sales using ARIMA and Prophet with confidence intervals.',
  //   fullDesc: 'Developed a sales forecasting pipeline using historical retail data. Compared ARIMA, SARIMA, and Facebook Prophet models. Final ensemble reduced MAPE to 4.2% for 30-day ahead forecasts, visualized with interactive Plotly charts in a Flask dashboard.',
  //   stack: ['Python', 'Pandas', 'NumPy', 'Flask', 'Matplotlib'],
  //   img: 'https://placehold.co/600x360/FFD84D/0a0a0a?text=Sales+Forecasting&font=playfair-display',
  //   github: 'https://github.com/suraj', demo: '#',
  // },
  // {
  //   id: 6, category: 'web',
  //   catLabel: '<i class="fa-solid fa-globe"></i> Web Development',
  //   title: 'Portfolio Website',
  //   shortDesc: 'Neubrutalist personal portfolio built with HTML, CSS, and Vanilla JS — zero dependencies.',
  //   fullDesc: 'This very site! Designed with Neubrutalism UI principles — thick borders, yellow accent, offset shadows. Features smooth scroll, Intersection Observer animations, a project modal system, and a typewriter effect — all in pure HTML/CSS/JS without any framework.',
  //   stack: ['HTML', 'CSS', 'JavaScript'],
  //   img: 'https://placehold.co/600x360/0a0a0a/FFD84D?text=Portfolio+Website&font=playfair-display',
  //   github: 'https://github.com/suraj', demo: '#',
  // },
  {
    id: 7, category: 'web',
    catLabel: '<i class="fa-solid fa-globe"></i> Web Development',
    title: 'Data Analytics Blog',
    shortDesc: 'personal blog where I document my journey',
    fullDesc: 'This is my personal blog where I document my journey in Data Science, Machine Learning, Analytics, and real-world projects.',
    stack: ['HTML', 'CSS', 'JS'],
    img: 'https://placehold.co/600x360/FFD84D/0a0a0a?text=Analytics+Blog&font=playfair-display',
    github: 'https://github.com/surajsingh241205/suraj-data-science-blog', demo: 'https://suraj-data-science-blog.vercel.app/',
  },
  {
    id: 8, category: 'ai',
    catLabel: '<i class="fa-solid fa-wand-magic-sparkles"></i> AI Projects',
    title: 'Ai-Debate-System',
    shortDesc: 'Multi-Agent LLM Application',
    fullDesc: 'An intelligent multi-agent debate platform where AI agents analyze a topic from opposing perspectives and a neutral judge evaluates the arguments and assigns scores.',
    stack: ['Python', 'Flask', 'HTML', 'CSS', 'Groq API'],
    img: 'https://placehold.co/600x360/0a0a0a/FFD84D?text=AI+Insights+Generator&font=playfair-display',
    github: 'https://github.com/surajsingh241205/Ai-Debate-System', demo: 'https://ai-debate-system.onrender.com/',
  },
];

/* ── 3. HELPERS ──────────────────────────────────────────────── */
const $  = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ── 4. MOBILE HAMBURGER ────────────────────────────────────── */
const hamburger  = $('#hamburger');
const navMenu    = $('#navMenu');
const navOverlay = $('#navOverlay');

function openNav() {
  navMenu.classList.add('is-open');
  navOverlay.classList.add('is-visible');
  hamburger.classList.add('is-open');
  hamburger.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeNav() {
  navMenu.classList.remove('is-open');
  navOverlay.classList.remove('is-visible');
  hamburger.classList.remove('is-open');
  hamburger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', () =>
  navMenu.classList.contains('is-open') ? closeNav() : openNav()
);
navOverlay.addEventListener('click', closeNav);
$$('.nav-link').forEach(l => l.addEventListener('click', () => {
  if (window.innerWidth < 768) closeNav();
}));

/* ── 5. ACTIVE SECTION ──────────────────────────────────────── */
const sections = $$('section[id]');
const navLinks = $$('.nav-link');

sections.forEach(s => {
  new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(l => l.classList.toggle('active', l.dataset.section === s.id));
      }
    });
  }, { threshold: 0.25 }).observe(s);
});

/* ── 6. FADE-UP OBSERVER ────────────────────────────────────── */
const fadeObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('is-visible');
      fadeObs.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

function observeFade() {
  $$('.fade-up').forEach(el => fadeObs.observe(el));
}

/* ── 7. BACK TO TOP ─────────────────────────────────────────── */
const btt = $('#backToTop');
window.addEventListener('scroll', () => {
  btt.classList.toggle('is-visible', window.scrollY > 400);
}, { passive: true });
btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ── 8. TYPEWRITER ──────────────────────────────────────────── */
(function typewriter() {
  const el    = $('#typewriter');
  if(!el) return;
  const roles = ['Data Analyst', 'Web Designer', 'Digital Marketer', 'BI Developer'];
  let ri = 0, ci = 0, del = false;

  function tick() {
    const cur = roles[ri];
    el.textContent = del ? cur.slice(0, --ci) : cur.slice(0, ++ci);
    if (!del && ci === cur.length) { del = true; setTimeout(tick, 1800); return; }
    if (del && ci === 0)           { del = false; ri = (ri + 1) % roles.length; }
    setTimeout(tick, del ? 52 : 88);
  }
  setTimeout(tick, 700);
})();

/* ── 9. SKILLS ──────────────────────────────────────────────── */
function renderSkills() {
  const grid = $('#skillsGrid');
  if(!grid) return;
  grid.innerHTML = '';
  SKILLS.forEach((skill, i) => {
    const card = document.createElement('div');
    card.className     = 'skill-card fade-up';
    card.dataset.category = skill.category;
    card.dataset.tooltip  = skill.tooltip;
    card.setAttribute('aria-label', skill.name);
    card.style.transitionDelay = `${i * 28}ms`;
    card.innerHTML = `
      <i class="${skill.icon} skill-logo" aria-hidden="true"></i>
      <span class="skill-name">${skill.name}</span>
    `;
    grid.appendChild(card);
  });
  observeFade();
}

$$('.skill-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    $$('.skill-tab').forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected','false'); });
    tab.classList.add('active');
    tab.setAttribute('aria-selected','true');
    const f = tab.dataset.filter;
    $$('.skill-card').forEach(c => c.classList.toggle('hidden', f !== 'all' && c.dataset.category !== f));
  });
});

/* ── 10. PROJECTS ───────────────────────────────────────────── */
function renderProjects() {
  const grid = $('#projectsGrid');
  if(!grid) return;
  grid.innerHTML = '';
  PROJECTS.forEach((p, i) => {
    const card = document.createElement('article');
    card.className = 'project-card fade-up';
    card.dataset.category = p.category;
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `View ${p.title}`);
    card.style.transitionDelay = `${i * 45}ms`;

    const tags = p.stack.map(t => `<span class="tech-tag">${t}</span>`).join('');
    card.innerHTML = `
      <div class="project-card__img-wrap">
        <img src="${p.img}" alt="${p.title} preview" class="project-card__img" loading="lazy" width="600" height="360"/>
      </div>
      <div class="project-card__body">
        <span class="project-card__cat">${p.catLabel}</span>
        <h3 class="project-card__title">${p.title}</h3>
        <p class="project-card__desc">${p.shortDesc}</p>
        <div class="project-card__stack">${tags}</div>
      </div>
      <div class="project-card__actions">
        <a href="${p.github}" target="_blank" rel="noopener noreferrer"
           class="btn btn--outline btn--sm" onclick="event.stopPropagation()">
           <i class="fa-brands fa-github"></i> Code</a>
        <a href="${p.demo}" target="_blank" rel="noopener noreferrer"
           class="btn btn--primary btn--sm" onclick="event.stopPropagation()">
           <i class="fa-solid fa-arrow-up-right-from-square"></i> Demo</a>
      </div>
    `;
    card.addEventListener('click', () => openModal(p));
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(p); } });
    grid.appendChild(card);
  });
  observeFade();
}

$$('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    $$('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.cat;
    $$('.project-card').forEach(c => c.classList.toggle('hidden', cat !== 'all' && c.dataset.category !== cat));
  });
});

/* ── 11. MODAL ──────────────────────────────────────────────── */
const modalOverlay = $('#modalOverlay');
const modalBody    = $('#modalBody');
const modalClose   = $('#modalClose');

function openModal(p) {
  const tags = p.stack.map(t => `<span class="tech-tag">${t}</span>`).join('');
  modalBody.innerHTML = `
    <img src="${p.img}" alt="${p.title}" class="modal__img" loading="lazy"/>
    <span class="modal__cat">${p.catLabel}</span>
    <h2 class="modal__title">${p.title}</h2>
    <p class="modal__desc">${p.fullDesc}</p>
    <div class="modal__stack">${tags}</div>
    <div class="modal__actions">
      <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="btn btn--outline">
        <i class="fa-brands fa-github"></i> GitHub Repository</a>
      <a href="${p.demo}"   target="_blank" rel="noopener noreferrer" class="btn btn--primary">
        <i class="fa-solid fa-arrow-up-right-from-square"></i> Launch Live Project</a>
    </div>
  `;
  modalOverlay.hidden = false;
  requestAnimationFrame(() => requestAnimationFrame(() => modalOverlay.classList.add('is-open')));
  document.body.style.overflow = 'hidden';
  modalClose.focus();
}

function closeModal() {
  modalOverlay.classList.remove('is-open');
  document.body.style.overflow = '';
  setTimeout(() => { modalOverlay.hidden = true; }, 300);
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modalOverlay.hidden) closeModal(); });

/* ── 12. SMOOTH SCROLL ──────────────────────────────────────── */
$$('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e) {
    const target = document.getElementById(this.getAttribute('href').slice(1));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

/* ── 13. INIT ────────────────────────────────────────────────── */
renderSkills();
renderProjects();
observeFade();