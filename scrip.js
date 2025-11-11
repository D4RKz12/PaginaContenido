// Este script maneja el desplazamiento suave (scroll)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        // Previene el comportamiento de salto predeterminado del navegador
        e.preventDefault();

        // Obtiene el ID del destino (por ejemplo: #contenido)
        const targetId = this.getAttribute('href');

        // Busca el elemento de destino
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            // Realiza el desplazamiento suave hasta el elemento
            window.scrollTo({
                top: targetElement.offsetTop - document.querySelector('.main-header').offsetHeight, // Ajuste para el encabezado fijo
                behavior: 'smooth'
            });
        }
    });
});

// ¡Opcional pero pro!: Función para añadir una clase a la barra de navegación al hacer scroll
// Esto sirve para que la barra cambie ligeramente cuando no está en la parte superior
window.addEventListener('scroll', function() {
    const header = document.querySelector('.main-header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});