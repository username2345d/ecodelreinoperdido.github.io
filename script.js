    // ── 1. Animaciones de entrada (fade-in al hacer scroll) ──────────
    // Observa todos los elementos con clase "fade-in" y les agrega
    // la clase "visible" cuando entran en el viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Una vez animado, dejamos de observar para eficiencia
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 } // Se activa cuando el 10% del elemento es visible
    );

    // Aplicar a todos los elementos fade-in del documento
    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

    // ── 2. Resaltar enlace activo en la navegación ───────────────────
    // Detecta qué sección está en pantalla y resalta el enlace
    // correspondiente en la barra de navegación.
    const sections = document.querySelectorAll('section[id]');
    const navLinks  = document.querySelectorAll('.nav-links a');

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            navLinks.forEach(link => {
              link.style.color = '';  // reset
              if (link.getAttribute('href') === '#' + entry.target.id) {
                link.style.color = 'var(--color-gold)'; // activo
              }
            });
          }
        });
      },
      { threshold: 0.4 } // Se activa cuando el 40% de la sección es visible
    );

    sections.forEach(s => navObserver.observe(s));
