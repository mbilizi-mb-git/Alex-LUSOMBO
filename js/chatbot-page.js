// Chatbot Page Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize time display
    updateCurrentTime();
    setInterval(updateCurrentTime, 60000); // Update every minute
    
    // Chat elements
    const chatMessages = document.getElementById('chatbot-messages');
    const chatInput = document.getElementById('chatbot-input');
    const sendBtn = document.getElementById('chatbot-send');
    const quickQuestionBtns = document.querySelectorAll('.quick-question-btn');
    const voiceBtn = document.getElementById('voice-input-btn');
    
    // Update current time function
    function updateCurrentTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('fr-FR', {
            hour: '2-digit',
            minute: '2-digit'
        });
        const timeElement = document.getElementById('current-time');
        if (timeElement) {
            timeElement.textContent = timeString;
        }
    }
    
    // Add message to chat
    function addMessage(text, sender, delay = 0) {
        setTimeout(() => {
            const messageDiv = document.createElement('div');
            messageDiv.className = `message ${sender}`;
            
            const messageHeader = document.createElement('div');
            messageHeader.className = 'message-header';
            
            const senderSpan = document.createElement('span');
            senderSpan.className = 'sender';
            senderSpan.textContent = sender === 'bot' ? 'Alex AI' : 'Vous';
            
            const timeSpan = document.createElement('span');
            timeSpan.className = 'time';
            timeSpan.textContent = new Date().toLocaleTimeString('fr-FR', {
                hour: '2-digit',
                minute: '2-digit'
            });
            
            messageHeader.appendChild(senderSpan);
            messageHeader.appendChild(timeSpan);
            
            const messageP = document.createElement('p');
            messageP.textContent = text;
            
            messageDiv.appendChild(messageHeader);
            messageDiv.appendChild(messageP);
            
            chatMessages.appendChild(messageDiv);
            
            // Scroll to bottom
            chatMessages.scrollTop = chatMessages.scrollHeight;
            
            // Add animation
            messageDiv.style.opacity = '0';
            messageDiv.style.transform = sender === 'bot' ? 'translateX(-20px)' : 'translateX(20px)';
            
            setTimeout(() => {
                messageDiv.style.transition = 'opacity 0.3s, transform 0.3s';
                messageDiv.style.opacity = '1';
                messageDiv.style.transform = 'translateX(0)';
            }, 10);
        }, delay);
    }
    
    // Process user question
    function processQuestion(question) {
        // Use the advanced chatbot logic from chatbot-advanced.js
        if (window.semanticVectorizer && window.fuzzySearch) {
            return window.fuzzySearch(question);
        }
        
        // Fallback responses
        const responses = {
            'qui': "Alex Lusombo Kyembwa est un étudiant en Informatique de Gestion à l'ISP/Bukavu. Il est chef de promotion BAC 1 IG, formateur d'anglais, fondateur d'un club académique et passionné de programmation informatique.",
            'fonctions': "Alex occupe plusieurs fonctions importantes: 1) Chef de promotion BAC 1 IG, 2) Formateur d'anglais pour les étudiants de BAC 1 IG, 3) Fondateur et animateur d'un club académique, 4) Passionné de programmation informatique, 5) Contributeur au projet ChatISP AI.",
            'contact': "Vous pouvez contacter Alex par email: victorhugo0857207220@gmail.com. Vous pouvez également utiliser le formulaire de contact sur le site principal ou le contacter via ses réseaux sociaux.",
            'projet': "Alex collabore actuellement sur le projet ChatISP AI, une intelligence artificielle adaptée au contexte éducatif congolais. Ce projet est initié par MBILIZI MB et vise à créer un assistant conversationnel pour les étudiants.",
            'etudes': "Alex étudie l'Informatique de Gestion à l'Institut Supérieur Pédagogique (ISP) de Bukavu. Il est actuellement en BAC 1 et excelle académiquement tout en assumant des responsabilités de leadership.",
            'competences': "Alex développe ses compétences en programmation web avec HTML, CSS, JavaScript, et s'intéresse aux technologies modernes comme les PWA et l'intelligence artificielle."
        };
        
        // Simple keyword matching as fallback
        const lowerQuestion = question.toLowerCase();
        
        if (lowerQuestion.includes('qui') || lowerQuestion.includes('identité')) {
            return responses.qui;
        } else if (lowerQuestion.includes('fonction') || lowerQuestion.includes('rôle')) {
            return responses.fonctions;
        } else if (lowerQuestion.includes('contact') || lowerQuestion.includes('email')) {
            return responses.contact;
        } else if (lowerQuestion.includes('projet') || lowerQuestion.includes('chatisp')) {
            return responses.projet;
        } else if (lowerQuestion.includes('étude') || lowerQuestion.includes('école')) {
            return responses.etudes;
        } else if (lowerQuestion.includes('compétence') || lowerQuestion.includes('programmation')) {
            return responses.competences;
        } else {
            return "Je suis désolé, je n'ai pas compris votre question. Pourriez-vous reformuler ? Je peux vous parler d'Alex Lusombo, de ses études, de ses fonctions, de ses projets ou de comment le contacter.";
        }
    }
    
    // Handle sending messages
    function sendMessage() {
        const question = chatInput.value.trim();
        
        if (question) {
            // Add user message
            addMessage(question, 'user');
            
            // Clear input
            chatInput.value = '';
            
            // Simulate thinking delay
            setTimeout(() => {
                // Get bot response
                const response = processQuestion(question);
                
                // Add bot message with typing effect
                simulateTyping(response, 'bot', 800);
            }, 500);
        }
    }
    
    // Simulate typing effect for bot messages
    function simulateTyping(text, sender, delay = 0) {
        setTimeout(() => {
            const messageDiv = document.createElement('div');
            messageDiv.className = `message ${sender}`;
            
            const messageHeader = document.createElement('div');
            messageHeader.className = 'message-header';
            
            const senderSpan = document.createElement('span');
            senderSpan.className = 'sender';
            senderSpan.textContent = 'Alex AI';
            
            const timeSpan = document.createElement('span');
            timeSpan.className = 'time';
            timeSpan.textContent = new Date().toLocaleTimeString('fr-FR', {
                hour: '2-digit',
                minute: '2-digit'
            });
            
            messageHeader.appendChild(senderSpan);
            messageHeader.appendChild(timeSpan);
            
            const messageP = document.createElement('p');
            messageDiv.appendChild(messageHeader);
            messageDiv.appendChild(messageP);
            
            chatMessages.appendChild(messageDiv);
            
            // Scroll to bottom
            chatMessages.scrollTop = chatMessages.scrollHeight;
            
            // Typewriter effect
            let index = 0;
            const typingSpeed = 30; // ms per character
            
            function typeCharacter() {
                if (index < text.length) {
                    messageP.textContent += text.charAt(index);
                    index++;
                    chatMessages.scrollTop = chatMessages.scrollHeight;
                    setTimeout(typeCharacter, typingSpeed);
                }
            }
            
            // Start typing after a short delay
            setTimeout(typeCharacter, 100);
        }, delay);
    }
    
    // Event listeners
    sendBtn.addEventListener('click', sendMessage);
    
    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    // Quick question buttons
    quickQuestionBtns.forEach(button => {
        button.addEventListener('click', function() {
            const questionType = this.getAttribute('data-question');
            const questions = {
                'qui': "Qui est Alex Lusombo ?",
                'fonctions': "Quelles sont tes fonctions ?",
                'projet': "Parle-moi du projet ChatISP AI",
                'contact': "Comment puis-je contacter Alex ?",
                'etudes': "Quelles sont tes études ?",
                'competences': "Quelles sont tes compétences techniques ?"
            };
            
            const question = questions[questionType] || "Parle-moi de toi";
            
            // Add as user message
            addMessage(question, 'user');
            
            // Get and add bot response
            setTimeout(() => {
                const response = processQuestion(question);
                simulateTyping(response, 'bot', 300);
            }, 500);
        });
    });
    
    // Voice input button (simulated)
    voiceBtn.addEventListener('click', function() {
        if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
            addMessage("La reconnaissance vocale n'est pas supportée par votre navigateur. Veuillez utiliser le clavier.", 'bot');
            return;
        }
        
        // Visual feedback
        voiceBtn.innerHTML = '<i class="fas fa-circle"></i> Écoute...';
        voiceBtn.style.background = 'var(--accent-color)';
        voiceBtn.style.color = 'white';
        
        // Simulate voice recognition (in a real implementation, use Web Speech API)
        setTimeout(() => {
            const sampleQuestions = [
                "Qui est Alex Lusombo ?",
                "Parle-moi de tes projets",
                "Comment te contacter ?",
                "Quelles sont tes compétences ?"
            ];
            
            const randomQuestion = sampleQuestions[Math.floor(Math.random() * sampleQuestions.length)];
            
            // Add the "recognized" question
            addMessage(randomQuestion, 'user');
            
            // Reset button
            voiceBtn.innerHTML = '<i class="fas fa-microphone"></i> Voix';
            voiceBtn.style.background = '';
            voiceBtn.style.color = '';
            
            // Get response
            setTimeout(() => {
                const response = processQuestion(randomQuestion);
                simulateTyping(response, 'bot', 500);
            }, 800);
        }, 1500);
    });
    
    // Input focus effect
    chatInput.addEventListener('focus', function() {
        this.parentElement.style.boxShadow = '0 0 0 3px rgba(67, 97, 238, 0.1)';
    });
    
    chatInput.addEventListener('blur', function() {
        this.parentElement.style.boxShadow = 'none';
    });
    
    // Auto-focus input on page load
    chatInput.focus();
    
    // Add some initial conversation if empty
    setTimeout(() => {
        if (chatMessages.children.length === 1) { // Only welcome message
            addMessage("Bonjour Alex AI ! Peux-tu te présenter ?", 'user', 2000);
            
            setTimeout(() => {
                const response = "Avec plaisir ! Je suis Alex AI, l'assistant virtuel d'Alex Lusombo Kyembwa. Je peux vous renseigner sur son parcours académique à l'ISP/Bukavu, ses fonctions (chef de promotion, formateur d'anglais), ses projets technologiques comme ChatISP AI, et comment le contacter. Que souhaitez-vous savoir ?";
                simulateTyping(response, 'bot', 800);
            }, 2500);
        }
    }, 3000);
});