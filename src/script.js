const currentPage = window.location.pathname.split('/').pop() || 'index.html';
const navLinks = document.querySelectorAll('.nav-link');
const settingsTrigger = document.getElementById('settingsTrigger');
const settingsSubmenu = document.getElementById('settingsSubmenu');
const accountTrigger = document.getElementById('accountTrigger');
const accountSubmenu = document.getElementById('accountSubmenu');
const sidebarThemeToggle = document.getElementById('sidebarThemeToggle');
const settingsViewContent = document.getElementById('settingsViewContent');
const changePasswordBtn = document.getElementById('changePasswordBtn');
const urlParams = new URLSearchParams(window.location.search);

navLinks.forEach((link) => {
  const href = link.getAttribute('href');
  const isActive = href === currentPage || (currentPage === 'index.html' && href === 'index.html');
  link.classList.toggle('active', isActive);
});

const applyTheme = (theme) => {
  const isDark = theme === 'dark';
  document.body.classList.toggle('dark-mode', isDark);
  if (sidebarThemeToggle) {
    sidebarThemeToggle.checked = isDark;
  }
};

const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
applyTheme(savedTheme);

if (sidebarThemeToggle) {
  sidebarThemeToggle.addEventListener('change', () => {
    const nextTheme = sidebarThemeToggle.checked ? 'dark' : 'light';
    localStorage.setItem('portfolio-theme', nextTheme);
    applyTheme(nextTheme);
  });
}

const toggleSettingsMenu = (force) => {
  if (!settingsSubmenu || !settingsTrigger) return;
  const shouldOpen = typeof force === 'boolean' ? force : !settingsSubmenu.classList.contains('is-open');
  settingsSubmenu.classList.toggle('is-open', shouldOpen);
  settingsTrigger.setAttribute('aria-expanded', String(shouldOpen));
  if (!shouldOpen) {
    accountSubmenu?.classList.remove('is-open');
    accountTrigger?.setAttribute('aria-expanded', 'false');
  }
};

const toggleAccountMenu = (force) => {
  if (!accountSubmenu || !accountTrigger) return;
  const shouldOpen = typeof force === 'boolean' ? force : !accountSubmenu.classList.contains('is-open');
  accountSubmenu.classList.toggle('is-open', shouldOpen);
  accountTrigger.setAttribute('aria-expanded', String(shouldOpen));
};

settingsTrigger?.addEventListener('click', (event) => {
  event.stopPropagation();
  toggleSettingsMenu();
});

accountTrigger?.addEventListener('click', (event) => {
  event.stopPropagation();
  toggleAccountMenu();
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('.nav-group')) {
    toggleSettingsMenu(false);
    toggleAccountMenu(false);
  }
});

const renderProfileView = () => {
  if (!settingsViewContent) return;
  settingsViewContent.innerHTML = `
    <div class="profile-summary">
      <div>
        <p class="eyebrow">Profile Information</p>
        <h3>Juella Marizz Mabalay</h3>
        <p>Psychology student • wellness-focused professional</p>
      </div>
      <div class="profile-meta">
        <span>Member since 2026</span>
        <span>Verified account</span>
      </div>
    </div>
  `;
};

const renderPasswordView = () => {
  if (!settingsViewContent) return;
  const isAuthenticated = localStorage.getItem('portfolio-auth') === 'true';
  if (!isAuthenticated) {
    window.location.href = 'login.html?next=settings.html&view=password';
    return;
  }

  settingsViewContent.innerHTML = `
    <form class="auth-form" id="passwordForm">
      <label class="field">
        <span>Current Password</span>
        <input name="currentPassword" type="password" required />
      </label>
      <label class="field">
        <span>New Password</span>
        <input name="newPassword" type="password" required />
      </label>
      <label class="field">
        <span>Confirm Password</span>
        <input name="confirmPassword" type="password" required />
      </label>
      <div class="form-actions">
        <button class="button primary" type="submit">Save Password</button>
      </div>
      <p class="form-status" id="passwordStatus" aria-live="polite"></p>
    </form>
  `;

  const passwordForm = document.getElementById('passwordForm');
  const passwordStatus = document.getElementById('passwordStatus');
  passwordForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const currentPassword = passwordForm.currentPassword.value.trim();
    const newPassword = passwordForm.newPassword.value.trim();
    const confirmPassword = passwordForm.confirmPassword.value.trim();

    if (!currentPassword || !newPassword || !confirmPassword) {
      passwordStatus.textContent = 'Please complete all password fields.';
      return;
    }

    if (newPassword.length < 6) {
      passwordStatus.textContent = 'Password must be at least 6 characters.';
      return;
    }

    if (newPassword !== confirmPassword) {
      passwordStatus.textContent = 'New password and confirmation do not match.';
      return;
    }

    passwordStatus.textContent = 'Password updated successfully.';
    passwordForm.reset();
  });
};

document.querySelectorAll('[data-view]').forEach((button) => {
  button.addEventListener('click', () => {
    if (button.dataset.view === 'password') {
      renderPasswordView();
    } else {
      renderProfileView();
    }
  });
});

changePasswordBtn?.addEventListener('click', () => {
  window.location.href = 'login.html?next=settings.html&view=password';
});

if (currentPage === 'settings.html') {
  if (urlParams.get('auth') === 'success' || urlParams.get('view') === 'password') {
    renderPasswordView();
  } else {
    renderProfileView();
  }
}

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm && formStatus) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = 'Please fill in your name, email, and a message.';
      return;
    }

    if (!email.includes('@')) {
      formStatus.textContent = 'Please enter a valid email address.';
      return;
    }

    if (message.length < 10) {
      formStatus.textContent = 'Please share a little more detail so your message feels personal.';
      return;
    }

    formStatus.textContent = 'Opening your email app...';
    window.location.href = `mailto:juella.mabalay@example.com?subject=${encodeURIComponent('Hello from ' + name)}&body=${encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\nMessage:\n' + message)}`;
    contactForm.reset();
  });
}
