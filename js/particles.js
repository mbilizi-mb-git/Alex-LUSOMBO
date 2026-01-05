// Système de particules pour l'arrière-plan Hero
document.addEventListener('DOMContentLoaded', function() {
    console.log('Particles system loaded');
    
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) {
        console.error('Canvas for particles not found');
        return;
    }
    
    const ctx = canvas.getContext('2d');
    
    // Ajuster la taille du canvas
    function resizeCanvas() {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    }
    
    // Initialiser la taille
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Configuration des particules
    const particles = [];
    const particleCount = 80; // Nombre de particules
    const colors = [
        'rgba(67, 97, 238, 0.7)',    // Bleu primaire
        'rgba(114, 9, 183, 0.5)',    // Violet
        'rgba(247, 37, 133, 0.4)',   // Rose
        'rgba(76, 201, 240, 0.6)',   // Cyan
        'rgba(255, 255, 255, 0.8)'   // Blanc
    ];
    
    // Classe Particule
    class Particle {
        constructor() {
            this.reset();
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
        }
        
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * 0.5 - 0.25;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.opacity = Math.random() * 0.5 + 0.3;
            this.flickerSpeed = Math.random() * 0.02 + 0.005;
            this.flicker = Math.random() * Math.PI * 2;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            // Effet de scintillement
            this.flicker += this.flickerSpeed;
            const flickerOpacity = 0.3 + 0.2 * Math.sin(this.flicker);
            
            // Rebond sur les bords
            if (this.x > canvas.width) {
                this.x = 0;
            } else if (this.x < 0) {
                this.x = canvas.width;
            }
            
            if (this.y > canvas.height) {
                this.y = 0;
            } else if (this.y < 0) {
                this.y = canvas.height;
            }
            
            // Dessiner la particule
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color.replace(/[\d\.]+\)$/g, flickerOpacity + ')');
            ctx.fill();
            
            // Dessiner une petite lueur autour
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
            ctx.fillStyle = this.color.replace(/[\d\.]+\)$/g, (flickerOpacity * 0.3) + ')');
            ctx.fill();
        }
    }
    
    // Créer les particules
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    // Fonction d'animation
    function animate() {
        // Effacer le canvas avec un fond semi-transparent pour créer un effet de traînée
        ctx.fillStyle = 'rgba(10, 14, 42, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Mettre à jour et dessiner chaque particule
        particles.forEach(particle => {
            particle.update();
        });
        
        // Dessiner des connexions entre particules proches
        ctx.strokeStyle = 'rgba(67, 97, 238, 0.1)';
        ctx.lineWidth = 0.5;
        
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 100) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    // Plus la distance est petite, plus la ligne est opaque
                    ctx.globalAlpha = 0.2 * (1 - distance / 100);
                    ctx.stroke();
                    ctx.globalAlpha = 1;
                }
            }
        }
        
        requestAnimationFrame(animate);
    }
    
    // Démarrer l'animation
    animate();
    
    console.log(`Particles system started with ${particleCount} particles`);
    
    // Fonction pour ajouter une explosion de particules (optionnel)
    window.createParticleBurst = function(x, y, count = 20) {
        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                const particle = new Particle();
                particle.x = x;
                particle.y = y;
                particle.speedX = Math.random() * 4 - 2;
                particle.speedY = Math.random() * 4 - 2;
                particle.size = Math.random() * 1.5 + 0.5;
                particles.push(particle);
                
                // Supprimer après un certain temps
                setTimeout(() => {
                    const index = particles.indexOf(particle);
                    if (index > -1) {
                        particles.splice(index, 1);
                    }
                }, 1000);
            }, i * 10);
        }
    };
});