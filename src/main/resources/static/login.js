
const loginForm = document.getElementById('loginForm');
let expanded = false;


// Optional: Add your fetch login logic here
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const role = document.getElementById('role').value;

    // Example hardcoded login
    if(username === 'Anandhu' && password === '903700' && role === 'ADMIN') {
        window.location.href = 'admin.html'; // admin page
    } else if(username === 'user' && password === 'user123' && role === 'USER') {
        window.location.href = 'user.html'; // normal user page
    } else {
        document.getElementById('errorMsg').style.display = 'block';
    }
});
