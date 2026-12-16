
/* =====================================================
   DANIELA CARVALHO — PORTFÓLIO
   Interações, idiomas, galerias e animações
   ===================================================== */


/* ---------- 1. EFEITO DE FUMAÇA DO MOUSE ---------- */

const glow = document.querySelector(".cursor-glow");

if (glow && window.matchMedia("(pointer: fine)").matches) {
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;

  let glowX = mouseX;
  let glowY = mouseY;

  window.addEventListener("pointermove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
  });

  function animateGlow() {
    // O valor menor deixa a fumaça mais suave e atrasada.
    glowX += (mouseX - glowX) * 0.09;
    glowY += (mouseY - glowY) * 0.09;

    glow.style.left = `${glowX}px`;
    glow.style.top = `${glowY}px`;

    requestAnimationFrame(animateGlow);
  }

  animateGlow();
}


/* ---------- 2. BARRA DE PROGRESSO ---------- */

const progress = document.querySelector("#progress");

function updateProgress() {
  if (!progress) return;

  const available =
    document.documentElement.scrollHeight - window.innerHeight;

  const percentage =
    available > 0
      ? (window.scrollY / available) * 100
      : 0;

  progress.style.width = `${percentage}%`;
}

window.addEventListener("scroll", updateProgress, {
  passive: true
});

updateProgress();


/* ---------- 3. MENU RESPONSIVO ---------- */

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Fechar menu" : "Abrir menu"
    );
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menu");
    });
  });

  document.addEventListener("click", (event) => {
    if (
      nav.classList.contains("open") &&
      !nav.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menu");
    }
  });
}


/* ---------- 4. ANIMAÇÕES AO ROLAR A PÁGINA ---------- */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    }
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => {
    element.classList.add("visible");
  });
}


/* ---------- 5. FILTROS DE HABILIDADES ---------- */

const skillTabs = document.querySelectorAll(".skill-tab");
const skillCards = document.querySelectorAll(".skill-card");

skillTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const filter = tab.dataset.filter;

    skillTabs.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });

    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");

    skillCards.forEach((card) => {
      const category = card.dataset.category;

      const shouldShow =
        filter === "all" || category === filter;

      card.classList.toggle("hidden", !shouldShow);
    });
  });
});


/* ---------- 6. GALERIAS DOS PROJETOS ---------- */

/*
  Cada galeria tem suas próprias imagens e seu próprio índice.
  As imagens alternam automaticamente a cada 5 segundos.
  Também é possível navegar manualmente pelas setas.
*/

const galleries = document.querySelectorAll("[data-gallery]");

galleries.forEach((gallery) => {
  const image = gallery.querySelector(".project-shot");
  const previous = gallery.querySelector("[data-gallery-prev]");
  const next = gallery.querySelector("[data-gallery-next]");
  const counter = gallery.querySelector("[data-gallery-counter]");

  if (!image) return;

  let images = [];

  try {
    images = JSON.parse(image.dataset.images || "[]");
  } catch (error) {
    console.error("Não foi possível carregar as imagens da galeria.", error);
    return;
  }

  if (images.length === 0) return;

  let currentIndex = 0;
  let intervalId = null;

  function showImage(index) {
    currentIndex = (index + images.length) % images.length;

    image.src = images[currentIndex];

    if (counter) {
      const current = String(currentIndex + 1).padStart(2, "0");
      const total = String(images.length).padStart(2, "0");

      counter.textContent = `${current} / ${total}`;
    }
  }

  function nextImage() {
    showImage(currentIndex + 1);
  }

  function previousImage() {
    showImage(currentIndex - 1);
  }

  function startAutoPlay() {
    if (images.length < 2) return;

    stopAutoPlay();

    intervalId = window.setInterval(() => {
      nextImage();
    }, 5000);
  }

  function stopAutoPlay() {
    if (intervalId !== null) {
      window.clearInterval(intervalId);
      intervalId = null;
    }
  }

  if (next) {
    next.addEventListener("click", () => {
      nextImage();
      startAutoPlay();
    });
  }

  if (previous) {
    previous.addEventListener("click", () => {
      previousImage();
      startAutoPlay();
    });
  }

  // Pausa a troca automática quando o visitante interage
  // com a galeria e retoma quando sai dela.
  gallery.addEventListener("mouseenter", stopAutoPlay);
  gallery.addEventListener("mouseleave", startAutoPlay);

  gallery.addEventListener("focusin", stopAutoPlay);
  gallery.addEventListener("focusout", startAutoPlay);

  showImage(0);
  startAutoPlay();
});


