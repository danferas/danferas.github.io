
/* =========================================
   PORTFÓLIO — DANIELA CARVALHO
   Interações, animações e idiomas
========================================= */


/* =========================================
   1. EFEITO DE FUMAÇA DO MOUSE
========================================= */

const cursorGlow = document.querySelector(".cursor-glow");

if (cursorGlow && window.matchMedia("(pointer: fine)").matches) {
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;

  let currentX = mouseX;
  let currentY = mouseY;

  let animationRunning = true;

  document.addEventListener("pointermove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;

    if (!animationRunning) {
      animationRunning = true;
      requestAnimationFrame(animateGlow);
    }
  });

  function animateGlow() {
    const speed = 0.28;

    currentX += (mouseX - currentX) * speed;
    currentY += (mouseY - currentY) * speed;

    cursorGlow.style.left = `${currentX}px`;
    cursorGlow.style.top = `${currentY}px`;

    const distance = Math.hypot(
      mouseX - currentX,
      mouseY - currentY
    );

    if (distance > 0.5) {
      requestAnimationFrame(animateGlow);
    } else {
      animationRunning = false;
    }
  }

  animateGlow();
}


/* =========================================
   2. BARRA DE PROGRESSO DA PÁGINA
========================================= */

const progressBar = document.querySelector("#progress");

function updateProgress() {
  if (!progressBar) return;

  const scrollableHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress =
    scrollableHeight > 0
      ? (window.scrollY / scrollableHeight) * 100
      : 0;

  progressBar.style.width = `${progress}%`;
}

window.addEventListener("scroll", updateProgress, {
  passive: true
});

updateProgress();


/* =========================================
   3. MENU RESPONSIVO
========================================= */

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

function closeMenu() {
  if (!menuToggle || !navigation) return;

  navigation.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");

    menuToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", (event) => {
    const clickedInsideMenu =
      navigation.contains(event.target) ||
      menuToggle.contains(event.target);

    if (!clickedInsideMenu) {
      closeMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 850) {
      closeMenu();
    }
  });
}


/* =========================================
   4. ANIMAÇÕES AO ROLAR A PÁGINA
========================================= */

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
      threshold: 0.12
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


/* =========================================
   5. FILTRO DE HABILIDADES
========================================= */

const skillTabs = document.querySelectorAll(".skill-tab");
const skillCards = document.querySelectorAll(".skill-card");

skillTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const selectedFilter = tab.dataset.filter;

    skillTabs.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });

    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");

    skillCards.forEach((card) => {
      const category = card.dataset.category;

      const shouldShow =
        selectedFilter === "all" ||
        category === selectedFilter;

      card.classList.toggle("hidden", !shouldShow);
    });
  });
});


/* =========================================
   6. GALERIAS DE PROJETOS
========================================= */

const galleries = document.querySelectorAll("[data-gallery]");

galleries.forEach((gallery) => {
  const image = gallery.querySelector(".project-shot");
  const previousButton = gallery.querySelector("[data-gallery-prev]");
  const nextButton = gallery.querySelector("[data-gallery-next]");
  const counter = gallery.querySelector("[data-gallery-counter]");

  if (!image || !previousButton || !nextButton || !counter) {
    return;
  }

  let images = [];

  try {
    images = JSON.parse(image.dataset.images || "[]");
  } catch (error) {
    console.error("Não foi possível carregar as imagens da galeria:", error);
    return;
  }

  if (!images.length) return;

  let currentIndex = 0;
  let autoplay;

  function showImage(index) {
    currentIndex = (index + images.length) % images.length;

    image.style.opacity = "0";

    window.setTimeout(() => {
      image.src = images[currentIndex];

      image.onload = () => {
        image.style.opacity = "1";
      };

      image.onerror = () => {
        image.style.opacity = "1";
        console.warn("Imagem não encontrada:", images[currentIndex]);
      };

    }, 150);

    counter.textContent =
      `${String(currentIndex + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`;
  }

  function nextImage() {
    showImage(currentIndex + 1);
  }

  function previousImage() {
    showImage(currentIndex - 1);
  }

  function startAutoplay() {
    stopAutoplay();

    if (images.length > 1) {
      autoplay = window.setInterval(nextImage, 5000);
    }
  }

  function stopAutoplay() {
    if (autoplay) {
      window.clearInterval(autoplay);
    }
  }

  previousButton.addEventListener("click", () => {
    previousImage();
    startAutoplay();
  });

  nextButton.addEventListener("click", () => {
    nextImage();
    startAutoplay();
  });

  gallery.addEventListener("mouseenter", stopAutoplay);
  gallery.addEventListener("mouseleave", startAutoplay);

  gallery.addEventListener("focusin", stopAutoplay);
  gallery.addEventListener("focusout", startAutoplay);

  showImage(0);
  startAutoplay();
});


