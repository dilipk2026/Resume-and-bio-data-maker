/* =========================================
   CraftProfile Studio — Application Logic
   ========================================= */
(() => {
  const STORAGE_KEY = 'craftprofile_studio_v2';

  const LAYOUTS = {
    resume: [
      { id: 'two-col', label: 'Executive Two-Column' },
      { id: 'classic', label: 'Classic ATS Single-Column' },
    ],
    biodata: [
      { id: 'royal', label: 'Framed Traditional' },
      { id: 'modern', label: 'Modern Editorial' },
    ],
  };

  const THEMES = {
    resume: [
      { id: 'theme-navy', label: 'Executive Navy', primary: '#1e3a5f', accent: '#2563eb', soft: '#eff6ff', border: '#bfdbfe', sidebarBg: '#162b47' },
      { id: 'theme-slate', label: 'Corporate Slate', primary: '#0f172a', accent: '#475569', soft: '#f1f5f9', border: '#cbd5e1', sidebarBg: '#0f172a' },
      { id: 'theme-emerald', label: 'Deep Emerald', primary: '#064e3b', accent: '#059669', soft: '#ecfdf5', border: '#a7f3d0', sidebarBg: '#063d2e' },
      { id: 'theme-burgundy', label: 'Oxford Burgundy', primary: '#6b1d2f', accent: '#9f1239', soft: '#fff1f2', border: '#fecdd3', sidebarBg: '#4c1120' },
    ],
    biodata: [
      { id: 'theme-royal', label: 'Royal Maroon & Gold', primary: '#7f1d1d', accent: '#b45309', soft: '#fffbeb', border: '#f59e0b' },
      { id: 'theme-rose', label: 'Rose & Ivory', primary: '#881337', accent: '#be123c', soft: '#fff1f2', border: '#fda4af' },
      { id: 'theme-sage', label: 'Ivory & Sage', primary: '#14532d', accent: '#3f6212', soft: '#f7fee7', border: '#bef264' },
      { id: 'theme-peacock', label: 'Peacock Teal', primary: '#134e4a', accent: '#0f766e', soft: '#f0fdfa', border: '#5eead4' },
    ],
  };

  const QUICK_EMOJIS = {
    resume: ['💼', '🎓', '🚀', '🛠️', '🏆', '📧', '📱', '📍', '🔗', '⭐', '📊', '🌐'],
    biodata: ['💍', '🪔', '🕉️', '✨', '🎓', '💼', '🏡', '👨‍👩‍👧‍👦', '🎂', '♈', '📍', '📞', '💞', '🙏'],
  };

  const SVG_ICONS = {
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    briefcase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
    grad: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>',
  };

  const EMOJI_MAP = {
    mail: '📧',
    phone: '📱',
    pin: '📍',
    link: '🔗',
    user: '👤',
    briefcase: '💼',
    grad: '🎓',
    award: '🏆',
    layers: '🚀',
    globe: '🌐',
    heart: '💞',
    users: '👨‍👩‍👧‍👦',
    sparkles: '✨',
    ring: '💍',
    cake: '🎂',
    clock: '🕒',
    ruler: '📏',
    blood: '🩸',
    om: '🕉️',
    star: '♈',
    diet: '🥗',
    palette: '🎨',
    home: '🏡',
  };

  const SAMPLE_RESUME = {
    fullName: 'Aarav Sharma',
    title: 'Principal Full-Stack Architect',
    email: 'aarav.sharma@example.com',
    phone: '+91 98765 43210',
    location: 'Bengaluru, India',
    website: 'linkedin.com/in/aaravsharma',
    summary:
      'Product-focused Principal Engineer with 7+ years of experience architecting high-throughput web platforms, mentoring engineering teams, and delivering measurable business impact across SaaS and fintech.',
    skills: 'System Architecture, TypeScript, React, Node.js, Python, PostgreSQL, Kubernetes, AWS, GraphQL',
    certifications: 'AWS Certified Solutions Architect, Certified Kubernetes Administrator (CKA)',
    languages: 'English (Native), Hindi (Fluent)',
    experience: [
      {
        role: 'Principal Software Engineer',
        company: 'NovaTech Solutions',
        duration: '2022 – Present',
        desc: '• Spearheaded the migration to a modular micro-frontend & event-driven backend, cutting p95 latency by 42%.\n• Mentored 12 engineers and established automated CI/CD quality gates across 8 core repositories.',
      },
      {
        role: 'Senior Software Developer',
        company: 'PixelCraft Labs',
        duration: '2019 – 2022',
        desc: '• Architected real-time analytics dashboards serving 1.2M+ monthly active users with 99.98% uptime.\n• Reduced cloud infrastructure spend by 28% via query optimization and autoscaling policies.',
      },
    ],
    education: [
      {
        degree: 'B.Tech in Computer Science & Engineering',
        school: 'NIT Surathkal',
        year: '2015 – 2019',
        details: 'CGPA: 8.9 / 10 — First Class with Distinction',
      },
    ],
    projects: [
      {
        name: 'CloudPulse Telemetry',
        link: 'github.com/aarav/cloudpulse',
        desc: 'Open-source distributed latency & health monitor built with Node.js, OpenTelemetry, and WebSockets.',
      },
    ],
  };

  const SAMPLE_BIODATA = {
    invocation: '|| श्री गणेशाय नमः ||',
    docTitle: 'MARRIAGE BIODATA',
    fullName: 'Ananya Verma',
    dob: '15 August 1997',
    age: '28 Years',
    tob: '07:45 AM',
    pob: 'Jaipur, Rajasthan',
    height: '5 ft 5 in (165 cm)',
    complexion: 'Fair',
    bloodGroup: 'B+',
    motherTongue: 'Hindi',
    religion: 'Hindu / Kayastha',
    horoscope: 'Kashyap Gotra | Simha Rashi | Magha',
    manglik: 'Non-Manglik',
    diet: 'Vegetarian, Non-smoker',
    hobbies: 'Classical Music, Travelling, Literature, Photography',
    about:
      'Warm-hearted, articulate, and career-oriented individual who cherishes family values while embracing a progressive, balanced outlook on life.',
    education: 'MBA in Finance — IIM Indore | B.Com (Hons) — Delhi University',
    occupation: 'Senior Financial Analyst',
    company: 'Deloitte India',
    income: '18 LPA',
    workLocation: 'Gurugram, Haryana',
    fatherName: 'Mr. Rajesh Verma',
    fatherOcc: 'Retired Chief Bank Manager (SBI)',
    motherName: 'Mrs. Sunita Verma',
    motherOcc: 'Homemaker',
    siblingsList: [
      {
        relation: 'Younger Brother',
        name: 'Rohan Verma',
        maritalStatus: 'Unmarried',
        details: 'Software Engineer at Microsoft, Bengaluru',
      },
    ],
    familyType: 'Nuclear, Moderate Values | Native: Jaipur',
    partnerPref:
      'Seeking a well-educated, compassionate, and family-oriented partner (aged 28–32) with a progressive mindset and an established career.',
    contactPerson: 'Mr. Rajesh Verma (Father)',
    contactPhone: '+91 98290 12345',
    contactEmail: 'verma.family@example.com',
    address: 'Malviya Nagar, Jaipur, Rajasthan',
  };

  const EMPTY_RESUME = {
    fullName: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    summary: '',
    skills: '',
    certifications: '',
    languages: '',
    experience: [],
    education: [],
    projects: [],
  };

  const EMPTY_BIODATA = {
    invocation: '|| श्री गणेशाय नमः ||',
    docTitle: 'MARRIAGE BIODATA',
    fullName: '',
    dob: '',
    age: '',
    tob: '',
    pob: '',
    height: '',
    complexion: '',
    bloodGroup: '',
    motherTongue: '',
    religion: '',
    horoscope: '',
    manglik: '',
    diet: '',
    hobbies: '',
    about: '',
    education: '',
    occupation: '',
    company: '',
    income: '',
    workLocation: '',
    fatherName: '',
    fatherOcc: '',
    motherName: '',
    motherOcc: '',
    siblingsList: [],
    familyType: '',
    partnerPref: '',
    contactPerson: '',
    contactPhone: '',
    contactEmail: '',
    address: '',
  };

  let state = loadState();
  let zoom = 1;

  const docPreview = document.getElementById('documentPreview');
  const a4Wrapper = document.getElementById('a4Wrapper');
  const layoutSelect = document.getElementById('layoutSelect');
  const themeSelect = document.getElementById('themeSelect');
  const fontSelect = document.getElementById('fontSelect');
  const iconStyleSelect = document.getElementById('iconStyleSelect');
  const togglePhoto = document.getElementById('togglePhoto');
  const photoShape = document.getElementById('photoShape');
  const photoPosition = document.getElementById('photoPosition');
  const photoInput = document.getElementById('photoInput');
  const editorPhotoPreview = document.getElementById('editorPhotoPreview');
  const previewBadge = document.getElementById('previewBadge');
  const pageStatusBadge = document.getElementById('pageStatusBadge');
  const emojiChips = document.getElementById('emojiChips');
  const toastEl = document.getElementById('toast');

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (_) {
      // Ignore storage errors
    }
    return {
      mode: 'resume',
      layout: { resume: 'two-col', biodata: 'royal' },
      theme: { resume: 'theme-navy', biodata: 'theme-royal' },
      font: 'sans',
      iconStyle: 'svg',
      showPhoto: { resume: true, biodata: true },
      photoShape: 'rounded',
      photoPosition: 'right',
      photoData: '',
      resume: structuredClone(SAMPLE_RESUME),
      biodata: structuredClone(SAMPLE_BIODATA),
    };
  }

  function isPhotoEnabled() {
    if (typeof state.showPhoto === 'boolean') return state.showPhoto;
    return state.showPhoto?.[state.mode] !== false;
  }

  function setPhotoEnabled(val) {
    if (typeof state.showPhoto !== 'object' || state.showPhoto === null) {
      state.showPhoto = { resume: Boolean(state.showPhoto), biodata: Boolean(state.showPhoto) };
    }
    state.showPhoto[state.mode] = val;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore quota errors
    }
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderIcon(key, forWord = false) {
    if (state.iconStyle === 'none') return '';
    if (state.iconStyle === 'emoji' || forWord) {
      if (state.iconStyle === 'none') return '';
      if (state.iconStyle === 'emoji') {
        const em = EMOJI_MAP[key];
        return em ? `${em} ` : '';
      }
      // For Word export in 'svg' mode, keep clean minimal text without raw emojis
      if (forWord) return '';
    }
    const svg = SVG_ICONS[key];
    return svg ? `<span class="doc-ico">${svg}</span>` : '';
  }

  let toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  // =========================================
  // Controls & Form Sync
  // =========================================
  function populateSelects() {
    layoutSelect.innerHTML = LAYOUTS[state.mode]
      .map((l) => `<option value="${l.id}">${l.label}</option>`)
      .join('');
    layoutSelect.value = state.layout[state.mode];

    themeSelect.innerHTML = THEMES[state.mode]
      .map((t) => `<option value="${t.id}">${t.label}</option>`)
      .join('');
    themeSelect.value = state.theme[state.mode];
  }

  function populateEmojiBar() {
    emojiChips.innerHTML = QUICK_EMOJIS[state.mode]
      .map((em) => `<button type="button" class="emoji-chip" title="Copy ${em}">${em}</button>`)
      .join('');
  }

  function syncFormsFromState() {
    document.querySelectorAll('[data-r]').forEach((el) => {
      el.value = state.resume[el.dataset.r] || '';
    });
    document.querySelectorAll('[data-b]').forEach((el) => {
      el.value = state.biodata[el.dataset.b] || '';
    });
    document.getElementById('invocationPreset').value = state.biodata.invocation ?? '';

    renderRepeatableList('experience', state.resume.experience);
    renderRepeatableList('education', state.resume.education);
    renderRepeatableList('project', state.resume.projects);
    renderSiblingsList(state.biodata.siblingsList || []);

    fontSelect.value = state.font;
    iconStyleSelect.value = state.iconStyle;
    togglePhoto.checked = isPhotoEnabled();
    photoShape.value = state.photoShape || 'rounded';
    if (photoPosition) photoPosition.value = state.photoPosition || 'right';
    if (photoUrlInput) {
      photoUrlInput.value = /^https?:\/\//i.test(state.photoData || '') ? state.photoData : '';
    }
    updatePhotoSectionVisibility();
    updateEditorPhotoPreview();
  }

  function updatePhotoSectionVisibility() {
    const photoSection = document.getElementById('photoSection');
    if (photoSection) {
      photoSection.style.opacity = isPhotoEnabled() ? '1' : '0.65';
    }
  }

  function updateEditorPhotoPreview() {
    if (state.photoData) {
      editorPhotoPreview.innerHTML = `<img src="${state.photoData}" alt="Profile" />`;
    } else {
      editorPhotoPreview.innerHTML = `<span>${state.mode === 'resume' ? '👤' : '💐'}</span>`;
    }
    editorPhotoPreview.style.borderRadius =
      state.photoShape === 'circle' ? '50%' : state.photoShape === 'portrait' ? '6px' : '12px';
  }

  function switchMode(mode) {
    state.mode = mode;
    document.querySelectorAll('.mode-btn').forEach((btn) => {
      const active = btn.dataset.mode === mode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    document.getElementById('resumeForm').classList.toggle('active', mode === 'resume');
    document.getElementById('biodataForm').classList.toggle('active', mode === 'biodata');
    previewBadge.textContent =
      mode === 'resume' ? 'Professional Resume Preview' : 'Marriage Biodata Preview';

    populateSelects();
    populateEmojiBar();
    togglePhoto.checked = isPhotoEnabled();
    updatePhotoSectionVisibility();
    updateEditorPhotoPreview();
    saveState();
    renderPreview();
  }

  // =========================================
  // Repeatable Resume Sections
  // =========================================
  function renderRepeatableList(type, items) {
    const containerId =
      type === 'experience' ? 'experienceList' : type === 'education' ? 'educationList' : 'projectList';
    const container = document.getElementById(containerId);

    container.innerHTML = items
      .map((item, idx) => {
        const moveControls = `
          <div class="repeat-actions">
            ${idx > 0 ? `<button type="button" class="btn-move-item" data-move="${type}" data-dir="-1" data-idx="${idx}" title="Move up">↑</button>` : ''}
            ${idx < items.length - 1 ? `<button type="button" class="btn-move-item" data-move="${type}" data-dir="1" data-idx="${idx}" title="Move down">↓</button>` : ''}
            <button type="button" class="btn-remove-item" data-remove="${type}" data-idx="${idx}">Remove</button>
          </div>`;

        if (type === 'experience') {
          return `
            <div class="repeat-card" data-type="experience" data-idx="${idx}">
              <div class="repeat-card-head">
                <span>Position #${idx + 1}</span>
                ${moveControls}
              </div>
              <div class="grid-2">
                <div class="field"><label>Role / Title</label><input type="text" data-field="role" value="${escapeHtml(item.role)}" placeholder="Software Engineer" /></div>
                <div class="field"><label>Duration</label><input type="text" data-field="duration" value="${escapeHtml(item.duration)}" placeholder="2022 – Present" /></div>
                <div class="field span-2"><label>Company</label><input type="text" data-field="company" value="${escapeHtml(item.company)}" placeholder="Company Name" /></div>
                <div class="field span-2"><label>Key Achievements</label><textarea rows="2" data-field="desc" placeholder="• Quantifiable impact...">${escapeHtml(item.desc)}</textarea></div>
              </div>
            </div>`;
        }
        if (type === 'education') {
          return `
            <div class="repeat-card" data-type="education" data-idx="${idx}">
              <div class="repeat-card-head">
                <span>Education #${idx + 1}</span>
                ${moveControls}
              </div>
              <div class="grid-2">
                <div class="field span-2"><label>Degree / Program</label><input type="text" data-field="degree" value="${escapeHtml(item.degree)}" placeholder="B.Tech in Computer Science" /></div>
                <div class="field"><label>Institution</label><input type="text" data-field="school" value="${escapeHtml(item.school)}" placeholder="University Name" /></div>
                <div class="field"><label>Year</label><input type="text" data-field="year" value="${escapeHtml(item.year)}" placeholder="2015 – 2019" /></div>
                <div class="field span-2"><label>Honors / GPA</label><input type="text" data-field="details" value="${escapeHtml(item.details)}" placeholder="CGPA: 8.9 / 10" /></div>
              </div>
            </div>`;
        }
        return `
          <div class="repeat-card" data-type="project" data-idx="${idx}">
            <div class="repeat-card-head">
              <span>Project #${idx + 1}</span>
              ${moveControls}
            </div>
            <div class="grid-2">
              <div class="field"><label>Project Title</label><input type="text" data-field="name" value="${escapeHtml(item.name)}" placeholder="Project Name" /></div>
              <div class="field"><label>Link / Reference</label><input type="text" data-field="link" value="${escapeHtml(item.link)}" placeholder="github.com/..." /></div>
              <div class="field span-2"><label>Summary</label><textarea rows="2" data-field="desc" placeholder="Architecture & outcomes...">${escapeHtml(item.desc)}</textarea></div>
            </div>
          </div>`;
      })
      .join('');
  }

  function renderSiblingsList(items) {
    const container = document.getElementById('siblingsList');
    if (!container) return;
    container.innerHTML = items
      .map((item, idx) => {
        const moveControls = `
          <div class="repeat-actions">
            ${idx > 0 ? `<button type="button" class="btn-move-item" data-sib-move="-1" data-idx="${idx}" title="Move up">↑</button>` : ''}
            ${idx < items.length - 1 ? `<button type="button" class="btn-move-item" data-sib-move="1" data-idx="${idx}" title="Move down">↓</button>` : ''}
            <button type="button" class="btn-remove-item" data-sib-remove="${idx}">Remove</button>
          </div>`;
        return `
          <div class="repeat-card" data-sib-idx="${idx}">
            <div class="repeat-card-head">
              <span>Sibling #${idx + 1}</span>
              ${moveControls}
            </div>
            <div class="grid-2">
              <div class="field">
                <label>Relation</label>
                <select data-sib-field="relation">
                  ${['Elder Brother', 'Younger Brother', 'Elder Sister', 'Younger Sister']
                    .map((opt) => `<option value="${opt}" ${item.relation === opt ? 'selected' : ''}>${opt}</option>`)
                    .join('')}
                </select>
              </div>
              <div class="field">
                <label>Marital Status</label>
                <select data-sib-field="maritalStatus">
                  ${['Unmarried', 'Married']
                    .map((opt) => `<option value="${opt}" ${item.maritalStatus === opt ? 'selected' : ''}>${opt}</option>`)
                    .join('')}
                </select>
              </div>
              <div class="field span-2">
                <label>Name</label>
                <input type="text" data-sib-field="name" value="${escapeHtml(item.name)}" placeholder="e.g., Rohan Verma" />
              </div>
              <div class="field span-2">
                <label>Education / Occupation / Details</label>
                <input type="text" data-sib-field="details" value="${escapeHtml(item.details)}" placeholder="e.g., Software Engineer at Microsoft" />
              </div>
            </div>
          </div>`;
      })
      .join('');
  }

  function formatSiblingRows(b) {
    const list = Array.isArray(b.siblingsList) ? b.siblingsList : [];
    const filled = list.filter((s) => s.name || s.details);
    if (filled.length) {
      return filled.map((s) => {
        const label = s.relation || 'Sibling';
        const parts = [
          s.name || '',
          s.maritalStatus ? `(${s.maritalStatus})` : '',
          s.details ? `— ${s.details}` : '',
        ].filter(Boolean);
        return [label, parts.join(' ')];
      });
    }
    if (b.siblings) {
      return [['Siblings', b.siblings]];
    }
    return [];
  }

  // =========================================
  // Live A4 Preview Renderer
  // =========================================
  function renderPreview() {
    const themeClass = state.theme[state.mode];
    const fontClass = `font-${state.font}`;
    docPreview.className = `a4-page ${themeClass} ${fontClass}`;

    if (state.mode === 'resume') {
      docPreview.innerHTML =
        state.layout.resume === 'two-col' ? buildResumeTwoColHtml() : buildResumeClassicHtml();
    } else {
      docPreview.innerHTML = buildBiodataHtml();
    }
    updatePageOverflowIndicator();
  }

  function updatePageOverflowIndicator() {
    const existing = docPreview.querySelector('.a4-page-break');
    if (existing) existing.remove();

    // 297mm at 96dpi is ~1122.5px; measure actual rendered height
    const onePagePx = 1123;
    const isOverflow = docPreview.scrollHeight > onePagePx + 4;
    if (isOverflow) {
      const marker = document.createElement('div');
      marker.className = 'a4-page-break no-print';
      marker.innerHTML = '<span>Page 2 starts below</span>';
      docPreview.appendChild(marker);
    }
    if (pageStatusBadge) {
      pageStatusBadge.textContent = isOverflow ? '2+ Pages (Overflow)' : '1 Page';
      pageStatusBadge.classList.toggle('overflow', isOverflow);
    }
  }

  function buildPhotoTag() {
    if (!isPhotoEnabled() || !state.photoData) return '';
    return `<img src="${state.photoData}" alt="Profile Photo" class="doc-photo ${state.photoShape}" />`;
  }

  function buildResumeTwoColHtml() {
    const r = state.resume;
    const skillsArr = (r.skills || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const contacts = [
      r.email ? `<div class="sidebar-contact-item">${renderIcon('mail')}<span>${escapeHtml(r.email)}</span></div>` : '',
      r.phone ? `<div class="sidebar-contact-item">${renderIcon('phone')}<span>${escapeHtml(r.phone)}</span></div>` : '',
      r.location ? `<div class="sidebar-contact-item">${renderIcon('pin')}<span>${escapeHtml(r.location)}</span></div>` : '',
      r.website ? `<div class="sidebar-contact-item">${renderIcon('link')}<span>${escapeHtml(r.website)}</span></div>` : '',
    ].filter(Boolean);

    return `
      <div class="resume-two-col ${state.photoPosition === 'right' ? 'photo-right' : ''}">
        <aside class="resume-sidebar">
          ${isPhotoEnabled() && state.photoData ? `<div class="sidebar-photo-wrap">${buildPhotoTag()}</div>` : ''}

          ${
            contacts.length
              ? `<div>
                  <h3 class="sidebar-section-title">${renderIcon('user')}Contact</h3>
                  <div class="sidebar-contact-list">${contacts.join('')}</div>
                </div>`
              : ''
          }

          ${
            skillsArr.length
              ? `<div>
                  <h3 class="sidebar-section-title">${renderIcon('award')}Core Skills</h3>
                  <div class="sidebar-skill-list">
                    ${skillsArr.map((s) => `<span class="sidebar-skill-tag">${escapeHtml(s)}</span>`).join('')}
                  </div>
                </div>`
              : ''
          }

          ${
            r.certifications
              ? `<div>
                  <h3 class="sidebar-section-title">${renderIcon('sparkles')}Certifications</h3>
                  <p class="sidebar-text">${escapeHtml(r.certifications)}</p>
                </div>`
              : ''
          }

          ${
            r.languages
              ? `<div>
                  <h3 class="sidebar-section-title">${renderIcon('globe')}Languages</h3>
                  <p class="sidebar-text">${escapeHtml(r.languages)}</p>
                </div>`
              : ''
          }
        </aside>

        <div class="resume-main">
          <header class="resume-main-header">
            <h1>${escapeHtml(r.fullName || 'Your Name')}</h1>
            ${r.title ? `<div class="resume-main-title">${escapeHtml(r.title)}</div>` : ''}
          </header>

          ${
            r.summary
              ? `<section class="doc-section">
                  <h2 class="doc-section-title">${renderIcon('user')}Executive Summary</h2>
                  <p class="doc-summary">${escapeHtml(r.summary)}</p>
                </section>`
              : ''
          }

          ${buildExperienceSection(r.experience)}
          ${buildEducationSection(r.education)}
          ${buildProjectsSection(r.projects)}
        </div>
      </div>
    `;
  }

  function buildResumeClassicHtml() {
    const r = state.resume;
    const contacts = [
      r.email ? `<span class="contact-item">${renderIcon('mail')}${escapeHtml(r.email)}</span>` : '',
      r.phone ? `<span class="contact-item">${renderIcon('phone')}${escapeHtml(r.phone)}</span>` : '',
      r.location ? `<span class="contact-item">${renderIcon('pin')}${escapeHtml(r.location)}</span>` : '',
      r.website ? `<span class="contact-item">${renderIcon('link')}${escapeHtml(r.website)}</span>` : '',
    ].filter(Boolean);

    const skillsArr = (r.skills || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    return `
      <div class="doc-resume-classic">
        <header class="resume-header ${state.photoPosition === 'left' ? 'photo-left' : ''}">
          <div class="resume-header-text">
            <h1>${escapeHtml(r.fullName || 'Your Name')}</h1>
            ${r.title ? `<div class="resume-subtitle">${escapeHtml(r.title)}</div>` : ''}
            ${contacts.length ? `<div class="resume-contact-bar">${contacts.join('')}</div>` : ''}
          </div>
          ${buildPhotoTag()}
        </header>

        ${
          r.summary
            ? `<section class="doc-section">
                <h2 class="doc-section-title">${renderIcon('user')}Executive Summary</h2>
                <p class="doc-summary">${escapeHtml(r.summary)}</p>
              </section>`
            : ''
        }

        ${buildExperienceSection(r.experience)}
        ${buildEducationSection(r.education)}

        ${
          skillsArr.length
            ? `<section class="doc-section">
                <h2 class="doc-section-title">${renderIcon('award')}Core Competencies</h2>
                <div class="skill-pills">
                  ${skillsArr.map((s) => `<span class="skill-pill">${escapeHtml(s)}</span>`).join('')}
                </div>
              </section>`
            : ''
        }

        ${buildProjectsSection(r.projects)}

        ${
          r.certifications || r.languages
            ? `<section class="doc-section">
                <h2 class="doc-section-title">${renderIcon('globe')}Additional Information</h2>
                ${r.certifications ? `<p class="doc-entry-desc"><strong>Certifications:</strong> ${escapeHtml(r.certifications)}</p>` : ''}
                ${r.languages ? `<p class="doc-entry-desc"><strong>Languages:</strong> ${escapeHtml(r.languages)}</p>` : ''}
              </section>`
            : ''
        }
      </div>
    `;
  }

  function buildExperienceSection(items) {
    if (!items.length) return '';
    return `
      <section class="doc-section">
        <h2 class="doc-section-title">${renderIcon('briefcase')}Work Experience</h2>
        ${items
          .map(
            (e) => `
          <div class="doc-entry">
            <div class="doc-entry-head">
              <span class="doc-entry-title">${escapeHtml(e.role || 'Role')}</span>
              <span class="doc-entry-date">${escapeHtml(e.duration)}</span>
            </div>
            ${e.company ? `<div class="doc-entry-sub">${escapeHtml(e.company)}</div>` : ''}
            ${e.desc ? `<p class="doc-entry-desc">${escapeHtml(e.desc)}</p>` : ''}
          </div>`
          )
          .join('')}
      </section>`;
  }

  function buildEducationSection(items) {
    if (!items.length) return '';
    return `
      <section class="doc-section">
        <h2 class="doc-section-title">${renderIcon('grad')}Education</h2>
        ${items
          .map(
            (ed) => `
          <div class="doc-entry">
            <div class="doc-entry-head">
              <span class="doc-entry-title">${escapeHtml(ed.degree || 'Degree')}</span>
              <span class="doc-entry-date">${escapeHtml(ed.year)}</span>
            </div>
            ${ed.school ? `<div class="doc-entry-sub">${escapeHtml(ed.school)}</div>` : ''}
            ${ed.details ? `<p class="doc-entry-desc">${escapeHtml(ed.details)}</p>` : ''}
          </div>`
          )
          .join('')}
      </section>`;
  }

  function buildProjectsSection(items) {
    if (!items.length) return '';
    return `
      <section class="doc-section">
        <h2 class="doc-section-title">${renderIcon('layers')}Key Projects</h2>
        ${items
          .map(
            (p) => `
          <div class="doc-entry">
            <div class="doc-entry-head">
              <span class="doc-entry-title">${escapeHtml(p.name || 'Project')}</span>
              <span class="doc-entry-date">${escapeHtml(p.link)}</span>
            </div>
            ${p.desc ? `<p class="doc-entry-desc">${escapeHtml(p.desc)}</p>` : ''}
          </div>`
          )
          .join('')}
      </section>`;
  }

  function bioRow(label, val, emojiKey = '') {
    if (!val) return '';
    const prefix = state.iconStyle === 'emoji' && EMOJI_MAP[emojiKey] ? `${EMOJI_MAP[emojiKey]} ` : '';
    return `
      <tr>
        <td class="biodata-label">${prefix}${label}</td>
        <td class="biodata-value">${escapeHtml(val)}</td>
      </tr>`;
  }

  function buildBiodataHtml() {
    const b = state.biodata;
    const isModern = state.layout.biodata === 'modern';

    const personalRows = [
      bioRow('Date of Birth', b.dob, 'cake'),
      bioRow('Age', b.age),
      bioRow('Time of Birth', b.tob, 'clock'),
      bioRow('Place of Birth', b.pob, 'pin'),
      bioRow('Height', b.height, 'ruler'),
      bioRow('Complexion', b.complexion),
      bioRow('Blood Group', b.bloodGroup, 'blood'),
      bioRow('Mother Tongue', b.motherTongue),
      bioRow('Religion / Caste', b.religion, 'om'),
      bioRow('Gotra / Horoscope', b.horoscope, 'star'),
      bioRow('Manglik Status', b.manglik),
      bioRow('Diet / Lifestyle', b.diet, 'diet'),
      bioRow('Hobbies & Interests', b.hobbies, 'palette'),
    ]
      .filter(Boolean)
      .join('');

    const careerRows = [
      bioRow('Highest Qualification', b.education, 'grad'),
      bioRow('Occupation', b.occupation, 'briefcase'),
      bioRow('Organization', b.company),
      bioRow('Annual Income', b.income),
      bioRow('Work Location', b.workLocation, 'pin'),
    ]
      .filter(Boolean)
      .join('');

    const siblingRows = formatSiblingRows(b).map(([lbl, val]) => bioRow(lbl, val));

    const familyRows = [
      bioRow("Father's Name", b.fatherName ? `${b.fatherName}${b.fatherOcc ? ` (${b.fatherOcc})` : ''}` : ''),
      bioRow("Mother's Name", b.motherName ? `${b.motherName}${b.motherOcc ? ` (${b.motherOcc})` : ''}` : ''),
      ...siblingRows,
      bioRow('Family Type / Native', b.familyType, 'home'),
    ]
      .filter(Boolean)
      .join('');

    const contactRows = [
      bioRow('Contact Person', b.contactPerson, 'user'),
      bioRow('Phone Number', b.contactPhone, 'phone'),
      bioRow('Email', b.contactEmail, 'mail'),
      bioRow('Residential Address', b.address, 'pin'),
    ]
      .filter(Boolean)
      .join('');

    return `
      <div class="doc-biodata">
        <div class="biodata-frame ${isModern ? 'modern' : ''}">
          ${b.invocation ? `<div class="biodata-invocation">${escapeHtml(b.invocation)}</div>` : ''}
          <h1 class="biodata-main-title">${renderIcon('sparkles')}${escapeHtml(b.docTitle || 'MARRIAGE BIODATA')}</h1>

          <div class="biodata-hero ${state.photoPosition === 'left' ? 'photo-left' : ''}">
            <div>
              <h2 class="biodata-hero-name">${escapeHtml(b.fullName || 'Your Name')}</h2>
              <p class="biodata-hero-tagline">
                ${[b.age, b.height, b.occupation].filter(Boolean).map(escapeHtml).join('  •  ')}
              </p>
              ${b.about ? `<p class="biodata-about">${escapeHtml(b.about)}</p>` : ''}
            </div>
            ${buildPhotoTag()}
          </div>

          ${
            personalRows
              ? `<section class="doc-section">
                  <h2 class="doc-section-title">${renderIcon('user')}Personal Details</h2>
                  <table class="biodata-table">${personalRows}</table>
                </section>`
              : ''
          }

          ${
            careerRows
              ? `<section class="doc-section">
                  <h2 class="doc-section-title">${renderIcon('grad')}Education &amp; Career</h2>
                  <table class="biodata-table">${careerRows}</table>
                </section>`
              : ''
          }

          ${
            familyRows
              ? `<section class="doc-section">
                  <h2 class="doc-section-title">${renderIcon('users')}Family Background</h2>
                  <table class="biodata-table">${familyRows}</table>
                </section>`
              : ''
          }

          ${
            b.partnerPref
              ? `<section class="doc-section">
                  <h2 class="doc-section-title">${renderIcon('heart')}Partner Preferences</h2>
                  <div class="biodata-pref-box">${escapeHtml(b.partnerPref)}</div>
                </section>`
              : ''
          }

          ${
            contactRows
              ? `<section class="doc-section" style="margin-bottom:0;">
                  <h2 class="doc-section-title">${renderIcon('phone')}Contact Details</h2>
                  <table class="biodata-table">${contactRows}</table>
                </section>`
              : ''
          }
        </div>
      </div>
    `;
  }

  // =========================================
  // Export to PDF & DOC
  // =========================================
  function getExportFilename() {
    const rawName =
      (state.mode === 'resume' ? state.resume.fullName : state.biodata.fullName) || 'Document';
    const clean = rawName.trim().replace(/[^a-zA-Z0-9_-]+/g, '_');
    const prefix = state.mode === 'resume' ? 'Resume' : 'Marriage_Biodata';
    return `${prefix}_${clean}`;
  }

  function exportToPdf() {
    const originalTitle = document.title;
    document.title = getExportFilename();
    showToast('Select "Save as PDF" and enable "Background graphics" for best results.');
    setTimeout(() => {
      window.print();
      document.title = originalTitle;
    }, 150);
  }

  async function downloadPdfDirect() {
    if (typeof window.html2pdf === 'undefined') {
      exportToPdf();
      return;
    }
    const prevTransform = a4Wrapper.style.transform;
    const breakEl = docPreview.querySelector('.a4-page-break');
    if (breakEl) breakEl.style.display = 'none';
    a4Wrapper.style.transform = 'scale(1)';
    showToast('Generating A4 PDF...');

    try {
      await window
        .html2pdf()
        .set({
          margin: 0,
          filename: `${getExportFilename()}.pdf`,
          image: { type: 'jpeg', quality: 0.96 },
          html2canvas: { scale: 2, useCORS: true, logging: false },
          jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        })
        .from(docPreview)
        .save();
      showToast(`Downloaded ${getExportFilename()}.pdf`);
    } catch (_) {
      showToast('Direct PDF failed; opening print dialog instead.');
      exportToPdf();
    } finally {
      a4Wrapper.style.transform = prevTransform;
      if (breakEl) breakEl.style.display = '';
    }
  }

  function exportToDoc() {
    const themeObj =
      THEMES[state.mode].find((t) => t.id === state.theme[state.mode]) || THEMES[state.mode][0];
    const fontFamily =
      state.font === 'serif'
        ? "Georgia, 'Times New Roman', serif"
        : "'Segoe UI', Calibri, Arial, sans-serif";

    const wordHtml = buildWordCompatibleHtml(themeObj, fontFamily);
    const blob = new Blob(['\ufeff', wordHtml], { type: 'application/msword;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${getExportFilename()}.doc`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`Downloaded ${getExportFilename()}.doc`);
  }

  function wordEmoji(key) {
    return state.iconStyle === 'emoji' && EMOJI_MAP[key] ? `${EMOJI_MAP[key]} ` : '';
  }

  function buildWordCompatibleHtml(theme, fontFamily) {
    const photoImg =
      isPhotoEnabled() && state.photoData
        ? `<img src="${state.photoData}" width="92" height="92" style="border:2px solid ${theme.border};object-fit:cover;" />`
        : '';

    let bodyContent = '';

    if (state.mode === 'resume') {
      const r = state.resume;
      const secTitle = (title) =>
        `<h2 style="font-size:11.5pt;color:${theme.primary};border-bottom:1.5pt solid ${theme.border};padding-bottom:3pt;margin:13pt 0 6pt;text-transform:uppercase;letter-spacing:0.5pt;">${title}</h2>`;

      const expHtml = r.experience.length
        ? `${secTitle(`${wordEmoji('briefcase')}Work Experience`)}` +
          r.experience
            .map(
              (e) => `
          <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:8pt;">
            <tr>
              <td><strong style="font-size:10.5pt;color:#0f172a;">${escapeHtml(e.role)}</strong></td>
              <td align="right" style="font-size:9.5pt;color:${theme.accent};font-weight:bold;">${escapeHtml(e.duration)}</td>
            </tr>
            ${e.company ? `<tr><td colspan="2" style="font-size:9.8pt;color:#475569;font-weight:bold;">${escapeHtml(e.company)}</td></tr>` : ''}
            ${e.desc ? `<tr><td colspan="2" style="font-size:9.8pt;color:#334155;padding-top:2pt;">${escapeHtml(e.desc).replace(/\n/g, '<br/>')}</td></tr>` : ''}
          </table>`
            )
            .join('')
        : '';

      const eduHtml = r.education.length
        ? `${secTitle(`${wordEmoji('grad')}Education`)}` +
          r.education
            .map(
              (ed) => `
          <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:6pt;">
            <tr>
              <td><strong style="font-size:10.5pt;color:#0f172a;">${escapeHtml(ed.degree)}</strong></td>
              <td align="right" style="font-size:9.5pt;color:${theme.accent};font-weight:bold;">${escapeHtml(ed.year)}</td>
            </tr>
            ${ed.school ? `<tr><td colspan="2" style="font-size:9.8pt;color:#475569;">${escapeHtml(ed.school)}</td></tr>` : ''}
            ${ed.details ? `<tr><td colspan="2" style="font-size:9.8pt;color:#334155;">${escapeHtml(ed.details)}</td></tr>` : ''}
          </table>`
            )
            .join('')
        : '';

      const projHtml = r.projects.length
        ? `${secTitle(`${wordEmoji('layers')}Key Projects`)}` +
          r.projects
            .map(
              (p) => `
          <p style="margin:4pt 0;"><strong style="color:#0f172a;">${escapeHtml(p.name)}</strong> ${p.link ? `<span style="color:${theme.accent};font-size:9pt;">(${escapeHtml(p.link)})</span>` : ''}<br/>
          <span style="font-size:9.8pt;color:#334155;">${escapeHtml(p.desc)}</span></p>`
            )
            .join('')
        : '';

      if (state.layout.resume === 'two-col') {
        const sideContacts = [
          r.email ? `${wordEmoji('mail')}${escapeHtml(r.email)}` : '',
          r.phone ? `${wordEmoji('phone')}${escapeHtml(r.phone)}` : '',
          r.location ? `${wordEmoji('pin')}${escapeHtml(r.location)}` : '',
          r.website ? `${wordEmoji('link')}${escapeHtml(r.website)}` : '',
        ]
          .filter(Boolean)
          .join('<br/>');

        bodyContent = `
          <table width="100%" cellpadding="14" cellspacing="0">
            <tr>
              <td width="32%" valign="top" style="background:${theme.sidebarBg};color:#f8fafc;">
                ${photoImg ? `<div style="text-align:center;margin-bottom:12pt;">${photoImg}</div>` : ''}
                ${sideContacts ? `<h3 style="font-size:9.5pt;text-transform:uppercase;border-bottom:1pt solid #475569;padding-bottom:3pt;color:#cbd5e1;">Contact</h3><p style="font-size:9pt;line-height:1.5;color:#f1f5f9;">${sideContacts}</p>` : ''}
                ${r.skills ? `<h3 style="font-size:9.5pt;text-transform:uppercase;border-bottom:1pt solid #475569;padding-bottom:3pt;color:#cbd5e1;margin-top:12pt;">Core Skills</h3><p style="font-size:9pt;line-height:1.5;color:#f1f5f9;">${escapeHtml(r.skills)}</p>` : ''}
                ${r.certifications ? `<h3 style="font-size:9.5pt;text-transform:uppercase;border-bottom:1pt solid #475569;padding-bottom:3pt;color:#cbd5e1;margin-top:12pt;">Certifications</h3><p style="font-size:9pt;line-height:1.5;color:#f1f5f9;">${escapeHtml(r.certifications)}</p>` : ''}
                ${r.languages ? `<h3 style="font-size:9.5pt;text-transform:uppercase;border-bottom:1pt solid #475569;padding-bottom:3pt;color:#cbd5e1;margin-top:12pt;">Languages</h3><p style="font-size:9pt;line-height:1.5;color:#f1f5f9;">${escapeHtml(r.languages)}</p>` : ''}
              </td>
              <td width="68%" valign="top" style="padding-left:16pt;">
                <h1 style="margin:0;font-size:21pt;color:${theme.primary};">${escapeHtml(r.fullName || 'Your Name')}</h1>
                ${r.title ? `<p style="margin:3pt 0 10pt;font-size:11.5pt;font-weight:bold;color:${theme.accent};border-bottom:2pt solid ${theme.primary};padding-bottom:6pt;">${escapeHtml(r.title)}</p>` : ''}
                ${r.summary ? `${secTitle(`${wordEmoji('user')}Executive Summary`)}<p style="font-size:10pt;line-height:1.45;color:#334155;">${escapeHtml(r.summary)}</p>` : ''}
                ${expHtml}
                ${eduHtml}
                ${projHtml}
              </td>
            </tr>
          </table>`;
      } else {
        const contacts = [
          r.email ? `${wordEmoji('mail')}${escapeHtml(r.email)}` : '',
          r.phone ? `${wordEmoji('phone')}${escapeHtml(r.phone)}` : '',
          r.location ? `${wordEmoji('pin')}${escapeHtml(r.location)}` : '',
          r.website ? `${wordEmoji('link')}${escapeHtml(r.website)}` : '',
        ]
          .filter(Boolean)
          .join(' &nbsp;|&nbsp; ');

        bodyContent = `
          <table width="100%" cellpadding="0" cellspacing="0" style="border-bottom:2.5pt solid ${theme.primary};padding-bottom:10pt;margin-bottom:12pt;">
            <tr>
              <td valign="middle">
                <h1 style="margin:0;font-size:21pt;color:${theme.primary};">${escapeHtml(r.fullName || 'Your Name')}</h1>
                ${r.title ? `<p style="margin:3pt 0 6pt;font-size:11.5pt;font-weight:bold;color:${theme.accent};">${escapeHtml(r.title)}</p>` : ''}
                ${contacts ? `<p style="margin:0;font-size:9.5pt;color:#475569;">${contacts}</p>` : ''}
              </td>
              ${photoImg ? `<td width="105" align="right" valign="middle">${photoImg}</td>` : ''}
            </tr>
          </table>
          ${r.summary ? `${secTitle(`${wordEmoji('user')}Executive Summary`)}<p style="font-size:10pt;line-height:1.45;color:#334155;">${escapeHtml(r.summary)}</p>` : ''}
          ${expHtml}
          ${eduHtml}
          ${r.skills ? `${secTitle(`${wordEmoji('award')}Core Competencies`)}<p style="font-size:10pt;color:${theme.primary};">${escapeHtml(r.skills)}</p>` : ''}
          ${projHtml}
          ${r.certifications || r.languages ? `${secTitle(`${wordEmoji('globe')}Additional Information`)}${r.certifications ? `<p style="font-size:9.8pt;"><strong>Certifications:</strong> ${escapeHtml(r.certifications)}</p>` : ''}${r.languages ? `<p style="font-size:9.8pt;"><strong>Languages:</strong> ${escapeHtml(r.languages)}</p>` : ''}` : ''}`;
      }
    } else {
      const b = state.biodata;
      const wordRows = (rows) =>
        rows
          .filter(([, v]) => v)
          .map(
            ([lbl, val, em]) => `
          <tr>
            <td width="38%" style="padding:4pt 6pt;border-bottom:1pt solid #e2e8f0;font-weight:bold;font-size:9.8pt;color:#475569;">${wordEmoji(em)}${lbl}</td>
            <td style="padding:4pt 6pt;border-bottom:1pt solid #e2e8f0;font-size:9.8pt;color:#0f172a;">${escapeHtml(val)}</td>
          </tr>`
          )
          .join('');

      const secHeader = (t) =>
        `<h2 style="font-size:11pt;color:${theme.primary};border-bottom:1.5pt solid ${theme.border};padding-bottom:2pt;margin:11pt 0 5pt;text-transform:uppercase;">${t}</h2>`;

      const frameStyle =
        state.layout.biodata === 'modern'
          ? `border:1pt solid ${theme.border};border-top:5pt solid ${theme.primary};padding:14pt 18pt;`
          : `border:2.5pt double ${theme.accent};padding:14pt 18pt;`;

      bodyContent = `
        <div style="${frameStyle}">
          ${b.invocation ? `<p style="text-align:center;color:${theme.accent};font-weight:bold;margin:0 0 3pt;">${escapeHtml(b.invocation)}</p>` : ''}
          <h1 style="text-align:center;color:${theme.primary};font-size:17pt;margin:0 0 10pt;border-bottom:1.5pt solid ${theme.border};padding-bottom:6pt;">${wordEmoji('ring')}${escapeHtml(b.docTitle || 'MARRIAGE BIODATA')}</h1>
          <table width="100%" cellpadding="8" cellspacing="0" style="background:${theme.soft};border:1pt solid ${theme.border};margin-bottom:10pt;">
            <tr>
              <td valign="middle">
                <h2 style="margin:0;font-size:15pt;color:${theme.primary};">${escapeHtml(b.fullName || 'Your Name')}</h2>
                <p style="margin:3pt 0;font-size:9.8pt;color:#475569;font-weight:bold;">${[b.age, b.height, b.occupation].filter(Boolean).map(escapeHtml).join('  •  ')}</p>
                ${b.about ? `<p style="margin:4pt 0 0;font-size:9.5pt;color:#334155;">${escapeHtml(b.about)}</p>` : ''}
              </td>
              ${photoImg ? `<td width="105" align="right" valign="middle">${photoImg}</td>` : ''}
            </tr>
          </table>
          ${secHeader(`${wordEmoji('user')}Personal Details`)}
          <table width="100%" cellpadding="0" cellspacing="0">${wordRows([
            ['Date of Birth', b.dob, 'cake'],
            ['Age', b.age],
            ['Time of Birth', b.tob, 'clock'],
            ['Place of Birth', b.pob, 'pin'],
            ['Height', b.height, 'ruler'],
            ['Complexion', b.complexion],
            ['Blood Group', b.bloodGroup, 'blood'],
            ['Mother Tongue', b.motherTongue],
            ['Religion / Caste', b.religion, 'om'],
            ['Gotra / Horoscope', b.horoscope, 'star'],
            ['Manglik Status', b.manglik],
            ['Diet / Lifestyle', b.diet, 'diet'],
            ['Hobbies & Interests', b.hobbies, 'palette'],
          ])}</table>
          ${secHeader(`${wordEmoji('grad')}Education & Career`)}
          <table width="100%" cellpadding="0" cellspacing="0">${wordRows([
            ['Highest Qualification', b.education, 'grad'],
            ['Occupation', b.occupation, 'briefcase'],
            ['Organization', b.company],
            ['Annual Income', b.income],
            ['Work Location', b.workLocation, 'pin'],
          ])}</table>
          ${secHeader(`${wordEmoji('users')}Family Background`)}
          <table width="100%" cellpadding="0" cellspacing="0">${wordRows([
            ["Father's Name", b.fatherName ? `${b.fatherName}${b.fatherOcc ? ` (${b.fatherOcc})` : ''}` : ''],
            ["Mother's Name", b.motherName ? `${b.motherName}${b.motherOcc ? ` (${b.motherOcc})` : ''}` : ''],
            ...formatSiblingRows(b),
            ['Family Type / Native', b.familyType, 'home'],
          ])}</table>
          ${b.partnerPref ? `${secHeader(`${wordEmoji('heart')}Partner Preferences`)}<p style="background:${theme.soft};border-left:3pt solid ${theme.accent};padding:6pt 10pt;font-size:9.8pt;color:#334155;">${escapeHtml(b.partnerPref)}</p>` : ''}
          ${secHeader(`${wordEmoji('phone')}Contact Details`)}
          <table width="100%" cellpadding="0" cellspacing="0">${wordRows([
            ['Contact Person', b.contactPerson, 'user'],
            ['Phone Number', b.contactPhone, 'phone'],
            ['Email', b.contactEmail, 'mail'],
            ['Residential Address', b.address, 'pin'],
          ])}</table>
        </div>`;
    }

    return `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(getExportFilename())}</title>
  <style>
    @page { size: A4; margin: 10mm; }
    body { font-family: ${fontFamily}; color: #1e293b; margin: 0; }
  </style>
</head>
<body>${bodyContent}</body>
</html>`;
  }

  // =========================================
  // Event Listeners
  // =========================================
  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchMode(btn.dataset.mode));
  });

  layoutSelect.addEventListener('change', (e) => {
    state.layout[state.mode] = e.target.value;
    saveState();
    renderPreview();
  });

  themeSelect.addEventListener('change', (e) => {
    state.theme[state.mode] = e.target.value;
    saveState();
    renderPreview();
  });

  fontSelect.addEventListener('change', (e) => {
    state.font = e.target.value;
    saveState();
    renderPreview();
  });

  iconStyleSelect.addEventListener('change', (e) => {
    state.iconStyle = e.target.value;
    saveState();
    renderPreview();
  });

  togglePhoto.addEventListener('change', (e) => {
    setPhotoEnabled(e.target.checked);
    updatePhotoSectionVisibility();
    saveState();
    renderPreview();
  });

  photoShape.addEventListener('change', (e) => {
    state.photoShape = e.target.value;
    updateEditorPhotoPreview();
    saveState();
    renderPreview();
  });

  if (photoPosition) {
    photoPosition.addEventListener('change', (e) => {
      state.photoPosition = e.target.value;
      saveState();
      renderPreview();
    });
  }

  const photoDropzone = document.getElementById('photoDropzone');
  const photoUrlInput = document.getElementById('photoUrlInput');

  function applyPhotoSource(src, message = 'Profile photograph updated.') {
    state.photoData = src;
    setPhotoEnabled(true);
    togglePhoto.checked = true;
    updatePhotoSectionVisibility();
    updateEditorPhotoPreview();
    saveState();
    renderPreview();
    showToast(message);
  }

  function compressImageFile(file, maxDim = 480, quality = 0.86) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => resolve(reader.result);
        img.onload = () => {
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            const ratio = Math.min(maxDim / width, maxDim / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  async function loadPhotoFile(file) {
    if (!file || !file.type.startsWith('image/')) {
      showToast('Please select a valid image file (PNG, JPG, WEBP).');
      return;
    }
    try {
      const compressed = await compressImageFile(file);
      applyPhotoSource(compressed, 'Photo uploaded & optimized.');
    } catch (_) {
      showToast('Failed to read image file.');
    }
  }

  document.getElementById('btnUploadPhoto').addEventListener('click', (e) => {
    e.stopPropagation();
    photoInput.click();
  });

  photoDropzone.addEventListener('click', (e) => {
    if (e.target.closest('#btnRemovePhoto') || e.target.closest('#btnUploadPhoto')) return;
    photoInput.click();
  });

  photoDropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    photoDropzone.classList.add('drag-over');
  });

  photoDropzone.addEventListener('dragleave', () => {
    photoDropzone.classList.remove('drag-over');
  });

  photoDropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    photoDropzone.classList.remove('drag-over');
    const file = e.dataTransfer?.files?.[0];
    if (file) loadPhotoFile(file);
  });

  photoInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file) loadPhotoFile(file);
  });

  function applyPhotoUrl() {
    const url = photoUrlInput.value.trim();
    if (!url) {
      showToast('Please paste an image URL first.');
      return;
    }
    if (!/^https?:\/\/|^data:image\//i.test(url)) {
      showToast('Enter a valid http(s):// image URL.');
      return;
    }
    const img = new Image();
    img.onload = () => applyPhotoSource(url, 'Photo loaded from link.');
    img.onerror = () => showToast('Could not load image from that URL.');
    img.src = url;
  }

  document.getElementById('btnApplyPhotoUrl').addEventListener('click', applyPhotoUrl);
  photoUrlInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      applyPhotoUrl();
    }
  });

  document.getElementById('btnRemovePhoto').addEventListener('click', (e) => {
    e.stopPropagation();
    state.photoData = '';
    photoInput.value = '';
    photoUrlInput.value = '';
    updateEditorPhotoPreview();
    saveState();
    renderPreview();
    showToast('Photo removed.');
  });

  document.getElementById('resumeForm').addEventListener('input', (e) => {
    const key = e.target.dataset.r;
    if (key) {
      state.resume[key] = e.target.value;
      saveState();
      renderPreview();
      return;
    }
    const card = e.target.closest('.repeat-card');
    if (card) {
      const type = card.dataset.type;
      const idx = Number(card.dataset.idx);
      const field = e.target.dataset.field;
      const arr =
        type === 'experience'
          ? state.resume.experience
          : type === 'education'
          ? state.resume.education
          : state.resume.projects;
      if (arr[idx] && field) {
        arr[idx][field] = e.target.value;
        saveState();
        renderPreview();
      }
    }
  });

  document.getElementById('biodataForm').addEventListener('input', (e) => {
    const key = e.target.dataset.b;
    if (key) {
      state.biodata[key] = e.target.value;
      saveState();
      renderPreview();
      return;
    }
    const sibCard = e.target.closest('[data-sib-idx]');
    if (sibCard) {
      const idx = Number(sibCard.dataset.sibIdx);
      const field = e.target.dataset.sibField;
      if (!Array.isArray(state.biodata.siblingsList)) state.biodata.siblingsList = [];
      if (state.biodata.siblingsList[idx] && field) {
        state.biodata.siblingsList[idx][field] = e.target.value;
        saveState();
        renderPreview();
      }
    }
  });

  document.getElementById('biodataForm').addEventListener('change', (e) => {
    const sibCard = e.target.closest('[data-sib-idx]');
    if (sibCard && e.target.dataset.sibField) {
      const idx = Number(sibCard.dataset.sibIdx);
      const field = e.target.dataset.sibField;
      if (state.biodata.siblingsList?.[idx]) {
        state.biodata.siblingsList[idx][field] = e.target.value;
        saveState();
        renderPreview();
      }
    }
  });

  document.getElementById('btnAddSibling').addEventListener('click', () => {
    if (!Array.isArray(state.biodata.siblingsList)) state.biodata.siblingsList = [];
    state.biodata.siblingsList.push({
      relation: 'Younger Brother',
      name: '',
      maritalStatus: 'Unmarried',
      details: '',
    });
    renderSiblingsList(state.biodata.siblingsList);
    saveState();
    renderPreview();
  });

  document.getElementById('siblingsList').addEventListener('click', (e) => {
    const moveBtn = e.target.closest('[data-sib-move]');
    if (moveBtn) {
      const idx = Number(moveBtn.dataset.idx);
      const dir = Number(moveBtn.dataset.sibMove);
      const arr = state.biodata.siblingsList || [];
      const target = idx + dir;
      if (target >= 0 && target < arr.length) {
        [arr[idx], arr[target]] = [arr[target], arr[idx]];
        renderSiblingsList(arr);
        saveState();
        renderPreview();
      }
      return;
    }
    const rmBtn = e.target.closest('[data-sib-remove]');
    if (rmBtn) {
      const idx = Number(rmBtn.dataset.sibRemove);
      state.biodata.siblingsList.splice(idx, 1);
      renderSiblingsList(state.biodata.siblingsList);
      saveState();
      renderPreview();
    }
  });

  document.getElementById('invocationPreset').addEventListener('change', (e) => {
    state.biodata.invocation = e.target.value;
    saveState();
    renderPreview();
  });

  document.querySelectorAll('.add-item-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const type = btn.dataset.add;
      if (type === 'experience') {
        state.resume.experience.push({ role: '', company: '', duration: '', desc: '' });
        renderRepeatableList('experience', state.resume.experience);
      } else if (type === 'education') {
        state.resume.education.push({ degree: '', school: '', year: '', details: '' });
        renderRepeatableList('education', state.resume.education);
      } else {
        state.resume.projects.push({ name: '', link: '', desc: '' });
        renderRepeatableList('project', state.resume.projects);
      }
      saveState();
      renderPreview();
    });
  });

  document.getElementById('resumeForm').addEventListener('click', (e) => {
    const moveBtn = e.target.closest('[data-move]');
    if (moveBtn) {
      const type = moveBtn.dataset.move;
      const idx = Number(moveBtn.dataset.idx);
      const dir = Number(moveBtn.dataset.dir);
      const arr =
        type === 'experience'
          ? state.resume.experience
          : type === 'education'
          ? state.resume.education
          : state.resume.projects;
      const target = idx + dir;
      if (target >= 0 && target < arr.length) {
        [arr[idx], arr[target]] = [arr[target], arr[idx]];
        renderRepeatableList(type, arr);
        saveState();
        renderPreview();
      }
      return;
    }

    const rmBtn = e.target.closest('[data-remove]');
    if (!rmBtn) return;
    const type = rmBtn.dataset.remove;
    const idx = Number(rmBtn.dataset.idx);
    if (type === 'experience') {
      state.resume.experience.splice(idx, 1);
      renderRepeatableList('experience', state.resume.experience);
    } else if (type === 'education') {
      state.resume.education.splice(idx, 1);
      renderRepeatableList('education', state.resume.education);
    } else {
      state.resume.projects.splice(idx, 1);
      renderRepeatableList('project', state.resume.projects);
    }
    saveState();
    renderPreview();
  });

  emojiChips.addEventListener('click', async (e) => {
    const chip = e.target.closest('.emoji-chip');
    if (!chip) return;
    const em = chip.textContent;
    try {
      await navigator.clipboard.writeText(em);
      showToast(`Copied ${em} to clipboard.`);
    } catch {
      showToast(`Emoji: ${em}`);
    }
  });

  document.getElementById('btnSample').addEventListener('click', () => {
    if (state.mode === 'resume') {
      state.resume = structuredClone(SAMPLE_RESUME);
    } else {
      state.biodata = structuredClone(SAMPLE_BIODATA);
    }
    syncFormsFromState();
    saveState();
    renderPreview();
    showToast('Sample data loaded.');
  });

  document.getElementById('btnClear').addEventListener('click', () => {
    if (state.mode === 'resume') {
      state.resume = structuredClone(EMPTY_RESUME);
    } else {
      state.biodata = structuredClone(EMPTY_BIODATA);
    }
    syncFormsFromState();
    saveState();
    renderPreview();
    showToast('Form cleared.');
  });

  function applyZoom() {
    a4Wrapper.style.transform = `scale(${zoom})`;
    document.getElementById('zoomLabel').textContent = `${Math.round(zoom * 100)}%`;
  }

  document.getElementById('zoomIn').addEventListener('click', () => {
    zoom = Math.min(1.3, +(zoom + 0.1).toFixed(1));
    applyZoom();
  });

  document.getElementById('zoomOut').addEventListener('click', () => {
    zoom = Math.max(0.5, +(zoom - 0.1).toFixed(1));
    applyZoom();
  });

  document.getElementById('zoomFit').addEventListener('click', () => {
    zoom = 1;
    applyZoom();
  });

  document.getElementById('btnExportJson').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CraftProfile_${getExportFilename()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Profile backup saved as JSON.');
  });

  const jsonInput = document.getElementById('jsonInput');
  document.getElementById('btnImportJson').addEventListener('click', () => jsonInput.click());
  jsonInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!parsed.resume || !parsed.biodata) throw new Error('Invalid profile');
        state = parsed;
        saveState();
        syncFormsFromState();
        switchMode(state.mode || 'resume');
        showToast('Profile loaded from JSON.');
      } catch (_) {
        showToast('Invalid CraftProfile JSON file.');
      }
      jsonInput.value = '';
    };
    reader.readAsText(file);
  });

  document.getElementById('btnPrintPdf').addEventListener('click', exportToPdf);
  document.getElementById('btnExportPdf').addEventListener('click', downloadPdfDirect);
  document.getElementById('btnExportDoc').addEventListener('click', exportToDoc);

  function init() {
    if (window.lucide) window.lucide.createIcons();
    syncFormsFromState();
    switchMode(state.mode);
    applyZoom();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
