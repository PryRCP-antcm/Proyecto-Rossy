document.addEventListener('DOMContentLoaded', () => {
    // Función para el Acordeón
    function setupAcordeon() {
        const acordeonBtns = document.querySelectorAll('.acordeon-btn');

        acordeonBtns.forEach(button => {
            button.addEventListener('click', () => {
                const acordeon = button.closest('.acordeon');
                const content = acordeon.querySelector('.acordeon-content');

                // Cierra todos los demás acordeones
                document.querySelectorAll('.acordeon').forEach(item => {
                    if (item !== acordeon && item.classList.contains('active')) {
                        item.classList.remove('active');
                        item.querySelector('.acordeon-content').style.maxHeight = null;
                    }
                });

                // Alterna el acordeón actual
                acordeon.classList.toggle('active');
                
                if (acordeon.classList.contains('active')) {
                    // Abre el contenido: usa scrollHeight para la altura exacta
                    content.style.maxHeight = content.scrollHeight + "px";
                } else {
                    // Cierra el contenido
                    content.style.maxHeight = null;
                }
            });
        });
    }

    setupAcordeon();
});