/* ---------- 7. TRADUÇÕES ---------- */

const translations = {

  pt: {
    navAbout: "Sobre",
    navSkills: "Habilidades",
    navEducation: "Formação",
    navProjects: "Projetos",
    navContact: "Contato ↗",

    heroTitle: "Dados em foco.<br><em>Possibilidades</em><br>em movimento.",
    heroRole: "— Analista de Dados",
    heroDescription: "Transformando dados em informações que fazem a diferença.",
    requestCv: "Solicitar currículo",
    privacyNote: "Currículo disponibilizado mediante solicitação.",
    scrollCue: "ROLE PARA EXPLORAR",

    aboutEyebrow: "01 / SOBRE MIM",
    aboutTitle: "Dados que contam<br><em>histórias e respostas.</em>",
    aboutLead: "Minha base em tecnologia começou no desenvolvimento Back-End, experiência que despertou meu interesse por programação e bancos de dados.",
    aboutBody: "Hoje, concentro meus projetos em Análise de Dados: consultas SQL, organização e exploração de bases com Python, relatórios no Excel e dashboards no Power BI.",
    aboutEnd: "Nos projetos práticos, trabalho da pergunta à análise: estruturo os dados, investigo padrões e apresento os resultados de forma clara para apoiar decisões.",
    focusLabel: "Áreas de interesse",

    skillsEyebrow: "02 / FERRAMENTAS",
    skillsTitle: "Tecnologias que<br><em>colocam dados em ação.</em>",
    skillsIntro: "Ferramentas utilizadas nos estudos e projetos práticos.",
    filterAll: "Todas",
    filterData: "Dados",
    filterVisual: "Visualização",
    filterDev: "Desenvolvimento",

    pythonDesc: "Manipulação e análise de dados",
    sqlDesc: "Consultas e bancos de dados relacionais",
    powerbiDesc: "Dashboards e visualização de dados",
    excelDesc: "Organização, análise e relatórios",
    gitDesc: "Versionamento e projetos",
    colabDesc: "Notebooks para análise",
    mysqlDesc: "Modelagem e consultas em banco de dados",
    nodeDesc: "Fundamentos de desenvolvimento Back-End",

    educationEyebrow: "03 / FORMAÇÃO",
    educationTitle: "Aprender, testar,<br><em>evoluir.</em>",
    genCourse: "Bootcamp de Análise de Dados",
    inProgress: "Em andamento",
    completed: "Concluído",
    backendCourse: "Bootcamp de Desenvolvimento Back-End",
    completed2: "Concluído",
    certifications: "CERTIFICAÇÕES",
    pythonCert: "Fundamentos de Python <span>— Santander Open Academy</span>",
    securityCert: "Fundamentos de Segurança Cibernética <span>— IBM / Santander Open Academy</span>",

    projectsEyebrow: "04 / PROJETOS",
    projectsTitle: "Análise na prática.<br><em>Aprendizado em ação.</em>",
    projectsIntro: "Projetos práticos com bancos de dados, análise e visualização de informações.",

    healthKicker: "BANCO DE DADOS • ANÁLISE",
    healthProjectTitle: "Posto de Saúde <span>(Triagem)</span>",
    healthProjectDesc: "Projeto prático com foco em banco de dados e análise de informações relacionadas a atendimentos.",

    booksKicker: "POWER BI • VISUALIZAÇÃO",
    booksProjectTitle: "Análise de Livros",
    booksProjectDesc: "Estudo de visualização de dados com indicadores e exploração de informações sobre livros.",

    tourismKicker: "POWER BI • VISUALIZAÇÃO",
    tourismProjectTitle: "Análise de Turismo",
    tourismProjectDesc: "Projeto de estudo com organização de informações e construção de dashboard para análise de turismo.",

    viewRepo: "VER NO GITHUB <b>↗</b>",
    moreStudies: "MAIS ESTUDOS E EXERCÍCIOS",
    exploreGithub: "Explorar GitHub completo ↗",

    resumeEyebrow: "05 / CURRÍCULO",
    resumeTitle: "Vamos construir<br><em>novas possibilidades?</em>",
    resumeDescription: "Estou em busca de uma oportunidade para iniciar minha trajetória profissional na área de Análise de Dados.",
    resumeLabel: "CURRÍCULO PROFISSIONAL",
    resumeCardDescription: "Análise de Dados · SQL · Python · Power BI",
    resumeButton: "Solicitar currículo",
    resumeNote: "Envie uma mensagem para solicitar uma cópia do currículo.",

    contactEyebrow: "06 / CONTATO",
    contactTitle: "Vamos trocar<br><em>ideias?</em>",
    contactText: "Para oportunidades profissionais, parcerias ou para conversar sobre projetos de dados, entre em contato.",
    requestCvBottom: "Solicitar currículo ↗",
    backTop: "VOLTAR AO TOPO ↑"
  },


  en: {
    navAbout: "About",
    navSkills: "Skills",
    navEducation: "Education",
    navProjects: "Projects",
    navContact: "Contact ↗",

    heroTitle: "Data in focus.<br><em>Possibilities</em><br>in motion.",
    heroRole: "— Data Analyst",
    heroDescription: "Turning data into meaningful information.",
    requestCv: "Request résumé",
    privacyNote: "Résumé available upon request.",
    scrollCue: "SCROLL TO EXPLORE",

    aboutEyebrow: "01 / ABOUT ME",
    aboutTitle: "Data that tells<br><em>stories and answers.</em>",
    aboutLead: "My background in technology began with Back-End development, an experience that sparked my interest in programming and databases.",
    aboutBody: "Today, I focus my projects on Data Analytics: SQL queries, data organization and exploration with Python, Excel reports, and Power BI dashboards.",
    aboutEnd: "In practical projects, I work from the question to the analysis: structuring data, investigating patterns, and presenting clear results to support decisions.",
    focusLabel: "Areas of interest",

    skillsEyebrow: "02 / TOOLS",
    skillsTitle: "Technologies that<br><em>put data into action.</em>",
    skillsIntro: "Tools used in my studies and practical projects.",
    filterAll: "All",
    filterData: "Data",
    filterVisual: "Visualization",
    filterDev: "Development",

    pythonDesc: "Data manipulation and analysis",
    sqlDesc: "Queries and relational databases",
    powerbiDesc: "Dashboards and data visualization",
    excelDesc: "Organization, analysis and reporting",
    gitDesc: "Version control and projects",
    colabDesc: "Notebooks for data analysis",
    mysqlDesc: "Database modeling and queries",
    nodeDesc: "Back-End development fundamentals",

    educationEyebrow: "03 / EDUCATION",
    educationTitle: "Learn, test,<br><em>evolve.</em>",
    genCourse: "Data Analytics Bootcamp",
    inProgress: "In progress",
    completed: "Completed",
    backendCourse: "Back-End Development Bootcamp",
    completed2: "Completed",
    certifications: "CERTIFICATIONS",
    pythonCert: "Python Fundamentals <span>— Santander Open Academy</span>",
    securityCert: "Cybersecurity Fundamentals <span>— IBM / Santander Open Academy</span>",

    projectsEyebrow: "04 / PROJECTS",
    projectsTitle: "Analysis in practice.<br><em>Learning in action.</em>",
    projectsIntro: "Practical projects involving databases, data analysis and visualization.",

    healthKicker: "DATABASES • ANALYSIS",
    healthProjectTitle: "Healthcare Center <span>(Triage)</span>",
    healthProjectDesc: "A practical project focused on databases and the analysis of healthcare service information.",

    booksKicker: "POWER BI • VISUALIZATION",
    booksProjectTitle: "Book Analysis",
    booksProjectDesc: "A data visualization study using indicators and exploring information about books.",

    tourismKicker: "POWER BI • VISUALIZATION",
    tourismProjectTitle: "Tourism Analysis",
    tourismProjectDesc: "A study project involving data organization and dashboard development for tourism analysis.",

    viewRepo: "VIEW ON GITHUB <b>↗</b>",
    moreStudies: "MORE STUDIES AND EXERCISES",
    exploreGithub: "Explore full GitHub profile ↗",

    resumeEyebrow: "05 / RÉSUMÉ",
    resumeTitle: "Let's build<br><em>new possibilities?</em>",
    resumeDescription: "I am looking for an opportunity to begin my professional career in Data Analytics.",
    resumeLabel: "PROFESSIONAL RÉSUMÉ",
    resumeCardDescription: "Data Analytics · SQL · Python · Power BI",
    resumeButton: "Request résumé",
    resumeNote: "Send a message to request a copy of my résumé.",

    contactEyebrow: "06 / CONTACT",
    contactTitle: "Let's exchange<br><em>ideas?</em>",
    contactText: "For professional opportunities, partnerships or conversations about data projects, feel free to get in touch.",
    requestCvBottom: "Request résumé ↗",
    backTop: "BACK TO TOP ↑"
  },


  es: {
    navAbout: "Sobre mí",
    navSkills: "Habilidades",
    navEducation: "Formación",
    navProjects: "Proyectos",
    navContact: "Contacto ↗",

    heroTitle: "Datos en foco.<br><em>Posibilidades</em><br>en movimiento.",
    heroRole: "— Analista de Datos",
    heroDescription: "Transformando datos en información que marca la diferencia.",
    requestCv: "Solicitar currículum",
    privacyNote: "Currículum disponible a solicitud.",
    scrollCue: "DESLIZA PARA EXPLORAR",

    aboutEyebrow: "01 / SOBRE MÍ",
    aboutTitle: "Datos que cuentan<br><em>historias y respuestas.</em>",
    aboutLead: "Mi experiencia en tecnología comenzó con el desarrollo Back-End, una experiencia que despertó mi interés por la programación y las bases de datos.",
    aboutBody: "Hoy, centro mis proyectos en el Análisis de Datos: consultas SQL, organización y exploración de bases con Python, informes en Excel y dashboards en Power BI.",
    aboutEnd: "En los proyectos prácticos, trabajo desde la pregunta hasta el análisis: estructuro los datos, investigo patrones y presento resultados claros para apoyar decisiones.",
    focusLabel: "Áreas de interés",

    skillsEyebrow: "02 / HERRAMIENTAS",
    skillsTitle: "Tecnologías que<br><em>ponen los datos en acción.</em>",
    skillsIntro: "Herramientas utilizadas en mis estudios y proyectos prácticos.",
    filterAll: "Todas",
    filterData: "Datos",
    filterVisual: "Visualización",
    filterDev: "Desarrollo",

    pythonDesc: "Manipulación y análisis de datos",
    sqlDesc: "Consultas y bases de datos relacionales",
    powerbiDesc: "Dashboards y visualización de datos",
    excelDesc: "Organización, análisis e informes",
    gitDesc: "Control de versiones y proyectos",
    colabDesc: "Notebooks para análisis",
    mysqlDesc: "Modelado y consultas en bases de datos",
    nodeDesc: "Fundamentos de desarrollo Back-End",

    educationEyebrow: "03 / FORMACIÓN",
    educationTitle: "Aprender, probar,<br><em>evolucionar.</em>",
    genCourse: "Bootcamp de Análisis de Datos",
    inProgress: "En curso",
    completed: "Finalizado",
    backendCourse: "Bootcamp de Desarrollo Back-End",
    completed2: "Finalizado",
    certifications: "CERTIFICACIONES",
    pythonCert: "Fundamentos de Python <span>— Santander Open Academy</span>",
    securityCert: "Fundamentos de Ciberseguridad <span>— IBM / Santander Open Academy</span>",

    projectsEyebrow: "04 / PROYECTOS",
    projectsTitle: "Análisis en la práctica.<br><em>Aprendizaje en acción.</em>",
    projectsIntro: "Proyectos prácticos con bases de datos, análisis y visualización de información.",

    healthKicker: "BASES DE DATOS • ANÁLISIS",
    healthProjectTitle: "Centro de Salud <span>(Triaje)</span>",
    healthProjectDesc: "Proyecto práctico centrado en bases de datos y análisis de información relacionada con la atención sanitaria.",

    booksKicker: "POWER BI • VISUALIZACIÓN",
    booksProjectTitle: "Análisis de Libros",
    booksProjectDesc: "Estudio de visualización de datos con indicadores y exploración de información sobre libros.",

    tourismKicker: "POWER BI • VISUALIZACIÓN",
    tourismProjectTitle: "Análisis de Turismo",
    tourismProjectDesc: "Proyecto de estudio con organización de información y creación de un dashboard para analizar el turismo.",

    viewRepo: "VER EN GITHUB <b>↗</b>",
    moreStudies: "MÁS ESTUDIOS Y EJERCICIOS",
    exploreGithub: "Explorar GitHub completo ↗",

    resumeEyebrow: "05 / CURRÍCULUM",
    resumeTitle: "¿Construimos<br><em>nuevas posibilidades?</em>",
    resumeDescription: "Estoy buscando una oportunidad para iniciar mi trayectoria profesional en el área de Análisis de Datos.",
    resumeLabel: "CURRÍCULUM PROFESIONAL",
    resumeCardDescription: "Análisis de Datos · SQL · Python · Power BI",
    resumeButton: "Solicitar currículum",
    resumeNote: "Envía un mensaje para solicitar una copia de mi currículum.",

    contactEyebrow: "06 / CONTACTO",
    contactTitle: "¿Intercambiamos<br><em>ideas?</em>",
    contactText: "Para oportunidades profesionales, colaboraciones o conversaciones sobre proyectos de datos, ponte en contacto.",
    requestCvBottom: "Solicitar currículum ↗",
    backTop: "VOLVER ARRIBA ↑"
  }

};


