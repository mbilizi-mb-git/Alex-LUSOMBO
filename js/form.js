// Validation et gestion du formulaire Formspree
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('form-message');
    
    if (!contactForm) return;
    
    // Validation en temps réel
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    
    if (nameInput) {
        nameInput.addEventListener('blur', validateName);
        nameInput.addEventListener('input', clearError);
    }
    
    if (emailInput) {
        emailInput.addEventListener('blur', validateEmail);
        emailInput.addEventListener('input', clearError);
    }
    
    if (messageInput) {
        messageInput.addEventListener('blur', validateMessage);
        messageInput.addEventListener('input', clearError);
    }
    
    // Gestion de la soumission avec AJAX
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        if (!validateContactForm()) {
            showFormMessage('Veuillez corriger les erreurs ci-dessus.', 'error');
            return;
        }
        
        // Afficher un indicateur de chargement
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
        submitBtn.disabled = true;
        
        try {
            const formData = new FormData(this);
            const response = await fetch(this.action, {
                method: this.method,
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                showFormMessage('✅ Message envoyé avec succès ! Je vous répondrai dans les plus brefs délais.', 'success');
                contactForm.reset();
            } else {
                const error = await response.json();
                if (error.errors) {
                    const errorMessages = error.errors.map(err => err.message).join(', ');
                    showFormMessage('❌ ' + errorMessages, 'error');
                } else {
                    showFormMessage('❌ Une erreur est survenue lors de l\'envoi du message.', 'error');
                }
            }
        } catch (error) {
            console.error('Erreur:', error);
            showFormMessage('❌ Erreur de connexion. Veuillez réessayer plus tard.', 'error');
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
    
    // Fonctions de validation
    function validateName() {
        const name = document.getElementById('name');
        const error = document.getElementById('name-error');
        
        if (!name.value.trim()) {
            showError(error, 'Le nom est requis');
            return false;
        }
        
        if (name.value.trim().length < 2) {
            showError(error, 'Le nom doit contenir au moins 2 caractères');
            return false;
        }
        
        hideError(error);
        return true;
    }
    
    function validateEmail() {
        const email = document.getElementById('email');
        const error = document.getElementById('email-error');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!email.value.trim()) {
            showError(error, 'L\'email est requis');
            return false;
        }
        
        if (!emailRegex.test(email.value)) {
            showError(error, 'Veuillez entrer un email valide');
            return false;
        }
        
        hideError(error);
        return true;
    }
    
    function validateMessage() {
        const message = document.getElementById('message');
        const error = document.getElementById('message-error');
        
        if (!message.value.trim()) {
            showError(error, 'Le message est requis');
            return false;
        }
        
        if (message.value.trim().length < 10) {
            showError(error, 'Le message doit contenir au moins 10 caractères');
            return false;
        }
        
        hideError(error);
        return true;
    }
    
    // Validation complète
    function validateContactForm() {
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isMessageValid = validateMessage();
        
        return isNameValid && isEmailValid && isMessageValid;
    }
    
    // Fonctions utilitaires
    function showError(errorElement, message) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
    
    function hideError(errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
    
    function clearError(e) {
        const errorId = e.target.id + '-error';
        const errorElement = document.getElementById(errorId);
        if (errorElement) {
            hideError(errorElement);
        }
    }
    
    function showFormMessage(text, type) {
        if (!formMessage) return;
        formMessage.textContent = text;
        formMessage.className = 'form-message ' + type;
        formMessage.style.display = 'block';
        
        if (type === 'success') {
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        }
    }
});