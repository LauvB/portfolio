const translations = {
  es: {
    "nav.home": "Inicio",
    "nav.projects": "Proyectos",
    "nav.contact": "Contacto",

    "hero.greeting": "¡Hola! Soy",
    "hero.role": "INGENIERA DE SISTEMAS",
    "hero.description":
      "Ingeniera de Sistemas enfocada en desarrollo de software, análisis de datos y soluciones técnicas. He trabajado con Java, APIs REST, bases de datos relacionales y herramientas de análisis y visualización.",

    "areas.title": "Áreas de trabajo",
    "areas.description":
      "Áreas en las que desarrollo mis conocimientos y proyectos.",
    "areas.software.title": "Desarrollo de software",
    "areas.software.description":
      "Desarrollo backend, APIs REST y aplicaciones web.",
    "areas.analytics.title": "Análisis de datos y BI",
    "areas.analytics.description":
      "Transformación, análisis y visualización de datos.",
    "areas.science.title": "Ciencia de datos",
    "areas.science.description":
      "Análisis exploratorio, estadística y procesamiento de datos.",
    "areas.security.title": "Ciberseguridad e IT",
    "areas.security.description":
      "Fundamentos de seguridad, análisis técnico y resolución de problemas.",

    "projects.title": "Proyectos",
    "projects.description":
      "Una selección de proyectos de desarrollo, análisis y ciencia de datos.",
    "projects.all": "Todos",
    "projects.software": "Desarrollo de software",
    "projects.analytics": "Análisis de datos y BI",
    "projects.science": "Ciencia de datos",
    "projects.security": "Ciberseguridad e IT",
    "projects.results": "Resultados destacados",
    "projects.view": "Ver proyecto",
    "projects.inProgress": "En desarrollo",
    "projects.completed": "Finalizado",
    "projects.empty": "No hay proyectos en esta categoría todavía.",

    "projects.loadMore": "Cargar más proyectos",
    "projects.showing": "Mostrando",
    "projects.of": "de",

    "contact.eyebrow": "Hablemos",
    "contact.title.first": "¿Tienes un",
    "contact.title.highlight": "proyecto",
    "contact.title.last": "en mente?",
    "contact.email": "Correo",
    "contact.whatsapp.text": "Escríbeme por WhatsApp y conversemos",
    "footer.made": "Hecho con ♡ y datos",
  },

  en: {
    "nav.home": "Home",
    "nav.projects": "Projects",
    "nav.contact": "Contact",

    "hero.greeting": "Hello! I'm",
    "hero.role": "SYSTEMS ENGINEER",
    "hero.description":
      "Systems Engineer focused on software development, data analytics and technical solutions. Experienced with Java, REST APIs, relational databases and data analysis and visualization tools.",

    "areas.title": "Areas of work",
    "areas.description": "Areas where I develop my skills and projects.",
    "areas.software.title": "Software Development",
    "areas.software.description":
      "Backend development, REST APIs and web applications.",
    "areas.analytics.title": "Data Analytics & BI",
    "areas.analytics.description":
      "Data transformation, analysis and visualization.",
    "areas.science.title": "Data Science",
    "areas.science.description":
      "Exploratory analysis, statistics and data processing.",
    "areas.security.title": "Cybersecurity & IT",
    "areas.security.description":
      "Security fundamentals, technical analysis and problem-solving.",

    "projects.title": "Projects",
    "projects.description":
      "A selection of software development, analytics and data science projects.",
    "projects.all": "All",
    "projects.software": "Software Development",
    "projects.analytics": "Data Analytics & BI",
    "projects.science": "Data Science",
    "projects.security": "Cybersecurity & IT",
    "projects.results": "Key findings",
    "projects.view": "View project",
    "projects.inProgress": "In progress",
    "projects.completed": "Completed",
    "projects.empty": "There are no projects in this category yet.",

    "projects.loadMore": "Load more projects",
    "projects.showing": "Showing",
    "projects.of": "of",

    "contact.eyebrow": "Let's talk",
    "contact.title.first": "Do you have a",
    "contact.title.highlight": "project",
    "contact.title.last": "in mind?",
    "contact.email": "Email",
    "contact.whatsapp.text": "Message me on WhatsApp and let's talk",
    "footer.made": "Made with ♡ & data",
  },
};

// =====================================
// STATE
// =====================================

let currentLanguage = "es";
let currentCategory = "all";
const PROJECTS_PER_PAGE = 3;
let visibleProjectsCount = PROJECTS_PER_PAGE;

const projectsContainer = document.getElementById("projects-container");
const filtersContainer = document.getElementById("project-filters");

// =====================================
// TRANSLATE GENERAL INTERFACE
// =====================================

