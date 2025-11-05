  const carousel = document.querySelector('.carousel');
  const slides = document.querySelectorAll('.carousel-image');
  const progressBar = document.querySelector('.progress-bar');
  const totalSlides = slides.length;

  let currentIndex = 0;

  // Duplicar nodos al vuelo (clon dinámico para loop)
  const firstClone = slides[0].cloneNode(true);
  const lastClone = slides[slides.length - 1].cloneNode(true);
  carousel.appendChild(firstClone);
  carousel.insertBefore(lastClone, slides[0]);

  const allSlides = document.querySelectorAll('.carousel-image');
  let index = 1;

  // Configurar ancho del carousel
  carousel.style.width = `${allSlides.length * 100}%`;

  // Mostrar la primera imagen real
  carousel.style.transform = `translateX(-${index * 100}%)`;

  function showSlide(i, animate = true) {
    if (animate) {
      carousel.style.transition = 'transform 0.5s ease-in-out';
    } else {
      carousel.style.transition = 'none';
    }

    carousel.style.transform = `translateX(-${i * 100}%)`;

    // Reiniciar barra de progreso
    progressBar.style.animation = 'none';
    void progressBar.offsetWidth;
    progressBar.style.animation = 'progressAnim 6s linear';
  }

  // Iniciar progreso visual
  showSlide(index);

  setInterval(() => {
    index++;

    showSlide(index);

    // Si llegamos al clon del primero
    if (index === allSlides.length - 1) {
      setTimeout(() => {
        index = 1;
        showSlide(index, false);
      }, 500);
    }
  }, 6000);

  document.addEventListener('DOMContentLoaded', () => {
    // 1. Obtener todos los elementos que deben ser animados
    const sections = document.querySelectorAll('[data-scroll-reveal]');

    // 2. Opciones para el observador
    const options = {
        // La animación se disparará cuando el elemento cruce el umbral de visibilidad (0.1 = 10% visible)
        rootMargin: '0px', 
        threshold: 0.1 
    };

    // 3. Función a ejecutar cuando un elemento es observado
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const section = entry.target;
            
            // Obtener todos los hijos que deben animarse (tarjetas, pasos, etc.)
            const children = section.querySelectorAll('.card, .paso, .sede, .comentario');

            if (entry.isIntersecting) {
                // El elemento ESTÁ EN PANTALLA: Añadir la clase 'show' para animar la entrada
                section.classList.add('show');
                
                // Animamos los hijos
                children.forEach(child => {
                    child.classList.add('show');
                });
                
            } else {
                // El elemento HA SALIDO DE PANTALLA: Quitar la clase 'show' para ocultarlo y resetear su posición
                section.classList.remove('show');
                
                // Ocultamos los hijos
                children.forEach(child => {
                    child.classList.remove('show');
                });
            }
        });
    }, options);

    // 4. Iniciar la observación en todas las secciones
    sections.forEach(section => {
        // Aseguramos que los hijos tienen una clase de dirección inicial, si no la tienen.
        const children = section.querySelectorAll('.card, .paso, .sede, .comentario');
        children.forEach(child => {
             if (!child.classList.contains('slide-left') && !child.classList.contains('slide-right') && !child.classList.contains('slide-up')) {
                child.classList.add('slide-up'); 
             }
        });
        
        // Empezar a observar. Nota: NO usamos unobserve, por lo que la observación es continua.
        observer.observe(section);
    });
});