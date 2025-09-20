// JavaScript for Side-by-Side Net Banking Application

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', function () {
  initializeApplication();
});

// Main initialization function
function initializeApplication() {
  setupFormValidation();
  setupFormSubmissions();
  setupAccessibilityFeatures();
  setupPasswordVisibility();
  logPageLoad();
}

// Form Validation Setup
function setupFormValidation() {
  const forms = document.querySelectorAll('form[novalidate]');

  forms.forEach((form) => {
    const inputs = form.querySelectorAll('.form-control');

    inputs.forEach((input) => {
      // Real-time validation
      input.addEventListener('input', function () {
        validateField(this);
      });

      // On blur validation
      input.addEventListener('blur', function () {
        validateField(this);
      });
    });
  });
}

function validateField(field) {
  const isValid = field.checkValidity();
  const feedbackElement = field.parentNode.nextElementSibling;

  // Reset
  field.classList.remove('is-valid', 'is-invalid');

  if (field.value.trim() === '') {
    return true; // don’t show anything if empty
  }

  if (isValid) {
    field.classList.add('is-valid');
    if (feedbackElement && feedbackElement.classList.contains('invalid-feedback')) {
      feedbackElement.style.display = 'none';
    }
  } else {
    field.classList.add('is-invalid');
    if (feedbackElement && feedbackElement.classList.contains('invalid-feedback')) {
      feedbackElement.style.display = 'block';
    }
  }

  return isValid;
}

function validateForm(form) {
  const inputs = form.querySelectorAll('.form-control[required]');
  let isValid = true;

  inputs.forEach((input) => {
    if (!validateField(input)) {
      isValid = false;
    }
  });

  return isValid;
}

// Form Submission Handlers
function setupFormSubmissions() {
  const userForm = document.getElementById('userLoginForm');
  const adminForm = document.getElementById('adminLoginForm');

  userForm.addEventListener('submit', function (e) {
    e.preventDefault();
    handleUserLogin();
  });

  adminForm.addEventListener('submit', function (e) {
    e.preventDefault();
    handleAdminLogin();
  });

  // Forgot password links
  document.querySelectorAll('.forgot-link').forEach((link) => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      handleForgotPassword(this);
    });
  });
}

function handleUserLogin() {
  const form = document.getElementById('userLoginForm');
  const email = document.getElementById('userEmail');
  const password = document.getElementById('userPassword');
  const rememberMe = document.getElementById('rememberUser').checked;
  const submitBtn = form.querySelector('button[type="submit"]');

  if (!validateForm(form)) {
    showAlert('Please fill in all required fields correctly.', 'danger');
    return;
  }

  setLoadingState(submitBtn, true);
  logSecurityEvent('user_login_attempt', { email: email.value, rememberMe });

  setTimeout(() => {
    setLoadingState(submitBtn, false);
    showAlert(`Welcome back! Login successful for ${email.value}`, 'success');

    console.log('User Login Successful:', {
      email: email.value,
      rememberMe,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
    });

    setTimeout(() => {
      form.reset();
      clearFormValidation(form);
    }, 3000);
  }, 1500);
}

function handleAdminLogin() {
  const form = document.getElementById('adminLoginForm');
  const adminId = document.getElementById('adminId');
  const password = document.getElementById('adminPassword');
  const rememberMe = document.getElementById('rememberAdmin').checked;
  const submitBtn = form.querySelector('button[type="submit"]');

  if (!validateForm(form)) {
    showAlert('Please fill in all required fields correctly.', 'danger');
    return;
  }

  setLoadingState(submitBtn, true);
  logSecurityEvent('admin_login_attempt', { adminId: adminId.value, rememberMe });

  setTimeout(() => {
    setLoadingState(submitBtn, false);
    showAlert(`Admin access granted for ${adminId.value}`, 'success');

    console.log('Admin Login Successful:', {
      adminId: adminId.value,
      rememberMe,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
    });

    setTimeout(() => {
      form.reset();
      clearFormValidation(form);
    }, 3000);
  }, 1500);
}

function handleForgotPassword(link) {
  const isAdminLink = link.textContent.includes('Admin');
  const message = isAdminLink
    ? 'Admin password reset instructions have been sent to the system administrator.'
    : 'Password reset link has been sent to your registered email address.';

  showAlert(message, 'info');
  logSecurityEvent('password_reset_request', {
    type: isAdminLink ? 'admin' : 'user',
    timestamp: new Date().toISOString(),
  });
}

// Utility Functions
function setLoadingState(button, loading) {
  if (loading) {
    button.classList.add('loading');
    button.disabled = true;
    button.setAttribute('aria-busy', 'true');
    button.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Processing...';
  } else {
    button.classList.remove('loading');
    button.disabled = false;
    button.removeAttribute('aria-busy');
    button.innerHTML = button.classList.contains('btn-user')
      ? '<i class="fas fa-sign-in-alt me-2"></i>Login as User'
      : '<i class="fas fa-user-cog me-2"></i>Login as Admin';
  }
}

function clearFormValidation(form) {
  const inputs = form.querySelectorAll('.form-control');
  inputs.forEach((input) => input.classList.remove('is-valid', 'is-invalid'));

  const feedbacks = form.querySelectorAll('.invalid-feedback');
  feedbacks.forEach((fb) => (fb.style.display = 'none'));
}

// Alert System
function showAlert(message, type = 'info', duration = 5000) {
  const alertContainer = document.getElementById('alertContainer');
  alertContainer.innerHTML = '';

  const alert = document.createElement('div');
  alert.className = `alert alert-${type} alert-dismissible fade show alert-slide-in`;
  alert.setAttribute('role', 'alert');
  alert.innerHTML = `
    ${message}
    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
  `;

  alertContainer.appendChild(alert);

  // Auto-dismiss
  setTimeout(() => {
    if (alert) {
      alert.classList.remove('show');
      alert.classList.add('fade');
      setTimeout(() => alert.remove(), 300);
    }
  }, duration);
}

// Accessibility Features
function setupAccessibilityFeatures() {
  document.querySelectorAll('input, button, a').forEach((el) => {
    el.addEventListener('focus', () => el.classList.add('focus-outline'));
    el.addEventListener('blur', () => el.classList.remove('focus-outline'));
  });
}

// Password Visibility Toggle
function setupPasswordVisibility() {
  document.querySelectorAll('input[type="password"]').forEach((input) => {
    const wrapper = input.parentElement;
    const toggle = document.createElement('span');
    toggle.className = 'password-toggle';
    toggle.innerHTML = '<i class="fas fa-eye"></i>';
    toggle.style.cursor = 'pointer';
    toggle.style.position = 'absolute';
    toggle.style.right = '10px';
    toggle.style.top = '50%';
    toggle.style.transform = 'translateY(-50%)';
    toggle.style.color = '#aaa';

    wrapper.style.position = 'relative';
    wrapper.appendChild(toggle);

    toggle.addEventListener('click', () => {
      if (input.type === 'password') {
        input.type = 'text';
        toggle.innerHTML = '<i class="fas fa-eye-slash"></i>';
      } else {
        input.type = 'password';
        toggle.innerHTML = '<i class="fas fa-eye"></i>';
      }
    });
  });
}

// Logging Functions
function logPageLoad() {
  console.log('Page Loaded:', {
    timestamp: new Date().toISOString(),
    userAgent: navigator.userAgent,
  });
}

function logSecurityEvent(eventType, details) {
  console.log('Security Event:', {
    type: eventType,
    details,
    timestamp: new Date().toISOString(),
  });
}
