// Elementos del formulario que utilizaremos varias veces.
const formulario = document.getElementById("formularioRegistro");
const tipoDocumento = document.getElementById("tipoDocumento");
const tipoSoporte = document.getElementById("tipoSoporte");
const cajaErrores = document.getElementById("errores");
const mensajeResultado = document.getElementById("mensajeResultado");

// Actualiza el nombre del número de soporte al cambiar entre DNI y NIE.
function actualizarTipoSoporte() {
    if (tipoDocumento.value === "DNI") {
        tipoSoporte.textContent = "IDESP";
    } else {
        tipoSoporte.textContent = "IXESP";
    }
}

tipoDocumento.addEventListener("change", actualizarTipoSoporte);

// Comprueba que el campo Nombre no se haya dejado vacío.
function validarNombre() {
    const nombre = document.getElementById("nombre").value.trim();

    if (nombre === "") {
        return "Debe rellenar el campo «Nombre».";
    }

    return "";
}

// El primer apellido es obligatorio; el segundo apellido no lo es.
function validarPrimerApellido() {
    const apellido = document.getElementById("primerApellido").value.trim();

    if (apellido === "") {
        return "Debe rellenar el campo «Primer apellido».";
    }

    return "";
}

// Comprueba el formato de la fecha, que exista en el calendario
// y que el usuario tenga al menos 18 años.
function validarFechaNacimiento() {
    const fecha = document.getElementById("fechaNacimiento").value.trim();
    const formatoFecha = /^\d{2}\/\d{2}\/\d{4}$/;

    if (fecha === "") {
        return "Debe rellenar el campo «Fecha de nacimiento».";
    }

    if (!formatoFecha.test(fecha)) {
        return "El formato de la fecha de nacimiento debe ser dd/mm/aaaa.";
    }

    // Separamos el día, el mes y el año escritos en el campo.
    const partesFecha = fecha.split("/");
    const dia = Number(partesFecha[0]);
    const mes = Number(partesFecha[1]);
    const anio = Number(partesFecha[2]);
    const fechaNacimiento = new Date(anio, mes - 1, dia);

    // Comprobamos que la fecha exista realmente en el calendario.
    if (
        fechaNacimiento.getFullYear() !== anio ||
        fechaNacimiento.getMonth() !== mes - 1 ||
        fechaNacimiento.getDate() !== dia
    ) {
        return "La fecha de nacimiento introducida no existe.";
    }

    // Calculamos la edad usando la fecha actual.
    const hoy = new Date();
    let edad = hoy.getFullYear() - anio;

    if (hoy.getMonth() < mes - 1 || (hoy.getMonth() === mes - 1 && hoy.getDate() < dia)) {
        edad = edad - 1;
    }

    if (edad < 18) {
        return "Debe ser mayor de edad (tener al menos 18 años).";
    }

    return "";
}

// Comprueba el formato del DNI o NIE y que su letra de control sea correcta.
function validarDocumento() {
    const documento = document.getElementById("documento").value.trim().toUpperCase();
    const letrasValidas = "TRWAGMYFPDXBNJZSQVHLCKE";

    if (documento === "") {
        return "Debe rellenar el campo «N.º de documento».";
    }

    if (tipoDocumento.value === "DNI") {
        const formatoDni = /^\d{8}[A-Z]$/;

        if (!formatoDni.test(documento)) {
            return "El DNI debe tener 8 números y una letra al final.";
        }

        const numeroDni = Number(documento.substring(0, 8));
        const letraCorrecta = letrasValidas.charAt(numeroDni % 23);

        if (documento.charAt(8) !== letraCorrecta) {
            return "La letra del DNI no es correcta.";
        }
    } else {
        const formatoNie = /^[XYZ]\d{7}[A-Z]$/;

        if (!formatoNie.test(documento)) {
            return "El NIE debe empezar por X, Y o Z, seguido de 7 números y una letra final.";
        }

        // Para comprobar la letra, cambiamos X, Y o Z por 0, 1 o 2.
        let primeraLetra = documento.charAt(0);

        if (primeraLetra === "X") {
            primeraLetra = "0";
        } else if (primeraLetra === "Y") {
            primeraLetra = "1";
        } else {
            primeraLetra = "2";
        }

        const numeroNie = Number(primeraLetra + documento.substring(1, 8));
        const letraCorrecta = letrasValidas.charAt(numeroNie % 23);

        if (documento.charAt(8) !== letraCorrecta) {
            return "La letra del NIE no es correcta.";
        }
    }

    return "";
}

// El número de soporte es necesario para verificar la identidad del usuario.
function validarNumeroSoporte() {
    const numero = document.getElementById("numeroSoporte").value.trim();

    if (numero === "") {
        return "El campo «Número de soporte/IDESP/IXESP» es obligatorio.";
    }

    return "";
}

