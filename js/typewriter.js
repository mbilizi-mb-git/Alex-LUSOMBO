// Typewriter Animation for Hero Section - Version Aléatoire Infinie
document.addEventListener('DOMContentLoaded', function() {
    console.log('Random Infinite Typewriter script loaded');
    
    // Récupérer les éléments
    const titleElement = document.getElementById('typewriter-title');
    const subtitleElement = document.getElementById('typewriter-subtitle');
    const descriptionElement = document.getElementById('typewriter-description');
    const heroButtons = document.querySelector('.hero-buttons');
    const cursors = document.querySelectorAll('.cursor');
    
    // Tableaux de textes aléatoires pour chaque élément
    const titleTexts = [
        "Alex Lusombo Kyembwa",
        "Développeur Passionné",
        "Étudiant en Informatique",
        "Leader Académique",
        "Innovateur Technologique"
    ];
    
    const subtitleTexts = [
        "Étudiant en Informatique de Gestion & Passionné de Technologie",
        "Chef de Promotion & Formateur d'Anglais",
        "Développeur Web & IA Enthousiaste",
        "Futur Expert en Systèmes d'Information",
        "Passionné par l'Innovation Digitale"
    ];
    
    const descriptionTexts = [
        "Chef de promotion BAC 1 IG à l'ISP/Bukavu, formateur d'anglais et contributeur au projet ChatISP AI.",
        "Actuellement en formation en Informatique de Gestion avec spécialisation en développement web et intelligence artificielle.",
        "Engagé dans des projets innovants qui combinent technologie et éducation pour transformer l'apprentissage.",
        "Passionné par le développement de solutions numériques adaptées au contexte éducatif africain.",
        "Toujours à la recherche de nouvelles opportunités pour développer mes compétences en programmation et leadership."
    ];
    
    // Palette de couleurs aléatoires
    const colors = [
        "#4361ee", // Bleu
        "#7209b7", // Violet
        "#f72585", // Rose
        "#4cc9f0", // Cyan
        "#3a0ca3", // Indigo
        "#2a9d8f", // Vert
        "#e63946", // Rouge
        "#ff9e00", // Orange
        "#06d6a0", // Vert menthe
        "#8338ec"  // Violet foncé
    ];
    
    // Vérifier que les éléments existent
    if (!titleElement || !subtitleElement || !descriptionElement) {
        console.error('Typewriter elements not found!');
        
        // Fallback: Afficher le texte directement
        if (titleElement) titleElement.textContent = titleTexts[0];
        if (subtitleElement) subtitleElement.textContent = subtitleTexts[0];
        if (descriptionElement) descriptionElement.textContent = descriptionTexts[0];
        if (heroButtons) heroButtons.style.opacity = '1';
        
        return;
    }
    
    console.log('Typewriter elements found, starting random infinite animation');
    
    // Fonction pour obtenir un texte aléatoire
    function getRandomText(textArray) {
        return textArray[Math.floor(Math.random() * textArray.length)];
    }
    
    // Fonction pour obtenir une couleur aléatoire
    function getRandomColor() {
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    // Fonction pour appliquer une couleur aléatoire à un élément
    function applyRandomColor(element) {
        const color = getRandomColor();
        element.style.color = color;
        element.style.transition = 'color 0.5s ease';
        
        // Appliquer aussi au curseur si disponible
        const cursor = element.nextElementSibling;
        if (cursor && cursor.classList.contains('cursor')) {
            cursor.style.color = color;
            cursor.style.transition = 'color 0.5s ease';
        }
    }
    
    // Fonction pour l'effet d'écriture avec couleur aléatoire
    function typeWriterWithColor(element, text, speed, onComplete) {
        let i = 0;
        element.textContent = '';
        
        // Appliquer une couleur aléatoire au début
        applyRandomColor(element);
        
        function type() {
            if (i < text.length) {
                // Changement de couleur aléatoire pendant l'écriture (optionnel)
                if (Math.random() > 0.97) { // 3% de chance à chaque caractère
                    applyRandomColor(element);
                }
                
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            } else if (onComplete) {
                // Changer de couleur à la fin de l'écriture
                setTimeout(() => {
                    applyRandomColor(element);
                    setTimeout(onComplete, 1000); // Pause avant effacement
                }, 500);
            }
        }
        
        type();
    }
    
    // Fonction pour effacer le texte
    function eraseText(element, speed, onComplete) {
        let text = element.textContent;
        let length = text.length;
        
        function erase() {
            if (length > 0) {
                // Changement de couleur aléatoire pendant l'effacement
                if (Math.random() > 0.97) {
                    applyRandomColor(element);
                }
                
                element.textContent = text.substring(0, length - 1);
                length--;
                setTimeout(erase, speed / 2); // Effacement plus rapide
            } else if (onComplete) {
                // Dernier changement de couleur
                applyRandomColor(element);
                setTimeout(onComplete, 500);
            }
        }
        
        erase();
    }
    
    // Fonction pour boucle d'animation infinie
    function startInfiniteTypewriter(element, textArray, baseSpeed) {
        let isTyping = false;
        
        function cycle() {
            if (!isTyping) {
                isTyping = true;
                
                // Choisir un texte aléatoire
                const text = getRandomText(textArray);
                
                // Écrire avec une vitesse légèrement aléatoire
                const speed = baseSpeed + Math.random() * 30 - 15;
                
                typeWriterWithColor(element, text, speed, () => {
                    // Pause après écriture
                    setTimeout(() => {
                        eraseText(element, speed, () => {
                            isTyping = false;
                            // Pause avant prochain cycle
                            setTimeout(cycle, 1000 + Math.random() * 2000);
                        });
                    }, 1000 + Math.random() * 2000);
                });
            }
        }
        
        // Démarrer le premier cycle
        setTimeout(cycle, Math.random() * 2000);
    }
    
    // Afficher les boutons immédiatement
    if (heroButtons) {
        heroButtons.style.opacity = '1';
        heroButtons.style.display = 'flex';
    }
    
    // Démarrer les animations infinies avec des délais aléatoires
    startInfiniteTypewriter(titleElement, titleTexts, 80);
    setTimeout(() => {
        startInfiniteTypewriter(subtitleElement, subtitleTexts, 60);
    }, 1500 + Math.random() * 2000);
    
    setTimeout(() => {
        startInfiniteTypewriter(descriptionElement, descriptionTexts, 40);
    }, 3000 + Math.random() * 2000);
    
    // Animation de clignotement des curseurs avec couleur aléatoire
    if (cursors.length > 0) {
        // Appliquer une couleur initiale aux curseurs
        cursors.forEach(cursor => {
            applyRandomColor(cursor);
        });
        
        // Animation de clignotement
        setInterval(() => {
            cursors.forEach(cursor => {
                cursor.style.opacity = cursor.style.opacity === '0' ? '1' : '0';
                
                // Changement de couleur aléatoire occasionnel
                if (Math.random() > 0.98) {
                    applyRandomColor(cursor);
                }
            });
        }, 500);
        
        // Changer la couleur des curseurs régulièrement
        setInterval(() => {
            cursors.forEach(cursor => {
                applyRandomColor(cursor);
            });
        }, 5000 + Math.random() * 5000);
    }
    
    // Fonction pour prévisualiser toutes les couleurs (optionnel)
    function previewColors() {
        let index = 0;
        setInterval(() => {
            const color = colors[index];
            document.querySelectorAll('#typewriter-title, #typewriter-subtitle, #typewriter-description, .cursor')
                .forEach(el => {
                    el.style.color = color;
                    el.style.transition = 'color 1s ease';
                });
            
            index = (index + 1) % colors.length;
        }, 2000);
    }
    
    // Décommenter pour voir toutes les couleurs défiler (effet démo)
    // previewColors();
    
    // Export des fonctions pour debug
    window.typewriter = {
        getRandomColor,
        getRandomText,
        applyRandomColor,
        titleTexts,
        subtitleTexts,
        descriptionTexts,
        colors
    };
    
    console.log('Random Infinite Typewriter animation started successfully');
});