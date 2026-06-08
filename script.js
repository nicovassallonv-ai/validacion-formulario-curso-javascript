const submitFunction = (event) => {
    if (!validarFormulario()){
        event.preventDefault();
    } else{
        event.preventDefault();

        alert(
            'Los datos enviados fueron: \n' +
            'Nombre: '  + document.getElementById('nombre').value + '\n'+
            'Apellido: '  + document.getElementById('apellido').value + '\n'+
            'Documento: '  + document.getElementById('documento').value + '\n'+
            'Email: '  + document.getElementById('email').value + '\n'+
            'Edad: '  + document.getElementById('edad').value + '\n'+
            'Actividad: '  + document.getElementById('actividad').value + '\n'+
            'Nivel de estudio: '  + document.getElementById('nivelEstudio').value
        )
    }
}

document.getElementById('formulario').addEventListener('submit', submitFunction)
//De la 7 a la 23 es para validar los campos de texto.
function validarFormulario(){
    const camposTexto = document.querySelectorAll('input[type="text"]'); // todo lo que coincida con lo que esta adentro del selector all lo va a tomar como un campo de texto, eso lo va a validad como tal.
    let validacionCorrecta = true; // A este campo se le puso let y no const porque mas abajo lo voy a estar modificando por falso en la linea 15. Si no se modifica poner const.

    camposTexto.forEach(campo => {
        let errorCampo = document.getElementById('error' + campo.id.charAt(0).toUpperCase() + campo.id.slice(1)) // Toma la palabra error + id con la primera letra mayuscula.
        if(campo.value.length == ''){
            mostrarError(errorCampo, '¡Este campo es requerido!')
            validacionCorrecta = false
        }else if(campo.value.length > 0 && campo.value.length < 3){
            mostrarError(errorCampo, '¡Este campo debe tener minimo 3 caracteres!')
            validacionCorrecta = false
        }else{
            ocultarError(errorCampo)
        }
    })
    
    // De la 25 a la 33 Valido es campo de email.
    const email = document.getElementById('email');
    let errorEmail = document.getElementById('errorEmail')
    
    if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)){ // Este REGEX lo copio y lo pego, es una expresión regular para validar el formato del mail.
        ocultarError(errorEmail)
    }else{
        mostrarError(errorEmail, '¡Ingrese un correo electronico válido!')
        validacionCorrecta = false
    }

    // Validacion de edad
    const edad = document.getElementById('edad');
    const errorEdad = document.getElementById('errorEdad')

    if (edad.value < 18) {
        mostrarError(errorEdad, '¡Debes ser mayor de 18 años para registrarte!')
        validacionCorrecta = false
    } else {
        ocultarError(errorEdad)
    }

    // Validación de la actividad

    const actividad = document.getElementById('actividad');
    const errorActividad = document.getElementById('errorActividad')

    if(actividad.value ==''){
        mostrarError(errorActividad, 'Por favor, seleccione una actividad')
        validacionCorrecta = false
    } else {
        ocultarError(errorActividad)
    }

    // Validación de nivel de estudio
    
    const nivelEstudio = document.getElementById('nivelEstudio'); // Ojo con las mayusculas, si en html lo puse todo en minuscula no va a funcionar.
    const errorNivelEstudio = document.getElementById('errorNivelEstudio')

    if(nivelEstudio.value ==''){
        mostrarError(errorNivelEstudio, 'Por favor, seleccione un nivel de estudio')
        validacionCorrecta = false
    } else {
        ocultarError(errorNivelEstudio)
    }

    // Validar los check box de los terminos y condiciones
    
    const aceptoTerminos = document.getElementById('aceptoTerminos'); // Ojo con las mayusculas, si en html lo puse todo en minuscula no va a funcionar.
    const errorAceptoTerminos = document.getElementById('errorAceptoTerminos')

    if(!aceptoTerminos.checked){
        mostrarError(errorAceptoTerminos, '¡Debes aceptar los terminos y condiciones!')
        validacionCorrecta = false
    } else {
        ocultarError(errorAceptoTerminos)
    }

    return validacionCorrecta // Esto dira si el formulario esta completo y sin ningun error para poder avanzar, viene false, y no cambia hasta que llegue al final.

}

const mostrarError = (elemento, mensaje) => {
    elemento.textContent = mensaje;
    elemento.style.display = "block";
}

const ocultarError = (elemento) => {
    elemento.textContent = "";
    elemento.style.display = "none";
}