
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
   6B. INTERAÇÕES EXTRAS
========================================= */

/* Detalhes expansíveis na formação */

function currentDictionary() {
  const code = (document.documentElement.lang || "pt").slice(0, 2);
  return translations[code] || translations.pt;
}

function refreshToggleLabels() {
  const dictionary = currentDictionary();

  document.querySelectorAll(".timeline-toggle").forEach((button) => {
    const isOpen = button.getAttribute("aria-expanded") === "true";
    button.textContent = isOpen
      ? dictionary.hideDetails
      : dictionary.viewDetails;
  });
}

document.querySelectorAll(".timeline-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const panel = document.getElementById(
      button.getAttribute("aria-controls")
    );
    const willOpen = button.getAttribute("aria-expanded") !== "true";

    button.setAttribute("aria-expanded", String(willOpen));

    if (panel) {
      panel.classList.toggle("open", willOpen);
    }

    refreshToggleLabels();
  });
});


/* Etiquetas ao redor da foto: levam ao card da ferramenta */

document.querySelectorAll("[data-skill-link]").forEach((tag) => {
  tag.addEventListener("click", () => {
    const allTab = document.querySelector('.skill-tab[data-filter="all"]');

    if (allTab) allTab.click();

    const card = document.querySelector(
      `.skill-card[data-skill="${tag.dataset.skillLink}"]`
    );

    if (!card) return;

    card.scrollIntoView({ behavior: "smooth", block: "center" });

    window.setTimeout(() => {
      card.classList.remove("pulse");
      void card.offsetWidth;
      card.classList.add("pulse");
    }, 700);

    window.setTimeout(() => {
      card.classList.remove("pulse");
    }, 3200);
  });
});


/* Brilho que segue o mouse dentro dos cards de habilidades */

document.querySelectorAll(".skill-card").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    const box = card.getBoundingClientRect();

    card.style.setProperty("--mx", `${event.clientX - box.left}px`);
    card.style.setProperty("--my", `${event.clientY - box.top}px`);
  });
});


/* Foto que inclina suavemente seguindo o mouse */

const heroVisual = document.querySelector(".hero-visual");
const heroFrame = document.querySelector(".hero-image-frame");

