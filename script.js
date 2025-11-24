const form = document.getElementById('registerForm');
const inputs = form.querySelectorAll('input');
const errorSummary = document.getElementById('error-summary');
const formContainer = document.getElementById('form-container');
const welcomeScreen = document.getElementById('welcome-screen');
const welcomeText = document.getElementById('welcomeText');

// Shake animation
function shake(input) {
  input.classList.add('shake');
  setTimeout(() => input.classList.remove('shake'), 300);
}

// Show error
function showError(input, message) {
  const group = input.parentElement;
  group.classList.add('error');
  group.classList.remove('success');
  const small = group.querySelector('small');
  small.textContent = message;
  shake(input);
}

// Show success
function showSuccess(input) {
  const group = input.parentElement;
  group.classList.remove('error');
  group.classList.add('success');
  const small = group.querySelector('small');
  small.textContent = '';
}

// Validate email format
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// Validate individual field
function validateInput(input) {
  const value = input.value.trim();

  if (input.id === 'name') {
    if (value.length === 0) showError(input, 'Name is required');
    else if (value.length < 3) showError(input, 'At least 3 characters');
    else showSuccess(input);
  } 
  else if (input.id === 'email') {
    if (value.length === 0) showError(input, 'Email is required');
    else if (!validateEmail(value)) showError(input, 'Invalid email format');
    else showSuccess(input);
  } 
  else if (input.id === 'password') {
    if (value.length === 0) showError(input, 'Password is required');
    else if (value.length < 8) showError(input, 'At least 8 characters');
    else showSuccess(input);
  } 
  else if (input.id === 'confirm') {
    const pass = document.getElementById('password').value.trim();
    if (value.length === 0) showError(input, 'Please confirm password');
    else if (value !== pass) showError(input, 'Passwords do not match');
    else showSuccess(input);
  }

  updateErrorSummary();
}

// Update error count
function updateErrorSummary() {
  const errors = document.querySelectorAll('.input-group.error').length;
  if (errors > 0) {
    errorSummary.textContent = `⚠️ ${errors} field(s) have errors. Please correct them.`;
  } else {
    errorSummary.textContent = '';
  }
}

// Real-time validation
inputs.forEach(input => {
  input.addEventListener('input', () => validateInput(input));
  input.addEventListener('blur', () => validateInput(input));
});

// Submit handling
form.addEventListener('submit', e => {
  e.preventDefault();
  inputs.forEach(validateInput);

  const hasError = document.querySelectorAll('.input-group.error').length > 0;

  if (!hasError) {
    // Hide form
    formContainer.classList.add('hidden');
    // Show welcome screen
    welcomeScreen.classList.remove('hidden');
    welcomeText.textContent = 'WELCOME TO CSI HIT SB';
  }
});
