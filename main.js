/**
 * ============================================================
 * PORTFOLIO — Main application
 * - Populates the page from data.js
 * - Powers the interactive terminal (Q&A)
 * - Handles nav, scroll reveal, and small interactions
 * ============================================================
 */

import { DATA } from './data.js';
import { initScene } from './scene.js';

/* ------------------------------------------------------------
   Helpers
------------------------------------------------------------ */
const $ = (id) => document.getElementById(id);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

function escapeHTML(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getInitials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('') || 'YN';
}

function iconSVG(name) {
  const icons = {
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49v-1.72c-2.78.62-3.37-1.37-3.37-1.37-.46-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05A9.36 9.36 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9v2.82c0 .27.18.59.69.49A10.02 10.02 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.61 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM3.56 20.45h3.56V9H3.56v11.45Z"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
    twitter: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9Zm10.25 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"/></svg>',
    dribbble: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M4.2 9.4c4.8.7 10.2.4 15.3-2.2M7.5 19.2c2.3-4.2 5.5-7.4 11.2-9.1M9.2 3.8c2.7 2.9 4.8 6 6.4 10.2"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 6h16v12H4z"/><path d="m4 7 8 7 8-7"/></svg>',
    website: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.5 4 5.2 4 8.5s-1.5 6-4 8.5c-2.5-2.5-4-5.2-4-8.5s1.5-6 4-8.5Z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>',
    external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M10 5H5v14h14v-5M13 5h6v6M10 14 19 5"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m8 9-3 3 3 3M16 9l3 3-3 3M13 7l-2 10"/></svg>',
    server: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="4" y="5" width="16" height="6" rx="1.5"/><rect x="4" y="13" width="16" height="6" rx="1.5"/><path d="M8 8h.01M8 16h.01"/></svg>',
    tool: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M14.5 6.5a3.5 3.5 0 0 0-4.8 4l-5 5a1.4 1.4 0 1 0 2 2l5-5a3.5 3.5 0 0 0 4-4.8l-2.2 2.2-1.2-1.2 2.2-2.2Z"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m12 3 1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3ZM18.5 14l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1Z"/></svg>'
  };
  return icons[name] || icons.website;
}