function translateInterface() {
  document.documentElement.lang = currentLanguage;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    const translation = translations[currentLanguage][key];

    if (translation) {
      element.textContent = translation;
    }
  });

  document.querySelectorAll("[data-language]").forEach((button) => {
    button.classList.toggle(
      "active",
      button.dataset.language === currentLanguage,
    );
  });

  renderFilters();
  renderProjects();
}

// =====================================
// PROJECT FILTERS
// =====================================

const categories = [
  { id: "all", key: "projects.all" },
  { id: "software", key: "projects.software" },
  { id: "data-analytics", key: "projects.analytics" },
  { id: "cybersecurity", key: "projects.security" },
];

function renderFilters() {
  filtersContainer.innerHTML = categories
    .map(
      (category) => `
        <button
            type="button"
            class="filter-btn ${
              currentCategory === category.id ? "active" : ""
            }"
            data-category="${category.id}"
        >
            ${translations[currentLanguage][category.key]}
        </button>
    `,
    )
    .join("");
}

filtersContainer.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");

  if (!button) return;

  currentCategory = button.dataset.category;

  // Reiniciar paginación al cambiar de categoría
  visibleProjectsCount = PROJECTS_PER_PAGE;

  renderFilters();
  renderProjects();
});

// =====================================
// PROJECT CARDS
// =====================================

function renderProjects() {
  const filteredProjects = projects.filter(
    (project) =>
      currentCategory === "all" || project.category === currentCategory,
  );

  if (filteredProjects.length === 0) {
    projectsContainer.innerHTML = `
      <p class="empty-projects">
        ${translations[currentLanguage]["projects.empty"]}
      </p>
    `;
    return;
  }

  const visibleProjects = filteredProjects.slice(0, visibleProjectsCount);

  const projectCards = visibleProjects
    .map((project) => {
      const description = project.description[currentLanguage];

      const results = project.results
        ? `
          <div class="project-results">
            <div class="results-title">
              ${project.results.title[currentLanguage]}
            </div>

            ${project.results.items
              .map(
                (item) => `
                  <div class="result-item">
                    <span>${item[currentLanguage]}</span>
                  </div>
                `,
              )
              .join("")}
          </div>
        `
        : "";

      const projectLinks = project.links || [
        {
          label: translations[currentLanguage]["projects.view"],
          url: project.github,
        },
      ];

      const actions = `
        <div class="project-actions">
          ${projectLinks
            .map(
              (link) => `
                <a
                  href="${link.url}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="project-link"
                >
                  <i class="fab fa-github"></i>
                  ${link.label}
                  <span>↗</span>
                </a>
              `,
            )
            .join("")}
        </div>
      `;

      return `
        <article class="project-card project-horizontal">

          <div class="project-image">
            <img
              src="${project.image}"
              alt="${project.title}"
              loading="lazy"
            >
          </div>

          <div class="project-info">

            <h3>${project.title}</h3>

            <p>${description}</p>

            ${results}

            <div class="project-tech">
              ${project.technologies
                .map(
                  (technology) => `
                    <span>${technology}</span>
                  `,
                )
                .join("")}
            </div>

            ${actions}

          </div>
        </article>
      `;
    })
    .join("");

  // Pagination
  const showingText = `
    <p class="projects-count">
      ${translations[currentLanguage]["projects.showing"]}
      ${visibleProjects.length}
      ${translations[currentLanguage]["projects.of"]}
      ${filteredProjects.length}
    </p>
  `;

  const loadMoreButton =
    visibleProjectsCount < filteredProjects.length
      ? `
        <div class="load-more-container">
          <button type="button" class="load-more-btn" id="load-more">
            ${translations[currentLanguage]["projects.loadMore"]}
            <span>↓</span>
          </button>
        </div>
      `
      : "";

  projectsContainer.innerHTML = `
    ${projectCards}
    ${showingText}
    ${loadMoreButton}
  `;
}

projectsContainer.addEventListener("click", (event) => {
  const button = event.target.closest("#load-more");

  if (!button) return;

  visibleProjectsCount += PROJECTS_PER_PAGE;
  renderProjects();
});

// =====================================
// LANGUAGE SWITCH
// =====================================

document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => {
    currentLanguage = button.dataset.language;
    translateInterface();
  });
});

// =====================================
// MOBILE MENU
// =====================================

const toggle = document.getElementById("menu-toggle");
const nav = document.getElementById("side-nav");

toggle.addEventListener("click", () => {
  toggle.classList.toggle("active");
  nav.classList.toggle("active");
});

document.querySelectorAll(".nav-item").forEach((link) => {
  link.addEventListener("click", () => {
    toggle.classList.remove("active");
    nav.classList.remove("active");
  });
});

// =====================================
// INITIALIZE
// =====================================

translateInterface();
