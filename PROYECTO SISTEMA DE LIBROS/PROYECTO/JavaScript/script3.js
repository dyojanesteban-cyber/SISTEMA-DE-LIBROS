function mostrar(id) {
    document.querySelectorAll("section").forEach(sec => {
        sec.classList.remove("activo");
    });

    document.getElementById(id).classList.add("activo");

    if (id === "estado") {
        verificarVencimiento();
    }
}

function login() {
document.getElementById("login").style.display = "none";
document.getElementById("panel").style.display = "block";

    const usuario = document.getElementById("usuario").value;
    const rol = document.getElementById("rol").value;

    if (usuario === "") {
        alert("Ingrese el nombre de usuario");
        return;
    }

    document.getElementById("menu").style.display = "block";

    if (rol === "admin") {
        mostrar("admin");
    } else {
        mostrar("estado");
    }
}

function salir() {
    document.getElementById("login").style.display = "block";
    document.getElementById("panel").style.display = "none";
}

let estadoActual = 1;

function avanzarEstado() {
    if (estadoActual <= 5) {
        document.getElementById("p" + estadoActual).classList.add("activo");
        estadoActual++;
    }
}

function confirmarFecha() {
    const fecha = document.getElementById("fechaEntrega").value;

    if (fecha === "") {
        alert("Seleccione una fecha");
        return;
    }

    document.getElementById("mensajeFecha").textContent =
        "Fecha de entrega confirmada: " + fecha;

    registrarHistorial("Libro actual", fecha);
}

function subirComprobante() {
    const archivo = document.getElementById("comprobante").files[0];

    if (!archivo) {
        alert("Seleccione un archivo");
        return;
    }

    document.getElementById("mensajeComprobante").textContent =
        "Comprobante subido: " + archivo.name;
}

let historial = [];

function registrarHistorial(libro, fecha) {
    historial.push({ libro, fecha });
    mostrarHistorial();
}

function mostrarHistorial() {
    const lista = document.getElementById("historial");
    lista.innerHTML = "";

    historial.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item.libro + " - " + item.fecha;
        lista.appendChild(li);
    });
}

function verificarVencimiento() {
    const fechaLimite = new Date("2026-02-01");
    const hoy = new Date();

    if (hoy > fechaLimite) {
        alert("El préstamo está vencido");
    }
}