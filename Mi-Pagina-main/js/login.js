// ================================================
// ARCHIVO: login.js
// DESCRIPCIÓN: Lógica de validación de formularios
// CONTENIDO:
//   - Gestión de usuarios (CRUD) con localStorage
//   - Validación de email y contraseña
//   - Validación de nombres y teléfonos
//   - Manejadores de eventos para 3 formularios:
//     * login-form: Validar credenciales
//     * singin-form: Registrar nuevos usuarios
//     * feedback-form: Validar feedback de usuarios
// ================================================

// importar documentos
const singin_form = document.getElementById('singin-form');
const exitosing = document.getElementById('exitosing');

const login_form = document.getElementById('login-form');
const exitolog = document.getElementById('exitolog');

const feedback_form = document.getElementById('feedback-form');
const exitofeedback = document.getElementById('exitofeedback');

// clase user
let user = [];
if (localStorage.getItem('users')) { // si hay usuarios guardados en el localStorage, los cargamos en el array de usuarios
    user = JSON.parse(localStorage.getItem('users'));
}

// ======================================
// CRUD - Operaciones de usuario
// ======================================

// CREATE: Crea un nuevo usuario y lo guarda en localStorage
function createUser(name, email, password) {
    user.push({ // agregamos un nuevo usuario al array
        name: name,
        email: email,
        password: password
    });
    localStorage.setItem('users', JSON.stringify(user)); // guardamos el array de usuarios en el localStorage
}

// READ: Busca un usuario por su email
function readUser(email) {
    return user.find(u => u.email === email); // buscamos un usuario por su email y lo devolvemos
}

// UPDATE: Actualiza el nombre y contraseña de un usuario existente
function updateUser(email, newName, newPassword) {
    let u = readUser(email); // buscamos el usuario por su email, si existe, actualizamos su nombre y contraseña
    if (u) {
        u.name = newName;
        u.password = newPassword;
    }
    localStorage.setItem('users', JSON.stringify(user));
}

// DELETE: Elimina un usuario del array por su email
function deleteUser(email) {
    user = user.filter(u => u.email !== email); // eliminamos un usuario del array filtrando por su email
    localStorage.setItem('users', JSON.stringify(user));
}

// ======================================
// Validaciones de formularios
// ======================================

// Valida email (formato y unicidad) para registro
function validateEmailR(email) {
    // validar formato
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // expresión regular para validar el formato del email
    // comprobar si el email no se repite
    if (readUser(email)) {
        return false;
    }
    return re.test(email); // devuelve true si el email es válido, false en caso contrario
}

// Valida email (solo formato) para login
function validateEmailL(email) {
    // validar formato
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // expresión regular para validar el formato del email
    return re.test(email); // devuelve true si el email es válido, false en caso contrario
}

// Valida contraseña (mínimo 6 caracteres, mayúscula, minúscula, número)
function validatePassword(password) {
    // validar longitud mínima
    var a = password.length >= 6;
    // validar que contenga al menos una letra mayúscula, una letra minúscula y un número
    var b = /[A-Z]/.test(password) && /[a-z]/.test(password) && /\d/.test(password);
    return a && b;
}

// Valida nombre (3-12 caracteres, sin espacios)
function validateName(name) {
    // validar que el nombre no esté vacío
    var a = name.trim() !== '';
    // validar que el nombre no tenga espacios
    var b = !/\s/.test(name);
    // validar que el nombre tenga al menos 3 caracteres y no mas de 12
    var c = name.length >= 3 && name.length <= 12;
    return a && b && c;
}

// Valida teléfono (exactamente 10 dígitos)
function validatePhone(phone) {
    // validar formato de teléfono (10 dígitos)
    const re = /^\d{10}$/; // expresión regular para validar el formato del teléfono
    return re.test(phone);
}

// Valida que el mensaje no esté vacío
function validateMessage(message) {
    // validar que el mensaje no esté vacío
    return message.trim() !== '';
}

// ======================================
// Manejadores de eventos de formularios
// ======================================

// Manejador del formulario de Registro (signup)
// Valida los datos y crea un nuevo usuario en localStorage
if (singin_form) {
    singin_form.addEventListener('submit', function (e) {
        e.preventDefault(); // evitar que el formulario se envíe y recargue la página
        const name = document.getElementById('username').value; // obtener el valor del campo de nombre
        const email = document.getElementById('email').value; // obtener el valor del campo de email
        const password = document.getElementById('password').value; // obtener el valor del campo de contraseña
        
        if (!validateEmailR(email)) {
            exitosing.textContent = 'El email no es válido o ya está registrado.';
            return;
        }

        if (!validateName(name)) {
            exitosing.textContent = 'El nombre no es válido. Debe tener al menos 3 caracteres y no contener espacios.';
            return;
        }

        if (!validatePassword(password)) {
            exitosing.textContent = 'La contraseña no es válida. Debe tener al menos 6 caracteres, incluir mayúsculas, minúsculas y números.';
            return;
        }

        createUser(name, email, password); // crear un nuevo usuario con los datos ingresados
        exitosing.textContent = 'Usuario registrado exitosamente.';
        singin_form.reset(); // limpiar el formulario después de registrar al usuario
    });
}

// Manejador del formulario de Login
// Valida credenciales y verifica que el usuario exista en localStorage
if (login_form) {
    login_form.addEventListener('submit', function (e) {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        if (!validateEmailL(email)) {
            exitolog.textContent = 'El email no es válido';
            return;
        }

        if (!validatePassword(password)) {
            exitolog.textContent = 'La contraseña no es válida';
            return;
        }

        const user = readUser(email);
        if (!user || user.password !== password) {
            exitolog.textContent = 'El email o la contraseña no son válidos.';
            return;
        }

        exitolog.textContent = "Bienvenido " + user.name + ".";
        login_form.reset(); // limpiar el formulario después de loguear al usuario
    });
}

// Manejador del formulario de Feedback
// Valida email, teléfono y mensaje; luego muestra un mensaje de confirmación
if (feedback_form) {
    feedback_form.addEventListener('submit', function (e) {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const message = document.getElementById('message').value;

        if (!validateEmailL(email)) {
            exitofeedback.textContent = 'El email no es válido';
            exitofeedback.classList.add('show', 'error');
            return;
        }

        if (!validatePhone(phone)) {
            exitofeedback.textContent = 'El teléfono no es válido';
            exitofeedback.classList.add('show', 'error');
            return;
        }

        if (!validateMessage(message)) {
            exitofeedback.textContent = 'El mensaje no puede estar vacío';
            exitofeedback.classList.add('show', 'error');
            return;
        }

        exitofeedback.textContent = 'Feedback enviado exitosamente.';
        exitofeedback.classList.add('show', 'success');
        feedback_form.reset(); // limpiar el formulario después de enviar el feedback
    });
}