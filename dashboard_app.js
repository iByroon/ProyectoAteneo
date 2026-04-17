let token = localStorage.getItem('token');

document.addEventListener('DOMContentLoaded', (e) => {
    if (!token) {
        window.location.href = 'index.html';
    }
});