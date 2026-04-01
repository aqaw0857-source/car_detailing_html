// ===== Tech-Metallic Website Main JavaScript =====

$(document).ready(function() {
  // ===== Smooth Scroll Navigation =====
  $('a[href^="#"]').on('click', function(e) {
    e.preventDefault();
    const target = $(this.getAttribute('href'));
    if(target.length) {
      $('html, body').stop().animate({
        scrollTop: target.offset().top - 80
      }, 1000);
    }
  });

  // ===== Active Navigation Link =====
  $(window).on('scroll', function() {
    const scrollPos = $(window).scrollTop();
    
    $('section').each(function() {
      const sectionTop = $(this).offset().top - 100;
      const sectionBottom = sectionTop + $(this).outerHeight();
      const sectionId = $(this).attr('id');
      
      if(scrollPos >= sectionTop && scrollPos < sectionBottom) {
        $('.nav-link').removeClass('active');
        $('a[href="#' + sectionId + '"]').addClass('active');
      }
    });
  });

  // ===== Form Validation =====
  const contactForm = $('#contactForm');
  if(contactForm.length) {
    contactForm.on('submit', function(e) {
      e.preventDefault();
      
      // Get form values
      const name = $('#name').val().trim();
      const email = $('#email').val().trim();
      const phone = $('#phone').val().trim();
      const subject = $('#subject').val().trim();
      const message = $('#message').val().trim();
      
      // Validation
      let isValid = true;
      let errors = [];
      
      if(!name) {
        errors.push('請輸入姓名');
        isValid = false;
      }
      
      if(!email || !isValidEmail(email)) {
        errors.push('請輸入有效的電子郵件');
        isValid = false;
      }
      
      if(!phone || !isValidPhone(phone)) {
        errors.push('請輸入有效的電話號碼');
        isValid = false;
      }
      
      if(!subject) {
        errors.push('請輸入主旨');
        isValid = false;
      }
      
      if(!message) {
        errors.push('請輸入訊息');
        isValid = false;
      }
      
      // Show errors or success
      if(!isValid) {
        showAlert('error', '表單驗證失敗', errors.join('<br>'));
      } else {
        // Simulate form submission
        showAlert('success', '提交成功！', '感謝您的聯絡，我們會盡快回覆您。');
        contactForm[0].reset();
        
        // Log form data (in real scenario, send to server)
        console.log({
          name: name,
          email: email,
          phone: phone,
          subject: subject,
          message: message,
          timestamp: new Date()
        });
      }
    });
  }

  // ===== Scroll Animation =====
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if(entry.isIntersecting) {
        $(entry.target).addClass('animate-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  $('.card, .timeline-item, .service-card').each(function() {
    observer.observe(this);
  });

  // ===== Mobile Menu Toggle =====
  $('.navbar-toggler').on('click', function() {
    $(this).toggleClass('active');
  });

  // Close mobile menu when link is clicked
  $('.nav-link').on('click', function() {
    $('.navbar-toggler').removeClass('active');
    $('.navbar-collapse').collapse('hide');
  });

  // ===== Scroll to Top Button =====
  const scrollTopBtn = $('#scrollTopBtn');
  
  $(window).on('scroll', function() {
    if($(this).scrollTop() > 300) {
      scrollTopBtn.fadeIn();
    } else {
      scrollTopBtn.fadeOut();
    }
  });

  if(scrollTopBtn.length) {
    scrollTopBtn.on('click', function() {
      $('html, body').animate({scrollTop: 0}, 800);
    });
  }

  // ===== Add CSS Animation Class =====
  const style = document.createElement('style');
  style.textContent = `
    .animate-in {
      animation: fadeInUp 0.6s ease-out forwards;
    }
    
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `;
  document.head.appendChild(style);
});

// ===== Utility Functions =====

/**
 * Validate email format
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate phone number (Taiwan format)
 */
function isValidPhone(phone) {
  const phoneRegex = /^(\+886|0)[0-9]{9,10}$/;
  return phoneRegex.test(phone.replace(/\s|-/g, ''));
}

/**
 * Show alert message
 */
function showAlert(type, title, message) {
  const alertClass = type === 'success' ? 'alert-success' : 'alert-danger';
  const alertHTML = `
    <div class="alert ${alertClass} alert-dismissible fade show" role="alert">
      <strong>${title}</strong><br>${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
  `;
  
  const alertContainer = $('#alertContainer');
  if(alertContainer.length) {
    alertContainer.html(alertHTML);
    alertContainer.scrollIntoView({behavior: 'smooth'});
  } else {
    alert(`${title}\n${message}`);
  }
}

/**
 * Format phone number
 */
function formatPhoneNumber(phone) {
  const cleaned = phone.replace(/\D/g, '');
  if(cleaned.length === 10) {
    return cleaned.replace(/(\d{4})(\d{3})(\d{3})/, '$1-$2-$3');
  }
  return phone;
}
