const loginForm = document.getElementById('loginForm');
const errorMessage = document.getElementById('errorMessage');

loginForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username === '' || password === '') {
        errorMessage.textContent = 'Please fill in all fields.';
        return;
    }

    if (username === 'Tayyab' && password === '1357') {
        alert('Login successful!');
        window.location.href = 'home.html'; 
    } else {
        errorMessage.textContent = 'Invalid username or password.';
    }
});