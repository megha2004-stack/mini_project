// script.js

// Check if user is logged in
function checkLogin() {
    const loggedIn = localStorage.getItem('loggedIn');
    if (!loggedIn) {
        window.location.href = 'login.html'; // Redirect to login if not logged in
    }
}

// Handle login
document.getElementById('loginForm')?.addEventListener('submit', function(event) {
    event.preventDefault();
    const userType = document.getElementById('userType').value;
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Here you would typically check against a database
    if (username && password) {
        localStorage.setItem('loggedIn', true); // Simulate login
        localStorage.setItem('userType', userType); // Store user type
        window.location.href = 'index.html'; // Redirect to topic search
    } else {
        alert('Please enter valid credentials');
    }
});

// Handle registration
document.getElementById('registrationForm')?.addEventListener('submit', function(event) {
    event.preventDefault();
    const userType = document.getElementById('userType').value;
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Here you would typically save the user to a database
    if (username && password) {
        alert('Registration successful! You can now log in.');
        window.location.href = 'login.html'; // Redirect to login
    } else {
        alert('Please fill in all fields');
    }
});

// Call checkLogin on topic search page
if (window.location.pathname.endsWith('index.html')) {
    checkLogin();
}