document.addEventListener('DOMContentLoaded', () => {
    // --- Código del menú de navegación (ya existente) ---
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('is-active');
        mainNav.classList.toggle('is-active');
    });

    // --- NUEVO: Código para el botón "Volver Arriba" ---
    const backToTopButton = document.getElementById('back-to-top');

    // Función para mostrar/ocultar el botón
    const toggleBackToTopButton = () => {
        if (window.scrollY > 300) { // Muestra el botón después de hacer scroll 300px
            backToTopButton.classList.add('is-visible');
        } else {
            backToTopButton.classList.remove('is-visible');
        }
    };

    // Evento de scroll en la ventana
    window.addEventListener('scroll', toggleBackToTopButton);

    // Evento de clic en el botón
    backToTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth' // Desplazamiento suave
        });
    });
});