/* ---------- 8. APLICAR IDIOMA ---------- */

const languageSelect = document.querySelector("#languageSelect");

function setLanguage(language) {
  const selectedLanguage = translations[language]
    ? language
    : "pt";

  const dictionary = translations[selectedLanguage];

  document.documentElement.lang =
    selectedLanguage === "pt"
      ? "pt-BR"
      : selectedLanguage === "en"
        ? "en"
        : "es";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;

    if (dictionary[key] !== undefined) {
      element.innerHTML = dictionary[key];
    }
  });

  // O título da aba permanece sempre com o nome.
  document.title = "Daniela Carvalho";

  // Atualiza os nomes acessíveis das setas das galerias.
  const galleryLabels = selectedLanguage === "pt"
    ? ["Imagem anterior", "Próxima imagem"]
    : selectedLanguage === "en"
      ? ["Previous image", "Next image"]
      : ["Imagen anterior", "Siguiente imagen"];

  document.querySelectorAll("[data-gallery-prev]").forEach((button) => {
    button.setAttribute("aria-label", galleryLabels[0]);
  });

  document.querySelectorAll("[data-gallery-next]").forEach((button) => {
    button.setAttribute("aria-label", galleryLabels[1]);
  });

  if (menuToggle) {
    const isOpen = nav?.classList.contains("open") || false;

    menuToggle.setAttribute(
      "aria-label",
      isOpen
        ? (selectedLanguage === "en" ? "Close menu" : selectedLanguage === "es" ? "Cerrar menú" : "Fechar menu")
        : (selectedLanguage === "en" ? "Open menu" : selectedLanguage === "es" ? "Abrir menú" : "Abrir menu")
    );
  }

  localStorage.setItem("portfolio-language", selectedLanguage);
}

if (languageSelect) {
  const savedLanguage = localStorage.getItem("portfolio-language") || "pt";

  languageSelect.value = translations[savedLanguage]
    ? savedLanguage
    : "pt";

  setLanguage(languageSelect.value);

  languageSelect.addEventListener("change", (event) => {
    setLanguage(event.target.value);
  });
}


/* ---------- 9. AJUSTES INICIAIS ---------- */

document.addEventListener("DOMContentLoaded", () => {
  document.title = "Daniela Carvalho";
});