/* ------------------------------------------------------------
   Populate page content from DATA
------------------------------------------------------------ */
function populate() {
  const d = DATA;

  // Document / nav / footer
  document.title = `${d.name} — Portfolio`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', `${d.name} — ${d.role}. ${d.tagline}`);

  setText('nav-name', d.handle || d.name.toLowerCase().replace(/\s+/g, '.'));
  setText('footer-name', d.name);
  setText('footer-year', `© ${new Date().getFullYear()}`);

  // Hero
  setText('hero-availability', d.availability);
  setText('hero-role', d.roleLine || d.role);
  setText('hero-tagline', d.tagline);
  setText('hero-location', d.location);
  setText('hero-focus', d.focus);

  // Hero name: keep it as a single strong line
  const heroName = $('hero-name');
  if (heroName) heroName.innerHTML = `<span class="hero__name-main">${escapeHTML(d.name)}</span>`;

  const heroEmail = $('hero-email');
  if (heroEmail) {
    heroEmail.textContent = d.email;
    heroEmail.href = `mailto:${d.email}`;
  }

  // Hero socials (rail)
  const heroSocials = $('hero-socials');
  if (heroSocials) {
    heroSocials.innerHTML = d.socials
      .filter((s) => s.icon !== 'mail')
      .slice(0, 4)
      .map(
        (s) => `
        <a class="hero__social-link" href="${escapeHTML(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHTML(s.label)}" title="${escapeHTML(s.label)}">
          ${iconSVG(s.icon)}
        </a>`
      )
      .join('');
  }

  // About
  const aboutBio = $('about-bio');
  if (aboutBio && Array.isArray(d.about?.paragraphs)) {
    aboutBio.innerHTML = d.about.paragraphs.map((p) => `<p>${escapeHTML(p)}</p>`).join('');
  }
  setText('about-caption', d.portraitCaption || 'Building with curiosity.');
  setText('about-monogram', getInitials(d.name));

  // Portrait image (optional)
  const portraitInner = $('about-portrait');
  if (portraitInner && d.portraitImage) {
    const mono = portraitInner.querySelector('.about__monogram');
    if (mono) mono.style.display = 'none';
    const img = document.createElement('img');
    img.src = d.portraitImage;
    img.alt = `Portrait of ${d.name}`;
    img.loading = 'lazy';
    portraitInner.insertBefore(img, portraitInner.firstChild);
  }

  // About facts
  const factsWrap = $('about-facts');
  if (factsWrap && Array.isArray(d.about?.facts)) {
    factsWrap.innerHTML = d.about.facts
      .map(
        (f) => `
        <div class="about__fact">
          <span class="about__fact-label">${escapeHTML(f.label)}</span>
          <span class="about__fact-value">${escapeHTML(f.value)}</span>
        </div>`
      )
      .join('');
  }

  // Resume / contact link
  const resumeLink = $('about-resume');
  if (resumeLink) {
    resumeLink.href = d.resumeUrl || '#contact';
    if (d.resumeUrl && d.resumeUrl !== '#contact') {
      resumeLink.setAttribute('target', '_blank');
      resumeLink.setAttribute('rel', 'noopener noreferrer');
      resumeLink.querySelector('span').textContent = 'View resume';
    }
  }

  // Projects
  renderProjects(d.projects || []);

  // Skills
  renderSkills(d.skills || []);

  // Experience
  renderExperience(d.experience || []);

  // Contact
  setText('contact-lede', `Got a project in mind, a question, or just want to say hello? My inbox is open. You can also ask the terminal anything about me.`);
  const contactEmail = $('contact-email');
  const contactEmailValue = $('contact-email-value');
  if (contactEmail) contactEmail.href = `mailto:${d.email}`;
  if (contactEmailValue) contactEmailValue.textContent = d.email;

  const contactLinks = $('contact-links');
  if (contactLinks) {
    contactLinks.innerHTML = d.socials
      .map(
        (s) => `
        <a class="contact__link" href="${escapeHTML(s.url)}" ${s.url.startsWith('mailto:') ? '' : 'target="_blank" rel="noopener noreferrer"'}>
          <div class="contact__link-left">
            <span class="contact__link-icon">${iconSVG(s.icon)}</span>
            <span class="contact__link-text">
              <span class="contact__link-label">${escapeHTML(s.label)}</span>
              <span class="contact__link-handle">${escapeHTML(s.handle || s.url)}</span>
            </span>
          </div>
          <span class="contact__link-arrow">${iconSVG('arrow')}</span>
        </a>`
      )
      .join('');
  }
}

function setText(id, value) {
  const el = $(id);
  if (el && value !== undefined && value !== null) el.textContent = value;
}

/* ------------------------------------------------------------
   Render: Projects
------------------------------------------------------------ */
function renderProjects(projects) {
  const grid = $('projects-grid');
  if (!grid) return;

  grid.innerHTML = projects
    .map((p, i) => {
      const num = String(i + 1).padStart(2, '0');
      const featured = p.featured ? ' project-card--featured' : '';
      const hasLive = p.links?.live;
      const hasGithub = p.links?.github;

      const visual = p.image
        ? `
          <div class="project-card__visual">
            <img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)} preview" loading="lazy" />
          </div>`
        : `
          <div class="project-card__visual">
            <div class="project-card__visual-pattern" aria-hidden="true"></div>
            <span class="project-card__visual-label">${escapeHTML(p.type || 'Project')}</span>
          </div>`;

      const links = `
        <div class="project-card__links">
          ${hasGithub ? `
            <a class="project-card__icon-link" href="${escapeHTML(p.links.github)}" target="_blank" rel="noopener noreferrer" aria-label="View ${escapeHTML(p.name)} source on GitHub" title="Source code">
              ${iconSVG('github')}
            </a>` : ''}
          ${hasLive ? `
            <a class="project-card__icon-link" href="${escapeHTML(p.links.live)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escapeHTML(p.name)} live site" title="Live site">
              ${iconSVG('external')}
            </a>` : ''}
        </div>`;

      const tags = (p.stack || [])
        .map((t) => `<span class="project-card__tag">${escapeHTML(t)}</span>`)
        .join('');

      return `
        <article class="project-card${featured} reveal">
          ${visual}
          <div class="project-card__top">
            <span class="project-card__num">${num}</span>
            ${links}
          </div>
          <span class="project-card__type">${escapeHTML(p.type || 'Project')}</span>
          <h3 class="project-card__title">${escapeHTML(p.name)}</h3>
          <p class="project-card__desc">${escapeHTML(p.description)}</p>
          <div class="project-card__tags">${tags}</div>
        </article>`;
    })
    .join('');
}

