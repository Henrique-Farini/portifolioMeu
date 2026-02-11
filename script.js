/* ==================== PORTFÓLIO INTERATIVO - HENRIQUE FARINI FERREIRA ==================== */
'use strict';

// ==================== ELEMENTOS DO DOM ====================
const nav = document.getElementById('nav');
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.querySelectorAll('.nav__link');
const scrollTopBtn = document.getElementById('scroll-top');
const contactForm = document.getElementById('contact-form');

// ==================== NAVEGAÇÃO MOBILE ====================
if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('show');
    });
    
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show');
        });
    });
    
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
            navMenu.classList.remove('show');
        }
    });
}

// ==================== SCROLL DA NAVEGAÇÃO ====================
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ==================== LINK ATIVO NA NAVEGAÇÃO ====================
const sections = document.querySelectorAll('section[id]');

function highlightActiveLink() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav__link[href*="${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLink?.classList.add('active');
        } else {
            navLink?.classList.remove('active');
        }
    });
}

window.addEventListener('scroll', highlightActiveLink);

// ==================== SCROLL SUAVE ====================
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href');
        
        if (targetId.startsWith('#')) {
            e.preventDefault();
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = nav.offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ==================== BOTÃO SCROLL TO TOP ====================
function toggleScrollTopButton() {
    if (window.pageYOffset >= 400) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
}

if (scrollTopBtn) {
    window.addEventListener('scroll', toggleScrollTopButton);
    
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ==================== ANIMAÇÃO DE REVEAL AO SCROLL ====================
function revealOnScroll() {
    const reveals = document.querySelectorAll('[data-reveal]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    reveals.forEach(element => observer.observe(element));
}

revealOnScroll();

// ==================== VALIDAÇÃO DO FORMULÁRIO ====================
if (contactForm) {
    const formInputs = contactForm.querySelectorAll('.form__input');
    
    formInputs.forEach(input => {
        input.addEventListener('blur', () => {
            validateField(input);
        });
        
        input.addEventListener('input', () => {
            if (input.value.trim() !== '') {
                input.classList.remove('error');
            }
        });
    });
    
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const subject = document.getElementById('subject');
        const message = document.getElementById('message');
        
        let isValid = true;
        
        if (!validateField(name)) isValid = false;
        if (!validateField(email)) isValid = false;
        if (!validateField(subject)) isValid = false;
        if (!validateField(message)) isValid = false;
        
        if (isValid) {
            const submitBtn = contactForm.querySelector('.btn');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                showFormMessage('success', '✓ Mensagem enviada com sucesso! Entrarei em contato em breve.');
                contactForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1500);
        } else {
            showFormMessage('error', '✗ Por favor, corrija os erros antes de enviar.');
        }
    });
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    
    field.classList.remove('error');
    
    if (value === '') {
        field.classList.add('error');
        isValid = false;
    } else if (field.type === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            field.classList.add('error');
            isValid = false;
        }
    }
    
    return isValid;
}

function showFormMessage(type, text) {
    const messageEl = document.getElementById('form-message');
    
    if (messageEl) {
        messageEl.textContent = text;
        messageEl.className = `form__message show ${type}`;
        
        setTimeout(() => {
            messageEl.classList.remove('show');
        }, 5000);
    }
}

// ==================== TOGGLE DETALHES DA TRAJETÓRIA ====================
function toggleDetails(button) {
    const details = button.parentElement.querySelector('.timeline-card__details');
    const toggleText = button.querySelector('.toggle-text');
    
    button.classList.toggle('active');
    details.classList.toggle('show');
    
    if (details.classList.contains('show')) {
        toggleText.textContent = 'Ver menos detalhes';
    } else {
        toggleText.textContent = 'Ver mais detalhes';
    }
}

window.toggleDetails = toggleDetails;

// ==================== LOADING INICIAL ====================
window.addEventListener('load', () => {
    console.log('🚀 Portfólio de Henrique Farini Ferreira carregado!');
    console.log('💻 Desenvolvedor em formação | Infraestrutura & IA');
});

