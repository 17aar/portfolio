(() => {
  'use strict';

  const PROJECTS = [
    {
      id: 'smart-resource-finder',
      index: '01',
      title: 'Smart College Resource Finder',
      category: 'Web / Team Project',
      status: 'active',
      statusLabel: 'Prototype Done',
      context: 'SPIE ANDC Technical Team · Shortlisted for SHODH UDAAN 2.0',
      summary:
        'A college resource platform aimed at making faculty directories, subject lists, timetables, and academic resources easier to find from one interface.',
      roleTitle: 'My exact role',
      roleText:
        'Received project files from the team lead, hosted the server locally via Node.js, sourced and uploaded data (professors, subjects, timetables, and resources), and exported updated builds back. My team lead delivered the formal presentation while I assisted alongside.',
      stack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Git'],
      repo: 'https://github.com/classicdev-1372/Smart-College-Resource-Finder',
      // Refined minimal constellation / search-hub visual (replaces blocky box diagram)
      diagram: `
        <svg viewBox="0 0 320 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="160" cy="110" r="76" stroke="var(--line)" stroke-width="1" stroke-dasharray="3 5"/>
          <circle cx="160" cy="110" r="46" stroke="var(--accent-border)" stroke-width="1"/>
          <line x1="160" y1="110" x2="96" y2="62" stroke="var(--accent)" stroke-opacity="0.45" stroke-width="1"/>
          <line x1="160" y1="110" x2="232" y2="66" stroke="var(--accent)" stroke-opacity="0.45" stroke-width="1"/>
          <line x1="160" y1="110" x2="94" y2="158" stroke="var(--accent)" stroke-opacity="0.45" stroke-width="1"/>
          <line x1="160" y1="110" x2="228" y2="156" stroke="var(--accent)" stroke-opacity="0.45" stroke-width="1"/>
          <circle cx="160" cy="110" r="17" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.3"/>
          <circle cx="158" cy="108" r="5" stroke="var(--text)" stroke-width="1.4"/>
          <line x1="162" y1="112" x2="166" y2="116" stroke="var(--text)" stroke-width="1.4" stroke-linecap="round"/>
          <circle cx="96" cy="62" r="5" fill="var(--accent-strong)"/>
          <circle cx="232" cy="66" r="5" fill="var(--status-active)"/>
          <circle cx="94" cy="158" r="5" fill="var(--accent)"/>
          <circle cx="228" cy="156" r="5" fill="var(--text-secondary)"/>
          <text x="96" y="47" text-anchor="middle" fill="var(--text-muted)" font-family="monospace" font-size="8.5">Faculty</text>
          <text x="232" y="51" text-anchor="middle" fill="var(--text-muted)" font-family="monospace" font-size="8.5">Timetables</text>
          <text x="94" y="178" text-anchor="middle" fill="var(--text-muted)" font-family="monospace" font-size="8.5">Subjects</text>
          <text x="228" y="176" text-anchor="middle" fill="var(--text-muted)" font-family="monospace" font-size="8.5">Resources</text>
        </svg>
      `,
      specs: [
        ['Status', 'Prototype Done'],
        ['Event', 'Shortlisted for SHODH UDAAN 2.0'],
        ['Team', 'SPIE ANDC Technical Team'],
        ['Hosting', 'Local server via Node.js'],
        ['Data Handled', 'Professors, subjects, timetables, resources']
      ]
    },
    {
      id: 'automated-solar-tracker',
      index: '02',
      title: 'Automated Solar Tracker',
      category: 'Hardware / RAWS',
      status: 'learning',
      statusLabel: 'Learning Build',
      context: 'RAWS — SPIE ANDC Raspberry Pi & Arduino Wing',
      summary:
        'A hands-on learning project exploring how microcontroller logic and basic sensing circuits can track light direction and orient a panel.',
      roleTitle: 'Project scope & status',
      roleText:
        'Built as a practical learning exercise under RAWS rather than a completed solo product. Focused on understanding Arduino fundamentals, wiring discipline, and basic circuit experimentation.',
      stack: ['Arduino', 'Circuits', 'Sensors', 'Lab Work'],
      repo: null,
      diagram: `
        <svg viewBox="0 0 320 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="88" cy="54" r="18" stroke="var(--status-learning)" stroke-width="1.3"/>
          <path d="M88 26V32M88 76V82M60 54H66M110 54H116M69 35L73 39M103 69L107 73" stroke="var(--status-learning)" stroke-width="1.2" stroke-linecap="round"/>
          <line x1="104" y1="68" x2="152" y2="112" stroke="var(--accent)" stroke-dasharray="4 4" stroke-width="1.1"/>
          <g transform="translate(178 122) rotate(-22)">
            <rect x="-56" y="-12" width="112" height="24" rx="4" stroke="var(--accent)" stroke-width="1.3" fill="var(--accent-soft)"/>
            <line x1="-28" y1="-12" x2="-28" y2="12" stroke="var(--accent)" stroke-width="0.9"/>
            <line x1="0" y1="-12" x2="0" y2="12" stroke="var(--accent)" stroke-width="0.9"/>
            <line x1="28" y1="-12" x2="28" y2="12" stroke="var(--accent)" stroke-width="0.9"/>
          </g>
          <path d="M178 134V180" stroke="var(--line-strong)" stroke-width="1.8"/>
          <rect x="136" y="180" width="84" height="11" rx="3" stroke="var(--line-strong)" stroke-width="1.2"/>
          <path d="M126 164A58 58 0 0 1 226 164" stroke="var(--line-strong)" stroke-dasharray="3 4"/>
          <text x="236" y="170" fill="var(--text-muted)" font-family="monospace" font-size="8">ROTATION</text>
        </svg>
      `,
      specs: [
        ['Status', 'Learning Build (not a completed solo build)'],
        ['Wing', 'RAWS — SPIE ANDC Hardware Wing'],
        ['Focus', 'Arduino basics, sensing, and circuit fundamentals']
      ]
    },
    {
      id: 'hotel-management-system',
      index: '03',
      title: 'Hotel Management System',
      category: 'Python / SQL',
      status: 'archived',
      statusLabel: 'Archived',
      context: 'Foundational Programming & Database Project',
      summary:
        'A command-line application built with Python and MySQL connectivity to practice structured record storage, queries, and basic hotel workflow handling.',
      roleTitle: 'Technical focus',
      roleText:
        'Practiced connecting Python scripts directly to a relational MySQL database for reading, inserting, and updating structured entries.',
      stack: ['Python', 'SQL', 'MySQL'],
      repo: null,
      diagram: `
        <svg viewBox="0 0 320 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="38" y="66" width="86" height="88" rx="8" stroke="var(--line-strong)" stroke-width="1.2"/>
          <text x="81" y="102" text-anchor="middle" fill="var(--text)" font-family="monospace" font-size="9.5">PYTHON</text>
          <text x="81" y="120" text-anchor="middle" fill="var(--text-muted)" font-family="monospace" font-size="7.5">CLI LOGIC</text>
          <path d="M124 110H188" stroke="var(--accent)" stroke-width="1.2"/>
          <circle cx="156" cy="110" r="2.5" fill="var(--accent-strong)"/>
          <ellipse cx="238" cy="78" rx="44" ry="12" stroke="var(--accent)" fill="var(--accent-soft)"/>
          <path d="M194 78V146C194 153 214 158 238 158C262 158 282 153 282 146V78" stroke="var(--accent)" stroke-width="1.2"/>
          <path d="M194 112C194 119 214 124 238 124C262 124 282 119 282 112" stroke="var(--accent)" stroke-width="1" stroke-dasharray="3 3"/>
          <text x="238" y="102" text-anchor="middle" fill="var(--text)" font-family="monospace" font-size="9">MYSQL</text>
          <text x="238" y="143" text-anchor="middle" fill="var(--text-muted)" font-family="monospace" font-size="7.5">RECORDS</text>
        </svg>
      `,
      specs: [
        ['Status', 'Archived'],
        ['Stack', 'Python + MySQL connectivity'],
        ['Focus', 'Database queries and CRUD fundamentals']
      ]
    },
    {
      id: 'loop-based-calculator',
      index: '04',
      title: 'Loop-Based Calculator',
      category: 'Python / Class 11',
      status: 'archived',
      statusLabel: 'Archived',
      context: 'Class 11 Introductory Project',
      summary:
        'An early Python calculator written during Class 11 using straightforward loops and conditional logic to handle repeated arithmetic operations.',
      roleTitle: 'Technical focus',
      roleText:
        'Focused on core control flow—input prompts, loop continuation, and branching logic without external libraries.',
      stack: ['Python', 'Loops', 'Logic'],
      repo: null,
      diagram: `
        <svg viewBox="0 0 320 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="64" y="42" width="192" height="136" rx="10" stroke="var(--line-strong)" stroke-width="1.2"/>
          <rect x="84" y="60" width="152" height="28" rx="5" stroke="var(--accent)" fill="var(--accent-soft)"/>
          <text x="224" y="79" text-anchor="end" fill="var(--text)" font-family="monospace" font-size="10.5">while True:</text>
          <rect x="84" y="102" width="32" height="26" rx="5" stroke="var(--line-strong)"/>
          <text x="100" y="119" text-anchor="middle" fill="var(--text-secondary)" font-family="monospace" font-size="11">+</text>
          <rect x="124" y="102" width="32" height="26" rx="5" stroke="var(--line-strong)"/>
          <text x="140" y="119" text-anchor="middle" fill="var(--text-secondary)" font-family="monospace" font-size="11">−</text>
          <rect x="164" y="102" width="32" height="26" rx="5" stroke="var(--line-strong)"/>
          <text x="180" y="119" text-anchor="middle" fill="var(--text-secondary)" font-family="monospace" font-size="11">×</text>
          <rect x="204" y="102" width="32" height="26" rx="5" stroke="var(--line-strong)"/>
          <text x="220" y="119" text-anchor="middle" fill="var(--text-secondary)" font-family="monospace" font-size="11">÷</text>
          <path d="M84 148H236" stroke="var(--line)" stroke-dasharray="4 4"/>
          <text x="160" y="164" text-anchor="middle" fill="var(--text-muted)" font-family="monospace" font-size="8">LOOP &amp; BRANCH FLOW</text>
        </svg>
      `,
      specs: [
        ['Status', 'Archived'],
        ['Origin', 'Class 11 Python project'],
        ['Stack', 'Python (simple loops & conditionals)']
      ]
    }
  ];

  // ==================== Theme Toggle ====================
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeToggle');
  const themeLabel = document.getElementById('themeLabel');
  const themeVeil = document.getElementById('themeVeil');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeLabel) themeLabel.textContent = theme === 'dark' ? 'Dark' : 'Light';
    try { localStorage.setItem('aarush_theme', theme); } catch (_) {}
  }

  const savedTheme = (() => {
    try { return localStorage.getItem('aarush_theme'); } catch (_) { return null; }
  })();
  applyTheme(savedTheme === 'light' ? 'light' : 'dark');

  themeBtn?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    themeVeil?.classList.add('active');
    window.setTimeout(() => {
      applyTheme(next);
      themeVeil?.classList.remove('active');
    }, 120);
  });

  // ==================== Night Sky Canvas: Ambient Stars + Sparse Cursor Star Trail + Shooting Stars ====================
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = document.getElementById('skyCanvas');
  const ctx = canvas?.getContext('2d');

  let width = window.innerWidth;
  let height = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resizeSky() {
    if (!canvas || !ctx) return;
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // Ambient twinkling background stars
  const ambientStars = [];
  function seedStars() {
    ambientStars.length = 0;
    const count = Math.min(130, Math.max(55, Math.floor((width * height) / 13500)));
    for (let i = 0; i < count; i++) {
      ambientStars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.15 + 0.35,
        baseAlpha: Math.random() * 0.48 + 0.16,
        twinkleSpeed: Math.random() * 0.018 + 0.006,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  // Sparse cursor-lit trail stars
  const trailStars = [];
  let lastSpawnTime = 0;

  function maybeSpawnTrailStar(x, y) {
    const now = performance.now();
    // Throttle so stars are airy and never tightly packed
    if (now - lastSpawnTime < 95) return;
    // Probabilistic skip so not every movement lights a star
    if (Math.random() > 0.58) return;

    lastSpawnTime = now;
    const spread = 24 + Math.random() * 58;
    const angle = Math.random() * Math.PI * 2;
    trailStars.push({
      x: x + Math.cos(angle) * spread,
      y: y + Math.sin(angle) * spread,
      size: Math.random() * 2.1 + 1.0,
      life: 0,
      maxLife: 1100 + Math.random() * 900, // ms
      twinkle: Math.random() * Math.PI * 2
    });
    if (trailStars.length > 36) trailStars.shift();
  }

  // Occasional shooting stars
  const shootingStars = [];
  let nextShootAt = performance.now() + 3400 + Math.random() * 3500;

  function spawnShootingStar() {
    const startX = Math.random() * (width * 0.78) + width * 0.06;
    const startY = Math.random() * (height * 0.42);
    const angle = Math.PI * (0.16 + Math.random() * 0.14); // gentle diagonal
    const speed = 6.5 + Math.random() * 3.8;
    shootingStars.push({
      x: startX,
      y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      len: 75 + Math.random() * 65,
      life: 0,
      maxLife: 850 + Math.random() * 450
    });
  }

  function drawFourPointStar(cx, cy, outerR, color, alpha) {
    const innerR = outerR * 0.28;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = (i * Math.PI) / 4;
      const px = cx + Math.cos(a) * r;
      const py = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  if (canvas && ctx) {
    resizeSky();
    seedStars();
    window.addEventListener('resize', () => {
      resizeSky();
      seedStars();
    });

    let lastFrame = performance.now();
    function renderSky(now) {
      const dt = Math.min(now - lastFrame, 50);
      lastFrame = now;
      const isDark = root.getAttribute('data-theme') !== 'light';

      ctx.clearRect(0, 0, width, height);

      // Draw ambient stars (crisp silver-blue in dark mode, whisper-faint slate in light mode)
      const ambientColor = isDark ? '#dce8ff' : '#426094';
      const ambientScale = isDark ? 1 : 0.22;

      for (const s of ambientStars) {
        if (!prefersReduced) s.phase += s.twinkleSpeed * (dt / 16.667);
        const twinkle = 0.72 + Math.sin(s.phase) * 0.28;
        ctx.globalAlpha = s.baseAlpha * twinkle * ambientScale;
        ctx.fillStyle = ambientColor;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!prefersReduced) {
        // Draw cursor trail stars
        const trailColor = isDark ? '#e8f1ff' : '#2c4f8a';
        const trailScale = isDark ? 0.85 : 0.35;

        for (let i = trailStars.length - 1; i >= 0; i--) {
          const ts = trailStars[i];
          ts.life += dt;
          if (ts.life >= ts.maxLife) {
            trailStars.splice(i, 1);
            continue;
          }
          const p = ts.life / ts.maxLife;
          // Soft fade-in then slow twinkle fade-out
          const envelope = p < 0.2 ? p / 0.2 : Math.pow(1 - (p - 0.2) / 0.8, 1.6);
          const sparkle = 0.8 + Math.sin(p * 10 + ts.twinkle) * 0.2;
          drawFourPointStar(ts.x, ts.y, ts.size * (0.7 + envelope * 0.5), trailColor, envelope * sparkle * trailScale);
        }

        // Trigger occasional shooting star
        if (now >= nextShootAt) {
          spawnShootingStar();
          nextShootAt = now + 4800 + Math.random() * 5800;
        }

        // Draw shooting stars
        for (let i = shootingStars.length - 1; i >= 0; i--) {
          const st = shootingStars[i];
          st.life += dt;
          st.x += st.vx * (dt / 16.667);
          st.y += st.vy * (dt / 16.667);
          if (st.life >= st.maxLife) {
            shootingStars.splice(i, 1);
            continue;
          }
          const p = st.life / st.maxLife;
          const alpha = (p < 0.2 ? p / 0.2 : 1 - (p - 0.2) / 0.8) * (isDark ? 0.72 : 0.28);
          const norm = Math.hypot(st.vx, st.vy);
          const tx = st.x - (st.vx / norm) * st.len;
          const ty = st.y - (st.vy / norm) * st.len;

          const grad = ctx.createLinearGradient(st.x, st.y, tx, ty);
          grad.addColorStop(0, isDark ? `rgba(226, 238, 255, ${alpha})` : `rgba(44, 79, 138, ${alpha})`);
          grad.addColorStop(1, 'rgba(125, 162, 224, 0)');

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.35;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(st.x, st.y);
          ctx.lineTo(tx, ty);
          ctx.stroke();

          ctx.globalAlpha = alpha;
          ctx.fillStyle = isDark ? '#ffffff' : '#2c4f8a';
          ctx.beginPath();
          ctx.arc(st.x, st.y, 1.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }

      requestAnimationFrame(renderSky);
    }

    requestAnimationFrame(renderSky);
  }

  // Pointer glow + card spotlight + sparse star trail trigger
  if (isFinePointer && !prefersReduced) {
    window.addEventListener('pointermove', (e) => {
      document.body.classList.add('has-pointer');
      root.style.setProperty('--mx', `${e.clientX}px`);
      root.style.setProperty('--my', `${e.clientY}px`);

      maybeSpawnTrailStar(e.clientX, e.clientY);

      const cards = document.querySelectorAll('.spotlight-card');
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--cx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--cy', `${e.clientY - rect.top}px`);
      });
    }, { passive: true });
  }

  // ==================== Projects Showcase & Filtering ====================
  const stageEl = document.getElementById('showcaseStage');
  const tabBtns = Array.from(document.querySelectorAll('.showcase-tab'));
  const filterBtns = Array.from(document.querySelectorAll('[data-project-filter]'));

  let activeProjectId = PROJECTS[0].id;

  function renderStage(projectId) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project || !stageEl) return;
    activeProjectId = project.id;

    tabBtns.forEach((btn) => {
      const selected = btn.dataset.projectId === project.id;
      btn.classList.toggle('is-active', selected);
      btn.setAttribute('aria-selected', selected ? 'true' : 'false');
    });

    const repoBtn = project.repo
      ? `<a class="btn btn-secondary" href="${project.repo}" target="_blank" rel="noopener noreferrer">
           <i class="lab la-github"></i> Repository
         </a>`
      : '';

    stageEl.innerHTML = `
      <div class="stage-animate">
        <div class="stage-top">
          <div>
            <span class="status-badge ${project.status}">
              <span class="status-dot ${project.status}"></span>
              ${project.statusLabel}
            </span>
            <h3 class="stage-title">${project.title}</h3>
            <p class="mono-index" style="margin-bottom: 12px;">${project.context}</p>
            <p class="stage-summary">${project.summary}</p>
            <div class="stage-role-box">
              <strong>${project.roleTitle}</strong>
              ${project.roleText}
            </div>
          </div>
          <div class="stage-schematic">
            ${project.diagram}
          </div>
        </div>
      </div>
      <div class="stage-bottom">
        <div class="tag-list">
          ${project.stack.map((s) => `<span class="tag">${s}</span>`).join('')}
        </div>
        <div class="stage-actions">
          <button type="button" class="btn btn-primary" data-quickview="${project.id}">
            <i class="las la-expand"></i> Quickview Specs
          </button>
          ${repoBtn}
        </div>
      </div>
    `;

    stageEl.querySelector('[data-quickview]')?.addEventListener('click', () => openModal(project));
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => renderStage(btn.dataset.projectId));
  });

  document.querySelectorAll('[data-jump-project]').forEach((el) => {
    el.addEventListener('click', () => {
      const id = el.dataset.jumpProject;
      filterBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.projectFilter === 'all'));
      tabBtns.forEach((t) => t.classList.remove('is-hidden'));
      renderStage(id);
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.projectFilter;
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));

      let firstVisibleId = null;
      let activeStillVisible = false;

      tabBtns.forEach((tab) => {
        const match = filter === 'all' || tab.dataset.status === filter;
        tab.classList.toggle('is-hidden', !match);
        if (match && !firstVisibleId) firstVisibleId = tab.dataset.projectId;
        if (match && tab.dataset.projectId === activeProjectId) activeStillVisible = true;
      });

      if (!activeStillVisible && firstVisibleId) {
        renderStage(firstVisibleId);
      }
    });
  });

  renderStage(PROJECTS[0].id);

  // ==================== Quickview Modal ====================
  const modal = document.getElementById('specModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');

  function openModal(project) {
    if (!modal || !modalTitle || !modalBody) return;
    modalTitle.textContent = project.title;
    modalBody.innerHTML = `
      <table class="spec-table">
        ${project.specs.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('')}
        <tr><th>Stack</th><td>${project.stack.join(' · ')}</td></tr>
      </table>
      <p class="modal-note">${project.roleText}</p>
      <div class="stage-actions">
        ${project.repo ? `<a class="btn btn-primary" href="${project.repo}" target="_blank" rel="noopener noreferrer"><i class="lab la-github"></i> Open GitHub Repo</a>` : ''}
        <button type="button" class="btn btn-secondary" id="modalDoneBtn">Close</button>
      </div>
    `;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    document.getElementById('modalDoneBtn')?.addEventListener('click', closeModal);
  }

  function closeModal() {
    modal?.classList.remove('open');
    document.body.style.overflow = '';
  }

  modalClose?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.classList.contains('open')) closeModal();
  });

  // ==================== SPIE ANDC Tabs & Smooth Accordion ====================
  const expFilterBtns = Array.from(document.querySelectorAll('[data-exp-filter]'));
  const expItems = Array.from(document.querySelectorAll('.exp-item'));

  expItems.forEach((item) => {
    const trigger = item.querySelector('.exp-trigger');
    trigger?.addEventListener('click', () => {
      const open = item.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  expFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.expFilter;
      expFilterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      expItems.forEach((item) => {
        const show = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('is-hidden', !show);
      });
    });
  });

  document.querySelectorAll('[data-jump-exp]').forEach((el) => {
    el.addEventListener('click', () => {
      const targetId = el.dataset.jumpExp;
      expFilterBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.expFilter === 'all'));
      expItems.forEach((item) => item.classList.remove('is-hidden'));
      const item = document.getElementById(targetId);
      if (item) {
        item.classList.add('is-open');
        item.querySelector('.exp-trigger')?.setAttribute('aria-expanded', 'true');
        item.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });

  // ==================== Copy Email + Toast ====================
  const copyBtn = document.getElementById('copyEmailBtn');
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2200);
  }

  copyBtn?.addEventListener('click', async () => {
    const email = 'aarush.pokhriyal.17@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      showToast('Email copied to clipboard');
    } catch (_) {
      showToast(email);
    }
  });

  // ==================== Mobile Navigation ====================
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');

  mobileBtn?.addEventListener('click', () => {
    const open = mobileNav?.classList.toggle('open');
    mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  mobileNav?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => mobileNav.classList.remove('open'));
  });

  // ==================== Scroll Fade Reveal ====================
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReduced) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
