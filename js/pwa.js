// Service Worker et fonctionnalités PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/service-worker.js')
            .then(registration => {
                console.log('Service Worker enregistré avec succès:', registration.scope);
            })
            .catch(error => {
                console.log('Échec de l\'enregistrement du Service Worker:', error);
            });
    });
}

// Détection de la capacité d'installation
let deferredPrompt;
const installButton = document.createElement('button');

window.addEventListener('beforeinstallprompt', (e) => {
    // Empêcher l'affichage automatique du prompt
    e.preventDefault();
    deferredPrompt = e;
    
    // Afficher un bouton d'installation personnalisé
    showInstallButton();
});

function showInstallButton() {
    installButton.innerHTML = '<i class="fas fa-download"></i> Installer l\'app';
    installButton.className = 'btn btn-primary install-btn';
    installButton.style.position = 'fixed';
    installButton.style.bottom = '100px';
    installButton.style.right = '20px';
    installButton.style.zIndex = '1000';
    
    document.body.appendChild(installButton);
    
    installButton.addEventListener('click', async () => {
        if (!deferredPrompt) return;
        
        // Afficher le prompt d'installation
        deferredPrompt.prompt();
        
        // Attendre la réponse de l'utilisateur
        const { outcome } = await deferredPrompt.userChoice;
        
        if (outcome === 'accepted') {
            console.log('Application installée par l\'utilisateur');
        } else {
            console.log('L\'utilisateur a refusé l\'installation');
        }
        
        // Réinitialiser la variable
        deferredPrompt = null;
        
        // Masquer le bouton
        installButton.style.display = 'none';
    });
}

// Vérifier si l'app est déjà installée
window.addEventListener('appinstalled', () => {
    console.log('Application installée avec succès');
    if (installButton.parentNode) {
        installButton.style.display = 'none';
    }
    
    // Afficher un message de confirmation
    showNotification('Application installée avec succès!');
});

// Fonction pour afficher des notifications
function showNotification(message) {
    if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('Portfolio Alex', {
            body: message,
            icon: '/assets/icons/icon-192.png'
        });
    }
}

// Demander la permission de notification
function requestNotificationPermission() {
    if ('Notification' in window) {
        Notification.requestPermission().then(permission => {
            console.log('Permission de notification:', permission);
        });
    }
}

// Détecter le mode hors ligne
window.addEventListener('online', () => {
    showNotification('Vous êtes de nouveau en ligne');
});

window.addEventListener('offline', () => {
    showNotification('Vous êtes hors ligne. Certaines fonctionnalités peuvent être limitées.');
});

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    // Demander la permission de notification après un délai
    setTimeout(requestNotificationPermission, 3000);
    
    // Vérifier l'état de la connexion
    if (!navigator.onLine) {
        showNotification('Mode hors ligne activé. Le contenu est disponible hors ligne.');
    }
});