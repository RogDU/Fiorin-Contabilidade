// script.js - Versão otimizada para GitHub Pages
document.addEventListener('DOMContentLoaded', function() {
    // ========== VARIÁVEIS GLOBAIS ==========
    const mobileMenu = document.getElementById('mobile-menu');
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('#navbar ul li a');
    const btnTop = document.getElementById('btn-top');
    const sections = document.querySelectorAll('.section');
    const cards = document.querySelectorAll('.card');
    const numbers = document.querySelectorAll('.number');
    
    // ========== VERIFICAR IMAGENS ==========
    function checkImages() {
        const images = ['imagens/escr1.jpg', 'imagens/escr2.jpg'];
        let loadedCount = 0;
        
        images.forEach(src => {
            const img = new Image();
            img.onload = function() {
                loadedCount++;
                if (loadedCount === images.length) {
                    document.body.classList.add('images-loaded');
                }
            };
            img.onerror = function() {
                loadedCount++;
                console.warn('Imagem não encontrada:', src);
                if (loadedCount === images.length) {
                    document.body.classList.add('images-loaded');
                }
            };
            img.src = src;
        });
    }
    
    // ========== MENU MOBILE ==========
    function initMobileMenu() {
        if (!mobileMenu || !navbar) return;
        
        const navUl = navbar.querySelector('ul');
        
        mobileMenu.addEventListener('click', function(e) {
            e.stopPropagation();
            navUl.classList.toggle('show');
            mobileMenu.classList.toggle('active');
            
            const icon = mobileMenu.querySelector('i');
            if (navUl.classList.contains('show')) {
                icon.className = 'fas fa-times';
                document.body.style.overflow = 'hidden';
            } else {
                icon.className = 'fas fa-bars';
                document.body.style.overflow = '';
            }
        });
        
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navUl.classList.remove('show');
                mobileMenu.classList.remove('active');
                const icon = mobileMenu.querySelector('i');
                icon.className = 'fas fa-bars';
                document.body.style.overflow = '';
            });
        });
        
        document.addEventListener('click', function(e) {
            if (!navbar.contains(e.target) && !mobileMenu.contains(e.target)) {
                navUl.classList.remove('show');
                mobileMenu.classList.remove('active');
                const icon = mobileMenu.querySelector('i');
                icon.className = 'fas fa-bars';
                document.body.style.overflow = '';
            }
        });
        
        navUl.addEventListener('click', function(e) {
            e.stopPropagation();
        });

        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                navUl.classList.remove('show');
                mobileMenu.classList.remove('active');
                const icon = mobileMenu.querySelector('i');
                icon.className = 'fas fa-bars';
                document.body.style.overflow = '';
            }
        });
    }
    
    // ========== SCROLL SUAVE ==========
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const targetId = this.getAttribute('href');
                
                if (targetId === '#' || !targetId) return;
                
                e.preventDefault();
                const target = document.querySelector(targetId);
                
                if (target) {
                    const headerHeight = document.querySelector('header').offsetHeight;
                    const targetPosition = target.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
    
    // ========== BOTÃO VOLTAR AO TOPO ==========
    function initBackToTop() {
        if (!btnTop) return;
        
        function toggleBackToTop() {
            if (window.pageYOffset > 300) {
                btnTop.classList.add('show');
            } else {
                btnTop.classList.remove('show');
            }
        }
        
        window.addEventListener('scroll', toggleBackToTop);
        
        btnTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        toggleBackToTop();
    }
    
    // ========== ANIMAÇÕES SCROLL ==========
    function initScrollAnimations() {
        let animationTriggered = false;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('show');
                    
                    if (entry.target.id === 'sobre' && !animationTriggered) {
                        animateNumbers();
                        animationTriggered = true;
                    }
                }
            });
        }, { threshold: 0.1 });
        
        sections.forEach(section => observer.observe(section));
        cards.forEach(card => observer.observe(card));
    }
    
    // ========== ANIMAÇÃO DOS NÚMEROS ==========
    function animateNumbers() {
        numbers.forEach(number => {
            const target = parseInt(number.getAttribute('data-count')) || 0;
            const duration = 2000;
            const startTime = Date.now();
            
            function updateNumber() {
                const currentTime = Date.now();
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                const easeOut = 1 - Math.pow(1 - progress, 3);
                const current = Math.floor(target * easeOut);
                
                number.textContent = current;
                
                if (progress < 1) {
                    requestAnimationFrame(updateNumber);
                } else {
                    number.textContent = target;
                }
            }
            
            updateNumber();
        });
    }
    
    // ========== NAVEGAÇÃO ATIVA ==========
    function initActiveNavigation() {
        function updateActiveNav() {
            const scrollPosition = window.pageYOffset + 100;
            let currentSection = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    currentSection = sectionId;
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                const href = link.getAttribute('href');
                if (href === `#${currentSection}`) {
                    link.classList.add('active');
                }
            });
        }
        
        let scrollTimeout;
        function throttleScroll() {
            if (!scrollTimeout) {
                scrollTimeout = setTimeout(() => {
                    updateActiveNav();
                    scrollTimeout = null;
                }, 100);
            }
        }
        
        window.addEventListener('scroll', throttleScroll);
        updateActiveNav();
    }
    
    // ========== FORMULÁRIO DE CONTATO ==========
    function initContactForm() {
        const contactForm = document.querySelector('.contato-form');
        
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const nome = this.querySelector('#nome').value;
                const email = this.querySelector('#email').value;
                const mensagem = this.querySelector('#mensagem').value;
                
                if (!nome || !email || !mensagem) {
                    showNotification('Por favor, preencha todos os campos.', 'error');
                    return;
                }
                
                if (!isValidEmail(email)) {
                    showNotification('Por favor, insira um email válido.', 'error');
                    return;
                }
                
                simulateFormSubmission(nome, email, mensagem, this);
            });
        }
    }
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    function simulateFormSubmission(nome, email, mensagem, form) {
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            showNotification('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
            form.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
    }
    
    function showNotification(message, type) {
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => {
            notification.remove();
        });
        
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        `;
        
        Object.assign(notification.style, {
            position: 'fixed',
            top: '100px',
            right: '20px',
            background: type === 'success' ? '#4caf50' : '#f44336',
            color: 'white',
            padding: '15px 20px',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            zIndex: '10000',
            display: 'flex',
            alignItems: 'center',
            gap: '15px',
            maxWidth: '400px',
            animation: 'slideInRight 0.3s ease',
            fontFamily: 'Arial, sans-serif'
        });
        
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.remove();
        });
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
        
        document.body.appendChild(notification);
    }
    
    // ========== INICIALIZAÇÃO ==========
    function init() {
        try {
            checkImages();
            initMobileMenu();
            initSmoothScroll();
            initBackToTop();
            initScrollAnimations();
            initActiveNavigation();
            initContactForm();
            
            console.log('🚀 FIORIN Contabilidade - Site carregado com sucesso!');
        } catch (error) {
            console.error('Erro na inicialização:', error);
        }
    }
    
    init();
});

// Fallback para imagens
function handleImageError(img, initial) {
    img.style.display = 'none';
    const fotoDiv = img.parentElement;
    const fallbackInitial = initial || img.alt.charAt(0) || 'U';
    
    fotoDiv.innerHTML = `<span style="color: white; font-size: 2rem; font-weight: bold; display: flex; align-items: center; justify-content: center; height: 100%;">${fallbackInitial}</span>`;
    fotoDiv.style.background = 'linear-gradient(135deg, #A1887F, #8D6E63)';
}