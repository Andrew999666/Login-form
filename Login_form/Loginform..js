function togglePassword() {
  const pwd = document.getElementById('password');
  pwd.type = pwd.type === 'password' ? 'text' : 'password';
}

document.getElementById('signup-form').addEventListener('submit', function (e) {
  e.preventDefault();
  const pwd = document.getElementById('password').value;
  const rep = document.getElementById('password-repeat').value;
  if (pwd !== rep) {
    alert("Паролі не співпадають.");
    return false;
  }
  alert("Реєстрація успішна!");
});
