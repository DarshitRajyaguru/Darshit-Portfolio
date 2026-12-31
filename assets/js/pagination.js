// ============================================
// PROJECT PAGINATION & MANAGEMENT
// ============================================

// Configuration
const PROJECTS_PER_PAGE = 6;
const MAX_DESCRIPTION_LENGTH = 140;

// All project data
const allProjects = [
  {
    id: 1,
    title: "N+ Marketing Website",
    description: "Complete website and content redesign with modern UI, stronger messaging flow, and conversion-focused user journeys for course and product discovery.",
    image: "assets/images/Nplus-Marketing-Redesign.png",
    popup: "popup9",
    delay: 0
  },
  {
    id: 2,
    title: "AiCerts Store Site",
    description: "WooCommerce-powered certification store with structured product flow, secure checkout, and scalable eCommerce architecture.",
    image: "assets/images/AiCertsStore.png",
    popup: "popup10",
    delay: 40
  },
  {
    id: 3,
    title: "Adoptify AI",
    description: "AI readiness platform site with enterprise-focused messaging, conversion-driven sections, and scalable content flow for adoption-focused user journeys.",
    image: "assets/images/Adoptify-AI.png",
    popup: "popup11",
    delay: 80
  },
  {
    id: 4,
    title: "Contact Form to API",
    description: "API-driven plugin workflow with Elementor, WooCommerce plans, and custom endpoint management.",
    image: "assets/images/cf7toanyapi.png",
    popup: "popup1",
    delay: 0
  },
  {
    id: 5,
    title: "iDalko",
    description: "Enterprise-style rebuild with mega menu architecture, SEO improvements, and reusable templates.",
    image: "assets/images/iDalko.jpeg",
    popup: "popup2",
    delay: 40
  },
  {
    id: 6,
    title: "Standby24",
    description: "Custom recruitment platform with CPT, ACF, SMTP delivery, and dashboard data logging.",
    image: "assets/images/Standby24.jpeg",
    popup: "popup3",
    delay: 80
  },
  {
    id: 7,
    title: "OneCall24 Healthcare",
    description: "Healthcare staffing site with strong conversion paths, structured admin content, and secure form routing.",
    image: "assets/images/OneCall24 Healthcare.jpeg",
    popup: "popup4",
    delay: 120
  },
  {
    id: 8,
    title: "IMS Nhance",
    description: "Digital services website with custom interactive sections, CPT setup, and backend form storage.",
    image: "assets/images/IMS nHance.jpeg",
    popup: "popup5",
    delay: 160
  },
  {
    id: 9,
    title: "OneCall24",
    description: "High-traffic staffing website using WP Bakery, WPForms, and custom front-end enhancements.",
    image: "assets/images/OneCall24.jpeg",
    popup: "popup6",
    delay: 200
  },
  {
    id: 10,
    title: "OneCall24 Education",
    description: "Education-focused platform with custom UI, Gravity Forms workflows, and conversion-focused content sections.",
    image: "assets/images/Onecall24 Education.jpeg",
    popup: "popup7",
    delay: 240
  },
  {
    id: 11,
    title: "Aura Staffing",
    description: "Responsive staffing website with template overrides, Elementor layouts, and multi-form integrations.",
    image: "assets/images/Aura Staffing.jpeg",
    popup: "popup8",
    delay: 280
  },
  {
    id: 12,
    title: "Sarder AI",
    description: "Global AI readiness ecosystem platform with enterprise messaging, scalable content architecture, and outcome-driven user journeys for skill verification and adoption.",
    image: "assets/images/Sarder-AI.png",
    popup: "popup16",
    delay: 0
  },
  {
    id: 13,
    title: "AI CERTs Main Platform",
    description: "Role-based AI certification platform connecting learners with 70+ globally recognized certifications, 300+ training partners, and verified credential verification system.",
    image: "assets/images/AICERTs-Main.png",
    popup: "popup17",
    delay: 40
  }
];

