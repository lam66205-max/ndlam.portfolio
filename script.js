// Nguyễn Duy Lâm Portfolio Script

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initPortfolioTabs();
  initScrollObserver();
});

// Mobile Navigation Toggle & Navbar scroll background
function initNavbar() {
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-xmark');
      }
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = mobileToggle.querySelector('i');
        if (icon) {
          icon.classList.add('fa-bars');
          icon.classList.remove('fa-xmark');
        }
      });
    });
  }
}

// Portfolio Tab Filter Logic for Video & Photo sections
function initPortfolioTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const category = button.getAttribute('data-category');
      const target = button.getAttribute('data-target');

      // Update active button state within the same group
      const categoryTabs = document.querySelectorAll(`.tab-btn[data-category="${category}"]`);
      categoryTabs.forEach(b => b.classList.remove('active'));
      button.classList.add('active');

      // Filter grid items
      const gridId = category === 'video' ? 'video-grid' : 'photo-grid';
      const cards = document.querySelectorAll(`#${gridId} .project-card`);

      cards.forEach(card => {
        const group = card.getAttribute('data-group');
        if (target === 'all' || group === target) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.4s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

// Active link highlighting based on section scroll
function initScrollObserver() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const currentId = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${currentId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));
}

// Video Modal Trigger - supports both image thumbnails and native video playback
function openVideoModal(src, title, desc, role, isVideo = false, fbLink = null) {
  const modal = document.getElementById('portfolio-modal');
  const frame = document.getElementById('modal-media-frame');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalRole = document.getElementById('modal-role');
  const modalFbLink = document.getElementById('modal-fb-link');

  // Clear previous media content
  frame.innerHTML = '';

  if (isVideo) {
    // Render native HTML5 video player
    const video = document.createElement('video');
    video.src = src;
    video.controls = true;
    video.autoplay = true;
    video.style.width = '100%';
    video.style.maxHeight = '450px';
    video.style.background = '#000';
    video.setAttribute('playsinline', '');
    frame.appendChild(video);
  } else {
    // Render image preview
    const img = document.createElement('img');
    img.id = 'modal-img';
    img.src = src;
    img.alt = title;
    frame.appendChild(img);
  }

  if (modalTitle) modalTitle.textContent = title;
  if (modalDesc) modalDesc.textContent = desc;
  if (modalRole) modalRole.innerHTML = `<i class="fa-solid fa-clapperboard"></i> Vai trò: ${role}`;

  // Inject Facebook link button(s) if provided
  if (modalFbLink) {
    if (Array.isArray(fbLink) && fbLink.length > 0) {
      modalFbLink.innerHTML = `
        <div class="fb-links-container">
          <span class="fb-links-header"><i class="fa-brands fa-facebook"></i> Xem các tập trên Facebook:</span>
          <div class="fb-buttons-grid">
            ${fbLink.map((item, idx) => {
              const url = typeof item === 'string' ? item : item.url;
              const label = typeof item === 'string' ? `Tập ${idx + 1}` : item.title;
              return `<a href="${url}" target="_blank" rel="noopener noreferrer" class="fb-link-btn"><i class="fa-brands fa-facebook"></i> ${label}</a>`;
            }).join('')}
          </div>
        </div>`;
    } else if (typeof fbLink === 'string' && fbLink) {
      modalFbLink.innerHTML = `
        <a href="${fbLink}" target="_blank" rel="noopener noreferrer" class="fb-link-btn">
          <i class="fa-brands fa-facebook"></i> Xem trên Facebook
        </a>`;
    } else {
      modalFbLink.innerHTML = '';
    }
  }

  if (modal) modal.classList.add('active');
}

// Photo Lightbox Trigger
function openPhotoModal(imgSrc, title, desc, role = null, fbLink = null) {
  const modal = document.getElementById('portfolio-modal');
  const frame = document.getElementById('modal-media-frame');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalRole = document.getElementById('modal-role');
  const modalFbLink = document.getElementById('modal-fb-link');

  frame.innerHTML = '';
  const img = document.createElement('img');
  img.id = 'modal-img';
  img.src = imgSrc;
  img.alt = title;
  frame.appendChild(img);

  if (modalTitle) modalTitle.textContent = title;
  if (modalDesc) modalDesc.textContent = desc;
  if (modalRole) modalRole.innerHTML = `<i class="fa-solid fa-image"></i> Vai trò: ${role || 'Ấn phẩm / Photography'}`;

  if (modalFbLink) {
    if (fbLink) {
      modalFbLink.innerHTML = `
        <a href="${fbLink}" target="_blank" rel="noopener noreferrer" class="fb-link-btn">
          <i class="fa-brands fa-facebook"></i> Xem trên Facebook
        </a>`;
    } else {
      modalFbLink.innerHTML = '';
    }
  }

  if (modal) modal.classList.add('active');
}

// Close Modal – also stops any playing video inside
function closeModal() {
  const modal = document.getElementById('portfolio-modal');
  if (modal) {
    modal.classList.remove('active');
    // Stop any video playing inside modal
    const video = modal.querySelector('video');
    if (video) { video.pause(); video.src = ''; }
  }
}

// Close modal on click backdrop outside modal box
document.addEventListener('click', (e) => {
  const modal = document.getElementById('portfolio-modal');
  if (e.target === modal) {
    closeModal();
  }
});

// Close modal on Press ESC
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
  }
});

// Copy to Clipboard Utility with Toast Notification
function copyText(text, successMsg) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(successMsg);
  }).catch(err => {
    // Fallback for older browsers
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    showToast(successMsg);
  });
}

function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');

  if (toast && toastMessage) {
    toastMessage.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 2800);
  }
}
