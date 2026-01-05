// Menu hamburger
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
const closeMenu = document.querySelector('.close-menu');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle du menu mobile
hamburger.addEventListener('click', () => {
    mobileMenu.classList.add('active');
    document.body.style.overflow = 'hidden';
});

closeMenu.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Fermer le menu en cliquant sur un lien
mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
        
        // Mettre à jour les liens actifs
        mobileNavLinks.forEach(item => item.classList.remove('active'));
        link.classList.add('active');
    });
});

// Navigation active sur scroll
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            // Mettre à jour les liens du menu desktop
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
            
            // Mettre à jour les liens du menu mobile
            mobileNavLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    // Mettre à jour le lien actif au chargement
    updateActiveNavLink();
    
    // Animation au défilement
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observer les éléments à animer
    const elementsToAnimate = document.querySelectorAll('.function-card, .detail-item, .project-card');
    elementsToAnimate.forEach(el => observer.observe(el));
    
    // Fermer le menu mobile en cliquant à l'extérieur
    mobileMenu.addEventListener('click', (e) => {
        if (e.target === mobileMenu) {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
});

// Écouter le défilement pour mettre à jour les liens actifs
window.addEventListener('scroll', updateActiveNavLink);

// Gestion des formulaires
const contactForm = document.getElementById('contactForm');
const emailjsForm = document.getElementById('emailjsForm');

// Validation du formulaire de contact
function validateForm(form) {
    let isValid = true;
    const name = form.querySelector('#name');
    const email = form.querySelector('#email');
    const message = form.querySelector('#message');
    
    // Réinitialiser les messages d'erreur
    const errorElements = form.querySelectorAll('.error-message');
    errorElements.forEach(el => {
        el.textContent = '';
        el.style.display = 'none';
    });
    
    // Validation du nom
    if (!name.value.trim()) {
        const error = form.querySelector('#name-error');
        error.textContent = 'Le nom est requis';
        error.style.display = 'block';
        isValid = false;
    }
    
    // Validation de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) {
        const error = form.querySelector('#email-error');
        error.textContent = 'L\'email est requis';
        error.style.display = 'block';
        isValid = false;
    } else if (!emailRegex.test(email.value)) {
        const error = form.querySelector('#email-error');
        error.textContent = 'Veuillez entrer un email valide';
        error.style.display = 'block';
        isValid = false;
    }
    
    // Validation du message
    if (!message.value.trim()) {
        const error = form.querySelector('#message-error');
        error.textContent = 'Le message est requis';
        error.style.display = 'block';
        isValid = false;
    } else if (message.value.trim().length < 10) {
        const error = form.querySelector('#message-error');
        error.textContent = 'Le message doit contenir au moins 10 caractères';
        error.style.display = 'block';
        isValid = false;
    }
    
    return isValid;
}

// Gestion de l'envoi du formulaire PHP avec AJAX
if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        if (validateForm(this)) {
            // Afficher un indicateur de chargement
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
            submitBtn.disabled = true;
            
            try {
                // Récupérer les données du formulaire
                const formData = new FormData(this);
                
                // Envoyer les données via fetch
                const response = await fetch(this.action, {
                    method: this.method,
                    body: formData
                });
                
                const result = await response.json();
                
                // Afficher le message de résultat
                const messageDiv = document.getElementById('form-message');
                
                if (result.success) {
                    showFormMessage('Message envoyé avec succès! Je vous répondrai dans les plus brefs délais.', 'success');
                    contactForm.reset();
                } else {
                    // Afficher les erreurs de validation côté serveur
                    if (result.errors) {
                        for (const field in result.errors) {
                            const errorElement = document.getElementById(`${field}-error`);
                            if (errorElement) {
                                showError(errorElement, result.errors[field]);
                            }
                        }
                        showFormMessage('Veuillez corriger les erreurs ci-dessus.', 'error');
                    } else {
                        showFormMessage(result.message || 'Une erreur est survenue lors de l\'envoi du message.', 'error');
                    }
                }
            } catch (error) {
                console.error('Erreur:', error);
                showFormMessage('Erreur de connexion. Veuillez réessayer plus tard.', 'error');
            } finally {
                // Restaurer le bouton
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }
        }
    });
}

function showFormMessage(text, type) {
    const messageDiv = document.getElementById('form-message');
    messageDiv.textContent = text;
    messageDiv.className = 'form-message ' + type;
    messageDiv.style.display = 'block';
    
    // Masquer le message après 5 secondes (sauf pour les erreurs de validation)
    if (type === 'success') {
        setTimeout(() => {
            messageDiv.style.display = 'none';
        }, 5000);
    }
}