// La contraseña debe superar los 12 caracteres e incluir un número y un símbolo.
function validarContrasena() {
    const contrasena = document.getElementById("contrasena").value;

    if (contrasena === "") {
        return "Debe rellenar el campo «Contraseña».";
    }

    if (contrasena.length <= 12) {
        return "La contraseña debe tener más de 12 caracteres.";
    }

    if (!/[0-9]/.test(contrasena)) {
        return "La contraseña debe contener al menos un número.";
    }

    if (!/[!@#%^&*]/.test(contrasena)) {
        return "La contraseña debe contener al menos uno de estos símbolos: ! @ # % ^ & *.";
    }

    return "";
}

// Comprueba que la contraseña se haya repetido y coincida con la primera.
function validarRepetirContrasena() {
    const contrasena = document.getElementById("contrasena").value;
    const repetirContrasena = document.getElementById("repetirContrasena").value;

    if (repetirContrasena === "") {
        return "Debe rellenar el campo «Repita contraseña».";
    }

    if (contrasena !== repetirContrasena) {
        return "Los campos «Contraseña» y «Repita contraseña» deben coincidir.";
    }

    return "";
}

// Comprueba que el correo esté escrito y tenga un formato básico válido.
function validarCorreo() {
    const correo = document.getElementById("correo").value.trim();
    const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (correo === "") {
        return "Debe rellenar el campo «Correo electrónico».";
    }

    if (!formatoCorreo.test(correo)) {
        return "La dirección de correo electrónico no tiene un formato correcto.";
    }

    return "";
}

// Comprueba que el correo se haya repetido y que ambos valores coincidan.
function validarRepetirCorreo() {
    const correo = document.getElementById("correo").value.trim();
    const repetirCorreo = document.getElementById("repetirCorreo").value.trim();

    if (repetirCorreo === "") {
        return "Debe rellenar el campo «Repita correo electrónico».";
    }

    if (correo !== repetirCorreo) {
        return "Los correos electrónicos no coinciden.";
    }

    return "";
}

// Comprueba que el teléfono tenga el formato esperado para un móvil.
function validarTelefono() {
    const telefono = document.getElementById("telefono").value.trim();
    const formatoTelefono = /^[6789+]\d{8,}$/;

    if (telefono === "") {
        return "Debe rellenar el campo «Teléfono móvil».";
    }

    if (!formatoTelefono.test(telefono)) {
        return "El teléfono debe tener al menos 9 dígitos y empezar por 6, 7, 8, 9 o +.";
    }

    return "";
}

// La primera casilla confirma que los datos proporcionados son ciertos.
function validarDeclaracion() {
    const declaracion = document.getElementById("declaracion").checked;

    if (!declaracion) {
        return "Debe marcar la declaración sobre la veracidad de los datos.";
    }

    return "";
}

// La segunda casilla registra el consentimiento para tratar los datos.
function validarConsentimiento() {
    const consentimiento = document.getElementById("consentimiento").checked;

    if (!consentimiento) {
        return "Debe dar su consentimiento al tratamiento de sus datos personales.";
    }

    return "";
}

// Al enviar, se validan todos los campos sin recargar la página.
formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    mensajeResultado.textContent = "";

    // Cada función devuelve un mensaje si encuentra un problema.
    // Los mensajes se reúnen para mostrarlos juntos al usuario.
    const errores = [];

    const errorNombre = validarNombre();
    if (errorNombre !== "") {
        errores.push(errorNombre);
    }

    const errorPrimerApellido = validarPrimerApellido();
    if (errorPrimerApellido !== "") {
        errores.push(errorPrimerApellido);
    }

    const errorFechaNacimiento = validarFechaNacimiento();
    if (errorFechaNacimiento !== "") {
        errores.push(errorFechaNacimiento);
    }

    const errorDocumento = validarDocumento();
    if (errorDocumento !== "") {
        errores.push(errorDocumento);
    }

    const errorNumeroSoporte = validarNumeroSoporte();
    if (errorNumeroSoporte !== "") {
        errores.push(errorNumeroSoporte);
    }

    const errorContrasena = validarContrasena();
    if (errorContrasena !== "") {
        errores.push(errorContrasena);
    }

    const errorRepetirContrasena = validarRepetirContrasena();
    if (errorRepetirContrasena !== "") {
        errores.push(errorRepetirContrasena);
    }

    const errorCorreo = validarCorreo();
    if (errorCorreo !== "") {
        errores.push(errorCorreo);
    }

    const errorRepetirCorreo = validarRepetirCorreo();
    if (errorRepetirCorreo !== "") {
        errores.push(errorRepetirCorreo);
    }

    const errorTelefono = validarTelefono();
    if (errorTelefono !== "") {
        errores.push(errorTelefono);
    }

    const errorDeclaracion = validarDeclaracion();
    if (errorDeclaracion !== "") {
        errores.push(errorDeclaracion);
    }

    const errorConsentimiento = validarConsentimiento();
    if (errorConsentimiento !== "") {
        errores.push(errorConsentimiento);
    }

    if (errores.length > 0) {
        let listaErrores = "<h2>Errores encontrados:</h2><ul>";

        // Se crea una lista HTML con todos los errores encontrados.
        for (let i = 0; i < errores.length; i++) {
            listaErrores = listaErrores + "<li>" + errores[i] + "</li>";
        }

        listaErrores = listaErrores + "</ul>";
        cajaErrores.innerHTML = listaErrores;
        cajaErrores.style.display = "block";
        return;
    }

    // Si no hay errores, se solicita confirmar antes de completar el envío.
    cajaErrores.style.display = "none";

    const confirmar = window.confirm("¿Está seguro de que desea enviar el formulario?");

    if (confirmar) {
        // Muestra el resultado, limpia los campos y vuelve a mostrar IDESP.
        mensajeResultado.textContent = "Formulario enviado correctamente.";
        formulario.reset();
        actualizarTipoSoporte();
    }
});
