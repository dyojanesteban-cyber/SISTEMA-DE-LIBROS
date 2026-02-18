function login(){

let rol = document.getElementById("rol").value;

if(rol === "admin"){

window.location.href = "admin.html";

}else{

window.location.href = "usuario.html";

}

}

function salir(){

window.location.href = "index.html";

}

function login(){

let rol = document.getElementById("rol").value;

if(rol === "usuario"){

window.location.href = "usuario.html";

}

}

function login(){

let rol = document.getElementById("rol").value;

if(rol === "usuario"){

window.location.href = "usuario.html";

}

else if(rol === "administrador"){

window.location.href = "admin.html";

}

}

function login(){

    let rol = document.getElementById("rol").value;

    if(rol === "administrador"){

        window.location.href = "admin.html";

    }
    else if(rol === "usuario"){

        window.location.href = "usuario.html";

    }

}


function cerrarSesion(){

    window.location.href = "index.html";

}