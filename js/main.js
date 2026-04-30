document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initScrollAnimations();
    initChatbot();
    initLeadForm();
    initSmoothScroll();
});

function initNavigation() {
    const nav = document.querySelector('.nav');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
        });
    }
}

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

function initChatbot() {
    const chatbotToggle = document.querySelector('.chatbot-toggle');
    const chatbotWindow = document.querySelector('.chatbot-window');
    const chatbotInput = document.querySelector('.chatbot-input input');
    const chatbotSendBtn = document.querySelector('.chatbot-input button');
    const chatbotMessages = document.querySelector('.chatbot-messages');
    
    if (!chatbotToggle || !chatbotWindow) return;
    
    const responses = {
        'services': 'We offer AI Agents, Decision Intelligence Systems, Business Automation, Custom AI Development, and AI Consulting. Each solution is tailored to your business needs. Would you like to book a consultation?',
        'pricing': 'Our pricing starts from ₹25,000 for Starter and goes up to ₹7,00,000+ for enterprise solutions. We also offer monthly retainers starting at ₹20,000/month.',
        'contact': 'You can reach us via the contact form or book a free consultation. We typically respond within 24 hours.',
        'default': 'Thanks for your message! For detailed information, I recommend booking a free consultation where our team can provide personalized recommendations.'
    };
    
    const greeting = 'Hello! I\'m Devagaya AI\'s assistant. I can help with:\n• AI services information\n• Pricing and packages\n• Booking a consultation\n\nHow can I assist you?';
    
    chatbotToggle.addEventListener('click', () => {
        chatbotWindow.classList.toggle('active');
        if (chatbotWindow.classList.contains('active') && !chatbotMessages.children.length) {
            addMessage('bot', greeting);
        }
    });
    
    function sendMessage() {
        const message = chatbotInput.value.trim();
        if (!message) return;
        
        addMessage('user', message);
        chatbotInput.value = '';
        
        setTimeout(() => {
            const lowerMessage = message.toLowerCase();
            let response = responses.default;
            
            if (lowerMessage.includes('service') || lowerMessage.includes('offer') || lowerMessage.includes('what')) {
                response = responses.services;
            } else if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('package')) {
                response = responses.pricing;
            } else if (lowerMessage.includes('contact') || lowerMessage.includes('email') || lowerMessage.includes('reach')) {
                response = responses.contact;
            } else if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
                response = greeting;
            }
            
            addMessage('bot', response);
        }, 1000);
    }
    
    function addMessage(type, text) {
        const messageEl = document.createElement('div');
        messageEl.className = `message ${type}`;
        messageEl.textContent = text;
        chatbotMessages.appendChild(messageEl);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }
    
    if (chatbotSendBtn) {
        chatbotSendBtn.addEventListener('click', sendMessage);
    }
    
    if (chatbotInput) {
        chatbotInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
}

function initLeadForm() {
    const modalOverlay = document.querySelector('.modal-overlay');
    const modalClose = document.querySelector('.modal-close');
    const ctaButtons = document.querySelectorAll('[data-modal]');
    const leadForm = document.querySelector('#lead-form');
    
    if (!modalOverlay) return;
    
    ctaButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            modalOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });
    
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });
    
    function closeModal() {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(leadForm);
            const data = Object.fromEntries(formData);
            
            console.log('Form submitted:', data);
            
            const modal = modalOverlay.querySelector('.modal');
            modal.innerHTML = `
                <div style="text-align: center; padding: 2.5rem 0;">
                    <div style="font-size: 3rem; margin-bottom: 1.5rem;">✓</div>
                    <h2 style="margin-bottom: 0.75rem;">Thank You!</h2>
                    <p style="color: var(--muted-foreground); margin-bottom: 1.5rem;">
                        We'll be in touch within 24 hours to discuss your AI strategy.
                    </p>
                    <button class="btn btn-primary" onclick="location.reload()">
                        Close
                    </button>
                </div>
            `;
        });
    }
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}