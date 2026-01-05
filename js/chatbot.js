// Chatbot Moderne - Logique principale
document.addEventListener('DOMContentLoaded', function() {
    // Éléments DOM
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-message');
    const messagesContainer = document.getElementById('messages-container');
    const newChatBtn = document.getElementById('new-chat');
    const clearChatBtn = document.getElementById('clear-chat');
    const copyChatBtn = document.getElementById('copy-chat');
    const exportChatBtn = document.getElementById('export-chat');
    const voiceInputBtn = document.getElementById('voice-input');
    const toggleThemeBtn = document.getElementById('toggle-theme');
    
    // Base de connaissances avancée
    const knowledgeBase = [
        {
            keywords: ['bonjour', 'salut', 'hello', 'coucou', 'jambo', 'hey'],
            response: `Bonjour 😊! Je suis **Alex AI**, votre assistant personnel. Je peux vous parler du parcours, des projets et des compétences d'Alex Lusombo. Comment puis-je vous aider aujourd'hui ?`,
            category: 'greeting'
        },
        {
            keywords: ['qui es', 'présente', 'toi', 'ton créateur'],
            response: `Je suis **Alex AI**, un assistant conversationnel développé pour représenter **Alex Lusombo Kyembwa**. Je suis programmé par **MB** pour répondre aux questions concernant son parcours académique et professionnel.`,
            category: 'identity'
        },
        {
            keywords: ['parcours', 'études', 'formation', 'académique', 'isp', 'bukavu'],
            response: `**Alex Lusombo** est étudiant en **Informatique de Gestion** à l'Institut Supérieur Pédagogique (ISP) de Bukavu. Il est chef de promotion BAC 1 IG et formateur d'anglais pour ses pairs. Sa formation est axée sur le développement web, la gestion de bases de données et l'intelligence artificielle.`,
            category: 'education'
        },
        {
            keywords: ['projet', 'chatisp', 'ia', 'intelligence artificielle', 'mbilizi'],
            response: `Le projet **ChatISP AI** est une initiative innovante visant à développer un assistant conversationnel intelligent adapté au contexte éducatif congolais. Il est initié par **MBILIZI MB** et Alex y contribue en tant que développeur et testeur. L'objectif est de fournir un support éducatif accessible aux étudiants.`,
            category: 'project'
        },
        {
            keywords: ['compétences', 'technique', 'programmation', 'développement', 'skills'],
            response: `**Compétences techniques d'Alex :**
            
            **🎯 Développement Web :**
            • HTML5, CSS3, JavaScript
            • Responsive Design
            • Animations modernes
            
            **🎯 Programmation :**
            • Algorithmie et logique
            • Bases de données
            • Intelligence Artificielle
            
            **🎯 Soft Skills :**
            • Leadership (Chef de promotion)
            • Enseignement (Formateur d'anglais)
            • Gestion de projet
            
            Il se spécialise actuellement dans les technologies web et l'IA.`,
            category: 'skills'
        },
        {
            keywords: ['contact', 'email', 'contacter', 'joindre', 'whatsapp'],
            response: `Vous pouvez contacter Alex via :
            
            **📧 Email :** victorhugo0857207220@gmail.com
            **📍 Localisation :** Bukavu, RDC
            **🏫 Institution :** ISP/Bukavu
            
            Pour une réponse rapide, privilégiez WhatsApp ou l'email.`,
            category: 'contact'
        },
        {
            keywords: ['merci', 'thanks', 'remercie', 'aide'],
            response: `Je vous en prie ! N'hésitez pas si vous avez d'autres questions concernant Alex ou ses projets.`,
            category: 'thanks'
        },
        {
            keywords: ['au revoir', 'bye', 'ciao', 'à plus'],
            response: `Au revoir ! N'hésitez pas à revenir si vous avez d'autres questions.`,
            category: 'farewell'
        }
    ];
    
    // Initialiser
    initChatbot();
    
    function initChatbot() {
        // Mettre à jour l'heure
        updateCurrentTime();
        setInterval(updateCurrentTime, 60000);
        
        // Charger l'historique depuis localStorage
        loadChatHistory();
        
        // Événements
        sendBtn.addEventListener('click', sendMessage);
        chatInput.addEventListener('keydown', handleKeyPress);
        newChatBtn.addEventListener('click', startNewChat);
        clearChatBtn.addEventListener('click', clearChat);
        copyChatBtn.addEventListener('click', copyChat);
        exportChatBtn.addEventListener('click', exportChat);
        voiceInputBtn.addEventListener('click', toggleVoiceInput);
        
        // Auto-resize du textarea
        chatInput.addEventListener('input', autoResize);
        
        // Focus automatique
        chatInput.focus();
    }
    
    function updateCurrentTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('fr-FR', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });
        
        const timeElements = document.querySelectorAll('.message-time');
        if (timeElements.length > 0) {
            timeElements[0].textContent = timeString;
        }
    }
    
    function autoResize() {
        chatInput.style.height = 'auto';
        chatInput.style.height = Math.min(chatInput.scrollHeight, 200) + 'px';
    }
    
    function handleKeyPress(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    }
    
    function sendMessage() {
        const message = chatInput.value.trim();
        if (!message) return;
        
        // Ajouter le message utilisateur
        addMessage(message, 'user');
        
        // Effacer l'input
        chatInput.value = '';
        autoResize();
        
        // Afficher l'indicateur de frappe
        showTypingIndicator();
        
        // Simuler un délai de traitement
        setTimeout(() => {
            // Supprimer l'indicateur de frappe
            removeTypingIndicator();
            
            // Générer la réponse
            const response = generateResponse(message);
            addMessage(response, 'ai');
            
            // Sauvegarder dans l'historique
            saveToHistory(message, response);
        }, 1000 + Math.random() * 500);
    }
    
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const now = new Date();
        const timeString = now.toLocaleTimeString('fr-FR', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });
        
        if (sender === 'ai') {
            messageDiv.innerHTML = `
                <div class="message-avatar">
                    <div class="ai-avatar-mini">
                        <i class="fas fa-brain"></i>
                    </div>
                </div>
                <div class="message-content">
                    <div class="message-header">
                        <span class="message-sender">Alex AI</span>
                        <span class="message-time">${timeString}</span>
                    </div>
                    <div class="message-text">${formatResponse(text)}</div>
                </div>
            `;
        } else {
            messageDiv.innerHTML = `
                <div class="message-avatar">
                    <div class="user-avatar">
                        <i class="fas fa-user"></i>
                    </div>
                </div>
                <div class="message-content">
                    <div class="message-header">
                        <span class="message-sender">Vous</span>
                        <span class="message-time">${timeString}</span>
                    </div>
                    <div class="message-text">${escapeHTML(text)}</div>
                </div>
            `;
        }
        
        messagesContainer.appendChild(messageDiv);
        scrollToBottom();
        
        // Animation
        messageDiv.style.animation = 'messageSlide 0.3s ease-out';
    }
    
    function showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message ai-message';
        typingDiv.id = 'typing-indicator';
        typingDiv.innerHTML = `
            <div class="message-avatar">
                <div class="ai-avatar-mini">
                    <i class="fas fa-brain"></i>
                </div>
            </div>
            <div class="typing-indicator">
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
            </div>
        `;
        
        messagesContainer.appendChild(typingDiv);
        scrollToBottom();
    }
    
    function removeTypingIndicator() {
        const typingIndicator = document.getElementById('typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }
    
    function generateResponse(userMessage) {
        const message = userMessage.toLowerCase();
        
        // Chercher une correspondance dans la base de connaissances
        for (const item of knowledgeBase) {
            for (const keyword of item.keywords) {
                if (message.includes(keyword)) {
                    return item.response;
                }
            }
        }
        
        // Réponse par défaut avec suggestions
        return `Je ne suis pas sûr de comprendre votre question. Voici ce que je peux vous dire :
        
        Je suis spécialisé dans les sujets suivants concernant **Alex Lusombo** :
        
        • **Parcours académique** (études, formation)
        • **Projets** (ChatISP AI, développement web)
        • **Compétences techniques** (programmation, IA)
        • **Contact** (comment le joindre)
        • **Fonctions** (chef de promotion, formateur)
        
        Pouvez-vous reformuler votre question en lien avec ces sujets ?`;
    }
    
    function formatResponse(text) {
        // Formater le markdown simple
        return text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\n\n/g, '</p><p>')
            .replace(/\n/g, '<br>')
            .replace(/•/g, '•')
            .replace(/🎯/g, '🎯')
            .replace(/📧/g, '📧')
            .replace(/📍/g, '📍')
            .replace(/🏫/g, '🏫');
    }
    
    function escapeHTML(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    function scrollToBottom() {
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
    
    function startNewChat() {
        if (messagesContainer.children.length > 1) { // Garder le message de bienvenue
            if (confirm('Commencer une nouvelle conversation ? L\'historique actuel sera sauvegardé.')) {
                clearChatUI();
                addWelcomeMessage();
                saveChatHistory();
            }
        }
    }
    
    function clearChat() {
        if (confirm('Effacer toute la conversation ? Cette action est irréversible.')) {
            clearChatUI();
            addWelcomeMessage();
            localStorage.removeItem('alexai_chat_history');
        }
    }
    
    function clearChatUI() {
        while (messagesContainer.children.length > 0) {
            messagesContainer.removeChild(messagesContainer.firstChild);
        }
    }
    
    function addWelcomeMessage() {
        const welcomeDiv = document.createElement('div');
        welcomeDiv.className = 'message ai-message welcome-message';
        welcomeDiv.innerHTML = `
            <div class="message-avatar">
                <div class="ai-avatar-mini">
                    <i class="fas fa-brain"></i>
                </div>
            </div>
            <div class="message-content">
                <div class="message-header">
                    <span class="message-sender">Alex AI</span>
                    <span class="message-time" id="current-time"></span>
                </div>
                <div class="message-text">
                    <p>Bonjour, je suis <strong>Alex AI</strong>, votre assistant personnel. Je peux vous renseigner sur :</p>
                    <ul>
                        <li>Le parcours et projets d'Alex Lusombo</li>
                        <li>Les technologies et compétences</li>
                        <li>Le projet ChatISP AI</li>
                        <li>Et bien plus encore</li>
                    </ul>
                    <p>Comment puis-je vous aider aujourd'hui ?</p>
                </div>
            </div>
        `;
        
        messagesContainer.appendChild(welcomeDiv);
        updateCurrentTime();
    }
    
    function saveToHistory(userMessage, aiResponse) {
        const history = JSON.parse(localStorage.getItem('alexai_chat_history') || '[]');
        history.push({
            user: userMessage,
            ai: aiResponse,
            timestamp: new Date().toISOString()
        });
        
        // Garder seulement les 100 derniers messages
        if (history.length > 100) {
            history.splice(0, history.length - 100);
        }
        
        localStorage.setItem('alexai_chat_history', JSON.stringify(history));
    }
    
    function loadChatHistory() {
        const history = JSON.parse(localStorage.getItem('alexai_chat_history') || '[]');
        
        if (history.length > 0) {
            clearChatUI();
            addWelcomeMessage();
            
            // Ajouter l'historique
            history.forEach(item => {
                addMessage(item.user, 'user');
                addMessage(item.ai, 'ai');
            });
        }
    }
    
    function saveChatHistory() {
        const messages = [];
        const messageElements = messagesContainer.querySelectorAll('.message:not(.welcome-message)');
        
        for (let i = 0; i < messageElements.length; i += 2) {
            const userMsg = messageElements[i]?.querySelector('.message-text')?.textContent;
            const aiMsg = messageElements[i + 1]?.querySelector('.message-text')?.textContent;
            
            if (userMsg && aiMsg) {
                messages.push({
                    user: userMsg,
                    ai: aiMsg,
                    timestamp: new Date().toISOString()
                });
            }
        }
        
        localStorage.setItem('alexai_chat_history', JSON.stringify(messages));
    }
    
    function copyChat() {
        const chatText = Array.from(messagesContainer.querySelectorAll('.message'))
            .map(msg => {
                const sender = msg.querySelector('.message-sender').textContent;
                const text = msg.querySelector('.message-text').textContent;
                return `${sender}: ${text}`;
            })
            .join('\n\n');
        
        navigator.clipboard.writeText(chatText)
            .then(() => {
                alert('Conversation copiée dans le presse-papier !');
            })
            .catch(err => {
                console.error('Erreur lors de la copie :', err);
            });
    }
    
    function exportChat() {
        const chatText = Array.from(messagesContainer.querySelectorAll('.message'))
            .map(msg => {
                const sender = msg.querySelector('.message-sender').textContent;
                const time = msg.querySelector('.message-time').textContent;
                const text = msg.querySelector('.message-text').textContent;
                return `[${time}] ${sender}: ${text}`;
            })
            .join('\n\n---\n\n');
        
        const blob = new Blob([chatText], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `chat-LusomboAI-MB-${new Date().toISOString().slice(0,10)}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
    
    function toggleVoiceInput() {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            const recognition = new SpeechRecognition();
            
            recognition.lang = 'fr-FR';
            recognition.interimResults = false;
            
            voiceInputBtn.classList.add('recording');
            voiceInputBtn.innerHTML = '<i class="fas fa-stop"></i>';
            
            recognition.start();
            
            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                chatInput.value = transcript;
                autoResize();
                voiceInputBtn.classList.remove('recording');
                voiceInputBtn.innerHTML = '<i class="fas fa-microphone"></i>';
            };
            
            recognition.onerror = () => {
                voiceInputBtn.classList.remove('recording');
                voiceInputBtn.innerHTML = '<i class="fas fa-microphone"></i>';
            };
            
            recognition.onend = () => {
                voiceInputBtn.classList.remove('recording');
                voiceInputBtn.innerHTML = '<i class="fas fa-microphone"></i>';
            };
        } else {
            alert('La reconnaissance vocale n\'est pas supportée par votre navigateur.');
        }
    }
    
    // Exposer les fonctions globalement pour le débogage
    window.chatbot = {
        sendMessage,
        clearChat,
        startNewChat,
        copyChat,
        exportChat
    };
});