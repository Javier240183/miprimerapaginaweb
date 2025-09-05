// Funciones principales del sitio
class RestauranteApp {
    constructor() {
        this.init();
    }

    init() {
        this.setupDarkMode();
        this.setupServiceWorker();
        this.setupScrollToTop();
        this.setupAnimations();
        this.setupFormHandling();
        this.setupInteractiveElements();
        this.setupParallaxEffect();
    }

    // Modo oscuro
    setupDarkMode() {
        // Aplicar modo oscuro guardado
        if (localStorage.getItem('darkMode') === 'true') {
            document.body.classList.add('dark-mode');
        }
    }

    toggleDarkMode() {
        document.body.classList.toggle('dark-mode');
        localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
        
        // Animación suave al cambiar modo
        document.body.style.transition = 'all 0.3s ease';
        setTimeout(() => {
            document.body.style.transition = '';
        }, 300);
    }

    // Service Worker para PWA
    setupServiceWorker() {
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('sw.js')
                    .then(registration => {
                        console.log('SW registrado:', registration);
                    })
                    .catch(error => {
                        console.log('SW falló:', error);
                    });
            });
        }
    }

    // Botón ir arriba mejorado
    setupScrollToTop() {
        const goTopBtn = document.getElementById('goTopBtn');
        if (!goTopBtn) return;

        let isScrolling = false;
        
        window.addEventListener('scroll', () => {
            if (!isScrolling) {
                window.requestAnimationFrame(() => {
                    const scrolled = window.scrollY > 200;
                    goTopBtn.style.display = scrolled ? 'block' : 'none';
                    goTopBtn.style.opacity = scrolled ? '1' : '0';
                    isScrolling = false;
                });
                isScrolling = true;
            }
        });

        goTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Animaciones de entrada
    setupAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    
                    // Animación especial para cards
                    if (entry.target.classList.contains('dish-card') || 
                        entry.target.classList.contains('testimonial-card')) {
                        setTimeout(() => {
                            entry.target.style.opacity = '1';
                            entry.target.style.transform = 'translateY(0)';
                        }, Math.random() * 300);
                    }
                }
            });
        }, observerOptions);

        // Observar elementos para animación
        document.querySelectorAll('.menu-item, .feature, section, .dish-card, .testimonial-card, .about-feature').forEach(el => {
            observer.observe(el);
        });

        // Inicializar cards con estado inicial
        document.querySelectorAll('.dish-card, .testimonial-card').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'all 0.6s ease';
        });
    }

    // Manejo de formularios
    setupFormHandling() {
        const form = document.querySelector('form');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleFormSubmit(form);
        });
    }

    handleFormSubmit(form) {
        const feedback = document.getElementById('form-feedback');
        const submitBtn = form.querySelector('button[type="submit"]');
        
        // Mostrar estado de carga
        submitBtn.textContent = 'Enviando...';
        submitBtn.disabled = true;
        
        // Simular envío (en producción conectar con backend)
        setTimeout(() => {
            feedback.style.display = 'block';
            feedback.textContent = '¡Gracias por tu mensaje! Pronto te contactaremos.';
            feedback.style.color = '#159f6c';
            feedback.setAttribute('aria-live', 'assertive');
            
            // Resetear formulario
            form.reset();
            submitBtn.textContent = 'Enviar';
            submitBtn.disabled = false;
            
            // Ocultar mensaje después de 5 segundos
            setTimeout(() => {
                feedback.style.display = 'none';
            }, 5000);
        }, 1000);
    }

    // Elementos interactivos
    setupInteractiveElements() {
        // Efecto hover para dish cards
        document.querySelectorAll('.dish-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-10px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
            });

            // Click para ir al menú
            card.addEventListener('click', () => {
                window.location.href = 'menu.html';
            });
        });

        // Animación de números/estadísticas
        this.animateNumbers();
    }

    // Efecto parallax sutil
    setupParallaxEffect() {
        let ticking = false;
        
        const updateParallax = () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.hero, .testimonials');
            
            parallaxElements.forEach(element => {
                const speed = 0.5;
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
            
            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateParallax);
                ticking = true;
            }
        });
    }

    // Animación de números
    animateNumbers() {
        const animateNumber = (element, target) => {
            let current = 0;
            const increment = target / 100;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                element.textContent = Math.floor(current);
            }, 20);
        };

        // Observar elementos con números para animar
        const numberObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const numbers = entry.target.querySelectorAll('[data-number]');
                    numbers.forEach(num => {
                        const target = parseInt(num.dataset.number);
                        animateNumber(num, target);
                    });
                    numberObserver.unobserve(entry.target);
                }
            });
        });

        document.querySelectorAll('.about-us, .testimonials').forEach(section => {
            numberObserver.observe(section);
        });
    }

    // Método para mejorar la accesibilidad del teclado
    setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                document.body.classList.add('keyboard-navigation');
            }
        });

        document.addEventListener('mousedown', () => {
            document.body.classList.remove('keyboard-navigation');
        });
    }
}

// Función global para el botón de modo oscuro
function toggleDarkMode() {
    if (window.restauranteApp) {
        window.restauranteApp.toggleDarkMode();
    }
}

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.restauranteApp = new RestauranteApp();
});

// Lazy loading mejorado para imágenes
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }
});