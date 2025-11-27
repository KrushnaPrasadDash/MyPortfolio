// Navigation functionality
const navLinks = document.querySelectorAll('.nav-link');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
        
        navMenu.classList.remove('active');
    });
});

// Update active nav link on scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.section');
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
        const top = section.offsetTop;
        const bottom = top + section.offsetHeight;
        const id = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${id}"]`);

        if (scrollPos >= top && scrollPos <= bottom) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) navLink.classList.add('active');
        }
    });
});

// Dynamic typing text
const typingTexts = [
    'a Coder',
    'an Engineering Student',
    'an Explorer',
    'a Problem Solver'
];

let currentTextIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;
const typingElement = document.getElementById('typing-text');

function typeText() {
    const currentText = typingTexts[currentTextIndex];
    
    if (isDeleting) {
        typingElement.textContent = currentText.substring(0, currentCharIndex - 1);
        currentCharIndex--;
    } else {
        typingElement.textContent = currentText.substring(0, currentCharIndex + 1);
        currentCharIndex++;
    }

    if (!isDeleting && currentCharIndex === currentText.length) {
        setTimeout(() => {
            isDeleting = true;
        }, 2000);
    } else if (isDeleting && currentCharIndex === 0) {
        isDeleting = false;
        currentTextIndex = (currentTextIndex + 1) % typingTexts.length;
    }

    const typingSpeed = isDeleting ? 50 : 100;
    setTimeout(typeText, typingSpeed);
}

typeText();

// Skill progress bars animation
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBar = entry.target;
            const progress = progressBar.getAttribute('data-progress');
            progressBar.style.width = progress + '%';
            observer.unobserve(progressBar);
        }
    });
}, observerOptions);

document.querySelectorAll('.skill-progress').forEach(bar => {
    observer.observe(bar);
});

// EmailJS Configuration
// Load config if available, otherwise use defaults
let emailjsConfig = {
    publicKey: 'YOUR_PUBLIC_KEY',
    serviceId: 'YOUR_SERVICE_ID',
    templateId: 'YOUR_TEMPLATE_ID',
    toEmail: 'krushnaprasad2007@gmail.com'
};

// Try to load from config.js
if (typeof CONFIG !== 'undefined' && CONFIG.EMAILJS) {
    emailjsConfig = {
        publicKey: CONFIG.EMAILJS.PUBLIC_KEY || 'YOUR_PUBLIC_KEY',
        serviceId: CONFIG.EMAILJS.SERVICE_ID || 'YOUR_SERVICE_ID',
        templateId: CONFIG.EMAILJS.TEMPLATE_ID || 'YOUR_TEMPLATE_ID',
        toEmail: CONFIG.EMAILJS.TO_EMAIL || 'krushnaprasad2007@gmail.com'
    };
}

// Initialize EmailJS
if (emailjsConfig.publicKey !== 'YOUR_PUBLIC_KEY') {
    emailjs.init(emailjsConfig.publicKey);
}

// Contact Form Submission
const contactForm = document.getElementById('contact-form');
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };

    // Check if EmailJS is configured
    if (emailjsConfig.publicKey === 'YOUR_PUBLIC_KEY' || 
        emailjsConfig.serviceId === 'YOUR_SERVICE_ID' || 
        emailjsConfig.templateId === 'YOUR_TEMPLATE_ID') {
        // Fallback: Open mailto link
        const mailtoLink = `mailto:${emailjsConfig.toEmail}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`From: ${formData.name} (${formData.email})\n\n${formData.message}`)}`;
        window.location.href = mailtoLink;
        alert('Opening your email client. If it doesn\'t open, please send an email to krushnaprasad2007@gmail.com');
        contactForm.reset();
        return;
    }

    try {
        // Using EmailJS service
        await emailjs.send(
            emailjsConfig.serviceId,
            emailjsConfig.templateId,
            {
                to_email: emailjsConfig.toEmail,
                from_name: formData.name,
                from_email: formData.email,
                subject: formData.subject,
                message: formData.message
            }
        );
        
        alert('Message sent successfully! I will get back to you soon.');
        contactForm.reset();
    } catch (error) {
        console.error('Error sending email:', error);
        // Fallback to mailto
        const mailtoLink = `mailto:${emailjsConfig.toEmail}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`From: ${formData.name} (${formData.email})\n\n${formData.message}`)}`;
        window.location.href = mailtoLink;
        alert('EmailJS error. Opening your email client instead.');
    }
});

