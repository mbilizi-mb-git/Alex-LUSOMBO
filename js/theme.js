// Gestion du thème clair/sombre
const themeToggle = document.querySelector('.theme-toggle');
const mobileThemeToggle = document.querySelector('.mobile-theme-toggle');
const themeStyle = document.getElementById('theme-style');

// Vérifier le thème stocké dans localStorage
const currentTheme = localStorage.getItem('theme') || 'light';

// Appliquer le thème au chargement
if (currentTheme === 'dark') {
    enableDarkTheme();
} else {
    enableLightTheme();
}

// Basculer le thème
themeToggle.addEventListener('click', toggleTheme);
mobileThemeToggle.addEventListener('click', toggleTheme);

function toggleTheme() {
    if (document.body.classList.contains('dark-theme')) {
        enableLightTheme();
    } else {
        enableDarkTheme();
    }
}

function enableDarkTheme() {
    document.body.classList.add('dark-theme');
    themeStyle.setAttribute('href', 'css/dark.css');
    localStorage.setItem('theme', 'dark');
    
    // Mettre à jour les icônes
    const themeIcons = document.querySelectorAll('.theme-toggle i, .mobile-theme-toggle i');
    themeIcons.forEach(icon => {
        icon.className = 'fas fa-sun';
    });
    
    // Mettre à jour le texte du bouton mobile
    if (mobileThemeToggle) {
        mobileThemeToggle.innerHTML = '<i class="fas fa-sun"></i> Mode clair';
    }
}

function enableLightTheme() {
    document.body.classList.remove('dark-theme');
    themeStyle.setAttribute('href', '');
    localStorage.setItem('theme', 'light');
    
    // Mettre à jour les icônes
    const themeIcons = document.querySelectorAll('.theme-toggle i, .mobile-theme-toggle i');
    themeIcons.forEach(icon => {
        icon.className = 'fas fa-moon';
    });
    
    // Mettre à jour le texte du bouton mobile
    if (mobileThemeToggle) {
        mobileThemeToggle.innerHTML = '<i class="fas fa-moon"></i> Mode sombre';
    }
}