document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('gamerForm');
    const feedback = document.getElementById('formFeedback');

    if (form) {
        form.addEventListener('submit', (event) => {
            // Detener el envío por defecto para procesarlo con JS
            event.preventDefault();

            // Obtener valores de los inputs
            const name = document.getElementById('inputName').value.trim();
            const email = document.getElementById('inputEmail').value.trim();
            const game = document.getElementById('favGame').value;
            // Captura el valor del nuevo campo de contraseña
            const password = document.getElementById('password') ? document.getElementById('password').value : '';

            // 1. Validación del Nickname
            if (name.length < 3) {
                feedback.className = "text-center mt-3 fw-bold text-danger";
                feedback.innerText = "Por favor, introduce un Nickname válido (mínimo 3 caracteres).";
                return;
            }

            // 2. Validación de la Contraseña (Mínimo 6 caracteres)
            if (password.length < 6) {
                feedback.className = "text-center mt-3 fw-bold text-danger";
                feedback.innerText = "Por favor, introduce una contraseña válida (mínimo 6 caracteres).";
                return;
            }

            // 3. Validación del Juego Seleccionado
            if (game === "") {
                feedback.className = "text-center mt-3 fw-bold text-danger";
                feedback.innerText = "Por favor, selecciona un juego de la lista.";
                return;
            }

            // Si pasa todas las validaciones con éxito:
            feedback.className = "text-center mt-3 fw-bold text-success";
            feedback.innerText = `¡Registro completado con éxito, ${name}! Prepárate para recibir noticias de ${game}.`;
            
            // Limpia automáticamente todos los campos (incluyendo la contraseña)
            form.reset();
        });
    }
});

document.addEventListener('DOMContentLoaded', () => {
    // Seleccionamos los dos elementos del puntero personalizado
    const cursor = document.querySelector('.cursor');
    const trail = document.querySelector('.cursor-trail');

    // Verificamos que ambos elementos existan en el HTML para evitar errores
    if (cursor && trail) {
        window.addEventListener('mousemove', (e) => {
            // El punto del centro se mueve INSTANTÁNEAMENTE con el mouse
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            // El círculo exterior sigue al mouse con la fluidez que le da el CSS
            trail.style.left = e.clientX + 'px';
            trail.style.top = e.clientY + 'px';
        });
    }
});