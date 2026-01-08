document.addEventListener('DOMContentLoaded', () => {

    /* ===============================
       Scroll suave para enlaces internos
    =============================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', e => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    /* ===============================
       Header reactivo al scroll
    =============================== */
    const header = document.querySelector('header');

    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 50);
    });

    /* ===============================
       Animaciones al hacer scroll
    =============================== */
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -60px 0px'
    };

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // evita recalcular
            }
        });
    }, observerOptions);

    /* Animar secciones */
    document.querySelectorAll('.fade-in, .fade-up').forEach(el => {
        observer.observe(el);
    });

    /* Animar cards de servicios */
    document.querySelectorAll('.service-card').forEach(card => {
        card.classList.add('fade-up');
        observer.observe(card);
    });

    /* Animar galería */
    document.querySelectorAll('.gallery-grid img').forEach(img => {
        img.classList.add('fade-up');
        observer.observe(img);
    });

});