// Resume Download
const downloadResume = document.getElementById('download-resume');
downloadResume.addEventListener('click', () => {
    const resumeContent = document.getElementById('resume-preview');
    const printWindow = window.open('', '_blank');
    
    printWindow.document.write(`
        <html>
            <head>
                <title>Krushna Prasad Dash - Resume</title>
                <style>
                    body {
                        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                        color: #1e293b;
                        line-height: 1.6;
                        padding: 2rem;
                    }
                    .resume-header {
                        text-align: center;
                        border-bottom: 3px solid #6366f1;
                        padding-bottom: 1.5rem;
                        margin-bottom: 2rem;
                    }
                    .resume-header h1 {
                        font-size: 2.5rem;
                        margin-bottom: 0.5rem;
                    }
                    .resume-contact-info {
                        display: flex;
                        justify-content: center;
                        gap: 2rem;
                        flex-wrap: wrap;
                    }
                    .resume-section-content {
                        margin-bottom: 2rem;
                    }
                    .resume-section-content h2 {
                        color: #6366f1;
                        font-size: 1.5rem;
                        margin-bottom: 1rem;
                        border-bottom: 2px solid #e2e8f0;
                        padding-bottom: 0.5rem;
                    }
                    .resume-item {
                        margin-bottom: 1.5rem;
                    }
                    ul {
                        list-style: none;
                        padding-left: 0;
                    }
                    li {
                        padding: 0.5rem 0;
                        padding-left: 1.5rem;
                        position: relative;
                    }
                    li::before {
                        content: '•';
                        position: absolute;
                        left: 0;
                        color: #6366f1;
                        font-size: 1.5rem;
                    }
                </style>
            </head>
            <body>
                ${resumeContent.innerHTML}
            </body>
        </html>
    `);
    
    printWindow.document.close();
    printWindow.print();
});

// Resume Contact Button
const contactFromResume = document.getElementById('contact-from-resume');
contactFromResume.addEventListener('click', async () => {
    // Send notification email
    if (emailjsConfig.publicKey !== 'YOUR_PUBLIC_KEY' && 
        emailjsConfig.serviceId !== 'YOUR_SERVICE_ID' && 
        emailjsConfig.templateId !== 'YOUR_TEMPLATE_ID') {
        try {
            await emailjs.send(
                emailjsConfig.serviceId,
                emailjsConfig.templateId,
                {
                    to_email: emailjsConfig.toEmail,
                    from_name: 'Resume Viewer',
                    from_email: 'noreply@portfolio.com',
                    subject: 'Someone clicked Contact from Resume page',
                    message: 'Someone viewed your resume and clicked the Contact button. They may want to reach out to you!'
                }
            );
        } catch (error) {
            console.error('Error sending notification:', error);
        }
    }
    
    // Scroll to contact section
    document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
});

// AI Chatbot
const chatbotToggle = document.getElementById('chatbot-toggle');
const chatbotWindow = document.getElementById('chatbot-window');
const chatbotClose = document.getElementById('chatbot-close');
const chatbotInput = document.getElementById('chatbot-input');
const chatbotSend = document.getElementById('chatbot-send');
const chatbotMessages = document.getElementById('chatbot-messages');

chatbotToggle.addEventListener('click', () => {
    chatbotWindow.classList.toggle('active');
});

chatbotClose.addEventListener('click', () => {
    chatbotWindow.classList.remove('active');
});

// Knowledge base for chatbot
const knowledgeBase = {
    'name': 'My name is Krushna Prasad Dash.',
    'who': 'I am Krushna Prasad Dash, an Engineering student, coder, explorer, and problem solver.',
    'education': 'I completed Class 10th from Saraswati Sishu Vidya Mandir, Chatrapur in 2022, Class 12th from Saraswati Vidya Mandir, Neelakantha Nagar, Berhampur in 2024, and I am currently studying in 2nd year, Batch 2028 at Siksha O Anusandhan.',
    'skills': 'I know Java with DSA, Python with ML Concepts, DBMS and MySQL concepts.',
    'projects': 'I have built a Minibank project using Java GUI, Java Multithreading, and MySQL database. It was built to understand simple banking operations.',
    'interests': 'My interests lie in AI and ML, DevOps and Cloud Infrastructure, and Web Development. I love to solve problems.',
    'contact': 'You can contact me at krushnaprasad2007@gmail.com. You can also find me on LinkedIn and GitHub.',
    'resume': 'You can download my resume from the Resume section or contact me directly.',
    'college': 'I am studying at Siksha O Anusandhan, currently in 2nd year, Batch 2028.',
    'school': 'I completed Class 10th from Saraswati Sishu Vidya Mandir, Chatrapur (2022) and Class 12th from Saraswati Vidya Mandir, Neelakantha Nagar, Berhampur (2024).',
    'email': 'My email is krushnaprasad2007@gmail.com.',
    'github': 'You can find my GitHub profile in the Contact section.',
    'linkedin': 'You can find my LinkedIn profile in the Contact section.',
    'minibank': 'The Minibank project is a banking application built with Java GUI, Java Multithreading, and MySQL. It helps understand simple banking operations.',
    'java': 'I know Java with Data Structures and Algorithms.',
    'python': 'I know Python with Machine Learning concepts.',
    'database': 'I have knowledge of DBMS and MySQL concepts.',
    'ai': 'I am interested in AI and ML.',
    'ml': 'I am interested in Machine Learning and AI.',
    'devops': 'I am interested in DevOps and Cloud Infrastructure.',
    'cloud': 'I am interested in Cloud Infrastructure and DevOps.',
    'web': 'I am interested in Web Development.',
    'problem': 'I love to solve problems and tackle complex challenges.',
    'default': 'I can help you with information about Krushna Prasad Dash. Try asking about education, skills, projects, interests, or contact information.'
};

