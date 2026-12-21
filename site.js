const $=(s,c=document)=>c.querySelector(s);const $$=(s,c=document)=>[...c.querySelectorAll(s)];

const translations={
  es:{title:'SIPRE | Entrenamiento prehospitalario inmersivo',menu:'Menú',theme:'Cambiar tema',cases:{trauma:{code:'CASE / TRAUMA',label:'BIBLIOTECA DE LESIONES',title:'Configuración visual por región corporal',text:'Seleccioná y combiná lesiones según el objetivo del ejercicio.'},triage:{code:'CASE / TRIAGE',label:'CLASIFICACIÓN DE PACIENTES',title:'Prioridades dentro de un escenario',text:'Practicá la observación, clasificación y comunicación de prioridades.'},position:{code:'CASE / POSITION',label:'POSICIONES CORPORALES',title:'El contexto también comunica',text:'Configurá pacientes acostados, sentados o en posiciones de atención.'}}},
  en:{title:'SIPRE | Immersive prehospital training',menu:'Menu',theme:'Change theme',cases:{trauma:{code:'CASE / TRAUMA',label:'INJURY LIBRARY',title:'Visual configuration by body region',text:'Select and combine injuries according to the exercise objective.'},triage:{code:'CASE / TRIAGE',label:'PATIENT CLASSIFICATION',title:'Priorities within a scenario',text:'Practice observation, classification and communication of priorities.'},position:{code:'CASE / POSITION',label:'BODY POSITIONS',title:'Context also communicates',text:'Configure patients lying down, sitting or in care positions.'}}}
};

function setLanguage(lang){
  const safe=lang==='en'?'en':'es';document.documentElement.lang=safe;document.title=translations[safe].title;
  $$('[data-es][data-en]').forEach(el=>el.textContent=el.dataset[safe]);
  $$('.lang').forEach(b=>{const active=b.dataset.lang===safe;b.classList.toggle('active',active);b.setAttribute('aria-pressed',active)});
  try{localStorage.setItem('sipre-lang',safe)}catch(e){}
  const active=$('.case.active');if(active)renderCase(active.dataset.case,safe);
}
function renderCase(key,lang=document.documentElement.lang){const c=translations[lang]?.cases[key]||translations.es.cases[key];$('#case-code').textContent=c.code;$('#case-label').textContent=c.label;$('#case-title').textContent=c.title;$('#case-text').textContent=c.text}

$$('.lang').forEach(b=>b.addEventListener('click',()=>setLanguage(b.dataset.lang)));
const menu=$('#menu'),nav=$('#main-nav');menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open)});$$('#main-nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu?.setAttribute('aria-expanded','false')}));
$('#theme')?.addEventListener('click',()=>{const theme=document.documentElement.dataset.theme==='light'?'dark':'light';document.documentElement.dataset.theme=theme;try{localStorage.setItem('sipre-theme',theme)}catch(e){}});
$$('.case').forEach(b=>b.addEventListener('click',()=>{$$('.case').forEach(x=>x.classList.toggle('active',x===b));renderCase(b.dataset.case)}));
const observer='IntersectionObserver'in window?new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12}):null;$$('.reveal').forEach(el=>observer?observer.observe(el):el.classList.add('visible'));
setLanguage((()=>{try{return localStorage.getItem('sipre-lang')||'es'}catch(e){return'es'}})());
