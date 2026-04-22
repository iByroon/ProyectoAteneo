let user_input = document.querySelector('#user_input');
let password_input = document.querySelector('#password_input');
let send_button = document.querySelector('#send_button');

send_button.addEventListener('click', (e) => {
    e.preventDefault();
    let values = {
        username: user_input.value,
        password: password_input.value
    }

    login(values);
});

async function login(values) {
    try {
        let request = await fetch('https://ateneoclase.onrender.com/api/gestion-fp/login', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(values)
        });

        let respuesta = await request.json();

        if (respuesta.token) {
            localStorage.setItem('token', respuesta.token);
            console.log('Login correcto');

            window.location.href = 'dashboard.html';
        }

        recibirDatos();

    } catch(error) {
        console.error('Error: ', error);
    }

}

async function recibirDatos() {
    try {
        let token = localStorage.getItem('token');
        let request = await fetch('https://ateneoclase.onrender.com/api/gestion-fp/socios/stats', {
            headers:{'Authorization': `Bearer ${token}`}
        });
        
        let respuesta = await request.json();
        console.log(respuesta);

    } catch(error) {
        console.error('Error: ', error);
    }
}