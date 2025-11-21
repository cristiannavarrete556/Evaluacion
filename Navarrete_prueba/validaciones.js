document.addEventListener('DOMContentLoaded', () => {
    const nombre = document.getElementById('nombre');
    const correo = document.getElementById('correo');
    const edad = document.getElementById('edad');
    const lenguaje = document.getElementById('lenguaje');
    const form = document.getElementById('registroForm');

    function validarNombre() {
        const nombreValor = nombre.value.trim();
        const soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
        const error = document.getElementById('errorNombre');

        if (nombreValor === "") {
            error.classList.remove('correcto');
            error.classList.add('error');
            error.textContent = 'El nombre es obligatorio.';
            return false;
        } else if (nombreValor.length < 3) {
            error.classList.remove('correcto');
            error.classList.add('error');
            error.textContent = 'El nombre debe tener al menos 3 caracteres.';
            return false;
        } else if (!soloLetras.test(nombreValor)) {
            error.classList.remove('correcto');
            error.classList.add('error');
            error.textContent = 'El nombre solo puede contener letras.';
            return false;
        } else {
            error.classList.remove('error');
            error.classList.add('correcto');
            error.textContent = 'Correcto';
            return true;
        }
    }

    function validarCorreo() {
        const correoValor = correo.value.trim();
        const correoVali = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const error = document.getElementById('errorCorreo');

        if (correoValor === "") {
            error.classList.remove('correcto');
            error.classList.add('error');
            error.textContent = 'El correo es obligatorio.';
            return false;
        } else if (!correoVali.test(correoValor)) {
            error.classList.remove('correcto');
            error.classList.add('error');
            error.textContent = 'Correo inválido.';
            return false;
        } else {
            error.classList.remove('error');
            error.classList.add('correcto');
            error.textContent = 'Correcto';
            return true;
        }
    }

    function validarEdad() {
        const edadValor = parseInt(edad.value);
        const error = document.getElementById('errorEdad');

        if (edad.value === "") {
            error.classList.remove('correcto');
            error.classList.add('error');
            error.textContent = 'La edad es obligatoria.';
            return false;
        } else if (isNaN(edadValor) || edadValor < 18 || edadValor > 99) {
            error.classList.remove('correcto');
            error.classList.add('error');
            error.textContent = 'Edad entre 18 y 99.';
            return false;
        } else {
            error.classList.remove('error');
            error.classList.add('correcto');
            error.textContent = 'Correcto';
            return true;
        }
    }

    function validarLenguaje() {
        const error = document.getElementById('errorLenguaje');
        if (!lenguaje.value) {
            error.classList.remove('correcto');
            error.classList.add('error');
            error.textContent = 'Selecciona un lenguaje.';
            return false;
        } else {
            error.classList.remove('error');
            error.classList.add('correcto');
            error.textContent = 'Correcto';
            return true;
        }
    }


    nombre.addEventListener('input', validarNombre);
    correo.addEventListener('input', validarCorreo);
    edad.addEventListener('input', validarEdad);
    lenguaje.addEventListener('change', validarLenguaje);

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const nombreValido = validarNombre();
        const correoValido = validarCorreo();
        const edadValida = validarEdad();
        const lenguajeValido = validarLenguaje();

        if (nombreValido && correoValido && edadValida && lenguajeValido) {
            mostrarModal("✅ ¡Registro exitoso!");
            form.reset();

            [nombre, correo, edad, lenguaje].forEach(input => {
                const error = document.getElementById('error' + input.id.charAt(0).toUpperCase() + input.id.slice(1));
                error.classList.remove('correcto');
                error.textContent = '';
            });
        } else {
            mostrarModal("❌ Faltan campos por completar. Revise el formulario.");
        }
    });
});

function mostrarModal(mensaje) {
    const modal = document.getElementById('modalMensaje');
    document.getElementById('modalTexto').textContent = mensaje;
    modal.style.display = 'block';

    document.getElementById('cerrarModal').onclick = () => {
        modal.style.display = 'none';
    };

    window.onclick = (e) => {
        if (e.target == modal) modal.style.display = 'none';
    };
}
