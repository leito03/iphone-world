// SESION
function guardarSesion(usuario) {
    localStorage.setItem("sesion", usuario);
}

function obtenerSesion() {
    return localStorage.getItem("sesion");
}

function logout() {
    localStorage.removeItem("sesion");
    window.location.href = "login.html";
}

function mostrarUsuario() {
    const usuario = obtenerSesion();
    if (usuario) {
        const saludo = document.getElementById("saludo");
        if (saludo) {
            saludo.innerText = "Hola, " + usuario;
        }
    }
}

// GENERAR NUMERO DE ORDEN
function generarOrden() {
    return Math.floor(1000 + Math.random() * 9000);
}

// GUARDAR REPARACION (ADMIN)
function guardarReparacion() {
    const nombre = document.getElementById("nombre").value;
    const estado = document.getElementById("estado").value;

    const orden = generarOrden();

    let reparaciones = JSON.parse(localStorage.getItem("reparaciones")) || {};

    reparaciones[orden] = {
        nombre,
        estado
    };

    localStorage.setItem("reparaciones", JSON.stringify(reparaciones));

    alert("Orden creada: #" + orden);
}

// BUSCAR POR ORDEN
function buscarReparacion() {
    const orden = document.getElementById("ordenCliente").value;
    const resultado = document.getElementById("resultado");

    const reparaciones = JSON.parse(localStorage.getItem("reparaciones")) || {};

    if (reparaciones[orden]) {
        resultado.innerHTML = `
            Cliente: ${reparaciones[orden].nombre}<br>
            Estado: ${reparaciones[orden].estado}<br><br>

            <a href="https://wa.me/5493426286319?text=Hola,%20consulto%20por%20mi%20orden%20%23${orden}" target="_blank">
                <button>Consultar por WhatsApp</button>
            </a>
        `;
    } else {
        resultado.innerText = "Orden no encontrada ❌";
    }
}