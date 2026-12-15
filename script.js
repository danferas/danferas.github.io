const progress = document.querySelector('#progress');
const glow = document.querySelector('.cursor-glow');
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

window.addEventListener('scroll', () => {
  const available = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${available > 0 ? (window.scrollY / available) * 100 : 0}%`;
}, { passive: true });
window.addEventListener('pointermove', (event) => {
  if (glow) { glow.style.left = `${event.clientX}px`; glow.style.top = `${event.clientY}px`; }
});
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false');
}));
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));
document.querySelectorAll('.skill-tab').forEach(tab => tab.addEventListener('click', () => {
  document.querySelectorAll('.skill-tab').forEach(item => { item.classList.remove('active'); item.setAttribute('aria-selected', 'false'); });
  tab.classList.add('active'); tab.setAttribute('aria-selected', 'true');
  const filter = tab.dataset.filter;
  document.querySelectorAll('.skill-card').forEach(card => card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter));
}));

const translations = {
  pt: {
    navAbout:'Sobre',navSkills:'Habilidades',navEducation:'Formação',navProjects:'Projetos',navContact:'Contato ↗',
    heroTitle:'Dados em foco.<br><em>Possibilidades</em><br>em movimento.',heroRole:'— Analista de Dados',heroDescription:'Transformando dados em informações que fazem a diferença.',requestCv:'Solicitar currículo',privacyNote:'Currículo disponibilizado mediante solicitação.',scrollCue:'ROLE PARA EXPLORAR',
    aboutEyebrow:'01 / SOBRE MIM',aboutTitle:'Dados que contam<br><em>histórias e respostas.</em>',aboutLead:'Minha base em tecnologia começou no desenvolvimento Back-End, experiência que despertou meu interesse por programação e bancos de dados.',aboutBody:'Hoje, concentro meus projetos em Análise de Dados: consultas SQL, organização e exploração de bases com Python, relatórios no Excel e dashboards no Power BI.',aboutEnd:'Nos projetos práticos, trabalho da pergunta à análise: estruturo os dados, investigo padrões e apresento os resultados de forma clara para apoiar decisões.',focusLabel:'Áreas de interesse',
    skillsEyebrow:'02 / FERRAMENTAS',skillsTitle:'Tecnologias que<br><em>colocam dados em ação.</em>',skillsIntro:'Ferramentas utilizadas nos estudos e projetos práticos.',filterAll:'Todas',filterData:'Dados',filterVisual:'Visualização',filterDev:'Desenvolvimento',pythonDesc:'Manipulação e análise de dados',sqlDesc:'Consultas e bancos de dados relacionais',powerbiDesc:'Dashboards e visualização de dados',excelDesc:'Organização, análise e relatórios',gitDesc:'Versionamento e projetos',colabDesc:'Notebooks para análise',mysqlDesc:'Modelagem e consultas em banco de dados',nodeDesc:'Fundamentos de desenvolvimento Back-End',
    educationEyebrow:'03 / FORMAÇÃO',educationTitle:'Aprender, testar,<br><em>evoluir.</em>',genCourse:'Bootcamp de Análise de Dados',inProgress:'Em andamento',completed:'Concluído',backendCourse:'Bootcamp de Desenvolvimento Back-End',completed2:'Concluído',certifications:'CERTIFICAÇÕES',pythonCert:'Fundamentos de Python <span>— Santander Open Academy</span>',securityCert:'Fundamentos de Segurança Cibernética <span>— IBM / Santander Open Academy</span>',
    projectsEyebrow:'04 / PROJETOS',projectsTitle:'Análise na prática.<br><em>Aprendizado em ação.</em>',projectsIntro:'Projetos práticos com bancos de dados, análise e visualização de informações.',databaseProject:'BANCO DE DADOS',illustrative:'VISUAL ILUSTRATIVO',studyProject:'PROJETO DE ESTUDO',healthProjectTitle:'Posto de Saúde <span>(Triagem)</span>',healthProjectDesc:'Projeto prático com foco em banco de dados e análise de informações relacionadas a atendimentos.',viewRepo:'VER REPOSITÓRIO <b>↗</b>',moreStudies:'MAIS ESTUDOS E EXERCÍCIOS',exploreGithub:'Explorar GitHub completo ↗',
    contactEyebrow:'05 / CONTATO',contactTitle:'Vamos trocar<br><em>ideias?</em>',contactText:'Para oportunidades profissionais, parcerias ou para conversar sobre projetos de dados, entre em contato.',emailPlaceholder:'E-mail: dccarvalhodaniela@gmail.com',requestCvBottom:'Solicitar currículo pelo LinkedIn ↗',backTop:'VOLTAR AO TOPO ↑'
  },
  en: {
    navAbout:'About',navSkills:'Skills',navEducation:'Education',navProjects:'Projects',navContact:'Contact ↗',
    heroTitle:'Data in focus.<br><em>Possibilities</em><br>in motion.',heroRole:'— Data Analyst',heroDescription:'Turning data into information that makes a difference.',requestCv:'Request résumé',privacyNote:'Résumé available upon request.',scrollCue:'SCROLL TO EXPLORE',
    aboutEyebrow:'01 / ABOUT ME',aboutTitle:'Data that tells<br><em>stories and answers.</em>',aboutLead:'My technology background began in Back-End development, where I became interested in programming and databases.',aboutBody:'Today, my projects focus on Data Analytics: SQL queries, organizing and exploring datasets with Python, Excel reports, and Power BI dashboards.',aboutEnd:'In practical projects, I move from questions to analysis: structuring data, investigating patterns, and presenting clear findings to support decisions.',focusLabel:'Areas of interest',
    skillsEyebrow:'02 / TOOLS',skillsTitle:'Technologies that<br><em>put data into action.</em>',skillsIntro:'Tools used in my learning and practical projects.',filterAll:'All',filterData:'Data',filterVisual:'Visualization',filterDev:'Development',pythonDesc:'Data manipulation and analysis',sqlDesc:'Queries and relational databases',powerbiDesc:'Dashboards and data visualization',excelDesc:'Data organization, analysis, and reporting',gitDesc:'Version control and projects',colabDesc:'Notebooks for analysis',mysqlDesc:'Database modeling and queries',nodeDesc:'Back-End development fundamentals',
    educationEyebrow:'03 / EDUCATION',educationTitle:'Learn, test,<br><em>evolve.</em>',genCourse:'Data Analytics Bootcamp',inProgress:'In progress',completed:'Completed',backendCourse:'Back-End Development Bootcamp',completed2:'Completed',certifications:'CERTIFICATIONS',pythonCert:'Python Fundamentals <span>— Santander Open Academy</span>',securityCert:'Cybersecurity Fundamentals <span>— IBM / Santander Open Academy</span>',
    projectsEyebrow:'04 / PROJECTS',projectsTitle:'Analysis in practice.<br><em>Learning in action.</em>',projectsIntro:'Practical projects involving databases, data analysis, and information visualization.',databaseProject:'DATABASE',illustrative:'ILLUSTRATIVE VISUAL',studyProject:'LEARNING PROJECT',healthProjectTitle:'Health Center <span>(Triage)</span>',healthProjectDesc:'A practical project focused on databases and the analysis of service-related information.',viewRepo:'VIEW REPOSITORY <b>↗</b>',moreStudies:'MORE STUDIES AND EXERCISES',exploreGithub:'Explore the full GitHub ↗',
    contactEyebrow:'05 / CONTACT',contactTitle:'Let’s exchange<br><em>ideas?</em>',contactText:'For professional opportunities, partnerships, or conversations about data projects, feel free to get in touch.',emailPlaceholder:'Email: dccarvalhodaniela@gmail.com',requestCvBottom:'Request résumé via LinkedIn ↗',backTop:'BACK TO TOP ↑'
  },
  es: {
    navAbout:'Sobre mí',navSkills:'Habilidades',navEducation:'Formación',navProjects:'Proyectos',navContact:'Contacto ↗',
    heroTitle:'Datos en foco.<br><em>Posibilidades</em><br>en movimiento.',heroRole:'— Analista de Datos',heroDescription:'Transformando datos en información que marca la diferencia.',requestCv:'Solicitar currículum',privacyNote:'Currículum disponible a solicitud.',scrollCue:'DESLIZA PARA EXPLORAR',
    aboutEyebrow:'01 / SOBRE MÍ',aboutTitle:'Datos que cuentan<br><em>historias y respuestas.</em>',aboutLead:'Mi trayectoria en tecnología comenzó con el desarrollo Back-End, experiencia que despertó mi interés por la programación y las bases de datos.',aboutBody:'Hoy, mis proyectos se centran en el Análisis de Datos: consultas SQL, organización y exploración de bases con Python, informes en Excel y dashboards en Power BI.',aboutEnd:'En los proyectos prácticos, paso de la pregunta al análisis: estructuro los datos, investigo patrones y presento resultados claros para apoyar decisiones.',focusLabel:'Áreas de interés',
    skillsEyebrow:'02 / HERRAMIENTAS',skillsTitle:'Tecnologías que<br><em>ponen los datos en acción.</em>',skillsIntro:'Herramientas utilizadas en mis estudios y proyectos prácticos.',filterAll:'Todas',filterData:'Datos',filterVisual:'Visualización',filterDev:'Desarrollo',pythonDesc:'Manipulación y análisis de datos',sqlDesc:'Consultas y bases de datos relacionales',powerbiDesc:'Dashboards y visualización de datos',excelDesc:'Organización, análisis e informes',gitDesc:'Control de versiones y proyectos',colabDesc:'Notebooks para análisis',mysqlDesc:'Modelado y consultas de bases de datos',nodeDesc:'Fundamentos de desarrollo Back-End',
    educationEyebrow:'03 / FORMACIÓN',educationTitle:'Aprender, probar,<br><em>evolucionar.</em>',genCourse:'Bootcamp de Análisis de Datos',inProgress:'En curso',completed:'Finalizado',backendCourse:'Bootcamp de Desarrollo Back-End',completed2:'Finalizado',certifications:'CERTIFICACIONES',pythonCert:'Fundamentos de Python <span>— Santander Open Academy</span>',securityCert:'Fundamentos de Ciberseguridad <span>— IBM / Santander Open Academy</span>',
    projectsEyebrow:'04 / PROYECTOS',projectsTitle:'Análisis en la práctica.<br><em>Aprendizaje en acción.</em>',projectsIntro:'Proyectos prácticos con bases de datos, análisis y visualización de información.',databaseProject:'BASE DE DATOS',illustrative:'VISUAL ILUSTRATIVO',studyProject:'PROYECTO DE ESTUDIO',healthProjectTitle:'Centro de Salud <span>(Triaje)</span>',healthProjectDesc:'Proyecto práctico centrado en bases de datos y análisis de información relacionada con la atención.',viewRepo:'VER REPOSITORIO <b>↗</b>',moreStudies:'MÁS ESTUDIOS Y EJERCICIOS',exploreGithub:'Explorar GitHub completo ↗',
    contactEyebrow:'05 / CONTACTO',contactTitle:'¿Intercambiamos<br><em>ideas?</em>',contactText:'Para oportunidades profesionales, colaboraciones o conversaciones sobre proyectos de datos, puedes contactarme.',emailPlaceholder:'Correo electrónico: dccarvalhodaniela@gmail.com',requestCvBottom:'Solicitar currículum por LinkedIn ↗',backTop:'VOLVER ARRIBA ↑'
  }
};
function setLanguage(lang) {
  const dictionary = translations[lang] || translations.pt;
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (dictionary[key]) el.innerHTML = dictionary[key];
  });
  document.title = lang === 'en' ? 'Daniela Carvalho | Data Analyst' : lang === 'es' ? 'Daniela Carvalho | Analista de Datos' : 'Daniela Carvalho | Analista de Dados';
  try { localStorage.setItem('portfolio-language', lang); } catch (_) {}
}
const languageSelect = document.querySelector('#languageSelect');
let savedLanguage = 'pt';
try { savedLanguage = localStorage.getItem('portfolio-language') || 'pt'; } catch (_) {}
languageSelect.value = translations[savedLanguage] ? savedLanguage : 'pt';
setLanguage(languageSelect.value);
languageSelect.addEventListener('change', event => setLanguage(event.target.value));
