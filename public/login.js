document.getElementById('login-form').onsubmit = async (e) => {
  e.preventDefault();

  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  const errorEl = document.getElementById('error');

  errorEl.textContent = '';

  const res = await fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });

  if (res.ok) {
    // ✅ LOGIN SUCCESS → GO STRAIGHT TO SHOP
    window.location.href = 'shop.html';
  } else {
    errorEl.textContent = 'Invalid username or password';
  }
};