/* =========================================
   7. TRADUÇÕES
========================================= */

const translations = {

  pt: {

    navAbout: "Sobre",
    navSkills: "Habilidades",
    navEducation: "Formação",
    navProjects: "Projetos",
    navContact: "Contato ↗",

    heroTitle: "Dados em foco.<br><em>Possibilidades</em><br>em movimento.",
    heroRole: "Analista de Dados",
    heroDescription: "Transformando dados em informações que fazem a diferença.",
    scrollCue: "ROLE PARA EXPLORAR",

    aboutEyebrow: "01 / SOBRE MIM",
    aboutTitle: "Dados que contam<br><em>histórias e respostas.</em>",

    aboutLead:
      "Minha trajetória na tecnologia começou com o desenvolvimento Back-End, experiência que despertou meu interesse por programação, lógica e bancos de dados.",

    aboutBody:
      "Em 2023, concluí o bootcamp de Desenvolvimento Back-End da iFood em parceria com a Cubos Academy, com 500 horas de formação. Posteriormente, participei do programa Tecnologia para Todos, da Escola da Nuvem, ampliando meus conhecimentos em tecnologia.",

    aboutEnd:
      "Atualmente, estou em formação em Análise de Dados pela Generation Brasil. Tenho explorado ferramentas como SQL, Python, Excel e Power BI em atividades e projetos práticos, trabalhando desde a organização e consulta de dados até a criação de dashboards e apresentação de resultados. Tenho especial interesse em bancos de dados e visualização de informações, áreas nas quais quero continuar aprofundando meus conhecimentos.",

    focusLabel: "ÁREAS DE INTERESSE",

    skillsEyebrow: "02 / FERRAMENTAS",
    skillsTitle: "Tecnologias que<br><em>colocam dados em ação.</em>",
    skillsIntro: "Ferramentas utilizadas nos estudos e projetos práticos.",

    filterAll: "Todas",
    filterData: "Dados",
    filterVisual: "Visualização",
    filterDev: "Desenvolvimento",

    sqlDesc: "Consultas e bancos de dados relacionais",
    pythonDesc: "Manipulação e análise de dados",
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

    contactEyebrow: "05 / CONTATO",
    contactTitle: "Vamos trocar<br><em>ideias?</em>",
    contactText: "Para oportunidades profissionais, parcerias ou para conversar sobre projetos de dados, entre em contato.",

    footerCredit: "Desenvolvido por Daniela Carvalho<br><span>Analista de Dados</span>",
    backTop: "VOLTAR AO TOPO ↑"

  },


  en: {

    navAbout: "About",
    navSkills: "Skills",
    navEducation: "Education",
    navProjects: "Projects",
    navContact: "Contact ↗",

    heroTitle: "Data in focus.<br><em>Possibilities</em><br>in motion.",
    heroRole: "Data Analyst",
    heroDescription: "Turning data into information that makes a difference.",
    scrollCue: "SCROLL TO EXPLORE",

    aboutEyebrow: "01 / ABOUT ME",
    aboutTitle: "Data that tells<br><em>stories and answers.</em>",

    aboutLead:
      "My journey in technology began with Back-End development, an experience that sparked my interest in programming, logic and databases.",

    aboutBody:
      "In 2023, I completed the 500-hour Back-End Development Bootcamp by iFood in partnership with Cubos Academy. Later, I participated in Escola da Nuvem's Tecnologia para Todos program, expanding my knowledge of technology.",

    aboutEnd:
      "I am currently studying Data Analytics through Generation Brasil. I have been exploring tools such as SQL, Python, Excel and Power BI through practical activities and projects, working with data organization and queries as well as dashboard development and results presentation. I am especially interested in databases and data visualization, areas in which I want to continue developing my skills.",

    focusLabel: "AREAS OF INTEREST",

    skillsEyebrow: "02 / TOOLS",
    skillsTitle: "Technologies that<br><em>put data into action.</em>",
    skillsIntro: "Tools used in my studies and practical projects.",

    filterAll: "All",
    filterData: "Data",
    filterVisual: "Visualization",
    filterDev: "Development",

    sqlDesc: "Queries and relational databases",
    pythonDesc: "Data manipulation and analysis",
    powerbiDesc: "Dashboards and data visualization",
    excelDesc: "Organization, analysis and reporting",
    gitDesc: "Version control and projects",
    colabDesc: "Notebooks for data analysis",
    mysqlDesc: "Database modeling and queries",
    nodeDesc: "Back-End development fundamentals",

    educationEyebrow: "03 / EDUCATION",
    educationTitle: "Learn, experiment,<br><em>grow.</em>",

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
    projectsIntro: "Practical projects involving databases, data analysis and information visualization.",

    healthKicker: "DATABASES • ANALYSIS",
    healthProjectTitle: "Healthcare Center <span>(Triage)</span>",
    healthProjectDesc: "A practical project focused on databases and the analysis of healthcare service information.",

    booksKicker: "POWER BI • VISUALIZATION",
    booksProjectTitle: "Book Analysis",
    booksProjectDesc: "A data visualization study using indicators and exploring information about books.",

    tourismKicker: "POWER BI • VISUALIZATION",
    tourismProjectTitle: "Tourism Analysis",
    tourismProjectDesc: "A study project involving information organization and dashboard development for tourism analysis.",

    viewRepo: "VIEW ON GITHUB <b>↗</b>",
    moreStudies: "MORE STUDIES AND EXERCISES",
    exploreGithub: "Explore my GitHub ↗",

    contactEyebrow: "05 / CONTACT",
    contactTitle: "Let's exchange<br><em>ideas?</em>",
    contactText: "For professional opportunities, partnerships or conversations about data projects, feel free to get in touch.",

    footerCredit: "Developed by Daniela Carvalho<br><span>Data Analyst</span>",
    backTop: "BACK TO TOP ↑"

  },


  es: {

    navAbout: "Sobre mí",
    navSkills: "Habilidades",
    navEducation: "Formación",
    navProjects: "Proyectos",
    navContact: "Contacto ↗",

    heroTitle: "Datos en foco.<br><em>Posibilidades</em><br>en movimiento.",
    heroRole: "Analista de Datos",
    heroDescription: "Transformando datos en información que marca la diferencia.",
    scrollCue: "DESLIZA PARA EXPLORAR",

    aboutEyebrow: "01 / SOBRE MÍ",
    aboutTitle: "Datos que cuentan<br><em>historias y respuestas.</em>",

    aboutLead:
      "Mi trayectoria en tecnología comenzó con el desarrollo Back-End, una experiencia que despertó mi interés por la programación, la lógica y las bases de datos.",

    aboutBody:
      "En 2023, completé el Bootcamp de Desarrollo Back-End de iFood en colaboración con Cubos Academy, con 500 horas de formación. Posteriormente, participé en el programa Tecnologia para Todos de Escola da Nuvem, ampliando mis conocimientos en tecnología.",

    aboutEnd:
      "Actualmente, estoy formándome en Análisis de Datos a través de Generation Brasil. He estado explorando herramientas como SQL, Python, Excel y Power BI mediante actividades y proyectos prácticos, trabajando desde la organización y consulta de datos hasta la creación de dashboards y la presentación de resultados. Tengo especial interés en las bases de datos y la visualización de información, áreas en las que quiero seguir desarrollando mis conocimientos.",

    focusLabel: "ÁREAS DE INTERÉS",

    skillsEyebrow: "02 / HERRAMIENTAS",
    skillsTitle: "Tecnologías que<br><em>ponen los datos en acción.</em>",
    skillsIntro: "Herramientas utilizadas en mis estudios y proyectos prácticos.",

    filterAll: "Todas",
    filterData: "Datos",
    filterVisual: "Visualización",
    filterDev: "Desarrollo",

    sqlDesc: "Consultas y bases de datos relacionales",
    pythonDesc: "Manipulación y análisis de datos",
    powerbiDesc: "Dashboards y visualización de datos",
    excelDesc: "Organización, análisis e informes",
    gitDesc: "Control de versiones y proyectos",
    colabDesc: "Notebooks para análisis",
    mysqlDesc: "Modelado y consultas de bases de datos",
    nodeDesc: "Fundamentos de desarrollo Back-End",

    educationEyebrow: "03 / FORMACIÓN",
    educationTitle: "Aprender, probar,<br><em>evolucionar.</em>",

    genCourse: "Bootcamp de Análisis de Datos",
    inProgress: "En curso",
    completed: "Completado",
    backendCourse: "Bootcamp de Desarrollo Back-End",
    completed2: "Completado",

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
    tourismProjectDesc: "Proyecto de estudio con organización de información y creación de un dashboard para el análisis del turismo.",

    viewRepo: "VER EN GITHUB <b>↗</b>",
    moreStudies: "MÁS ESTUDIOS Y EJERCICIOS",
    exploreGithub: "Explorar GitHub completo ↗",

    contactEyebrow: "05 / CONTACTO",
    contactTitle: "¿Intercambiamos<br><em>ideas?</em>",
    contactText: "Para oportunidades profesionales, colaboraciones o conversaciones sobre proyectos de datos, ponte en contacto.",

    footerCredit: "Desarrollado por Daniela Carvalho<br><span>Analista de Datos</span>",
    backTop: "VOLVER ARRIBA ↑"

  }

};