// ==================== PERFORMANCE - LAZY LOADING DE IMAGENS ====================
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.src;
    });
} else {
    // Fallback para navegadores antigos
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// ==================== DEBOUNCE PARA SCROLL ====================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Otimizar eventos de scroll
const optimizedHighlightActiveLink = debounce(highlightActiveLink, 100);
const optimizedToggleScrollTopButton = debounce(toggleScrollTopButton, 100);

// Substituir listeners existentes
window.removeEventListener('scroll', highlightActiveLink);
window.removeEventListener('scroll', toggleScrollTopButton);
window.addEventListener('scroll', optimizedHighlightActiveLink);
window.addEventListener('scroll', optimizedToggleScrollTopButton);

// ==================== PREVENÇÃO DE ERROS ====================
// Garantir que elementos existam antes de adicionar listeners
document.addEventListener('DOMContentLoaded', () => {
    // Verificar se estamos na página com timeline
    const timelineToggles = document.querySelectorAll('.timeline-card__toggle');
    if (timelineToggles.length > 0) {
        timelineToggles.forEach(toggle => {
            if (!toggle.onclick) {
                toggle.onclick = function() { toggleDetails(this); };
            }
        });
    }
});

// ==================== PARALLAX SUTIL NO HERO ====================
const heroSection = document.querySelector('.hero');
const heroBgGrid = document.querySelector('.hero__bg-grid');

if (heroSection && heroBgGrid) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroHeight = heroSection.offsetHeight;
        
        if (scrolled < heroHeight) {
            const parallaxSpeed = scrolled * 0.3;
            heroBgGrid.style.transform = `translateY(${parallaxSpeed}px)`;
        }
    });
}

// ==================== ANIMAÇÃO DA IMAGEM DO HERO ====================
const heroImage = document.querySelector('.hero__image');

if (heroImage) {
    let mouseX = 0;
    let mouseY = 0;
    let imageX = 0;
    let imageY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 20;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 20;
    });
    
    function animateImage() {
        imageX += (mouseX - imageX) * 0.1;
        imageY += (mouseY - imageY) * 0.1;
        
        heroImage.style.transform = `translate(${imageX}px, ${imageY}px)`;
        requestAnimationFrame(animateImage);
    }
    
    animateImage();
}

// ==================== BARRA DE PROGRESSO DE SCROLL ====================
const scrollProgress = document.querySelector('.scroll-progress');
const scrollProgressBar = document.querySelector('.scroll-progress__bar');

if (scrollProgress && scrollProgressBar) {
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        
        if (window.pageYOffset > 100) {
            scrollProgress.classList.add('show');
        } else {
            scrollProgress.classList.remove('show');
        }
        
        scrollProgressBar.style.width = scrolled + '%';
    });
}

// ==================== DARK MODE ====================
const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;

// Carregar tema salvo
const savedTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', savedTheme);

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Animação suave
        themeToggle.style.transform = 'scale(0.8)';
        setTimeout(() => {
            themeToggle.style.transform = 'scale(1)';
        }, 150);
    });
}

// ==================== ANIMAÇÃO DE ESTATÍSTICAS ====================
const animateStats = () => {
    const stats = document.querySelectorAll('.stat-card__number');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                const duration = 2000;
                const increment = target / (duration / 16);
                let current = 0;
                
                const updateNumber = () => {
                    current += increment;
                    if (current < target) {
                        entry.target.textContent = Math.floor(current);
                        requestAnimationFrame(updateNumber);
                    } else {
                        entry.target.textContent = target;
                    }
                };
                
                updateNumber();
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    stats.forEach(stat => observer.observe(stat));
};

// Inicializar ao carregar
document.addEventListener('DOMContentLoaded', animateStats);

// ==================== LOADING SCREEN ====================
window.addEventListener('load', () => {
    const loader = document.querySelector('.loader-wrapper');
    setTimeout(() => {
        loader.classList.add('hidden');
        document.body.style.overflow = 'visible';
    }, 2000);
});

// Prevenir scroll durante loading
document.body.style.overflow = 'hidden';