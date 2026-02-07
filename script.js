// CareerHub - Interactive Functionality

// Scroll-based navigation styling
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

// Observe job cards
document.querySelectorAll('.job-card').forEach((card, index) => {
  card.style.transitionDelay = `${index * 0.08}s`;
  observer.observe(card);
});

// Observe category cards
document.querySelectorAll('.category-card').forEach((card, index) => {
  card.style.transitionDelay = `${index * 0.06}s`;
  observer.observe(card);
});

// Search functionality
const searchInput = document.getElementById('searchInput');
const searchBtn = document.querySelector('.btn-search');

if (searchInput && searchBtn) {
  searchBtn.addEventListener('click', () => {
    const query = searchInput.value.trim();
    if (query) {
      console.log('Searching for:', query);
      // Simulate search
      searchBtn.textContent = 'Searching...';
      setTimeout(() => {
        searchBtn.textContent = 'Search Jobs';
      }, 1500);
    }
  });

  searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      searchBtn.click();
    }
  });
}

// Quick filters
document.querySelectorAll('.quick-filter').forEach(filter => {
  filter.addEventListener('click', function() {
    // Toggle active state
    this.classList.toggle('active');
    
    // Visual feedback
    if (this.classList.contains('active')) {
      this.style.background = 'var(--green-100)';
      this.style.borderColor = 'var(--green-500)';
      this.style.color = 'var(--green-800)';
    } else {
      this.style.background = '';
      this.style.borderColor = '';
      this.style.color = '';
    }
  });
});

// Bookmark functionality
document.querySelectorAll('.btn-bookmark').forEach(btn => {
  btn.addEventListener('click', function(e) {
    e.stopPropagation();
    this.classList.toggle('bookmarked');
    
    if (this.classList.contains('bookmarked')) {
      this.style.background = 'var(--green-500)';
      this.style.borderColor = 'var(--green-500)';
      this.style.color = 'white';
      this.innerHTML = '<svg width="20" height="20" viewBox="0 0 20 20" fill="white"><path d="M5 3H15C15.5 3 16 3.5 16 4V17L10 13L4 17V4C4 3.5 4.5 3 5 3Z" fill="white"/></svg>';
    } else {
      this.style.background = '';
      this.style.borderColor = '';
      this.style.color = '';
      this.innerHTML = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M5 3H15C15.5 3 16 3.5 16 4V17L10 13L4 17V4C4 3.5 4.5 3 5 3Z" stroke="currentColor" stroke-width="2"/></svg>';
    }
  });
});

// Apply button functionality
document.querySelectorAll('.btn-apply').forEach(btn => {
  btn.addEventListener('click', function() {
    const jobTitle = this.closest('.job-card').querySelector('h3').textContent;
    const originalText = this.textContent;
    
    this.textContent = 'Applying...';
    this.disabled = true;
    
    setTimeout(() => {
      this.textContent = '✓ Applied!';
      this.style.background = 'linear-gradient(135deg, #10B981 0%, #059669 100%)';
      
      setTimeout(() => {
        this.textContent = originalText;
        this.disabled = false;
        this.style.background = '';
      }, 2000);
    }, 1000);
  });
});

// Job card click (expand functionality could be added here)
document.querySelectorAll('.job-card').forEach(card => {
  card.addEventListener('click', function(e) {
    // Don't trigger if clicking bookmark or apply button
    if (e.target.closest('.btn-bookmark') || e.target.closest('.btn-apply')) {
      return;
    }
    
    // Could add modal or expand functionality here
    console.log('Job card clicked:', this.querySelector('h3').textContent);
  });
  
  // Add cursor pointer
  card.style.cursor = 'pointer';
});

// Animate stats on scroll
const animateNumber = (element, target, duration = 2000) => {
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;
  
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target.toLocaleString();
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current).toLocaleString();
    }
  }, 16);
};

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const statNumber = entry.target.querySelector('.stat-number');
      if (statNumber && !statNumber.dataset.animated) {
        const text = statNumber.textContent;
        
        if (text.includes('%')) {
          const number = parseInt(text);
          statNumber.textContent = '0%';
          const timer = setInterval(() => {
            const current = parseInt(statNumber.textContent);
            if (current >= number) {
              statNumber.textContent = text;
              clearInterval(timer);
            } else {
              statNumber.textContent = (current + 1) + '%';
            }
          }, 20);
          statNumber.dataset.animated = 'true';
        } else {
          const number = parseInt(text.replace(/,/g, ''));
          if (!isNaN(number)) {
            statNumber.textContent = '0';
            animateNumber(statNumber, number);
            statNumber.dataset.animated = 'true';
          }
        }
      }
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat, .cta-stat').forEach(stat => {
  statsObserver.observe(stat);
});

// Smooth scroll for anchors
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offset = 80;
      const targetPosition = target.offsetTop - offset;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// CTA button
const ctaBtn = document.querySelector('.btn-cta');
if (ctaBtn) {
  ctaBtn.addEventListener('click', () => {
    console.log('Create profile clicked');
    // Could open modal or navigate to signup page
  });
}

// Post job button
const postJobBtn = document.querySelector('.btn-post-job');
if (postJobBtn) {
  postJobBtn.addEventListener('click', () => {
    console.log('Post job clicked');
    // Could open modal or navigate to employer page
  });
}

// Add hover effect to job cards (subtle scale)
document.querySelectorAll('.job-card').forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
  });
});

// Category card tracking
document.querySelectorAll('.category-card').forEach(card => {
  card.addEventListener('click', function(e) {
    e.preventDefault();
    const category = this.querySelector('h3').textContent;
    console.log('Category clicked:', category);
    // Could filter jobs by category
  });
});

console.log('CareerHub loaded successfully');