/* ------------------------------------------------------------
   Render: Skills
------------------------------------------------------------ */
function renderSkills(groups) {
  const grid = $('skills-grid');
  if (!grid) return;

  grid.innerHTML = groups
    .map(
      (g) => `
      <div class="skill-group reveal">
        <div class="skill-group__header">
          <span class="skill-group__icon">${iconSVG(g.icon || 'code')}</span>
          <div>
            <h3 class="skill-group__title">${escapeHTML(g.title)}</h3>
            ${g.subtitle ? `<p class="skill-group__subtitle">${escapeHTML(g.subtitle)}</p>` : ''}
          </div>
        </div>
        <div class="skill-group__list">
          ${(g.items || []).map((item) => `<span class="skill-tag">${escapeHTML(item)}</span>`).join('')}
        </div>
      </div>`
    )
    .join('');
}

/* ------------------------------------------------------------
   Render: Experience
------------------------------------------------------------ */
function renderExperience(items) {
  const list = $('experience-list');
  if (!list) return;

  list.innerHTML = items
    .map((item) => {
      const desc = Array.isArray(item.description)
        ? `<ul>${item.description.map((line) => `<li>${escapeHTML(line)}</li>`).join('')}</ul>`
        : `<p>${escapeHTML(item.description || '')}</p>`;

      const tags = (item.tags && item.tags.length)
        ? `<div class="timeline__tags">${item.tags.map((t) => `<span class="timeline__tag">${escapeHTML(t)}</span>`).join('')}</div>`
        : '';

      return `
        <article class="timeline__item reveal">
          <div class="timeline__marker" aria-hidden="true"></div>
          <div class="timeline__head">
            <div>
              <h3 class="timeline__role">${escapeHTML(item.role)}</h3>
              <p class="timeline__company">${escapeHTML(item.company)}</p>
            </div>
            <p class="timeline__period">${escapeHTML(item.period)}</p>
          </div>
          <div class="timeline__desc">${desc}</div>
          ${tags}
        </article>`;
    })
    .join('');
}

/* ============================================================
   TERMINAL
   ============================================================ */
