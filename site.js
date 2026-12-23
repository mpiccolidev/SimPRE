(() => {
  const root = document.documentElement;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const translations = {
    es: {
      triage: { eyebrow: 'PRIMERA LECTURA', heading: 'Priorizar antes de intervenir.', text: 'Clasificá múltiples víctimas, registrá decisiones y comprendé cómo una prioridad modifica la organización completa de la escena.', list: ['Tarjetas y estados de triage', 'Pacientes configurables', 'Escenarios civiles y militares'], code: 'TRIAGE / MCI', alt: 'Panel de triage de SIPRE' },
      monitor: { eyebrow: 'EVALUACIÓN CLÍNICA', heading: 'Los datos adquieren contexto.', text: 'Conectá la observación del paciente con signos vitales, formas de onda, auscultación y una evaluación sistemática que puede cambiar durante el ejercicio.', list: ['Monitor multiparamétrico', 'Auscultación y PHTLS', 'Estados clínicos modificables'], code: 'MONITOR / PATIENT 04', alt: 'Monitor multiparamétrico de SIPRE' },
      intervene: { eyebrow: 'TRATAMIENTO', heading: 'Intervenir sobre el caso.', text: 'Trabajá con equipamiento y módulos específicos para estabilizar al paciente sin separar la técnica de la decisión que la justifica.', list: ['DEA y RCP', 'Vía aérea y ventilación', 'FAST, ABO/Rh y medicación'], code: 'PROCEDURE / ACTIVE', alt: 'Panel de vía aérea de SIPRE' },
      evacuate: { eyebrow: 'LOGÍSTICA SANITARIA', heading: 'Cerrar la secuencia.', text: 'Organizá camillas, bolsos, equipamiento y unidad móvil para convertir la atención inicial en una evacuación coherente.', list: ['Camillas y posiciones', 'Bolsos CIV / MIL', 'Ambulancia y traslado'], code: 'EVAC / UNIT 01', alt: 'Paciente en camilla frente a ambulancia de SIPRE' }
    },
    en: {
      triage: { eyebrow: 'FIRST READING', heading: 'Prioritize before intervening.', text: 'Classify multiple casualties, record decisions and understand how one priority changes the organization of the entire scene.', list: ['Triage cards and states', 'Configurable patients', 'Civil and military scenarios'], code: 'TRIAGE / MCI', alt: 'SIPRE triage panel' },
      monitor: { eyebrow: 'CLINICAL ASSESSMENT', heading: 'Data gains context.', text: 'Connect patient observation with vital signs, waveforms, auscultation and a systematic assessment that can change during the exercise.', list: ['Multiparameter monitor', 'Auscultation and PHTLS', 'Editable clinical states'], code: 'MONITOR / PATIENT 04', alt: 'SIPRE multiparameter monitor' },
      intervene: { eyebrow: 'TREATMENT', heading: 'Intervene in the case.', text: 'Work with equipment and specific modules to stabilize the patient without separating technique from the decision that justifies it.', list: ['AED and CPR', 'Airway and ventilation', 'FAST, ABO/Rh and medication'], code: 'PROCEDURE / ACTIVE', alt: 'SIPRE airway panel' },
      evacuate: { eyebrow: 'MEDICAL LOGISTICS', heading: 'Complete the sequence.', text: 'Organize stretchers, medical bags, equipment and the mobile unit to turn initial care into a coherent evacuation.', list: ['Stretchers and positions', 'CIV / MIL medical bags', 'Ambulance and transport'], code: 'EVAC / UNIT 01', alt: 'Patient on stretcher in front of SIPRE ambulance' }
    }
  };
  const labImages = {
    triage: 'assets/gallery/module-triage.webp',
    monitor: 'assets/gallery/module-monitor.webp',
    intervene: 'assets/gallery/module-airway.webp',
    evacuate: 'assets/gallery/scene-ambulance.webp'
  };
  let currentLab = 'triage';

  function currentLanguage() { return root.lang === 'en' ? 'en' : 'es'; }
  function updateLab(key, animate = true) {
    currentLab = key;
    const shell = document.querySelector('.lab-visual');
    const image = document.getElementById('lab-image');
    const data = translations[currentLanguage()][key];
    document.querySelectorAll('.lab-tab').forEach(button => {
      const selected = button.dataset.lab === key;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-selected', String(selected));
    });
    const commit = () => {
      image.src = labImages[key]; image.alt = data.alt;
      document.getElementById('lab-code').textContent = data.code;
      document.getElementById('lab-eyebrow').textContent = data.eyebrow;
      document.getElementById('lab-heading').textContent = data.heading;
      document.getElementById('lab-text').textContent = data.text;
      document.getElementById('lab-list').innerHTML = data.list.map(item => `<li>${item}</li>`).join('');
      shell?.classList.remove('changing');
    };
    if (animate && shell) { shell.classList.add('changing'); window.setTimeout(commit, 180); } else commit();
  }

  function setLanguage(lang) {
    root.lang = lang;
    try { localStorage.setItem('sipre-lang', lang); } catch (_) {}
    document.querySelectorAll('[data-es][data-en]').forEach(node => { node.textContent = node.dataset[lang]; });
    document.querySelectorAll('.lang').forEach(button => button.classList.toggle('active', button.dataset.lang === lang));
    updateLab(currentLab, false);
    document.title = lang === 'es' ? 'SIPRE V3 | La decisión también se entrena' : 'SIPRE V3 | Decision-making can be trained';
  }

  document.querySelectorAll('.lang').forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
  document.querySelectorAll('.lab-tab').forEach(button => button.addEventListener('click', () => updateLab(button.dataset.lab)));
  setLanguage(currentLanguage());

  const menu = document.getElementById('menu');
  const nav = document.getElementById('main-nav');
  menu?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { nav.classList.remove('open'); menu?.setAttribute('aria-expanded', 'false'); }));

  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(node => observer.observe(node));

  const historyLine = document.querySelector('.history-line');
  let historyTicking = false;
  function updateHistoryProgress() {
    historyTicking = false;
    if (!historyLine) return;
    const rect = historyLine.getBoundingClientRect();
    const start = window.innerHeight * .64;
    const travel = Math.max(1, rect.height - window.innerHeight * .28);
    const progress = Math.max(0, Math.min(1, (start - rect.top) / travel));
    historyLine.style.setProperty('--history-progress', progress.toFixed(4));
    historyLine.querySelectorAll('article').forEach(article => {
      article.classList.toggle('passed', article.getBoundingClientRect().top < window.innerHeight * .56);
    });
  }
  function requestHistoryUpdate() {
    if (historyTicking) return;
    historyTicking = true;
    requestAnimationFrame(updateHistoryProgress);
  }
  window.addEventListener('scroll', requestHistoryUpdate, { passive: true });
  window.addEventListener('resize', requestHistoryUpdate);
  updateHistoryProgress();

  const canvases = [...document.querySelectorAll('canvas[data-wave]')];
  const contexts = new Map();
  function fitCanvas(canvas) {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.round(rect.width * dpr));
    const height = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== width || canvas.height !== height) { canvas.width = width; canvas.height = height; }
    const ctx = canvas.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); contexts.set(canvas, ctx);
  }
  canvases.forEach(fitCanvas);
  const resizeObserver = new ResizeObserver(entries => entries.forEach(entry => fitCanvas(entry.target)));
  canvases.forEach(canvas => resizeObserver.observe(canvas));

  function ecgAt(x) {
    const p = ((x % 150) + 150) % 150;
    if (p < 50) return Math.sin(p / 8) * 1.2;
    if (p < 58) return -(p - 50) * 1.6;
    if (p < 64) return -13 + (p - 58) * 8;
    if (p < 69) return 35 - (p - 64) * 10;
    if (p < 76) return -15 + (p - 69) * 2.1;
    if (p < 105) return Math.sin((p - 76) / 29 * Math.PI) * 6;
    return 0;
  }
  function drawWave(canvas, t) {
    const ctx = contexts.get(canvas); if (!ctx) return;
    const w = canvas.clientWidth, h = canvas.clientHeight, type = canvas.dataset.wave;
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = type === 'ecg' ? '#8cff67' : type === 'spo2' ? '#51d7e8' : type === 'resp' ? '#ffba36' : '#51d7e8';
    ctx.lineWidth = type === 'closing' ? 1.35 : 1.6;
    ctx.shadowColor = ctx.strokeStyle; ctx.shadowBlur = type === 'closing' ? 5 : 8;
    ctx.beginPath();
    const speed = type === 'closing' ? .045 : .08;
    for (let x = 0; x <= w; x += 2) {
      let y;
      if (type === 'ecg') y = h * .54 - ecgAt(x + t * speed);
      else if (type === 'spo2') { const p = (x + t * speed) % 90; const pulse = p < 16 ? Math.sin(p / 16 * Math.PI) * 22 : p < 34 ? Math.sin((p - 16) / 18 * Math.PI) * 9 : 0; y = h * .65 - pulse; }
      else if (type === 'resp') y = h * .5 - Math.sin((x + t * .035) / 42) * h * .22;
      else y = h * .52 - ecgAt(x + t * speed) * 2.1;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke(); ctx.shadowBlur = 0;
  }
  function frame(t) { canvases.forEach(canvas => drawWave(canvas, prefersReduced ? 0 : t)); if (!prefersReduced) requestAnimationFrame(frame); }
  requestAnimationFrame(frame);
})();
