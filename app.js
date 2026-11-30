/* =========================================
   CraftProfile Studio — Application Logic
   ========================================= */
(() => {
  const STORAGE_KEY = 'craftprofile_studio_v2';
  const PROFILES_KEY = 'craftprofile_profiles_v1';

  const LAYOUTS = {
    resume: [
      { id: 'two-col', label: 'Executive Two-Column' },
      { id: 'classic', label: 'Classic ATS Single-Column' },
    ],
    biodata: [
      { id: 'royal', label: 'Framed Traditional' },
      { id: 'ornate', label: 'Royal Corner Motifs' },
      { id: 'modern', label: 'Modern Editorial' },
    ],
    cover: [{ id: 'executive', label: 'Executive Letter' }],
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
    cover: [
      { id: 'theme-navy', label: 'Executive Navy', primary: '#1e3a5f', accent: '#2563eb', soft: '#eff6ff', border: '#bfdbfe', sidebarBg: '#162b47' },
      { id: 'theme-slate', label: 'Corporate Slate', primary: '#0f172a', accent: '#475569', soft: '#f1f5f9', border: '#cbd5e1', sidebarBg: '#0f172a' },
      { id: 'theme-emerald', label: 'Deep Emerald', primary: '#064e3b', accent: '#059669', soft: '#ecfdf5', border: '#a7f3d0', sidebarBg: '#063d2e' },
      { id: 'theme-burgundy', label: 'Oxford Burgundy', primary: '#6b1d2f', accent: '#9f1239', soft: '#fff1f2', border: '#fecdd3', sidebarBg: '#4c1120' },
    ],
  };

  const QUICK_EMOJIS = {
    resume: ['💼', '🎓', '🚀', '🛠️', '🏆', '📧', '📱', '📍', '🔗', '⭐', '📊', '🌐'],
    biodata: ['💍', '🪔', '🕉️', '✨', '🎓', '💼', '🏡', '👨‍👩‍👧‍👦', '🎂', '♈', '📍', '📞', '💞', '🙏'],
    cover: ['✉️', '💼', '📧', '📱', '📍', '🔗', '🤝', '⭐'],
  };

  const BIO_I18N = {
    en: {
      personal: 'Personal Details',
      career: 'Education & Career',
      family: 'Family Background',
      partner: 'Partner Preferences',
      contact: 'Contact Details',
      dob: 'Date of Birth',
      age: 'Age',
      tob: 'Time of Birth',
      pob: 'Place of Birth',
      height: 'Height',
      complexion: 'Complexion',
      bloodGroup: 'Blood Group',
      motherTongue: 'Mother Tongue',
      religion: 'Religion / Caste',
      horoscope: 'Gotra / Horoscope',
      manglik: 'Manglik Status',
      kundali: 'Kundali (Nadi / Gan)',
      diet: 'Diet / Lifestyle',
      hobbies: 'Hobbies & Interests',
      education: 'Highest Qualification',
      occupation: 'Occupation',
      company: 'Organization',
      income: 'Annual Income',
      workLocation: 'Work Location',
      fatherName: "Father's Name",
      motherName: "Mother's Name",
      maternalUncle: 'Maternal Uncle (Mama)',
      grandparents: 'Grandparents / Family',
      familyType: 'Family Type / Native',
      contactPerson: 'Contact Person',
      contactPhone: 'Phone Number',
      contactEmail: 'Email',
      address: 'Residential Address',
    },
    hi: {
      personal: 'व्यक्तिगत विवरण',
      career: 'शिक्षा एवं करियर',
      family: 'पारिवारिक विवरण',
      partner: 'जीवनसाथी की अपेक्षाएं',
      contact: 'संपर्क विवरण',
      dob: 'जन्म तिथि',
      age: 'आयु',
      tob: 'जन्म समय',
      pob: 'जन्म स्थान',
      height: 'ऊंचाई (कद)',
      complexion: 'रंग',
      bloodGroup: 'रक्त समूह',
      motherTongue: 'मातृभाषा',
      religion: 'धर्म / जाति',
      horoscope: 'गोत्र / राशि / नक्षत्र',
      manglik: 'मांगलिक स्थिति',
      kundali: 'कुंडली (नाड़ी / गण)',
      diet: 'खान-पान',
      hobbies: 'रुचियां एवं शौक',
      education: 'उच्चतम शिक्षा',
      occupation: 'व्यवसाय / पद',
      company: 'संस्था / कंपनी',
      income: 'वार्षिक आय',
      workLocation: 'कार्य स्थान',
      fatherName: 'पिता का नाम',
      motherName: 'माता का नाम',
      maternalUncle: 'मामाजी का विवरण',
      grandparents: 'दादा-दादी / परिवार',
      familyType: 'परिवार प्रकार / मूल निवास',
      contactPerson: 'संपर्क व्यक्ति',
      contactPhone: 'मोबाइल नंबर',
      contactEmail: 'ईमेल',
      address: 'निवास पता',
    },
    mr: {
      personal: 'वैयक्तिक माहिती',
      career: 'शिक्षण व नोकरी / व्यवसाय',
      family: 'कौटुंबिक माहिती',
      partner: 'जोडीदाराबद्दल अपेक्षा',
      contact: 'संपर्क माहिती',
      dob: 'जन्म तारीख',
      age: 'वय',
      tob: 'जन्म वेळ',
      pob: 'जन्म ठिकाण',
      height: 'उंची',
      complexion: 'वर्ण',
      bloodGroup: 'रक्तगट',
      motherTongue: 'मातृभाषा',
      religion: 'धर्म / जात',
      horoscope: 'गोत्र / रास / नक्षत्र',
      manglik: 'मंगळ',
      kundali: 'कुंडली (नाडी / गण)',
      diet: 'आहार',
      hobbies: 'छंद',
      education: 'शिक्षण',
      occupation: 'नोकरी / व्यवसाय',
      company: 'कंपनी / संस्था',
      income: 'वार्षिक उत्पन्न',
      workLocation: 'कामाचे ठिकाण',
      fatherName: 'वडिलांचे नाव',
      motherName: 'आईचे नाव',
      maternalUncle: 'मामांचे नाव / पत्ता',
      grandparents: 'आजी-आजोबा / कुटुंब',
      familyType: 'कुटुंब प्रकार / मूळ गाव',
      contactPerson: 'संपर्क व्यक्ती',
      contactPhone: 'मोबाईल नंबर',
      contactEmail: 'ईमेल',
      address: 'पत्ता',
    },
    gu: {
      personal: 'વ્યક્તિગત વિગતો',
      career: 'શિક્ષણ અને કારકિર્દી',
      family: 'પારિવારિક વિગતો',
      partner: 'જીવનસાથી અંગે પસંદગી',
      contact: 'સંપર્ક વિગતો',
      dob: 'જન્મ તારીખ',
      age: 'ઉંમર',
      tob: 'જન્મ સમય',
      pob: 'જન્મ સ્થળ',
      height: 'ઊંચાઈ',
      complexion: 'રંગ',
      bloodGroup: 'બ્લડ ગ્રુપ',
      motherTongue: 'માતૃભાષા',
      religion: 'ધર્મ / જ્ઞાતિ',
      horoscope: 'ગોત્ર / રાશિ / નક્ષત્ર',
      manglik: 'માંગલિક સ્થિતિ',
      kundali: 'કુંડળી (નાડી / ગણ)',
      diet: 'ખોરાક',
      hobbies: 'શોખ',
      education: 'ઉચ્ચતમ શિક્ષણ',
      occupation: 'વ્યવસાય / હોદ્દો',
      company: 'સંસ્થા / કંપની',
      income: 'વાર્ષિક આવક',
      workLocation: 'કામનું સ્થળ',
      fatherName: 'પિતાનું નામ',
      motherName: 'માતાનું નામ',
      maternalUncle: 'મામાની વિગત',
      grandparents: 'દાદા-દાદી / પરિવાર',
      familyType: 'પરિવાર / મૂળ વતન',
      contactPerson: 'સંપર્ક વ્યક્તિ',
      contactPhone: 'મોબાઈલ નંબર',
      contactEmail: 'ઈમેલ',
      address: 'સરનામું',
    },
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
    mail: '📧', phone: '📱', pin: '📍', link: '🔗', user: '👤', briefcase: '💼',
    grad: '🎓', award: '🏆', layers: '🚀', globe: '🌐', heart: '💞', users: '👨‍👩‍👧‍👦',
    sparkles: '✨', ring: '💍', cake: '🎂', clock: '🕒', ruler: '📏', blood: '🩸',
    om: '🕉️', star: '♈', diet: '🥗', palette: '🎨', home: '🏡',
  };

  const WORD_FONT_MAP = {
    sans: "'Segoe UI', Calibri, Arial, sans-serif",
    jakarta: "'Segoe UI', Calibri, Arial, sans-serif",
    poppins: "'Century Gothic', 'Segoe UI', Arial, sans-serif",
    lato: "Calibri, 'Segoe UI', Arial, sans-serif",
    dmsans: "'Segoe UI', Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    playfair: "Georgia, 'Times New Roman', serif",
    merriweather: "Georgia, Cambria, 'Times New Roman', serif",
    garamond: "Garamond, Georgia, 'Times New Roman', serif",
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
    skills: 'Frontend: TypeScript, React, Next.js, Tailwind CSS\nBackend & Cloud: Node.js, Python, PostgreSQL, Kubernetes, AWS',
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
    customSections: [],
  };

  const SAMPLE_BIODATA = {
    lang: 'en',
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
    kundali: 'Antya Nadi | Dev Gan',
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
    maternalUncle: 'Mr. Suresh Gupta (Business, New Delhi)',
    grandparents: 'Late Shri K.L. Verma & Smt. Kamala Verma',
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

  const SAMPLE_COVER = {
    date: 'November 30, 2026',
    recipientName: 'Ms. Priya Nair',
    recipientTitle: 'VP of Engineering',
    company: 'Acme Cloud Corp',
    companyAddress: 'Bengaluru, India',
    subject: 'Application for Principal Full-Stack Architect',
    salutation: 'Dear Ms. Nair,',
    body:
      'I am excited to apply for the Principal Full-Stack Architect position at Acme Cloud Corp. With over 7 years of experience designing resilient distributed systems and leading high-performing product teams, I have consistently delivered platforms that scale reliably while accelerating developer velocity.\n\nIn my current role at NovaTech Solutions, I spearheaded our transition to an event-driven architecture and micro-frontends—reducing p95 API latency by 42% and mentoring 12 engineers across 8 core repositories. Previously at PixelCraft Labs, I architected real-time analytics dashboards serving over 1.2M monthly active users.\n\nI would welcome the opportunity to bring this blend of technical depth, cloud cost optimization, and collaborative leadership to Acme Cloud Corp. Thank you for your time and consideration.',
    closing: 'Sincerely,',
  };

  const EMPTY_RESUME = {
    fullName: '', title: '', email: '', phone: '', location: '', website: '',
    summary: '', skills: '', certifications: '', languages: '',
    experience: [], education: [], projects: [], customSections: [],
  };

  const EMPTY_BIODATA = {
    lang: 'en', invocation: '|| श्री गणेशाय नमः ||', docTitle: 'MARRIAGE BIODATA',
    fullName: '', dob: '', age: '', tob: '', pob: '', height: '', complexion: '',
    bloodGroup: '', motherTongue: '', religion: '', horoscope: '', manglik: '', kundali: '',
    diet: '', hobbies: '', about: '', education: '', occupation: '', company: '',
    income: '', workLocation: '', fatherName: '', fatherOcc: '', motherName: '',
    motherOcc: '', maternalUncle: '', grandparents: '', siblingsList: [],
    familyType: '', partnerPref: '', contactPerson: '', contactPhone: '',
    contactEmail: '', address: '',
  };

  const EMPTY_COVER = {
    date: '', recipientName: '', recipientTitle: '', company: '',
    companyAddress: '', subject: '', salutation: 'Dear Hiring Manager,',
    body: '', closing: 'Sincerely,',
  };

  function createDefaultState() {
    return {
      mode: 'resume',
      layout: { resume: 'two-col', biodata: 'royal', cover: 'executive' },
      theme: { resume: 'theme-navy', biodata: 'theme-royal', cover: 'theme-navy' },
      font: 'sans',
      iconStyle: 'svg',
      density: 'normal',
      customColor: '',
      showPhoto: { resume: true, biodata: true, cover: false },
      photoShape: 'rounded',
      photoPosition: 'right',
      photoData: '',
      showQr: false,
      qrText: 'https://linkedin.com/in/aaravsharma',
      resume: structuredClone(SAMPLE_RESUME),
      biodata: structuredClone(SAMPLE_BIODATA),
      cover: structuredClone(SAMPLE_COVER),
    };
  }

  function normalizeState(s) {
    const def = createDefaultState();
    const merged = { ...def, ...s };
    merged.layout = { ...def.layout, ...(s?.layout || {}) };
    merged.theme = { ...def.theme, ...(s?.theme || {}) };
    if (typeof merged.showPhoto === 'boolean') {
      merged.showPhoto = { resume: merged.showPhoto, biodata: merged.showPhoto, cover: false };
    } else {
      merged.showPhoto = { ...def.showPhoto, ...(merged.showPhoto || {}) };
    }
    merged.resume = { ...def.resume, ...(s?.resume || {}) };
    if (!Array.isArray(merged.resume.customSections)) merged.resume.customSections = [];
    merged.biodata = { ...def.biodata, ...(s?.biodata || {}) };
    if (!Array.isArray(merged.biodata.siblingsList)) merged.biodata.siblingsList = [];
    merged.cover = { ...def.cover, ...(s?.cover || {}) };
    return merged;
  }

  // Profiles & Undo/Redo
  let profileStore = loadProfileStore();
  let state = normalizeState(getActiveProfile().data);
  let historyStack = [];
  let redoStack = [];
  let historyTimer;
  let zoom = 1;

  function loadProfileStore() {
    try {
      const raw = localStorage.getItem(PROFILES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.profiles) && parsed.profiles.length) return parsed;
      }
      const legacy = localStorage.getItem(STORAGE_KEY);
      const initialData = legacy ? normalizeState(JSON.parse(legacy)) : createDefaultState();
      return {
        activeId: 'default',
        profiles: [{ id: 'default', name: 'Default Profile', data: initialData }],
      };
    } catch (_) {
      return {
        activeId: 'default',
        profiles: [{ id: 'default', name: 'Default Profile', data: createDefaultState() }],
      };
    }
  }

  function getActiveProfile() {
    return (
      profileStore.profiles.find((p) => p.id === profileStore.activeId) ||
      profileStore.profiles[0]
    );
  }

  function persistProfiles() {
    const active = getActiveProfile();
    if (active) active.data = state;
    try {
      localStorage.setItem(PROFILES_KEY, JSON.stringify(profileStore));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore quota errors
    }
  }

  function pushHistorySnapshot(snapshotStr) {
    if (historyStack[historyStack.length - 1] === snapshotStr) return;
    historyStack.push(snapshotStr);
    if (historyStack.length > 35) historyStack.shift();
    redoStack = [];
    updateUndoRedoButtons();
  }

  let lastSavedSnapshot = JSON.stringify(state);
  function saveState(recordHistory = true) {
    const currentStr = JSON.stringify(state);
    if (recordHistory && currentStr !== lastSavedSnapshot) {
      const prev = lastSavedSnapshot;
      clearTimeout(historyTimer);
      historyTimer = setTimeout(() => {
        pushHistorySnapshot(prev);
        lastSavedSnapshot = JSON.stringify(state);
      }, 280);
    }
    persistProfiles();
  }

  function updateUndoRedoButtons() {
    const u = document.getElementById('btnUndo');
    const r = document.getElementById('btnRedo');
    if (u) u.disabled = historyStack.length === 0;
    if (r) r.disabled = redoStack.length === 0;
  }

  // DOM References
  const docPreview = document.getElementById('documentPreview');
  const a4Stage = document.getElementById('a4Stage');
  const a4Wrapper = document.getElementById('a4Wrapper');
  const previewScroll = document.getElementById('previewScroll');
  const workspaceEl = document.querySelector('.workspace');
  const profileSelect = document.getElementById('profileSelect');
  const layoutSelect = document.getElementById('layoutSelect');
  const themeSelect = document.getElementById('themeSelect');
  const fontSelect = document.getElementById('fontSelect');
  const iconStyleSelect = document.getElementById('iconStyleSelect');
  const densitySelect = document.getElementById('densitySelect');
  const customColorPicker = document.getElementById('customColorPicker');
  const togglePhoto = document.getElementById('togglePhoto');
  const toggleQr = document.getElementById('toggleQr');
  const qrInputRow = document.getElementById('qrInputRow');
  const qrTextInput = document.getElementById('qrTextInput');
  const photoShape = document.getElementById('photoShape');
  const photoPosition = document.getElementById('photoPosition');
  const photoInput = document.getElementById('photoInput');
  const editorPhotoPreview = document.getElementById('editorPhotoPreview');
  const previewBadge = document.getElementById('previewBadge');
  const pageStatusBadge = document.getElementById('pageStatusBadge');
  const emojiChips = document.getElementById('emojiChips');
  const toastEl = document.getElementById('toast');

  function isPhotoEnabled() {
    if (typeof state.showPhoto === 'boolean') return state.showPhoto;
    return state.showPhoto?.[state.mode] !== false;
  }

  function setPhotoEnabled(val) {
    if (typeof state.showPhoto !== 'object' || state.showPhoto === null) {
      state.showPhoto = { resume: Boolean(state.showPhoto), biodata: Boolean(state.showPhoto), cover: false };
    }
    state.showPhoto[state.mode] = val;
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
      if (state.iconStyle === 'emoji') {
        const em = EMOJI_MAP[key];
        return em ? `${em} ` : '';
      }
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
  function populateProfileSelect() {
    profileSelect.innerHTML = profileStore.profiles
      .map((p) => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)}</option>`)
      .join('');
    profileSelect.value = profileStore.activeId;
  }

  function populateSelects() {
    layoutSelect.innerHTML = LAYOUTS[state.mode]
      .map((l) => `<option value="${l.id}">${l.label}</option>`)
      .join('');
    layoutSelect.value = state.layout[state.mode] || LAYOUTS[state.mode][0].id;

    themeSelect.innerHTML = THEMES[state.mode]
      .map((t) => `<option value="${t.id}">${t.label}</option>`)
      .join('');
    themeSelect.value = state.theme[state.mode] || THEMES[state.mode][0].id;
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
    document.querySelectorAll('[data-c]').forEach((el) => {
      el.value = state.cover[el.dataset.c] || '';
    });
    document.getElementById('invocationPreset').value = state.biodata.invocation ?? '';
    document.getElementById('bioLangSelect').value = state.biodata.lang || 'en';

    renderRepeatableList('experience', state.resume.experience);
    renderRepeatableList('education', state.resume.education);
    renderRepeatableList('project', state.resume.projects);
    renderRepeatableList('custom', state.resume.customSections || []);
    renderSiblingsList(state.biodata.siblingsList || []);

    fontSelect.value = state.font;
    iconStyleSelect.value = state.iconStyle;
    densitySelect.value = state.density || 'normal';
    const themeObj = THEMES[state.mode].find((t) => t.id === state.theme[state.mode]) || THEMES[state.mode][0];
    customColorPicker.value = state.customColor || themeObj.primary;

    togglePhoto.checked = isPhotoEnabled();
    toggleQr.checked = Boolean(state.showQr);
    qrTextInput.value = state.qrText || '';
    qrInputRow.style.display = state.showQr ? '' : 'none';

    photoShape.value = state.photoShape || 'rounded';
    if (photoPosition) photoPosition.value = state.photoPosition || 'right';
    if (photoUrlInput) {
      photoUrlInput.value = /^https?:\/\//i.test(state.photoData || '') ? state.photoData : '';
    }
    updatePhotoSectionVisibility();
    updateEditorPhotoPreview();
    updateAtsMeter();
  }

  function updatePhotoSectionVisibility() {
    const photoSection = document.getElementById('photoSection');
    if (photoSection) photoSection.style.opacity = isPhotoEnabled() ? '1' : '0.65';
  }

  function updateEditorPhotoPreview() {
    if (state.photoData) {
      editorPhotoPreview.innerHTML = `<img src="${state.photoData}" alt="Profile" />`;
    } else {
      editorPhotoPreview.innerHTML = `<span>${state.mode === 'biodata' ? '💐' : '👤'}</span>`;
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
    document.getElementById('coverForm').classList.toggle('active', mode === 'cover');
    previewBadge.textContent =
      mode === 'resume'
        ? 'Professional Resume Preview'
        : mode === 'biodata'
        ? 'Marriage Biodata Preview'
        : 'Cover Letter Preview';

    populateSelects();
    populateEmojiBar();
    togglePhoto.checked = isPhotoEnabled();
    updatePhotoSectionVisibility();
    updateEditorPhotoPreview();
    saveState(false);
    renderPreview();
  }

  // =========================================
  // ATS Completeness Meter
  // =========================================
  function updateAtsMeter() {
    const r = state.resume;
    let score = 0;
    const missing = [];

    if (r.fullName && r.email && r.phone) score += 20;
    else missing.push('contact info');

    if (r.title && r.summary && r.summary.length > 40) score += 20;
    else missing.push('headline & summary');

    if (r.experience.length > 0 && r.experience.some((e) => e.desc && /\d/.test(e.desc))) {
      score += 25;
    } else if (r.experience.length > 0) {
      score += 15;
      missing.push('metrics (%) in experience');
    } else {
      missing.push('work experience');
    }

    if (r.education.length > 0) score += 15;
    else missing.push('education');

    const skillCount = (r.skills || '').split(/[,\n]/).filter((s) => s.trim()).length;
    if (skillCount >= 5) score += 20;
    else if (skillCount > 0) {
      score += 10;
      missing.push('more skills (5+)');
    } else {
      missing.push('skills');
    }

    const bar = document.getElementById('atsScoreBar');
    const txt = document.getElementById('atsScoreText');
    const hint = document.getElementById('atsHint');
    if (bar && txt && hint) {
      txt.textContent = `${score}%`;
      bar.style.width = `${score}%`;
      bar.style.background = score >= 80 ? '#16a34a' : score >= 50 ? '#d97706' : '#dc2626';
      hint.textContent = missing.length
        ? `Tip: Add ${missing.slice(0, 2).join(' & ')} to boost ATS readiness.`
        : 'Strong ATS-ready profile!';
    }
  }

  // =========================================
  // Repeatable Sections & Siblings
  // =========================================
  function renderRepeatableList(type, items) {
    const map = {
      experience: 'experienceList',
      education: 'educationList',
      project: 'projectList',
      custom: 'customSectionList',
    };
    const container = document.getElementById(map[type]);
    if (!container) return;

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
              <div class="repeat-card-head"><span>Position #${idx + 1}</span>${moveControls}</div>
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
              <div class="repeat-card-head"><span>Education #${idx + 1}</span>${moveControls}</div>
              <div class="grid-2">
                <div class="field span-2"><label>Degree / Program</label><input type="text" data-field="degree" value="${escapeHtml(item.degree)}" placeholder="B.Tech in Computer Science" /></div>
                <div class="field"><label>Institution</label><input type="text" data-field="school" value="${escapeHtml(item.school)}" placeholder="University Name" /></div>
                <div class="field"><label>Year</label><input type="text" data-field="year" value="${escapeHtml(item.year)}" placeholder="2015 – 2019" /></div>
                <div class="field span-2"><label>Honors / GPA</label><input type="text" data-field="details" value="${escapeHtml(item.details)}" placeholder="CGPA: 8.9 / 10" /></div>
              </div>
            </div>`;
        }
        if (type === 'custom') {
          return `
            <div class="repeat-card" data-type="custom" data-idx="${idx}">
              <div class="repeat-card-head"><span>Custom Section #${idx + 1}</span>${moveControls}</div>
              <div class="grid-2">
                <div class="field span-2"><label>Section Title</label><input type="text" data-field="title" value="${escapeHtml(item.title)}" placeholder="e.g., Publications, Volunteer Work, Awards" /></div>
                <div class="field span-2"><label>Details / Bullets</label><textarea rows="2" data-field="content" placeholder="• Details...">${escapeHtml(item.content)}</textarea></div>
              </div>
            </div>`;
        }
        return `
          <div class="repeat-card" data-type="project" data-idx="${idx}">
            <div class="repeat-card-head"><span>Project #${idx + 1}</span>${moveControls}</div>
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
            <div class="repeat-card-head"><span>Sibling #${idx + 1}</span>${moveControls}</div>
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
              <div class="field span-2"><label>Name</label><input type="text" data-sib-field="name" value="${escapeHtml(item.name)}" placeholder="e.g., Rohan Verma" /></div>
              <div class="field span-2"><label>Education / Occupation / Details</label><input type="text" data-sib-field="details" value="${escapeHtml(item.details)}" placeholder="e.g., Software Engineer at Microsoft" /></div>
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
    if (b.siblings) return [['Siblings', b.siblings]];
    return [];
  }

  // =========================================
  // QR Code & Skill Helpers
  // =========================================
  function generateQrDataUrl(text) {
    const clean = (text || '').trim();
    if (!state.showQr || !clean || typeof window.qrcode !== 'function') return '';
    try {
      const qr = window.qrcode(0, 'M');
      qr.addData(clean);
      qr.make();
      return qr.createDataURL(4, 0);
    } catch (_) {
      return '';
    }
  }

  function buildQrBlockHtml() {
    const url = generateQrDataUrl(state.qrText);
    if (!url) return '';
    return `
      <div class="doc-qr-wrap">
        <img src="${url}" alt="QR Code" />
        <div class="doc-qr-caption">
          <strong>Scan to Connect</strong><br/>
          <span>${escapeHtml(state.qrText)}</span>
        </div>
      </div>`;
  }

  function parseSkills(skillsStr) {
    const lines = (skillsStr || '')
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    const hasGroups = lines.some((l) => l.includes(':'));
    if (hasGroups) {
      return {
        grouped: true,
        groups: lines.map((line) => {
          const idx = line.indexOf(':');
          if (idx > 0) {
            return {
              label: line.slice(0, idx).trim(),
              items: line.slice(idx + 1).split(',').map((s) => s.trim()).filter(Boolean),
            };
          }
          return { label: '', items: line.split(',').map((s) => s.trim()).filter(Boolean) };
        }),
      };
    }
    return {
      grouped: false,
      items: (skillsStr || '').split(',').map((s) => s.trim()).filter(Boolean),
    };
  }

  // =========================================
  // Live A4 Preview Renderer
  // =========================================
  function renderPreview() {
    const themeClass = state.theme[state.mode] || 'theme-navy';
    const fontClass = `font-${state.font}`;
    const densityClass = `density-${state.density || 'normal'}`;
    docPreview.className = `a4-page ${themeClass} ${fontClass} ${densityClass}`;

    if (state.customColor) {
      docPreview.style.setProperty('--doc-primary', state.customColor);
      docPreview.style.setProperty('--doc-accent', state.customColor);
      docPreview.style.setProperty('--doc-sidebar-bg', state.customColor);
    } else {
      docPreview.style.removeProperty('--doc-primary');
      docPreview.style.removeProperty('--doc-accent');
      docPreview.style.removeProperty('--doc-sidebar-bg');
    }

    if (state.mode === 'resume') {
      docPreview.innerHTML =
        state.layout.resume === 'two-col' ? buildResumeTwoColHtml() : buildResumeClassicHtml();
    } else if (state.mode === 'biodata') {
      docPreview.innerHTML = buildBiodataHtml();
    } else {
      docPreview.innerHTML = buildCoverLetterHtml();
    }
    updatePageOverflowIndicator();
    updateStageDimensions();
  }

  function updateStageDimensions() {
    if (!a4Stage || !docPreview) return;
    const w = docPreview.offsetWidth || 794;
    const h = docPreview.offsetHeight || 1123;
    a4Stage.style.width = `${Math.round(w * zoom)}px`;
    a4Stage.style.height = `${Math.round(h * zoom)}px`;
  }

  function updatePageOverflowIndicator() {
    const existing = docPreview.querySelector('.a4-page-break');
    if (existing) existing.remove();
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
    const parsedSkills = parseSkills(r.skills);

    const contacts = [
      r.email ? `<div class="sidebar-contact-item">${renderIcon('mail')}<span>${escapeHtml(r.email)}</span></div>` : '',
      r.phone ? `<div class="sidebar-contact-item">${renderIcon('phone')}<span>${escapeHtml(r.phone)}</span></div>` : '',
      r.location ? `<div class="sidebar-contact-item">${renderIcon('pin')}<span>${escapeHtml(r.location)}</span></div>` : '',
      r.website ? `<div class="sidebar-contact-item">${renderIcon('link')}<span>${escapeHtml(r.website)}</span></div>` : '',
    ].filter(Boolean);

    const skillsHtml = parsedSkills.grouped
      ? parsedSkills.groups
          .map(
            (g) => `
          <div class="sidebar-skill-group">
            ${g.label ? `<div class="sidebar-skill-group-title">${escapeHtml(g.label)}</div>` : ''}
            <div class="sidebar-skill-list">
              ${g.items.map((s) => `<span class="sidebar-skill-tag">${escapeHtml(s)}</span>`).join('')}
            </div>
          </div>`
          )
          .join('')
      : `<div class="sidebar-skill-list">${parsedSkills.items
          .map((s) => `<span class="sidebar-skill-tag">${escapeHtml(s)}</span>`)
          .join('')}</div>`;

    return `
      <div class="resume-two-col ${state.photoPosition === 'right' ? 'photo-right' : ''}">
        <aside class="resume-sidebar">
          ${isPhotoEnabled() && state.photoData ? `<div class="sidebar-photo-wrap">${buildPhotoTag()}</div>` : ''}
          ${contacts.length ? `<div><h3 class="sidebar-section-title">${renderIcon('user')}Contact</h3><div class="sidebar-contact-list">${contacts.join('')}</div></div>` : ''}
          ${(parsedSkills.grouped ? parsedSkills.groups.length : parsedSkills.items.length) ? `<div><h3 class="sidebar-section-title">${renderIcon('award')}Core Skills</h3>${skillsHtml}</div>` : ''}
          ${r.certifications ? `<div><h3 class="sidebar-section-title">${renderIcon('sparkles')}Certifications</h3><p class="sidebar-text">${escapeHtml(r.certifications)}</p></div>` : ''}
          ${r.languages ? `<div><h3 class="sidebar-section-title">${renderIcon('globe')}Languages</h3><p class="sidebar-text">${escapeHtml(r.languages)}</p></div>` : ''}
          ${buildQrBlockHtml()}
        </aside>

        <div class="resume-main">
          <header class="resume-main-header">
            <h1>${escapeHtml(r.fullName || 'Your Name')}</h1>
            ${r.title ? `<div class="resume-main-title">${escapeHtml(r.title)}</div>` : ''}
          </header>
          ${r.summary ? `<section class="doc-section"><h2 class="doc-section-title">${renderIcon('user')}Executive Summary</h2><p class="doc-summary">${escapeHtml(r.summary)}</p></section>` : ''}
          ${buildExperienceSection(r.experience)}
          ${buildEducationSection(r.education)}
          ${buildProjectsSection(r.projects)}
          ${buildCustomSectionsHtml(r.customSections)}
        </div>
      </div>`;
  }

  function buildResumeClassicHtml() {
    const r = state.resume;
    const contacts = [
      r.email ? `<span class="contact-item">${renderIcon('mail')}${escapeHtml(r.email)}</span>` : '',
      r.phone ? `<span class="contact-item">${renderIcon('phone')}${escapeHtml(r.phone)}</span>` : '',
      r.location ? `<span class="contact-item">${renderIcon('pin')}${escapeHtml(r.location)}</span>` : '',
      r.website ? `<span class="contact-item">${renderIcon('link')}${escapeHtml(r.website)}</span>` : '',
    ].filter(Boolean);

    const parsedSkills = parseSkills(r.skills);
    const skillsHtml = parsedSkills.grouped
      ? parsedSkills.groups
          .map(
            (g) =>
              `<div class="skill-group-row">${g.label ? `<span class="skill-group-label">${escapeHtml(g.label)}: </span>` : ''}${escapeHtml(g.items.join(', '))}</div>`
          )
          .join('')
      : `<div class="skill-pills">${parsedSkills.items
          .map((s) => `<span class="skill-pill">${escapeHtml(s)}</span>`)
          .join('')}</div>`;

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
        ${r.summary ? `<section class="doc-section"><h2 class="doc-section-title">${renderIcon('user')}Executive Summary</h2><p class="doc-summary">${escapeHtml(r.summary)}</p></section>` : ''}
        ${buildExperienceSection(r.experience)}
        ${buildEducationSection(r.education)}
        ${(parsedSkills.grouped ? parsedSkills.groups.length : parsedSkills.items.length) ? `<section class="doc-section"><h2 class="doc-section-title">${renderIcon('award')}Core Competencies</h2>${skillsHtml}</section>` : ''}
        ${buildProjectsSection(r.projects)}
        ${buildCustomSectionsHtml(r.customSections)}
        ${r.certifications || r.languages ? `<section class="doc-section"><h2 class="doc-section-title">${renderIcon('globe')}Additional Information</h2>${r.certifications ? `<p class="doc-entry-desc"><strong>Certifications:</strong> ${escapeHtml(r.certifications)}</p>` : ''}${r.languages ? `<p class="doc-entry-desc"><strong>Languages:</strong> ${escapeHtml(r.languages)}</p>` : ''}</section>` : ''}
        ${buildQrBlockHtml()}
      </div>`;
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

  function buildCustomSectionsHtml(items) {
    if (!items || !items.length) return '';
    return items
      .filter((c) => c.title || c.content)
      .map(
        (c) => `
        <section class="doc-section">
          <h2 class="doc-section-title">${renderIcon('sparkles')}${escapeHtml(c.title || 'Additional Section')}</h2>
          <p class="doc-entry-desc">${escapeHtml(c.content)}</p>
        </section>`
      )
      .join('');
  }

  function bioRow(label, val, emojiKey = '') {
    if (!val) return '';
    const prefix = state.iconStyle === 'emoji' && EMOJI_MAP[emojiKey] ? `${EMOJI_MAP[emojiKey]} ` : '';
    return `
      <tr>
        <td class="biodata-label">${prefix}${escapeHtml(label)}</td>
        <td class="biodata-value">${escapeHtml(val)}</td>
      </tr>`;
  }

  function buildBiodataHtml() {
    const b = state.biodata;
    const t = BIO_I18N[b.lang || 'en'] || BIO_I18N.en;
    const lay = state.layout.biodata;
    const frameClass = lay === 'modern' ? 'modern' : lay === 'ornate' ? 'ornate' : '';

    const personalRows = [
      bioRow(t.dob, b.dob, 'cake'),
      bioRow(t.age, b.age),
      bioRow(t.tob, b.tob, 'clock'),
      bioRow(t.pob, b.pob, 'pin'),
      bioRow(t.height, b.height, 'ruler'),
      bioRow(t.complexion, b.complexion),
      bioRow(t.bloodGroup, b.bloodGroup, 'blood'),
      bioRow(t.motherTongue, b.motherTongue),
      bioRow(t.religion, b.religion, 'om'),
      bioRow(t.horoscope, b.horoscope, 'star'),
      bioRow(t.manglik, b.manglik),
      bioRow(t.kundali, b.kundali),
      bioRow(t.diet, b.diet, 'diet'),
      bioRow(t.hobbies, b.hobbies, 'palette'),
    ].filter(Boolean).join('');

    const careerRows = [
      bioRow(t.education, b.education, 'grad'),
      bioRow(t.occupation, b.occupation, 'briefcase'),
      bioRow(t.company, b.company),
      bioRow(t.income, b.income),
      bioRow(t.workLocation, b.workLocation, 'pin'),
    ].filter(Boolean).join('');

    const siblingRows = formatSiblingRows(b).map(([lbl, val]) => bioRow(lbl, val));

    const familyRows = [
      bioRow(t.fatherName, b.fatherName ? `${b.fatherName}${b.fatherOcc ? ` (${b.fatherOcc})` : ''}` : ''),
      bioRow(t.motherName, b.motherName ? `${b.motherName}${b.motherOcc ? ` (${b.motherOcc})` : ''}` : ''),
      ...siblingRows,
      bioRow(t.maternalUncle, b.maternalUncle),
      bioRow(t.grandparents, b.grandparents),
      bioRow(t.familyType, b.familyType, 'home'),
    ].filter(Boolean).join('');

    const contactRows = [
      bioRow(t.contactPerson, b.contactPerson, 'user'),
      bioRow(t.contactPhone, b.contactPhone, 'phone'),
      bioRow(t.contactEmail, b.contactEmail, 'mail'),
      bioRow(t.address, b.address, 'pin'),
    ].filter(Boolean).join('');

    const corners =
      lay === 'ornate'
        ? '<span class="ornate-corner tl"></span><span class="ornate-corner tr"></span><span class="ornate-corner bl"></span><span class="ornate-corner br"></span>'
        : '';

    return `
      <div class="doc-biodata">
        <div class="biodata-frame ${frameClass}">
          ${corners}
          ${b.invocation ? `<div class="biodata-invocation">${escapeHtml(b.invocation)}</div>` : ''}
          <h1 class="biodata-main-title">${renderIcon('sparkles')}${escapeHtml(b.docTitle || 'MARRIAGE BIODATA')}</h1>

          <div class="biodata-hero ${state.photoPosition === 'left' ? 'photo-left' : ''}">
            <div>
              <h2 class="biodata-hero-name">${escapeHtml(b.fullName || 'Your Name')}</h2>
              <p class="biodata-hero-tagline">${[b.age, b.height, b.occupation].filter(Boolean).map(escapeHtml).join('  •  ')}</p>
              ${b.about ? `<p class="biodata-about">${escapeHtml(b.about)}</p>` : ''}
            </div>
            ${buildPhotoTag()}
          </div>

          ${personalRows ? `<section class="doc-section"><h2 class="doc-section-title">${renderIcon('user')}${t.personal}</h2><table class="biodata-table">${personalRows}</table></section>` : ''}
          ${careerRows ? `<section class="doc-section"><h2 class="doc-section-title">${renderIcon('grad')}${t.career}</h2><table class="biodata-table">${careerRows}</table></section>` : ''}
          ${familyRows ? `<section class="doc-section"><h2 class="doc-section-title">${renderIcon('users')}${t.family}</h2><table class="biodata-table">${familyRows}</table></section>` : ''}
          ${b.partnerPref ? `<section class="doc-section"><h2 class="doc-section-title">${renderIcon('heart')}${t.partner}</h2><div class="biodata-pref-box">${escapeHtml(b.partnerPref)}</div></section>` : ''}
          ${contactRows ? `<section class="doc-section" style="margin-bottom:0;"><h2 class="doc-section-title">${renderIcon('phone')}${t.contact}</h2><table class="biodata-table">${contactRows}</table></section>` : ''}
          ${buildQrBlockHtml()}
        </div>
      </div>`;
  }

  function buildCoverLetterHtml() {
    const r = state.resume;
    const c = state.cover;
    const contacts = [
      r.email ? `<span class="contact-item">${renderIcon('mail')}${escapeHtml(r.email)}</span>` : '',
      r.phone ? `<span class="contact-item">${renderIcon('phone')}${escapeHtml(r.phone)}</span>` : '',
      r.location ? `<span class="contact-item">${renderIcon('pin')}${escapeHtml(r.location)}</span>` : '',
      r.website ? `<span class="contact-item">${renderIcon('link')}${escapeHtml(r.website)}</span>` : '',
    ].filter(Boolean);

    return `
      <div class="doc-cover">
        <header class="resume-header ${state.photoPosition === 'left' ? 'photo-left' : ''}">
          <div class="resume-header-text">
            <h1>${escapeHtml(r.fullName || 'Your Name')}</h1>
            ${r.title ? `<div class="resume-subtitle">${escapeHtml(r.title)}</div>` : ''}
            ${contacts.length ? `<div class="resume-contact-bar">${contacts.join('')}</div>` : ''}
          </div>
          ${buildPhotoTag()}
        </header>

        <div class="cover-meta">
          <div class="cover-recipient">
            ${c.recipientName ? `<p><strong>${escapeHtml(c.recipientName)}</strong></p>` : ''}
            ${c.recipientTitle ? `<p>${escapeHtml(c.recipientTitle)}</p>` : ''}
            ${c.company ? `<p><strong>${escapeHtml(c.company)}</strong></p>` : ''}
            ${c.companyAddress ? `<p>${escapeHtml(c.companyAddress)}</p>` : ''}
          </div>
          <div><strong>${escapeHtml(c.date)}</strong></div>
        </div>

        ${c.subject ? `<div class="cover-subject">Subject: ${escapeHtml(c.subject)}</div>` : ''}
        <div class="cover-body">${c.salutation ? `<strong>${escapeHtml(c.salutation)}</strong>\n\n` : ''}${escapeHtml(c.body)}</div>

        <div class="cover-signoff">
          <p>${escapeHtml(c.closing || 'Sincerely,')}</p>
          <p><strong>${escapeHtml(r.fullName || 'Your Name')}</strong></p>
        </div>
        ${buildQrBlockHtml()}
      </div>`;
  }

  // =========================================
  // Export to PDF, DOC & JSON
  // =========================================
  function getExportFilename() {
    const rawName =
      (state.mode === 'biodata' ? state.biodata.fullName : state.resume.fullName) || 'Document';
    const clean = rawName.trim().replace(/[^a-zA-Z0-9_-]+/g, '_');
    const prefix =
      state.mode === 'resume' ? 'Resume' : state.mode === 'biodata' ? 'Marriage_Biodata' : 'Cover_Letter';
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
    const prevW = a4Stage.style.width;
    const prevH = a4Stage.style.height;
    const breakEl = docPreview.querySelector('.a4-page-break');
    if (breakEl) breakEl.style.display = 'none';
    a4Wrapper.style.transform = 'scale(1)';
    a4Stage.style.width = 'auto';
    a4Stage.style.height = 'auto';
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
      a4Stage.style.width = prevW;
      a4Stage.style.height = prevH;
      if (breakEl) breakEl.style.display = '';
    }
  }

  function exportToDoc() {
    const baseTheme =
      THEMES[state.mode].find((t) => t.id === state.theme[state.mode]) || THEMES[state.mode][0];
    const themeObj = state.customColor
      ? { ...baseTheme, primary: state.customColor, accent: state.customColor, sidebarBg: state.customColor }
      : baseTheme;
    const fontFamily = WORD_FONT_MAP[state.font] || "'Segoe UI', Calibri, Arial, sans-serif";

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
    const qrUrl = generateQrDataUrl(state.qrText);
    const qrHtml = qrUrl
      ? `<table cellpadding="4" cellspacing="0" style="margin-top:10pt;border-top:1pt dashed ${theme.border};"><tr><td><img src="${qrUrl}" width="54" height="54" /></td><td style="font-size:8.5pt;color:#475569;"><strong>Scan to Connect</strong><br/>${escapeHtml(state.qrText)}</td></tr></table>`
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
              (e) =>
                `<table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:8pt;"><tr><td><strong style="font-size:10.5pt;color:#0f172a;">${escapeHtml(e.role)}</strong></td><td align="right" style="font-size:9.5pt;color:${theme.accent};font-weight:bold;">${escapeHtml(e.duration)}</td></tr>${e.company ? `<tr><td colspan="2" style="font-size:9.8pt;color:#475569;font-weight:bold;">${escapeHtml(e.company)}</td></tr>` : ''}${e.desc ? `<tr><td colspan="2" style="font-size:9.8pt;color:#334155;padding-top:2pt;">${escapeHtml(e.desc).replace(/\n/g, '<br/>')}</td></tr>` : ''}</table>`
            )
            .join('')
        : '';
      const eduHtml = r.education.length
        ? `${secTitle(`${wordEmoji('grad')}Education`)}` +
          r.education
            .map(
              (ed) =>
                `<table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:6pt;"><tr><td><strong style="font-size:10.5pt;color:#0f172a;">${escapeHtml(ed.degree)}</strong></td><td align="right" style="font-size:9.5pt;color:${theme.accent};font-weight:bold;">${escapeHtml(ed.year)}</td></tr>${ed.school ? `<tr><td colspan="2" style="font-size:9.8pt;color:#475569;">${escapeHtml(ed.school)}</td></tr>` : ''}${ed.details ? `<tr><td colspan="2" style="font-size:9.8pt;color:#334155;">${escapeHtml(ed.details)}</td></tr>` : ''}</table>`
            )
            .join('')
        : '';
      const projHtml = r.projects.length
        ? `${secTitle(`${wordEmoji('layers')}Key Projects`)}` +
          r.projects
            .map(
              (p) =>
                `<p style="margin:4pt 0;"><strong style="color:#0f172a;">${escapeHtml(p.name)}</strong> ${p.link ? `<span style="color:${theme.accent};font-size:9pt;">(${escapeHtml(p.link)})</span>` : ''}<br/><span style="font-size:9.8pt;color:#334155;">${escapeHtml(p.desc)}</span></p>`
            )
            .join('')
        : '';
      const customHtml = (r.customSections || [])
        .filter((c) => c.title || c.content)
        .map((c) => `${secTitle(`${wordEmoji('sparkles')}${escapeHtml(c.title || 'Additional')}`)}<p style="font-size:9.8pt;color:#334155;">${escapeHtml(c.content).replace(/\n/g, '<br/>')}</p>`)
        .join('');

      if (state.layout.resume === 'two-col') {
        const sideContacts = [
          r.email ? `${wordEmoji('mail')}${escapeHtml(r.email)}` : '',
          r.phone ? `${wordEmoji('phone')}${escapeHtml(r.phone)}` : '',
          r.location ? `${wordEmoji('pin')}${escapeHtml(r.location)}` : '',
          r.website ? `${wordEmoji('link')}${escapeHtml(r.website)}` : '',
        ].filter(Boolean).join('<br/>');
        bodyContent = `
          <table width="100%" cellpadding="14" cellspacing="0">
            <tr>
              <td width="32%" valign="top" style="background:${theme.sidebarBg};color:#f8fafc;">
                ${photoImg ? `<div style="text-align:center;margin-bottom:12pt;">${photoImg}</div>` : ''}
                ${sideContacts ? `<h3 style="font-size:9.5pt;text-transform:uppercase;border-bottom:1pt solid #475569;padding-bottom:3pt;color:#cbd5e1;">Contact</h3><p style="font-size:9pt;line-height:1.5;color:#f1f5f9;">${sideContacts}</p>` : ''}
                ${r.skills ? `<h3 style="font-size:9.5pt;text-transform:uppercase;border-bottom:1pt solid #475569;padding-bottom:3pt;color:#cbd5e1;margin-top:12pt;">Core Skills</h3><p style="font-size:9pt;line-height:1.5;color:#f1f5f9;">${escapeHtml(r.skills).replace(/\n/g, '<br/>')}</p>` : ''}
                ${r.certifications ? `<h3 style="font-size:9.5pt;text-transform:uppercase;border-bottom:1pt solid #475569;padding-bottom:3pt;color:#cbd5e1;margin-top:12pt;">Certifications</h3><p style="font-size:9pt;line-height:1.5;color:#f1f5f9;">${escapeHtml(r.certifications)}</p>` : ''}
                ${r.languages ? `<h3 style="font-size:9.5pt;text-transform:uppercase;border-bottom:1pt solid #475569;padding-bottom:3pt;color:#cbd5e1;margin-top:12pt;">Languages</h3><p style="font-size:9pt;line-height:1.5;color:#f1f5f9;">${escapeHtml(r.languages)}</p>` : ''}
                ${qrHtml}
              </td>
              <td width="68%" valign="top" style="padding-left:16pt;">
                <h1 style="margin:0;font-size:21pt;color:${theme.primary};">${escapeHtml(r.fullName || 'Your Name')}</h1>
                ${r.title ? `<p style="margin:3pt 0 10pt;font-size:11.5pt;font-weight:bold;color:${theme.accent};border-bottom:2pt solid ${theme.primary};padding-bottom:6pt;">${escapeHtml(r.title)}</p>` : ''}
                ${r.summary ? `${secTitle(`${wordEmoji('user')}Executive Summary`)}<p style="font-size:10pt;line-height:1.45;color:#334155;">${escapeHtml(r.summary)}</p>` : ''}
                ${expHtml}${eduHtml}${projHtml}${customHtml}
              </td>
            </tr>
          </table>`;
      } else {
        const contacts = [
          r.email ? `${wordEmoji('mail')}${escapeHtml(r.email)}` : '',
          r.phone ? `${wordEmoji('phone')}${escapeHtml(r.phone)}` : '',
          r.location ? `${wordEmoji('pin')}${escapeHtml(r.location)}` : '',
          r.website ? `${wordEmoji('link')}${escapeHtml(r.website)}` : '',
        ].filter(Boolean).join(' &nbsp;|&nbsp; ');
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
          ${expHtml}${eduHtml}
          ${r.skills ? `${secTitle(`${wordEmoji('award')}Core Competencies`)}<p style="font-size:10pt;color:${theme.primary};">${escapeHtml(r.skills).replace(/\n/g, '<br/>')}</p>` : ''}
          ${projHtml}${customHtml}
          ${r.certifications || r.languages ? `${secTitle(`${wordEmoji('globe')}Additional Information`)}${r.certifications ? `<p style="font-size:9.8pt;"><strong>Certifications:</strong> ${escapeHtml(r.certifications)}</p>` : ''}${r.languages ? `<p style="font-size:9.8pt;"><strong>Languages:</strong> ${escapeHtml(r.languages)}</p>` : ''}` : ''}
          ${qrHtml}`;
      }
    } else if (state.mode === 'biodata') {
      const b = state.biodata;
      const t = BIO_I18N[b.lang || 'en'] || BIO_I18N.en;
      const wordRows = (rows) =>
        rows.filter(([, v]) => v).map(([lbl, val, em]) => `<tr><td width="38%" style="padding:4pt 6pt;border-bottom:1pt solid #e2e8f0;font-weight:bold;font-size:9.8pt;color:#475569;">${wordEmoji(em)}${escapeHtml(lbl)}</td><td style="padding:4pt 6pt;border-bottom:1pt solid #e2e8f0;font-size:9.8pt;color:#0f172a;">${escapeHtml(val)}</td></tr>`).join('');
      const secHeader = (txt) => `<h2 style="font-size:11pt;color:${theme.primary};border-bottom:1.5pt solid ${theme.border};padding-bottom:2pt;margin:11pt 0 5pt;text-transform:uppercase;">${txt}</h2>`;
      const frameStyle = state.layout.biodata === 'modern' ? `border:1pt solid ${theme.border};border-top:5pt solid ${theme.primary};padding:14pt 18pt;` : `border:2.5pt double ${theme.accent};padding:14pt 18pt;`;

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
          ${secHeader(`${wordEmoji('user')}${t.personal}`)}
          <table width="100%" cellpadding="0" cellspacing="0">${wordRows([[t.dob, b.dob, 'cake'], [t.age, b.age], [t.tob, b.tob, 'clock'], [t.pob, b.pob, 'pin'], [t.height, b.height, 'ruler'], [t.complexion, b.complexion], [t.bloodGroup, b.bloodGroup, 'blood'], [t.motherTongue, b.motherTongue], [t.religion, b.religion, 'om'], [t.horoscope, b.horoscope, 'star'], [t.manglik, b.manglik], [t.kundali, b.kundali], [t.diet, b.diet, 'diet'], [t.hobbies, b.hobbies, 'palette']])}</table>
          ${secHeader(`${wordEmoji('grad')}${t.career}`)}
          <table width="100%" cellpadding="0" cellspacing="0">${wordRows([[t.education, b.education, 'grad'], [t.occupation, b.occupation, 'briefcase'], [t.company, b.company], [t.income, b.income], [t.workLocation, b.workLocation, 'pin']])}</table>
          ${secHeader(`${wordEmoji('users')}${t.family}`)}
          <table width="100%" cellpadding="0" cellspacing="0">${wordRows([[t.fatherName, b.fatherName ? `${b.fatherName}${b.fatherOcc ? ` (${b.fatherOcc})` : ''}` : ''], [t.motherName, b.motherName ? `${b.motherName}${b.motherOcc ? ` (${b.motherOcc})` : ''}` : ''], ...formatSiblingRows(b), [t.maternalUncle, b.maternalUncle], [t.grandparents, b.grandparents], [t.familyType, b.familyType, 'home']])}</table>
          ${b.partnerPref ? `${secHeader(`${wordEmoji('heart')}${t.partner}`)}<p style="background:${theme.soft};border-left:3pt solid ${theme.accent};padding:6pt 10pt;font-size:9.8pt;color:#334155;">${escapeHtml(b.partnerPref)}</p>` : ''}
          ${secHeader(`${wordEmoji('phone')}${t.contact}`)}
          <table width="100%" cellpadding="0" cellspacing="0">${wordRows([[t.contactPerson, b.contactPerson, 'user'], [t.contactPhone, b.contactPhone, 'phone'], [t.contactEmail, b.contactEmail, 'mail'], [t.address, b.address, 'pin']])}</table>
          ${qrHtml}
        </div>`;
    } else {
      const r = state.resume;
      const c = state.cover;
      const contacts = [r.email, r.phone, r.location, r.website].filter(Boolean).map(escapeHtml).join('  |  ');
      bodyContent = `
        <table width="100%" cellpadding="0" cellspacing="0" style="border-bottom:2.5pt solid ${theme.primary};padding-bottom:10pt;margin-bottom:14pt;">
          <tr>
            <td><h1 style="margin:0;font-size:21pt;color:${theme.primary};">${escapeHtml(r.fullName || 'Your Name')}</h1>${r.title ? `<p style="margin:3pt 0 5pt;font-size:11.5pt;font-weight:bold;color:${theme.accent};">${escapeHtml(r.title)}</p>` : ''}${contacts ? `<p style="margin:0;font-size:9.5pt;color:#475569;">${contacts}</p>` : ''}</td>
            ${photoImg ? `<td width="105" align="right">${photoImg}</td>` : ''}
          </tr>
        </table>
        <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:12pt;">
          <tr>
            <td style="font-size:10pt;color:#334155;">${c.recipientName ? `<strong>${escapeHtml(c.recipientName)}</strong><br/>` : ''}${c.recipientTitle ? `${escapeHtml(c.recipientTitle)}<br/>` : ''}${c.company ? `<strong>${escapeHtml(c.company)}</strong><br/>` : ''}${escapeHtml(c.companyAddress)}</td>
            <td align="right" valign="top" style="font-size:10pt;font-weight:bold;">${escapeHtml(c.date)}</td>
          </tr>
        </table>
        ${c.subject ? `<p style="background:${theme.soft};border-left:3pt solid ${theme.accent};padding:6pt 10pt;font-weight:bold;color:${theme.primary};">Subject: ${escapeHtml(c.subject)}</p>` : ''}
        <p style="font-size:10.5pt;line-height:1.6;color:#1e293b;">${c.salutation ? `<strong>${escapeHtml(c.salutation)}</strong><br/><br/>` : ''}${escapeHtml(c.body).replace(/\n/g, '<br/>')}</p>
        <p style="margin-top:16pt;font-size:10.5pt;">${escapeHtml(c.closing || 'Sincerely,')}<br/><strong>${escapeHtml(r.fullName || 'Your Name')}</strong></p>
        ${qrHtml}`;
    }

    return `<!DOCTYPE html><html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8" /><title>${escapeHtml(getExportFilename())}</title><style>@page{size:A4;margin:10mm;}body{font-family:${fontFamily};color:#1e293b;margin:0;}</style></head><body>${bodyContent}</body></html>`;
  }

  // =========================================
  // Photo Cropper Modal
  // =========================================
  const cropModal = document.getElementById('cropModal');
  const cropCanvas = document.getElementById('cropCanvas');
  const cropZoomInput = document.getElementById('cropZoom');
  const cropCtx = cropCanvas.getContext('2d');
  let cropImg = null;
  let cropScale = 1;
  let cropOffsetX = 0;
  let cropOffsetY = 0;
  let isDraggingCrop = false;
  let dragStartX = 0;
  let dragStartY = 0;

  function drawCropCanvas() {
    if (!cropImg) return;
    const cw = cropCanvas.width;
    const ch = cropCanvas.height;
    cropCtx.clearRect(0, 0, cw, ch);
    cropCtx.fillStyle = '#0f172a';
    cropCtx.fillRect(0, 0, cw, ch);

    const baseScale = Math.max(cw / cropImg.width, ch / cropImg.height);
    const drawW = cropImg.width * baseScale * cropScale;
    const drawH = cropImg.height * baseScale * cropScale;
    const x = (cw - drawW) / 2 + cropOffsetX;
    const y = (ch - drawH) / 2 + cropOffsetY;
    cropCtx.drawImage(cropImg, x, y, drawW, drawH);
  }

  function openCropModal() {
    if (!state.photoData) {
      showToast('Upload a photo first to crop it.');
      return;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      cropImg = img;
      cropCanvas.width = 280;
      cropCanvas.height = state.photoShape === 'portrait' ? 350 : 280;
      cropScale = 1;
      cropOffsetX = 0;
      cropOffsetY = 0;
      cropZoomInput.value = '1';
      drawCropCanvas();
      cropModal.style.display = 'flex';
    };
    img.onerror = () => showToast('Cannot crop external image due to CORS restrictions.');
    img.src = state.photoData;
  }

  document.getElementById('btnCropPhoto').addEventListener('click', (e) => {
    e.stopPropagation();
    openCropModal();
  });
  document.getElementById('btnCloseCrop').addEventListener('click', () => (cropModal.style.display = 'none'));
  document.getElementById('btnCancelCrop').addEventListener('click', () => (cropModal.style.display = 'none'));
  cropZoomInput.addEventListener('input', (e) => {
    cropScale = Number(e.target.value);
    drawCropCanvas();
  });

  cropCanvas.addEventListener('pointerdown', (e) => {
    isDraggingCrop = true;
    dragStartX = e.clientX - cropOffsetX;
    dragStartY = e.clientY - cropOffsetY;
    cropCanvas.setPointerCapture(e.pointerId);
  });
  cropCanvas.addEventListener('pointermove', (e) => {
    if (!isDraggingCrop) return;
    cropOffsetX = e.clientX - dragStartX;
    cropOffsetY = e.clientY - dragStartY;
    drawCropCanvas();
  });
  cropCanvas.addEventListener('pointerup', () => (isDraggingCrop = false));

  document.getElementById('btnApplyCrop').addEventListener('click', () => {
    try {
      const out = cropCanvas.toDataURL('image/jpeg', 0.9);
      cropModal.style.display = 'none';
      applyPhotoSource(out, 'Cropped photo applied.');
    } catch (_) {
      showToast('Unable to export cropped image.');
    }
  });

  // =========================================
  // Event Listeners
  // =========================================
  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchMode(btn.dataset.mode));
  });

  profileSelect.addEventListener('change', (e) => {
    persistProfiles();
    profileStore.activeId = e.target.value;
    state = normalizeState(getActiveProfile().data);
    lastSavedSnapshot = JSON.stringify(state);
    historyStack = [];
    redoStack = [];
    updateUndoRedoButtons();
    syncFormsFromState();
    switchMode(state.mode);
    showToast(`Switched to "${getActiveProfile().name}"`);
  });

  document.getElementById('btnNewProfile').addEventListener('click', () => {
    const name = prompt('New profile name:', `Profile ${profileStore.profiles.length + 1}`);
    if (!name || !name.trim()) return;
    persistProfiles();
    const id = `prof_${Date.now()}`;
    const fresh = createDefaultState();
    profileStore.profiles.push({ id, name: name.trim(), data: fresh });
    profileStore.activeId = id;
    state = normalizeState(fresh);
    populateProfileSelect();
    syncFormsFromState();
    switchMode(state.mode);
    persistProfiles();
    showToast(`Created "${name.trim()}"`);
  });

  document.getElementById('btnRenameProfile').addEventListener('click', () => {
    const active = getActiveProfile();
    const name = prompt('Rename profile:', active.name);
    if (!name || !name.trim()) return;
    active.name = name.trim();
    populateProfileSelect();
    persistProfiles();
    showToast('Profile renamed.');
  });

  document.getElementById('btnDeleteProfile').addEventListener('click', () => {
    if (profileStore.profiles.length <= 1) {
      showToast('At least one profile must remain.');
      return;
    }
    const active = getActiveProfile();
    if (!confirm(`Delete profile "${active.name}"?`)) return;
    profileStore.profiles = profileStore.profiles.filter((p) => p.id !== active.id);
    profileStore.activeId = profileStore.profiles[0].id;
    state = normalizeState(getActiveProfile().data);
    populateProfileSelect();
    syncFormsFromState();
    switchMode(state.mode);
    persistProfiles();
    showToast('Profile deleted.');
  });

  function undo() {
    if (!historyStack.length) return;
    redoStack.push(JSON.stringify(state));
    state = normalizeState(JSON.parse(historyStack.pop()));
    lastSavedSnapshot = JSON.stringify(state);
    syncFormsFromState();
    switchMode(state.mode);
    updateUndoRedoButtons();
  }

  function redo() {
    if (!redoStack.length) return;
    historyStack.push(JSON.stringify(state));
    state = normalizeState(JSON.parse(redoStack.pop()));
    lastSavedSnapshot = JSON.stringify(state);
    syncFormsFromState();
    switchMode(state.mode);
    updateUndoRedoButtons();
  }

  document.getElementById('btnUndo').addEventListener('click', undo);
  document.getElementById('btnRedo').addEventListener('click', redo);

  layoutSelect.addEventListener('change', (e) => {
    state.layout[state.mode] = e.target.value;
    saveState();
    renderPreview();
  });

  themeSelect.addEventListener('change', (e) => {
    state.theme[state.mode] = e.target.value;
    state.customColor = '';
    const themeObj = THEMES[state.mode].find((t) => t.id === e.target.value);
    if (themeObj) customColorPicker.value = themeObj.primary;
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

  densitySelect.addEventListener('change', (e) => {
    state.density = e.target.value;
    saveState();
    renderPreview();
  });

  customColorPicker.addEventListener('input', (e) => {
    state.customColor = e.target.value;
    saveState();
    renderPreview();
  });

  document.getElementById('btnResetColor').addEventListener('click', () => {
    state.customColor = '';
    const themeObj = THEMES[state.mode].find((t) => t.id === state.theme[state.mode]) || THEMES[state.mode][0];
    customColorPicker.value = themeObj.primary;
    saveState();
    renderPreview();
  });

  togglePhoto.addEventListener('change', (e) => {
    setPhotoEnabled(e.target.checked);
    updatePhotoSectionVisibility();
    saveState();
    renderPreview();
  });

  toggleQr.addEventListener('change', (e) => {
    state.showQr = e.target.checked;
    qrInputRow.style.display = state.showQr ? '' : 'none';
    saveState();
    renderPreview();
  });

  qrTextInput.addEventListener('input', (e) => {
    state.qrText = e.target.value;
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
          canvas.getContext('2d').drawImage(img, 0, 0, width, height);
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
    if (e.target.closest('button')) return;
    photoInput.click();
  });

  photoDropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    photoDropzone.classList.add('drag-over');
  });
  photoDropzone.addEventListener('dragleave', () => photoDropzone.classList.remove('drag-over'));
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
    if (!url) return showToast('Please paste an image URL first.');
    if (!/^https?:\/\/|^data:image\//i.test(url)) return showToast('Enter a valid http(s):// image URL.');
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
      updateAtsMeter();
      saveState();
      renderPreview();
      return;
    }
    const card = e.target.closest('.repeat-card');
    if (card) {
      const type = card.dataset.type;
      const idx = Number(card.dataset.idx);
      const field = e.target.dataset.field;
      const map = {
        experience: state.resume.experience,
        education: state.resume.education,
        project: state.resume.projects,
        custom: state.resume.customSections,
      };
      const arr = map[type];
      if (arr?.[idx] && field) {
        arr[idx][field] = e.target.value;
        updateAtsMeter();
        saveState();
        renderPreview();
      }
    }
  });

  function calculateAgeFromDob(dobStr) {
    const text = (dobStr || '').trim();
    if (!text) return '';
    let birthDate = null;
    const dmy = text.match(/^(\d{1,2})[\/\-\.](\d{1,2})[\/\-\.](\d{4})$/);
    if (dmy) {
      const p1 = Number(dmy[1]);
      const p2 = Number(dmy[2]);
      const yr = Number(dmy[3]);
      birthDate = new Date(yr, (p2 > 12 ? p1 : p2) - 1, p2 > 12 ? p2 : p1);
    } else if (/^\d{4}[\/\-]\d{1,2}[\/\-]\d{1,2}$/.test(text)) {
      const [yr, mo, dy] = text.split(/[\/\-]/).map(Number);
      birthDate = new Date(yr, mo - 1, dy);
    } else if (/\b(19|20)\d{2}\b/.test(text)) {
      const parsed = new Date(text);
      if (!Number.isNaN(parsed.getTime())) birthDate = parsed;
    }
    if (!birthDate || Number.isNaN(birthDate.getTime())) return '';
    const today = new Date();
    const yr = birthDate.getFullYear();
    if (yr < 1900 || yr > today.getFullYear()) return '';
    let age = today.getFullYear() - yr;
    const mDiff = today.getMonth() - birthDate.getMonth();
    if (mDiff < 0 || (mDiff === 0 && today.getDate() < birthDate.getDate())) age--;
    return age >= 0 && age <= 120 ? `${age} Years` : '';
  }

  document.getElementById('biodataForm').addEventListener('input', (e) => {
    const key = e.target.dataset.b;
    if (key) {
      state.biodata[key] = e.target.value;
      if (key === 'dob') {
        const computedAge = calculateAgeFromDob(e.target.value);
        const ageInput = document.querySelector('[data-b="age"]');
        if (computedAge) {
          state.biodata.age = computedAge;
          if (ageInput) ageInput.value = computedAge;
        } else if (!e.target.value.trim()) {
          state.biodata.age = '';
          if (ageInput) ageInput.value = '';
        }
      }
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

  document.getElementById('bioLangSelect').addEventListener('change', (e) => {
    state.biodata.lang = e.target.value;
    saveState();
    renderPreview();
  });

  document.getElementById('coverForm').addEventListener('input', (e) => {
    const key = e.target.dataset.c;
    if (key) {
      state.cover[key] = e.target.value;
      saveState();
      renderPreview();
    }
  });

  document.getElementById('btnAddSibling').addEventListener('click', () => {
    if (!Array.isArray(state.biodata.siblingsList)) state.biodata.siblingsList = [];
    state.biodata.siblingsList.push({ relation: 'Younger Brother', name: '', maritalStatus: 'Unmarried', details: '' });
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
      state.biodata.siblingsList.splice(Number(rmBtn.dataset.sibRemove), 1);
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
      } else if (type === 'custom') {
        if (!Array.isArray(state.resume.customSections)) state.resume.customSections = [];
        state.resume.customSections.push({ title: '', content: '' });
        renderRepeatableList('custom', state.resume.customSections);
      } else {
        state.resume.projects.push({ name: '', link: '', desc: '' });
        renderRepeatableList('project', state.resume.projects);
      }
      updateAtsMeter();
      saveState();
      renderPreview();
    });
  });

  document.getElementById('resumeForm').addEventListener('click', (e) => {
    const map = {
      experience: state.resume.experience,
      education: state.resume.education,
      project: state.resume.projects,
      custom: state.resume.customSections,
    };
    const moveBtn = e.target.closest('[data-move]');
    if (moveBtn) {
      const type = moveBtn.dataset.move;
      const idx = Number(moveBtn.dataset.idx);
      const target = idx + Number(moveBtn.dataset.dir);
      const arr = map[type];
      if (arr && target >= 0 && target < arr.length) {
        [arr[idx], arr[target]] = [arr[target], arr[idx]];
        renderRepeatableList(type, arr);
        saveState();
        renderPreview();
      }
      return;
    }
    const rmBtn = e.target.closest('[data-remove]');
    if (rmBtn) {
      const type = rmBtn.dataset.remove;
      const arr = map[type];
      if (arr) {
        arr.splice(Number(rmBtn.dataset.idx), 1);
        renderRepeatableList(type, arr);
        updateAtsMeter();
        saveState();
        renderPreview();
      }
    }
  });

  emojiChips.addEventListener('click', async (e) => {
    const chip = e.target.closest('.emoji-chip');
    if (!chip) return;
    try {
      await navigator.clipboard.writeText(chip.textContent);
      showToast(`Copied ${chip.textContent} to clipboard.`);
    } catch {
      showToast(`Emoji: ${chip.textContent}`);
    }
  });

  document.getElementById('btnSample').addEventListener('click', () => {
    if (state.mode === 'resume') state.resume = structuredClone(SAMPLE_RESUME);
    else if (state.mode === 'biodata') state.biodata = structuredClone(SAMPLE_BIODATA);
    else state.cover = structuredClone(SAMPLE_COVER);
    syncFormsFromState();
    saveState();
    renderPreview();
    showToast('Sample data loaded.');
  });

  document.getElementById('btnClear').addEventListener('click', () => {
    if (state.mode === 'resume') state.resume = structuredClone(EMPTY_RESUME);
    else if (state.mode === 'biodata') state.biodata = structuredClone(EMPTY_BIODATA);
    else state.cover = structuredClone(EMPTY_COVER);
    syncFormsFromState();
    saveState();
    renderPreview();
    showToast('Form cleared.');
  });

  function applyZoom() {
    a4Wrapper.style.transform = `scale(${zoom})`;
    document.getElementById('zoomLabel').textContent = `${Math.round(zoom * 100)}%`;
    updateStageDimensions();
  }

  function fitZoomToPane() {
    if (!previewScroll) return;
    const availW = previewScroll.clientWidth - 28;
    const pageW = docPreview.offsetWidth || 794;
    zoom = availW > 0 ? Math.min(1, Math.max(0.35, +(availW / pageW).toFixed(2))) : 1;
    applyZoom();
  }

  document.getElementById('zoomIn').addEventListener('click', () => {
    zoom = Math.min(1.3, +(zoom + 0.1).toFixed(1));
    applyZoom();
  });
  document.getElementById('zoomOut').addEventListener('click', () => {
    zoom = Math.max(0.35, +(zoom - 0.1).toFixed(1));
    applyZoom();
  });
  document.getElementById('zoomFit').addEventListener('click', fitZoomToPane);

  document.querySelectorAll('.mobile-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const view = tab.dataset.view;
      document.querySelectorAll('.mobile-tab').forEach((t) => t.classList.toggle('active', t === tab));
      if (workspaceEl) workspaceEl.dataset.mobileView = view;
      if (view === 'preview') requestAnimationFrame(fitZoomToPane);
    });
  });

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (window.innerWidth <= 1180) fitZoomToPane();
      else updateStageDimensions();
    }, 120);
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
        state = normalizeState(parsed);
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
    populateProfileSelect();
    syncFormsFromState();
    switchMode(state.mode);
    updateUndoRedoButtons();
    if (window.innerWidth <= 1180) fitZoomToPane();
    else applyZoom();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