const Terminal = (() => {
  let isOpen = false;
  let expanded = false;
  let history = [];
  let historyIndex = -1;

  const els = {};

  function init() {
    els.term = $('terminal');
    els.output = $('terminal-output');
    els.body = $('terminal-body');
    els.form = $('terminal-form');
    els.input = $('terminal-input');
    els.launcher = $('terminal-launcher');
    els.suggestions = $('terminal-suggestions');
    els.title = $('terminal-title');
    els.clearBtn = $('terminal-clear');
    els.minBtn = $('terminal-minimize');
    els.closeDot = $('terminal-close-dot');
    els.expandDot = $('terminal-expand-dot');

    if (!els.term) return;

    // Wire open/close triggers
    $('open-terminal-btn')?.addEventListener('click', open);
    $('hero-terminal-btn')?.addEventListener('click', () => { open(); focusInput(); });
    $('contact-terminal-btn')?.addEventListener('click', () => { open(); focusInput(); });
    $('projects-terminal-trigger')?.addEventListener('click', () => { open(); focusInput(); runCommand('projects'); });
    els.launcher?.addEventListener('click', toggle);
    els.minBtn?.addEventListener('click', minimize);
    els.closeDot?.addEventListener('click', minimize);
    els.expandDot?.addEventListener('click', toggleExpand);

    els.clearBtn?.addEventListener('click', () => {
      clearOutput();
      printWelcome(false);
      focusInput();
    });

    // Submit
    els.form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const value = els.input.value.trim();
      if (!value) return;
      history.unshift(value);
      historyIndex = -1;
      els.input.value = '';
      runCommand(value);
    });

    // History navigation
    els.input?.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (history.length === 0) return;
        historyIndex = Math.min(historyIndex + 1, history.length - 1);
        els.input.value = history[historyIndex] || '';
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (historyIndex <= 0) {
          historyIndex = -1;
          els.input.value = '';
          return;
        }
        historyIndex -= 1;
        els.input.value = history[historyIndex] || '';
      } else if (e.key === 'Escape') {
        minimize();
      }
    });

    // Click inside terminal body focuses input (but not when selecting text)
    els.body?.addEventListener('click', () => {
      const sel = window.getSelection();
      if (sel && sel.toString().length > 0) return;
      focusInput();
    });

    // Set dynamic title
    const host = (DATA.handle || 'portfolio').toLowerCase().replace(/[^a-z0-9._-]/g, '');
    if (els.title) els.title.textContent = `visitor@${host}:~`;

    renderSuggestions();
    printWelcome(true);

    // Start minimized (launcher visible). Open by default on desktop for discoverability.
    setOpen(window.innerWidth > 900, { silent: true });
  }

  function setOpen(next, opts = {}) {
    isOpen = next;
    els.term.classList.toggle('is-open', isOpen);
    els.launcher?.classList.toggle('is-hidden', isOpen);
    els.launcher?.setAttribute('aria-expanded', String(isOpen));
    if (isOpen && !opts.silent) focusInput();
  }

  function open() { setOpen(true); }
  function minimize() { setOpen(false); els.launcher?.focus({ preventScroll: true }); }
  function toggle() { setOpen(!isOpen); }
  function toggleExpand() {
    expanded = !expanded;
    els.term.classList.toggle('is-expanded', expanded);
    focusInput();
  }
  function focusInput() {
    // Slight delay helps on mobile when opening
    setTimeout(() => els.input?.focus({ preventScroll: true }), 60);
  }

  function clearOutput() {
    if (els.output) els.output.innerHTML = '';
  }

  function scrollToBottom() {
    if (!els.body) return;
    requestAnimationFrame(() => { els.body.scrollTop = els.body.scrollHeight; });
  }

  function printHTML(html, className = '') {
    const div = document.createElement('div');
    div.className = `term-line term-line--out ${className}`.trim();
    div.innerHTML = html;
    els.output.appendChild(div);
    scrollToBottom();
  }

  function printCommand(cmd) {
    const div = document.createElement('div');
    div.className = 'term-line term-line--cmd';
    div.innerHTML = `<span class="term-prompt">visitor@${escapeHTML((DATA.handle || 'portfolio').toLowerCase())}:~$</span><span class="term-cmd-text">${escapeHTML(cmd)}</span>`;
    els.output.appendChild(div);
    scrollToBottom();
  }

  function printWelcome(showAscii) {
    const name = escapeHTML(DATA.name);
    const welcome = escapeHTML(DATA.terminal?.welcome || 'Welcome.');
    const hint = escapeHTML(DATA.terminal?.hint || "Type 'help' to see commands.");

    const ascii = showAscii
      ? `<pre class="term-welcome-ascii" aria-hidden="true">  ____            _    __       _ _       
 |  _ \\ ___  _ __| |_ / _| ___ | (_) ___  
 | |_) / _ \\| '__| __| |_ / _ \\| | |/ _ \\ 
 |  __/ (_) | |  | |_|  _| (_) | | | (_) |
 |_|   \\___/|_|   \\__|_|  \\___/|_|_|\\___/ </pre>`
      : '';

    printHTML(`
      ${ascii}
      <p><span class="term-accent">●</span> ${welcome}</p>
      <p>You're in <span class="term-accent">${name}</span>'s portfolio. Ask me anything about them.</p>
      <p class="term-dim">${hint}</p>
    `);
  }

  function renderSuggestions() {
    if (!els.suggestions) return;
    const items = DATA.terminal?.suggestions || [];
    els.suggestions.innerHTML = items
      .map((s) => `<button type="button" class="term-chip" data-suggest="${escapeHTML(s)}">${escapeHTML(s)}</button>`)
      .join('');
    els.suggestions.querySelectorAll('[data-suggest]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const q = btn.getAttribute('data-suggest') || '';
        if (!q) return;
        open();
        els.input.value = '';
        runCommand(q);
        focusInput();
      });
    });
  }

  /* ----------------------------------------------------------
     Command handling
  ---------------------------------------------------------- */
  function runCommand(raw) {
    const cmd = raw.trim();
    if (!cmd) return;
    printCommand(cmd);

    const lower = cmd.toLowerCase().trim();
    const normalized = lower.replace(/[?!.,]+$/g, '').trim();

    // Built-in commands
    if (normalized === 'help' || normalized === 'commands') return cmdHelp();
    if (normalized === 'clear' || normalized === 'cls') { clearOutput(); return; }
    if (normalized === 'about' || normalized === 'whoami') return cmdAbout();
    if (normalized === 'projects' || normalized === 'project' || normalized === 'work') return cmdProjects();
    if (normalized === 'skills' || normalized === 'skill' || normalized === 'stack' || normalized === 'tech') return cmdSkills();
    if (normalized === 'experience' || normalized === 'exp' || normalized === 'career' || normalized === 'history') return cmdExperience();
    if (normalized === 'contact' || normalized === 'email' || normalized === 'socials') return cmdContact();
    if (normalized === 'ls') return cmdLs();
    if (normalized === 'pwd') return printHTML(`<p>/home/visitor/${escapeHTML((DATA.handle || 'portfolio').toLowerCase())}/portfolio</p>`);
    if (normalized === 'date') return printHTML(`<p>${escapeHTML(new Date().toString())}</p>`);
    if (normalized === 'echo hello' || normalized === 'hello' || normalized === 'hi' || normalized === 'hey') return cmdHello();
    if (normalized === 'sudo hire me' || normalized === 'sudo hire-me') return printHTML(`<p><span class="term-green">Access granted.</span> Great choice. Email <a class="term-link" href="mailto:${escapeHTML(DATA.email)}">${escapeHTML(DATA.email)}</a> and let's talk. 🚀</p>`);
    if (normalized.startsWith('echo ')) return printHTML(`<p>${escapeHTML(cmd.slice(5))}</p>`);
    if (normalized === 'whoami --real') return cmdAbout();

    // Q&A / keyword matching
    const answer = matchKnowledge(normalized);
    if (answer) {
      renderAnswer(answer);
      return;
    }

    // Unknown
    const fallback = DATA.terminal?.fallback || ["I don't know that one. Try 'help'."];
    printHTML(fallback.map((line) => `<p>${formatLine(line)}</p>`).join(''), 'term-line--err-soft');
  }

  function matchKnowledge(input) {
    const entries = DATA.terminal?.knowledge || [];
    // Score-based matching: count how many keywords appear
    let best = null;
    let bestScore = 0;

    for (const entry of entries) {
      let score = 0;
      for (const kw of (entry.keywords || [])) {
        const k = kw.toLowerCase();
        if (input === k) score += 10;
        else if (input.includes(k)) score += Math.max(2, k.split(/\s+/).length);
      }
      if (score > bestScore) {
        bestScore = score;
        best = entry;
      }
    }

    // Minimum threshold
    if (best && bestScore >= 2) return best.answer;
    return null;
  }

  function renderAnswer(answer) {
    if (answer === '__PROJECTS__') return cmdProjects();
    if (answer === '__SKILLS__') return cmdSkills();
    if (answer === '__EXPERIENCE__') return cmdExperience();
    if (answer === '__CONTACT__') return cmdContact();

    const lines = Array.isArray(answer) ? answer : String(answer).split('\n');
    const html = lines
      .map((line) => {
        if (line === '') return '<p style="height:6px"></p>';
        return `<p>${formatLine(line)}</p>`;
      })
      .join('');
    printHTML(html);
  }

  function formatLine(text) {
    let s = escapeHTML(text);
    // Tokens
    s = s.replace(/\[NAME\]/g, escapeHTML(DATA.name));
    s = s.replace(/\[ROLE\]/g, escapeHTML(DATA.role));
    s = s.replace(/\[ROLE_LINE\]/g, escapeHTML(DATA.roleLine || ''));
    s = s.replace(/\[LOCATION\]/g, escapeHTML(DATA.location));
    s = s.replace(/\[AVAILABILITY\]/g, escapeHTML(DATA.availability));
    s = s.replace(/\[FOCUS\]/g, escapeHTML(DATA.focus));
    s = s.replace(/\[EMAIL\]/g, `<a class="term-link" href="mailto:${escapeHTML(DATA.email)}">${escapeHTML(DATA.email)}</a>`);
    s = s.replace(/\[TAGLINE\]/g, escapeHTML(DATA.tagline));
    s = s.replace(/\[INTERESTS\]/g, escapeHTML((DATA.about?.facts?.find(f => /interest/i.test(f.label))?.value) || 'lots of things'));
    // Simple markdown-ish: **bold** and `code`
    s = s.replace(/\*\*(.+?)\*\*/g, '<span class="term-accent">$1</span>');
    s = s.replace(/`(.+?)`/g, '<span class="term-green">$1</span>');
    // Auto-link emails
    s = s.replace(/([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g, (m) => {
      if (s.includes(`mailto:${m}`)) return m;
      return `<a class="term-link" href="mailto:${m}">${m}</a>`;
    });
    return s;
  }

  /* ----------------------------------------------------------
     Built-in command outputs
  ---------------------------------------------------------- */
  function cmdHelp() {
    printHTML(`
      <p><span class="term-accent">Available commands</span></p>
      <div class="term-block">
        <span class="term-kv"><span class="term-green">about</span>        <span class="term-dim">—</span> <span class="term-kv__v">who I am</span></span>
        <span class="term-kv"><span class="term-green">projects</span>     <span class="term-dim">—</span> <span class="term-kv__v">things I've built</span></span>
        <span class="term-kv"><span class="term-green">skills</span>       <span class="term-dim">—</span> <span class="term-kv__v">my tech stack & tools</span></span>
        <span class="term-kv"><span class="term-green">experience</span>   <span class="term-dim">—</span> <span class="term-kv__v">where I've worked</span></span>
        <span class="term-kv"><span class="term-green">contact</span>      <span class="term-dim">—</span> <span class="term-kv__v">how to reach me</span></span>
        <span class="term-kv"><span class="term-green">clear</span>        <span class="term-dim">—</span> <span class="term-kv__v">clear the terminal</span></span>
        <span class="term-kv"><span class="term-green">help</span>         <span class="term-dim">—</span> <span class="term-kv__v">show this menu</span></span>
      </div>
      <p class="term-dim" style="margin-top:8px">You can also just ask a question in plain English.</p>
    `);
  }

  function cmdHello() {
    printHTML(`<p>Hey there! 👋 I'm <span class="term-accent">${escapeHTML(DATA.name)}</span>'s portfolio terminal. Ask me anything, or type <span class="term-green">help</span>.</p>`);
  }

  function cmdLs() {
    printHTML(`<p><span class="term-blue">about.txt</span>  <span class="term-blue">projects/</span>  <span class="term-blue">skills.json</span>  <span class="term-blue">experience.log</span>  <span class="term-blue">contact.md</span></p>`);
  }

  function cmdAbout() {
    const d = DATA;
    const first = (d.about?.paragraphs || [])[0] || d.tagline;
    const facts = (d.about?.facts || [])
      .slice(0, 4)
      .map((f) => `<span class="term-kv"><span class="term-dim">${escapeHTML(f.label.toLowerCase().padEnd(12, ' '))}</span> <span class="term-kv__v">${escapeHTML(f.value)}</span></span>`)
      .join('');

    printHTML(`
      <p><span class="term-accent">${escapeHTML(d.name)}</span> <span class="term-dim">— ${escapeHTML(d.role)}</span></p>
      <p>${escapeHTML(first)}</p>
      <div class="term-block" style="margin-top:6px">${facts}</div>
    `);
    navigateTo('#about');
  }

  function cmdProjects() {
    const projects = DATA.projects || [];
    if (projects.length === 0) {
      printHTML(`<p>No projects listed yet. Check back soon.</p>`);
      return;
    }
    const items = projects
      .map((p) => {
        const link = p.links?.live || p.links?.github;
        const name = link
          ? `<a class="term-link" href="${escapeHTML(link)}" target="_blank" rel="noopener noreferrer">${escapeHTML(p.name)}</a>`
          : `<span class="term-accent">${escapeHTML(p.name)}</span>`;
        const stack = (p.stack || []).slice(0, 3).join(', ');
        return `<li>${name} <span class="term-dim">— ${escapeHTML(p.description.slice(0, 90))}${p.description.length > 90 ? '…' : ''}</span>${stack ? ` <span class="term-dim">[${escapeHTML(stack)}]</span>` : ''}</li>`;
      })
      .join('');

    printHTML(`
      <p><span class="term-accent">Projects</span> <span class="term-dim">(${projects.length})</span></p>
      <ul class="term-list">${items}</ul>
      <p class="term-dim" style="margin-top:8px">Scrolling to the projects section…</p>
    `);
    navigateTo('#projects');
  }

  function cmdSkills() {
    const groups = DATA.skills || [];
    if (groups.length === 0) {
      printHTML(`<p>Skills coming soon.</p>`);
      return;
    }
    const blocks = groups
      .map((g) => {
        const items = (g.items || []).join(', ');
        return `<span class="term-kv"><span class="term-green">${escapeHTML(g.title.padEnd(12, ' '))}</span> <span class="term-kv__v">${escapeHTML(items)}</span></span>`;
      })
      .join('');

    printHTML(`
      <p><span class="term-accent">Skills & tools</span></p>
      <div class="term-block">${blocks}</div>
    `);
    navigateTo('#skills');
  }

  function cmdExperience() {
    const items = DATA.experience || [];
    if (items.length === 0) {
      printHTML(`<p>Experience details coming soon.</p>`);
      return;
    }
    const rows = items
      .map((e) => {
        const desc = Array.isArray(e.description) ? e.description[0] : e.description;
        return `
          <div class="term-block" style="margin-bottom:8px">
            <p><span class="term-accent">${escapeHTML(e.role)}</span> <span class="term-dim">@ ${escapeHTML(e.company)}</span></p>
            <p class="term-dim">${escapeHTML(e.period)}${desc ? ` · ${escapeHTML(desc.slice(0, 100))}${desc.length > 100 ? '…' : ''}` : ''}</p>
          </div>`;
      })
      .join('');

    printHTML(`
      <p><span class="term-accent">Experience</span></p>
      <div style="margin-top:6px">${rows}</div>
    `);
    navigateTo('#experience');
  }

  function cmdContact() {
    const d = DATA;
    const socials = (d.socials || [])
      .map((s) => `<span class="term-kv"><span class="term-dim">${escapeHTML(s.label.padEnd(12, ' '))}</span> <a class="term-link" href="${escapeHTML(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(s.handle || s.url)}</a></span>`)
      .join('');

    printHTML(`
      <p><span class="term-accent">Get in touch</span></p>
      <div class="term-block">
        <span class="term-kv"><span class="term-dim">${'Email'.padEnd(12, ' ')}</span> <a class="term-link" href="mailto:${escapeHTML(d.email)}">${escapeHTML(d.email)}</a></span>
        ${socials}
      </div>
      <p class="term-dim" style="margin-top:8px">Scrolling to contact…</p>
    `);
    navigateTo('#contact');
  }

  function navigateTo(hash) {
    const target = document.querySelector(hash);
    if (!target) return;
    // Small delay so the user sees the terminal response first
    setTimeout(() => {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 250);
  }

  return { init, open, minimize, toggle, runCommand };
})();

/* ============================================================
   NAV / SCROLL / REVEAL / MISC
   ============================================================ */
function initNav() {
  const nav = $('nav');
  const toggle = $('nav-toggle');
  const menu = $('nav-menu');

  const onScroll = () => {
    if (!nav) return;
    nav.classList.toggle('scrolled', window.scrollY > 10);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  toggle?.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.classList.toggle('active', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('nav-open', isOpen);
  });

  // Close menu when a nav link is clicked
  $$('.nav__link', menu).forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle?.classList.remove('active');
      toggle?.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-open');
    });
  });

  // Close menu on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu?.classList.contains('open')) {
      menu.classList.remove('open');
      toggle?.classList.remove('active');
      toggle?.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-open');
      toggle?.focus();
    }
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!menu?.classList.contains('open')) return;
    if (nav.contains(e.target)) return;
    menu.classList.remove('open');
    toggle?.classList.remove('active');
    toggle?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('nav-open');
  });
}

function initReveal() {
  const items = $$('.reveal');
  if (items.length === 0) return;

  // Stagger siblings a bit
  const groups = new Map();
  items.forEach((el) => {
    const parent = el.parentElement;
    if (!groups.has(parent)) groups.set(parent, []);
    groups.get(parent).push(el);
  });
  groups.forEach((group) => {
    group.forEach((el, i) => {
      el.style.transitionDelay = `${Math.min(i * 0.08, 0.4)}s`;
    });
  });

  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  items.forEach((el) => io.observe(el));
}

function initBackToTop() {
  $('back-to-top')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function initSmoothAnchors() {
  // Smooth scroll for in-page anchors (supplements CSS scroll-behavior)
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const hash = link.getAttribute('href');
    if (!hash || hash === '#') return;
    const target = document.querySelector(hash);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.pushState(null, '', hash);
  });
}

/* ============================================================
   BOOT
   ============================================================ */
function boot() {
  populate();
  initNav();
  initSmoothAnchors();
  initBackToTop();
  Terminal.init();
  initReveal();

  // Initialize Three.js scene (lazy-import safe, handles its own errors)
  initScene().catch((err) => {
    console.warn('[portfolio] 3D scene could not be initialized:', err);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