function getChatbotResponse(userMessage) {
    const message = userMessage.toLowerCase().trim();
    
    // Check for keywords in the knowledge base
    for (const [key, value] of Object.entries(knowledgeBase)) {
        if (message.includes(key)) {
            return value;
        }
    }
    
    // Check for specific patterns
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
        return 'Hello! I can help you learn more about Krushna Prasad Dash. Ask me about his education, skills, projects, or interests!';
    }
    
    if (message.includes('help')) {
        return 'I can provide information about Krushna\'s education, skills, projects, interests, and contact details. What would you like to know?';
    }
    
    return knowledgeBase['default'];
}

function addChatbotMessage(message, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `chatbot-message ${isUser ? 'user-message' : 'bot-message'}`;
    messageDiv.innerHTML = `<p>${message}</p>`;
    chatbotMessages.appendChild(messageDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function handleChatbotSend() {
    const userMessage = chatbotInput.value.trim();
    if (userMessage) {
        addChatbotMessage(userMessage, true);
        chatbotInput.value = '';
        
        setTimeout(() => {
            const botResponse = getChatbotResponse(userMessage);
            addChatbotMessage(botResponse, false);
        }, 500);
    }
}

chatbotSend.addEventListener('click', handleChatbotSend);
chatbotInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleChatbotSend();
    }
});

// Social Links
let socialLinks = {
    linkedin: '#',
    github: '#'
};

// Load from config if available
if (typeof CONFIG !== 'undefined' && CONFIG.SOCIAL) {
    socialLinks.linkedin = CONFIG.SOCIAL.LINKEDIN || '#';
    socialLinks.github = CONFIG.SOCIAL.GITHUB || '#';
}

// Set social links
const linkedinElements = document.querySelectorAll('#contact-linkedin, #linkedin-link');
const githubElements = document.querySelectorAll('#contact-github, #github-link');

linkedinElements.forEach(el => {
    if (socialLinks.linkedin !== '#') {
        el.href = socialLinks.linkedin;
    } else {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            const linkedinUrl = prompt('Please enter your LinkedIn profile URL:');
            if (linkedinUrl) {
                linkedinElements.forEach(element => element.href = linkedinUrl);
                window.open(linkedinUrl, '_blank');
            }
        });
    }
});

githubElements.forEach(el => {
    if (socialLinks.github !== '#') {
        el.href = socialLinks.github;
    } else {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            const githubUrl = prompt('Please enter your GitHub profile URL:');
            if (githubUrl) {
                githubElements.forEach(element => element.href = githubUrl);
                window.open(githubUrl, '_blank');
            }
        });
    }
});

// Set profile photo from config
const profilePhoto = document.getElementById('profile-photo');
if (typeof CONFIG !== 'undefined' && CONFIG.PROFILE_PHOTO && CONFIG.PROFILE_PHOTO !== 'https://via.placeholder.com/400x400?text=Your+Photo') {
    if (profilePhoto) {
        profilePhoto.src = CONFIG.PROFILE_PHOTO;
    }
} else {
    // Default placeholder
    if (profilePhoto) {
        profilePhoto.src = 'https://via.placeholder.com/400x400?text=Add+Your+Photo';
    }
}

// Smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Add animation on scroll
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.project-card, .skill-card, .interest-card, .edu-node');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
};

// Initialize elements with hidden state
document.querySelectorAll('.project-card, .skill-card, .interest-card, .edu-node').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
});

window.addEventListener('scroll', animateOnScroll);
animateOnScroll();

