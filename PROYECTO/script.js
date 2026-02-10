function mostrar(id) {
    document.querySelectorAll("section").forEach(sec => {
        sec.classList.remove("activo");
    });
    document.getElementById(id).classList.add("activo");
}

function login() {
    const rol = document.getElementById("rol").value;

    document.getElementById("menu").style.display = "block";

    if (rol === "admin") {
        mostrar("admin");
    } else {
        mostrar("estado");
    }
}