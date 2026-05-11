// Portfolio JS: Animations, Dynamic Projects, Interactivity

// Initial projects data (existing ones)
let projects = JSON.parse(localStorage.getItem('portfolioProjects')) || [
  {
    title: 'TO-DO LIST WebApp',
    description: 'Description of project 1.',
    link: '#'
  },
  {
    title: 'Project 2',
    description: 'Description of project 2.',
    link: '#'
  },
  {
    title: 'Project 3',
    description: 'Description of project 3.',
    link: '#'
  }
];

// Render projects
function renderProjects() {
  const grid = document.querySelector('.projects .grid');
  grid.innerHTML = projects.map(project => `
    <div class="project-card" data-aos="fade-up">
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <a href="${project.link}" target="_blank">View Project</a>
    </div>
  `).join('');
}

// Add project modal
function createAddProjectModal() {
  const modalHTML = `
    <div id="projectModal" class="modal-overlay">
      <div class="modal-content">
        <h3>Add New Project</h3>
        <form id="projectForm">
          <input type="text" id="projTitle" placeholder="Project Title" required>
          <input type="url" id="projLink" placeholder="Project Link (optional)">
          <textarea id="projDesc" placeholder="Description" required></textarea>
          <div class="modal-buttons">
            <button type="submit">Add Project</button>
            <button type="button" id="cancelBtn">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', modalHTML);

  // Form handler
  document.getElementById('projectForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('projTitle').value;
    const link = document.getElementById('projLink').value || '#';
    const desc = document.getElementById('projDesc').value;
    projects.push({ title, description: desc, link });
    localStorage.setItem('portfolioProjects', JSON.stringify(projects));
    renderProjects();
    closeModal();
  });

  document.getElementById('cancelBtn').onclick = closeModal;
}

function closeModal() {
  document.getElementById('projectModal').remove();
}

// Scroll animations with IntersectionObserver
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('section, .project-card, .skills li').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

// Smooth scroll for nav
function initSmoothScroll() {
  document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      target.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

// Profile pic parallax (simple)
function initParallax() {
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const profilePic = document.querySelector('.profile-pic');
    if (profilePic) {
      profilePic.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
  });
}

// Add project button click
function initAddProjectBtn() {
  const btn = document.getElementById('addProjectBtn');
  if (btn) {
    btn.addEventListener('click', () => {
      if (!document.getElementById('projectModal')) {
        createAddProjectModal();
      }
    });
  }
}

// Init everything on DOM load
document.addEventListener('DOMContentLoaded', () => {
  renderProjects();
  initScrollAnimations();
  initSmoothScroll();
  initParallax();
  initAddProjectBtn();
});