if (
  heroVisual &&
  heroFrame &&
  window.matchMedia("(pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  heroVisual.addEventListener("pointermove", (event) => {
    const box = heroVisual.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;

    heroFrame.style.transform =
      `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  });

  heroVisual.addEventListener("pointerleave", () => {
    heroFrame.style.transform = "";
  });
}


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

    heroEyebrow: "PORTFÓLIO • 2026",
    heroTitle: "Dados em foco.<br><em>Possibilidades</em><br>em movimento.",
    heroRole: "Analista de Dados",
    heroDescription: "Transformando dados em informações que fazem a diferença.",
    scrollCue: "ROLE PARA EXPLORAR",

    aboutEyebrow: "01 / SOBRE MIM",
    aboutTitle: "Dados que contam<br><em>histórias e respostas.</em>",

    aboutLead:
      "Sou a Daniela, de São Paulo (capital), da Zona Norte. Meu interesse por tecnologia começou ainda na escola: no Ensino Fundamental eu ajudava na sala de informática e gostava do contato com os computadores e de poder ajudar outras pessoas a usá-los.",

    aboutSchool:
      "Naquela época, eu ainda não imaginava seguir profissionalmente nessa área, mas foi uma das primeiras experiências que despertaram minha curiosidade. Outro incentivo importante veio do meu irmão, que trabalha com tecnologia e sempre me incentivou a conhecer melhor esse universo. Depois do ensino médio, fiz o curso técnico de Enfermagem, que me trouxe aprendizados importantes sobre responsabilidade, organização e trabalho em equipe.",

    aboutBody:
      "Em 2023, voltei a estudar tecnologia no bootcamp de Desenvolvimento de Software com foco em Back-End da Cubos Academy, em parceria com o iFood. Foi nele que tive contato com programação e bancos de dados, e foi principalmente esse contato que despertou meu interesse em seguir na área de Dados.",

    aboutEnd:
      "Depois disso, continuei buscando oportunidades para aprender: concluí a formação Tecnologia para Todos, da Escola da Nuvem, e atualmente faço o bootcamp de Análise de Dados da Generation Brasil. Tenho aprendido e praticado Python, SQL, Excel, Power BI, estatística e visualização de dados, e desenvolvo projetos para colocar esse conhecimento em prática. Tenho especial interesse em bancos de dados e Power BI.",

    aboutPortfolio:
      "Estou construindo meu portfólio no <a href=\"https://github.com/danferas\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub</a>, onde compartilho projetos dos meus estudos. Fique à vontade para conhecer meu perfil e acompanhar meu trabalho.",

    goalLabel: "OBJETIVO",
    goalText: "Atuar com Dados, em nível de estágio, auxiliar, assistente ou analista júnior.",
    availLabel: "DISPONIBILIDADE",
    availText: "Todos os horários/turnos. Home office, presencial ou híbrido.",
    langLabel: "IDIOMAS",
    langText: "Português · Inglês (pré-intermediário)",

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
    backendCourse: "Bootcamp de Desenvolvimento de Software com foco em Back-End",
    backendOrg: "Cubos Academy em parceria com iFood",
    viewDetails: "Ver detalhes +",
    hideDetails: "Ocultar −",
    genDetailsLabel: "O QUE PRATICO NA FORMAÇÃO",
    genDetails: "<li>Scripts em Python para manipulação, limpeza e análise exploratória de dados, em ambientes como VS Code e Google Colab.</li><li>Consultas SQL em bancos de dados relacionais para responder a perguntas de negócio.</li><li>Versionamento de código e colaboração em projetos práticos com Git e GitHub.</li><li>Fundamentos de estatística e lógica de programação para transformar dados brutos em informações úteis para a tomada de decisão.</li><li>Projetos analíticos de ponta a ponta, integrando Python, SQL e Git, com boas práticas de programação, organização de dados e metodologias ágeis.</li>",
    cubosDetailsLabel: "O QUE ESSA FORMAÇÃO MUDOU",
    cubosDetails: "<li>Contato com programação e bancos de dados, que despertou meu interesse em seguir na área de Dados.</li>",
    completed2: "Concluído",
    hours196: "196 horas",
    hours500: "500 horas",
    hours08: "08 horas",
    hours02: "02 horas",
    tagViz: "Visualização",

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

    footerCredit: "Desenvolvido por Daniela Carvalho - | • Analista de Dados",
    backTop: "VOLTAR AO TOPO ↑"

  },


  en: {

    navAbout: "About",
    navSkills: "Skills",
    navEducation: "Education",
    navProjects: "Projects",
    navContact: "Contact ↗",

    heroEyebrow: "PORTFOLIO • 2026",
    heroTitle: "Data in focus.<br><em>Possibilities</em><br>in motion.",
    heroRole: "Data Analyst",
    heroDescription: "Turning data into information that makes a difference.",
    scrollCue: "SCROLL TO EXPLORE",

    aboutEyebrow: "01 / ABOUT ME",
    aboutTitle: "Data that tells<br><em>stories and answers.</em>",

    aboutLead:
      "I'm Daniela, from São Paulo (the capital), in the North Zone. My interest in technology began back in school: in elementary school I helped out in the computer lab, and I enjoyed working with computers and helping other people use them.",

    aboutSchool:
      "At the time, I didn't imagine pursuing a professional path in this field, but it was one of the first experiences that sparked my curiosity. Another important push came from my brother, who works in technology and has always encouraged me to explore this universe. After high school, I took a technical course in Nursing, which taught me important lessons about responsibility, organization and teamwork.",

    aboutBody:
      "In 2023, I returned to studying technology with the Software Development bootcamp with a Back-End focus by Cubos Academy in partnership with iFood. That is where I came into contact with programming and databases, and it was mainly that contact that sparked my interest in pursuing a career in Data.",

    aboutEnd:
      "After that, I kept looking for opportunities to learn: I completed the Tecnologia para Todos program by Escola da Nuvem, and I am currently taking the Data Analytics bootcamp at Generation Brasil. I have been learning and practicing Python, SQL, Excel, Power BI, statistics and data visualization, and I develop projects to put this knowledge into practice. I am especially interested in databases and Power BI.",

    aboutPortfolio:
      "I am building my portfolio on <a href=\"https://github.com/danferas\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub</a>, where I share projects from my studies. Feel free to explore my profile and follow my work.",

    goalLabel: "OBJECTIVE",
    goalText: "To work with Data, at the internship, assistant or junior analyst level.",
    availLabel: "AVAILABILITY",
    availText: "Any schedule or shift. Remote, on-site or hybrid.",
    langLabel: "LANGUAGES",
    langText: "Portuguese · English (pre-intermediate)",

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
    backendCourse: "Software Development Bootcamp with a Back-End focus",
    backendOrg: "Cubos Academy in partnership with iFood",
    viewDetails: "View details +",
    hideDetails: "Hide −",
    genDetailsLabel: "WHAT I PRACTICE IN THE PROGRAM",
    genDetails: "<li>Python scripts for data manipulation, cleaning and exploratory analysis, in environments such as VS Code and Google Colab.</li><li>SQL queries on relational databases to answer business questions.</li><li>Code versioning and collaboration on practical projects with Git and GitHub.</li><li>Statistics fundamentals and programming logic to turn raw data into useful information for decision-making.</li><li>End-to-end analytical projects integrating Python, SQL and Git, with good programming practices, data organization and agile methodologies.</li>",
    cubosDetailsLabel: "WHAT THIS PROGRAM CHANGED",
    cubosDetails: "<li>Contact with programming and databases, which sparked my interest in pursuing a career in Data.</li>",
    completed2: "Completed",
    hours196: "196 hours",
    hours500: "500 hours",
    hours08: "08 hours",
    hours02: "02 hours",
    tagViz: "Visualization",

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

    footerCredit: "Developed by Daniela Carvalho - | • Data Analyst",
    backTop: "BACK TO TOP ↑"

  },


  es: {

    navAbout: "Sobre mí",
    navSkills: "Habilidades",
    navEducation: "Formación",
    navProjects: "Proyectos",
    navContact: "Contacto ↗",

    heroEyebrow: "PORTAFOLIO • 2026",
    heroTitle: "Datos en foco.<br><em>Posibilidades</em><br>en movimiento.",
    heroRole: "Analista de Datos",
    heroDescription: "Transformando datos en información que marca la diferencia.",
    scrollCue: "DESLIZA PARA EXPLORAR",

    aboutEyebrow: "01 / SOBRE MÍ",
    aboutTitle: "Datos que cuentan<br><em>historias y respuestas.</em>",

    aboutLead:
      "Soy Daniela, de São Paulo (capital), de la Zona Norte. Mi interés por la tecnología comenzó en la escuela: en la primaria ayudaba en la sala de informática y me gustaba el contacto con las computadoras y poder ayudar a otras personas a usarlas.",

    aboutSchool:
      "En aquel entonces, todavía no imaginaba seguir profesionalmente en esta área, pero fue una de las primeras experiencias que despertaron mi curiosidad. Otro impulso importante vino de mi hermano, que trabaja en tecnología y siempre me animó a conocer mejor este universo. Después de la secundaria, hice el curso técnico de Enfermería, que me dejó aprendizajes importantes sobre responsabilidad, organización y trabajo en equipo.",

    aboutBody:
      "En 2023, volví a estudiar tecnología en el bootcamp de Desarrollo de Software con enfoque en Back-End de Cubos Academy, en colaboración con iFood. Fue allí donde tuve contacto con la programación y las bases de datos, y fue principalmente ese contacto lo que despertó mi interés por seguir en el área de Datos.",

    aboutEnd:
      "Después de eso, seguí buscando oportunidades para aprender: completé la formación Tecnologia para Todos, de Escola da Nuvem, y actualmente curso el bootcamp de Análisis de Datos de Generation Brasil. He aprendido y practicado Python, SQL, Excel, Power BI, estadística y visualización de datos, y desarrollo proyectos para poner en práctica ese conocimiento. Tengo especial interés en las bases de datos y Power BI.",

    aboutPortfolio:
      "Estoy construyendo mi portafolio en <a href=\"https://github.com/danferas\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub</a>, donde comparto proyectos de mis estudios. Te invito a conocer mi perfil y seguir mi trabajo.",

    goalLabel: "OBJETIVO",
    goalText: "Trabajar con Datos, a nivel de pasantía, asistente o analista junior.",
    availLabel: "DISPONIBILIDAD",
    availText: "Cualquier horario o turno. Remoto, presencial o híbrido.",
    langLabel: "IDIOMAS",
    langText: "Portugués · Inglés (pre-intermedio)",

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
    backendCourse: "Bootcamp de Desarrollo de Software con enfoque en Back-End",
    backendOrg: "Cubos Academy en colaboración con iFood",
    viewDetails: "Ver detalles +",
    hideDetails: "Ocultar −",
    genDetailsLabel: "LO QUE PRACTICO EN LA FORMACIÓN",
    genDetails: "<li>Scripts en Python para manipulación, limpieza y análisis exploratorio de datos, en entornos como VS Code y Google Colab.</li><li>Consultas SQL en bases de datos relacionales para responder preguntas de negocio.</li><li>Control de versiones y colaboración en proyectos prácticos con Git y GitHub.</li><li>Fundamentos de estadística y lógica de programación para transformar datos en bruto en información útil para la toma de decisiones.</li><li>Proyectos analíticos de principio a fin, integrando Python, SQL y Git, con buenas prácticas de programación, organización de datos y metodologías ágiles.</li>",
    cubosDetailsLabel: "LO QUE CAMBIÓ ESTA FORMACIÓN",
    cubosDetails: "<li>Contacto con la programación y las bases de datos, que despertó mi interés por seguir en el área de Datos.</li>",
    completed2: "Completado",
    hours196: "196 horas",
    hours500: "500 horas",
    hours08: "08 horas",
    hours02: "02 horas",
    tagViz: "Visualización",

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

    footerCredit: "Desarrollado por Daniela Carvalho - | • Analista de Datos",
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

  /* O título da aba permanece sempre "Daniela Carvalho". */
  document.title = "Daniela Carvalho";

  const labels = {
    pt: ["Imagem anterior", "Próxima imagem", "Selecionar idioma"],
    en: ["Previous image", "Next image", "Select language"],
    es: ["Imagen anterior", "Siguiente imagen", "Seleccionar idioma"]
  }[selectedLanguage];

  document.querySelectorAll("[data-gallery-prev]").forEach((button) => {
    button.setAttribute("aria-label", labels[0]);
  });

  document.querySelectorAll("[data-gallery-next]").forEach((button) => {
    button.setAttribute("aria-label", labels[1]);
  });

  if (languageSelect) {
    languageSelect.value = selectedLanguage;
    languageSelect.setAttribute("aria-label", labels[2]);
  }

  refreshToggleLabels();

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
