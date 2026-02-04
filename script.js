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
