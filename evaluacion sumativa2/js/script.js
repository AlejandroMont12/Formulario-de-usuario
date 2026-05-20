let aficiones = [];

const btnAgregar = document.getElementById("btn-agregar");
const inputAficion = document.getElementById("aficion");
const listaAficiones = document.getElementById("lista-aficiones");
const btnEnviar = document.getElementById("btn-enviar");

function mostrarError(idError, mensaje) {
    document.getElementById(idError).textContent = mensaje;
}

function limpiarError(idError) {
    document.getElementById(idError).textContent = "";
}

function esLetra(caracter) {
    let letras = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    return letras.indexOf(caracter) !== -1;
}

function esDigito(caracter) {
    let digitos = "0123456789";
    return digitos.indexOf(caracter) !== -1;
}

btnAgregar.addEventListener("click", function() {

    let texto = inputAficion.value.trim();
    if (texto === "") return;

    aficiones.push(texto);

    let li = document.createElement("li");
    li.textContent = texto;

    let btnEliminar = document.createElement("button");
    btnEliminar.textContent = "X";

    btnEliminar.addEventListener("click", function() {
        aficiones = aficiones.filter(function(a) {
            return a !== texto;
        });
        listaAficiones.removeChild(li);
    });

    li.appendChild(btnEliminar);
    listaAficiones.appendChild(li);
    inputAficion.value = "";
});

function validarUsuario() {
    let usuario = document.getElementById("usuario").value.trim();

    if (usuario === "") {
        mostrarError("error-usuario", "El nombre de usuario es obligatorio");
        return false;
    }
    if (usuario.length < 5 || usuario.length > 10) {
        mostrarError("error-usuario", "Debe tener entre 5 y 10 caracteres");
        return false;
    }
    if (!esLetra(usuario[0])) {
        mostrarError("error-usuario", "Debe comenzar con una letra");
        return false;
    }
    for (let i = 0; i < usuario.length; i++) {
        if (!esLetra(usuario[i]) && !esDigito(usuario[i])) {
            mostrarError("error-usuario", "No puede tener símbolos ni acentos");
            return false;
        }
    }
    let encontroDigito = false;
    for (let i = 0; i < usuario.length; i++) {
        if (esDigito(usuario[i])) encontroDigito = true;
        if (encontroDigito && esLetra(usuario[i])) {
            mostrarError("error-usuario", "Los números solo pueden ir al final");
            return false;
        }
    }

    limpiarError("error-usuario");
    return true;
}

function validarPassword() {
    let password = document.getElementById("password").value.trim();
    let usuario = document.getElementById("usuario").value.trim();

    if (password === "") {
        mostrarError("error-password", "La contraseña es obligatoria");
        return false;
    }
    if (password.length < 3 || password.length > 6) {
        mostrarError("error-password", "Debe tener entre 3 y 6 caracteres");
        return false;
    }
    let tieneLetra = false;
    for (let i = 0; i < password.length; i++) {
        if (esLetra(password[i])) tieneLetra = true;
    }
    if (!tieneLetra) {
        mostrarError("error-password", "Debe tener al menos una letra");
        return false;
    }
    let tieneDigito = false;
    for (let i = 0; i < password.length; i++) {
        if (esDigito(password[i])) tieneDigito = true;
    }
    if (!tieneDigito) {
        mostrarError("error-password", "Debe tener al menos un dígito");
        return false;
    }
    if (password.indexOf(usuario) !== -1) {
        mostrarError("error-password", "No puede contener el nombre de usuario");
        return false;
    }

    limpiarError("error-password");
    return true;
}

function validarConfirmar() {
    let password = document.getElementById("password").value.trim();
    let confirmar = document.getElementById("confirmar").value.trim();

    if (confirmar === "") {
        mostrarError("error-confirmar", "Debes confirmar la contraseña");
        return false;
    }
    if (confirmar !== password) {
        mostrarError("error-confirmar", "Las contraseñas no coinciden");
        return false;
    }

    limpiarError("error-confirmar");
    return true;
}

function validarDireccion() {
    let direccion = document.getElementById("direccion").value.trim();

    if (direccion === "") {
        mostrarError("error-direccion", "La dirección es obligatoria");
        return false;
    }

    limpiarError("error-direccion");
    return true;
}

function validarComuna() {
    let comuna = document.getElementById("comuna").value;

    if (comuna === "") {
        mostrarError("error-comuna", "Debes seleccionar una comuna");
        return false;
    }

    limpiarError("error-comuna");
    return true;
}

function validarTelefono() {
    let telefono = document.getElementById("telefono").value.trim();

    if (telefono === "") {
        mostrarError("error-telefono", "El teléfono es obligatorio");
        return false;
    }
    let numero = telefono;
    if (numero[0] === "+") {
        numero = numero.substring(1);
    }
    for (let i = 0; i < numero.length; i++) {
        if (!esDigito(numero[i])) {
            mostrarError("error-telefono", "El teléfono solo puede contener números");
            return false;
        }
    }
    if (numero.length < 8 || numero.length > 12) {
        mostrarError("error-telefono", "El teléfono debe tener entre 8 y 12 dígitos");
        return false;
    }

    limpiarError("error-telefono");
    return true;
}

function validarURL() {
    let url = document.getElementById("url").value.trim();

    if (url === "") {
        limpiarError("error-url");
        return true;
    }
    let tieneHttp = false;
    if (url.length >= 7 && url.substring(0, 7) === "http://") {
        tieneHttp = true;
    }
    if (url.length >= 8 && url.substring(0, 8) === "https://") {
        tieneHttp = true;
    }
    if (!tieneHttp) {
        mostrarError("error-url", "La URL debe comenzar con http:// o https://");
        return false;
    }
    let resto = url.substring(0, 8) === "https://" ? url.substring(8) : url.substring(7);
    if (resto.length === 0) {
        mostrarError("error-url", "La URL no es válida");
        return false;
    }

    limpiarError("error-url");
    return true;
}

function validarAficiones() {
    if (aficiones.length < 2) {
        mostrarError("error-aficiones", "Debes ingresar al menos 2 aficiones");
        return false;
    }

    limpiarError("error-aficiones");
    return true;
}

function validarFormulario() {
    let formularioValido = true;

    if (!validarUsuario())   formularioValido = false;
    if (!validarPassword())  formularioValido = false;
    if (!validarConfirmar()) formularioValido = false;
    if (!validarDireccion()) formularioValido = false;
    if (!validarComuna())    formularioValido = false;
    if (!validarTelefono())  formularioValido = false;
    if (!validarURL())       formularioValido = false;
    if (!validarAficiones()) formularioValido = false;

    if (formularioValido) {
        alert("¡Registro exitoso!");
    }
}

btnEnviar.addEventListener("click", function() {
    validarFormulario();
});