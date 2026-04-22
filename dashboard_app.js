let token = localStorage.getItem('token');

document.addEventListener('DOMContentLoaded', (e) => {
    if (!token) {
        window.location.href = 'index.html';
    }
});

async function obtenerSocios() {
    try {
        
        let token = localStorage.getItem('token');
        let request = await fetch("https://ateneoclase.onrender.com/api/gestion-fp/socios", {
            method: 'GET',
            headers: {'Authorization': `Bearer ${token}`}
        });

        let respuesta = await request.json();
        console.log(respuesta);

    } catch(error) {
        console.log('Error: ' + error);
    }
}