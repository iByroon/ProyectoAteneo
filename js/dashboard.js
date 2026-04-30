let token = localStorage.getItem('token');
let logOutButton = document.querySelector('#logOutButton');
let modal = document.querySelector('#modal');
let modalGuardar = document.querySelector('#modal_guardar');

document.addEventListener('DOMContentLoaded', (e) => {
    if (!token) {
        window.location.href = 'login.html';
    }

    obtenerSocios();
});

async function obtenerSocioById(id) {
    let request = await fetch(`https://ateneoclase.onrender.com/api/gestion-fp/socios/${id}`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    return await request.json();
}

function abrirModal(modo, socio = {}) {
    let modalTitulo = document.querySelector('#modal_titulo');
    let modalGuardar = document.querySelector('#modal_guardar');

    // Rellenar campos
    document.querySelector('#modal_id').value = socio.id || '';
    document.querySelector('#modal_nombre').value = socio.nombre || '';
    document.querySelector('#modal_apellido1').value = socio.apellido1 || '';
    document.querySelector('#modal_apellido2').value = socio.apellido2 || '';
    document.querySelector('#modal_dni').value = socio.nif || '';
    document.querySelector('#modal_fecha_nacimiento').value = socio.fecha_nacimiento ? socio.fecha_nacimiento.split('T')[0] : '';
    document.querySelector('#modal_lugar_nacimiento').value = socio.lugar_nacimiento || '';
    document.querySelector('#modal_domicilio').value = socio.domicilio || '';
    document.querySelector('#modal_ciudad').value = socio.ciudad || '';
    document.querySelector('#modal_codigo_postal').value = socio.codigo_postal || '';
    document.querySelector('#modal_telefono').value = socio.telefono || '';
    document.querySelector('#modal_email').value = socio.email || '';

    // Configurar según modo
    let soloLectura = modo === 'ver';
    document.querySelectorAll('#modal_contenido input').forEach(input => {
        input.disabled = soloLectura;
    });

    if (modo === 'ver') {
        modalTitulo.textContent = 'Ver Socio';
        modalGuardar.style.display = 'none';
    } else if (modo === 'editar') {
        modalTitulo.textContent = 'Editar Socio';
        modalGuardar.style.display = 'block';
        document.querySelector('#modal_id').disabled = true;
        
    } else if (modo === 'crear') {
        modalTitulo.textContent = 'Nuevo Socio';
        modalGuardar.style.display = 'block';
    }

    modal.style.display = 'flex';
}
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

            readButton.addEventListener('click', async () => {
                let socioCompleto = await obtenerSocioById(socio.id);
                abrirModal('ver', socioCompleto);
            });

            updateButton.addEventListener('click', async () => {
                let socioCompleto = await obtenerSocioById(socio.id);
                abrirModal('editar', socioCompleto);
            });
        });

        document.querySelector('#modal_cerrar').addEventListener('click', () => {
            modal.style.display = 'none';
        });

    } catch(error) {
        console.log('Error: ' + error);
    }
}

    logOutButton.addEventListener('click', () => {
        localStorage.removeItem('token');
        window.location.href = 'login.html';
    });