// Pagination state
let currentPage = 1;
let totalPages = Math.ceil(allProjects.length / PROJECTS_PER_PAGE);

// Truncate text to character limit
function truncateText(text, maxLength) {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
}

// Get projects for current page
function getProjectsForPage(page) {
  const start = (page - 1) * PROJECTS_PER_PAGE;
  const end = start + PROJECTS_PER_PAGE;
  return allProjects.slice(start, end);
}

// Render projects
function renderProjects(page) {
  const projects = getProjectsForPage(page);
  const grid = document.getElementById('projects-grid');
  
  if (!grid) return;
  
  grid.innerHTML = '';
  
  projects.forEach((project, index) => {
    const truncatedDescription = truncateText(project.description, MAX_DESCRIPTION_LENGTH);
    const aosDelay = index * 40;
    
    const article = document.createElement('article');
    article.className = 'project-card';
    article.setAttribute('data-aos', 'fade-up');
    article.setAttribute('data-aos-delay', aosDelay);
    
    article.innerHTML = `
      <img src="${project.image}" alt="${project.title}" loading="lazy" decoding="async">
      <div class="project-body">
        <h3>${project.title}</h3>
        <p class="project-meta">${truncatedDescription}</p>
        <a href="#" class="view-details" data-target="${project.popup}">View Details</a>
      </div>
    `;
    
    grid.appendChild(article);
  });
  
  // Reinitialize AOS for new elements
  if (typeof AOS !== 'undefined') {
    AOS.refresh();
  }
  
  // Re-attach popup listeners
  attachPopupListeners();
}

// Update pagination controls
function updatePaginationControls() {
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const currentPageSpan = document.getElementById('current-page');
  const totalPagesSpan = document.getElementById('total-pages');
  
  if (!prevBtn || !nextBtn) return;
  
  currentPageSpan.textContent = currentPage;
  totalPagesSpan.textContent = totalPages;
  
  // Disable/Enable buttons
  prevBtn.disabled = currentPage === 1;
  nextBtn.disabled = currentPage === totalPages;
}

// Next page
function nextPage() {
  if (currentPage < totalPages) {
    scrollToProjects();
    setTimeout(() => {
      currentPage++;
      renderProjects(currentPage);
      updatePaginationControls();
    }, 100);
  }
}

// Previous page
function prevPage() {
  if (currentPage > 1) {
    scrollToProjects();
    setTimeout(() => {
      currentPage--;
      renderProjects(currentPage);
      updatePaginationControls();
    }, 100);
  }
}

// Scroll to projects grid
function scrollToProjects() {
  const grid = document.getElementById('projects-grid');
  if (grid) {
    grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// Attach popup listeners
function attachPopupListeners() {
  const buttons = document.querySelectorAll('.view-details');
  const popups = document.querySelectorAll('.popup');
  const closeButtons = document.querySelectorAll('.popup .close');
  
  buttons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      const target = button.getAttribute('data-target');
      const popup = document.getElementById(target);
      if (popup) {
        popup.setAttribute('aria-hidden', 'false');
        document.body.classList.add('popup-open');
      }
    });
  });
  
  closeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const popup = btn.closest('.popup');
      if (popup) {
        popup.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('popup-open');
      }
    });
  });
  
  // Close on overlay click
  popups.forEach(popup => {
    popup.addEventListener('click', (e) => {
      if (e.target === popup) {
        popup.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('popup-open');
      }
    });
  });
}

// Initialize pagination on page load
document.addEventListener('DOMContentLoaded', function() {
  // Initial render
  renderProjects(1);
  updatePaginationControls();
  
  // Attach popup listeners
  attachPopupListeners();
});

// Update total pages if responsive changes affect layout
window.addEventListener('resize', debounce(function() {
  updatePaginationControls();
}, 250));

// Debounce helper function
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}
