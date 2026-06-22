(function () {
  'use strict';

  // ============================================
  // DOM Elements
  // ============================================
  var header = document.getElementById('header');
  var hamburger = document.getElementById('hamburger');
  var nav = document.getElementById('nav');
  var themeToggle = document.getElementById('themeToggle');
  var contactForm = document.getElementById('contactForm');
  var testimonialTrack = document.getElementById('testimonialTrack');
  var prevBtn = document.getElementById('prevBtn');
  var nextBtn = document.getElementById('nextBtn');
  var dots = document.querySelectorAll('.testimonial-dot');
  var filterBtns = document.querySelectorAll('.filter-btn');
  var projectCards = document.querySelectorAll('.project-card');
  var animateElements = document.querySelectorAll(
    '.animate-fade-up, .animate-fade-down, .animate-fade-in, ' +
    '.animate-slide-left, .animate-slide-right, ' +
    '.animate-scale-in, .animate-blur-in'
  );
  var sectionReveals = document.querySelectorAll('.section-reveal');

  // ============================================
  // Mobile Navigation
  // ============================================
  function toggleNav() {
    hamburger.classList.toggle('active');
    nav.classList.toggle('active');
    document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
  }

  hamburger.addEventListener('click', toggleNav);

  nav.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      if (nav.classList.contains('active')) {
        toggleNav();
      }
    });
  });

  // ============================================
  // Dark / Light Mode Toggle
  // ============================================
  function getPreferredTheme() {
    var stored = localStorage.getItem('theme');
    if (stored) return stored;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }

  setTheme(getPreferredTheme());

  themeToggle.addEventListener('click', function () {
    var current = document.documentElement.getAttribute('data-theme');
    setTheme(current === 'dark' ? 'light' : 'dark');
  });

  // ============================================
  // Scroll Animations (Intersection Observer)
  // ============================================
  function setupScrollAnimations() {
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              var delay = entry.target.getAttribute('data-delay');
              if (delay) {
                setTimeout(function () {
                  entry.target.classList.add('animated');
                }, parseInt(delay, 10));
              } else {
                entry.target.classList.add('animated');
              }
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
      );

      animateElements.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      animateElements.forEach(function (el) {
        el.classList.add('animated');
      });
    }
  }

  setupScrollAnimations();

  // ============================================
  // Section Reveal Observer
  // ============================================
  function setupSectionReveal() {
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('revealed');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.05, rootMargin: '0px 0px -40px 0px' }
      );

      sectionReveals.forEach(function (el) {
        observer.observe(el);
      });
    }
  }

  setupSectionReveal();

  // ============================================
  // Active Nav Link on Scroll
  // ============================================
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.nav-link');

  function updateActiveNav() {
    var scrollPos = window.scrollY + 100;

    sections.forEach(function (section) {
      var top = section.offsetTop;
      var height = section.offsetHeight;
      var id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  // ============================================
  // Header Background on Scroll
  // ============================================
  function updateHeaderBg() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', updateHeaderBg, { passive: true });

  // ============================================
  // Counter Animation
  // ============================================
  function animateCounters() {
    var counters = document.querySelectorAll('[data-count]');
    counters.forEach(function (counter) {
      var target = parseInt(counter.getAttribute('data-count'), 10);
      var duration = 2000;
      var start = 0;
      var startTime = null;

      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        var progress = Math.min((timestamp - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = Math.floor(eased * target);
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          counter.textContent = target;
        }
      }

      requestAnimationFrame(step);
    });
  }

  if ('IntersectionObserver' in window) {
    var heroObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounters();
            heroObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    var heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
      heroObserver.observe(heroStats);
    }
  }

  // ============================================
  // Portfolio Filters
  // ============================================
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = this.getAttribute('data-filter');

      filterBtns.forEach(function (b) {
        b.classList.remove('active');
      });
      this.classList.add('active');

      projectCards.forEach(function (card) {
        var category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden');
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(function () {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // ============================================
  // Testimonials Carousel
  // ============================================
  var currentTestimonial = 0;
  var testimonialCards = document.querySelectorAll('.testimonial-card');
  var totalTestimonials = testimonialCards.length;
  var autoplayInterval;

  function showTestimonial(index) {
    testimonialCards.forEach(function (card) {
      card.classList.remove('active');
    });
    dots.forEach(function (dot) {
      dot.classList.remove('active');
    });

    testimonialCards[index].classList.add('active');
    dots[index].classList.add('active');
    currentTestimonial = index;
  }

  function nextTestimonial() {
    var next = (currentTestimonial + 1) % totalTestimonials;
    showTestimonial(next);
  }

  function prevTestimonial() {
    var prev = (currentTestimonial - 1 + totalTestimonials) % totalTestimonials;
    showTestimonial(prev);
  }

  nextBtn.addEventListener('click', function () {
    nextTestimonial();
    resetAutoplay();
  });

  prevBtn.addEventListener('click', function () {
    prevTestimonial();
    resetAutoplay();
  });

  dots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      var index = parseInt(this.getAttribute('data-index'), 10);
      showTestimonial(index);
      resetAutoplay();
    });
  });

  function startAutoplay() {
    autoplayInterval = setInterval(nextTestimonial, 5000);
  }

  function resetAutoplay() {
    clearInterval(autoplayInterval);
    startAutoplay();
  }

  startAutoplay();

  // ============================================
  // Contact Form Validation
  // ============================================
  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function showError(inputId, errorId, message) {
    var input = document.getElementById(inputId);
    var error = document.getElementById(errorId);
    input.classList.add('error');
    error.textContent = message;
  }

  function clearError(inputId, errorId) {
    var input = document.getElementById(inputId);
    var error = document.getElementById(errorId);
    input.classList.remove('error');
    error.textContent = '';
  }

  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    var name = document.getElementById('name');
    var email = document.getElementById('email');
    var message = document.getElementById('message');
    var isValid = true;

    clearError('name', 'nameError');
    clearError('email', 'emailError');
    clearError('message', 'messageError');

    if (!name.value.trim()) {
      showError('name', 'nameError', 'Please enter your name');
      isValid = false;
    }

    if (!email.value.trim()) {
      showError('email', 'emailError', 'Please enter your email');
      isValid = false;
    } else if (!validateEmail(email.value)) {
      showError('email', 'emailError', 'Please enter a valid email address');
      isValid = false;
    }

    if (!message.value.trim()) {
      showError('message', 'messageError', 'Please enter your message');
      isValid = false;
    }

    if (isValid) {
      var submitBtn = contactForm.querySelector('.btn-submit');
      submitBtn.classList.add('loading');

      setTimeout(function () {
        submitBtn.classList.remove('loading');
        contactForm.reset();
        document.getElementById('formSuccess').classList.add('show');

        setTimeout(function () {
          document.getElementById('formSuccess').classList.remove('show');
        }, 5000);
      }, 1500);
    }
  });

  ['name', 'email', 'message'].forEach(function (id) {
    var input = document.getElementById(id);
    input.addEventListener('input', function () {
      clearError(id, id + 'Error');
    });
  });

  // ============================================
  // Smooth scroll for anchor links
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;

      var targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        var headerHeight = header.offsetHeight;
        var targetPos = targetEl.offsetTop - headerHeight;
        window.scrollTo({
          top: targetPos,
          behavior: 'smooth',
        });
      }
    });
  });  // ============================================
  // Hero Parallax & Particle Net on Mouse Move
  // ============================================
  var heroSection = document.querySelector('.hero');
  var heroShapes = document.querySelectorAll('.hero-shape');
  var canvas = document.getElementById('heroCanvas');

  if (heroSection) {
    var mouse = { x: null, y: null, radius: 150 };

    if (canvas) {
      var ctx = canvas.getContext('2d');
      var particles = [];
      var maxParticles = 65;

      var initCanvas = function () {
        canvas.width = heroSection.offsetWidth;
        canvas.height = heroSection.offsetHeight;
      };
      initCanvas();
      window.addEventListener('resize', initCanvas);

      var Particle = function () {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 2.5; // Larger size (radius 2.5px to 5.5px)
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
      };

      Particle.prototype.update = function () {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

        if (mouse.x !== null && mouse.y !== null) {
          var dx = mouse.x - this.x;
          var dy = mouse.y - this.y;
          var distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < mouse.radius) {
            var force = (mouse.radius - distance) / mouse.radius;
            this.x -= (dx / distance) * force * 0.3;
            this.y -= (dy / distance) * force * 0.3;
          }
        }
      };

      Particle.prototype.draw = function () {
        var isLight = document.documentElement.getAttribute('data-theme') === 'light';
        ctx.fillStyle = isLight ? 'rgba(10, 88, 202, 0.85)' : 'rgba(255, 255, 255, 0.75)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      };

      for (var i = 0; i < maxParticles; i++) {
        particles.push(new Particle());
      }

      var animate = function () {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        var isLight = document.documentElement.getAttribute('data-theme') === 'light';
        var lineColor = isLight ? 'rgba(10, 88, 202, ' : 'rgba(59, 130, 246, ';

        for (var i = 0; i < particles.length; i++) {
          var p1 = particles[i];
          p1.update();
          p1.draw();

          for (var j = i + 1; j < particles.length; j++) {
            var p2 = particles[j];
            var dx = p1.x - p2.x;
            var dy = p1.y - p2.y;
            var dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 110) {
              var alpha = (110 - dist) / 110 * 0.32; // Stronger network line contrast
              ctx.strokeStyle = lineColor + alpha + ')';
              ctx.lineWidth = 1.0;
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          }

          if (mouse.x !== null && mouse.y !== null) {
            var dx = p1.x - mouse.x;
            var dy = p1.y - mouse.y;
            var dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < mouse.radius) {
              var alpha = (mouse.radius - dist) / mouse.radius * 0.55; // Stronger interactive mouse line contrast
              ctx.strokeStyle = lineColor + alpha + ')';
              ctx.lineWidth = 1.3;
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(mouse.x, mouse.y);
              ctx.stroke();
            }
          }
        }
        requestAnimationFrame(animate);
      };
      animate();
    }

    heroSection.addEventListener('mousemove', function (e) {
      var rect = heroSection.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width - 0.5;
      var y = (e.clientY - rect.top) / rect.height - 0.5;

      heroShapes.forEach(function (shape, index) {
        var speed = (index + 1) * 20;
        shape.style.transform = 'translate(' + (x * speed) + 'px, ' + (y * speed) + 'px)';
      });

      if (canvas) {
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
      }
    });

    heroSection.addEventListener('mouseleave', function () {
      heroShapes.forEach(function (shape) {
        shape.style.transform = '';
      });
      if (canvas) {
        mouse.x = null;
        mouse.y = null;
      }
    });
  }
})();