/* =========================================
   8. TROCA DE IDIOMA
========================================= */

const languageSelect = document.querySelector("#languageSelect");

function setLanguage(language) {
  const selectedLanguage = translations[language]
    ? language
    : "pt";

  const dictionary = translations[selectedLanguage];

  document.documentElement.lang =
    selectedLanguage === "pt"
      ? "pt-BR"
      : selectedLanguage;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;

    if (dictionary[key] !== undefined) {
      element.innerHTML = dictionary[key];
    }
  });

  if (languageSelect) {
    languageSelect.value = selectedLanguage;
  }

  try {
    localStorage.setItem("portfolio-language", selectedLanguage);
  } catch (error) {
    console.warn("Não foi possível salvar o idioma escolhido.");
  }
}


if (languageSelect) {
  languageSelect.addEventListener("change", (event) => {
    setLanguage(event.target.value);
  });
}


/* =========================================
   9. RECUPERAR IDIOMA SALVO
========================================= */

let savedLanguage = "pt";

try {
  savedLanguage = localStorage.getItem("portfolio-language") || "pt";
} catch (error) {
  savedLanguage = "pt";
}

setLanguage(savedLanguage);


/* =========================================
   10. ANO AUTOMÁTICO NO RODAPÉ
========================================= */

const footerCopy = document.querySelector(".footer-copy");

if (footerCopy) {
  footerCopy.textContent =
    `© ${new Date().getFullYear()} Daniela Carvalho`;
}
