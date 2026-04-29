let token = localStorage.getItem('token');

let logOutButton = document.querySelector('#logOutButton');

document.addEventListener('DOMContentLoaded', (e) => {
    if (!token) {
        window.location.href = 'login.html';
    }

    obtenerSocios();
});

async function obtenerSocios() {
    try {
        
        let request = await fetch("https://ateneoclase.onrender.com/api/gestion-fp/socios", {
            method: 'GET',
            headers: {'Authorization': `Bearer ${token}`}
        });

        let respuesta = await request.json();
        console.log(respuesta);

        let tbody = document.querySelector('#tabla_socios');

        respuesta.data.forEach(socio => {
            let fila = document.createElement('tr');

            let id = document.createElement('td');
            let nombreCompleto = document.createElement('td');
            let dni = document.createElement('td');
            let telefono = document.createElement('td');
            let email = document.createElement('td');
            let estado = document.createElement('td');
            let acciones = document.createElement('td');

            let readButton = document.createElement('button');
            let updateButton = document.createElement('button');
            let deleteButton = document.createElement('button');

            readButton.textContent = '👀';
            readButton.title = 'Ver Socio';

            updateButton.textContent = '✏️';
            updateButton.title = 'Editar Socio';

            deleteButton.textContent = '🗑️';
            deleteButton.title = 'Eliminar Socio';

            id.textContent = socio.id;
            nombreCompleto.textContent = `${socio.nombre} ${socio.apellido1} ${socio.apellido2}`;
            dni.textContent = socio.nif;
            telefono.textContent = socio.telefono;
            email.textContent = socio.email;
            estado.textContent = socio.estado;
            
            acciones.appendChild(readButton);
            acciones.appendChild(updateButton);
            acciones.appendChild(deleteButton);


            fila.appendChild(id);
            fila.appendChild(nombreCompleto);
            fila.appendChild(dni);
            fila.appendChild(telefono);
            fila.appendChild(email);
            fila.appendChild(estado);
            fila.appendChild(acciones);

            tbody.appendChild(fila);

            readButton.addEventListener('click', () => {
                document.querySelector('#modal_id').textContent = socio.id;
                document.querySelector('#modal_nombre').textContent = `${socio.nombre} ${socio.apellido1} ${socio.apellido2}`;
                document.querySelector('#modal_dni').textContent = socio.nif;
                document.querySelector('#modal_telefono').textContent = socio.telefono;
                document.querySelector('#modal_email').textContent = socio.email;
                document.querySelector('#modal_estado').textContent = socio.estado;

                document.querySelector('#modal').style.display = 'flex';
            });
        });

        document.querySelector('#modal_cerrar').addEventListener('click', () => {
        document.querySelector('#modal').style.display = 'none';
        });

    } catch(error) {
        console.log('Error: ' + error);
    }
}

    logOutButton.addEventListener('click', () => {
        localStorage.removeItem('token');
        window.location.href = 'login.html';
    });