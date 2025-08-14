// Mobile menu toggle
function toggleMobileMenu() {
    const navMenu = document.getElementById('navMenu');
    navMenu.classList.toggle('active');
}

// Smooth scroll to sections
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    const headerHeight = document.querySelector('.header').offsetHeight;
    const elementPosition = element.offsetTop - headerHeight;
    
    window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
    });

    // Close mobile menu if open
    const navMenu = document.getElementById('navMenu');
    navMenu.classList.remove('active');
}

// Contact form submission with WhatsApp integration
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const messageText = document.getElementById('message').value.trim();
    
    if (!name || !email || !messageText) {
        alert('Please fill in all fields before submitting.');
        return;
    }

    // Create WhatsApp message
    const message = `Hello Home of Biscuits! 🍪

Name: ${name}
Email: ${email}
Message: ${messageText}

I'm reaching out via your website contact form.`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/2348164454174?text=${encodedMessage}`;
    
    // Open WhatsApp
    window.open(whatsappURL, '_blank');
    
    // Reset form
    document.getElementById('contactForm').reset();
    
    // Show confirmation
    alert('Thank you! Redirecting you to WhatsApp to complete your message.');
});

// WhatsApp floating button show/hide on scroll
let lastScrollTop = 0;
const whatsappFloat = document.getElementById('whatsappFloat');

window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Show button after scrolling down 300px
    if (scrollTop > 300) {
        whatsappFloat.classList.remove('hidden');
    } else {
        whatsappFloat.classList.add('hidden');
    }
    
    // Add scroll effect to header
    const header = document.querySelector('.header');
    if (scrollTop > 100) {
        header.style.background = 'linear-gradient(135deg, rgba(212, 165, 116, 0.95), rgba(184, 149, 106, 0.95))';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = 'linear-gradient(135deg, #d4a574, #b8956a)';
        header.style.backdropFilter = 'none';
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; // For Mobile or negative scrolling
});

// Add scroll effect to header
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'linear-gradient(135deg, rgba(212, 165, 116, 0.95), rgba(184, 149, 106, 0.95))';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = 'linear-gradient(135deg, #d4a574, #b8956a)';
        header.style.backdropFilter = 'none';
    }
});

// Add fade-in animation on scroll
function fadeInOnScroll() {
    const elements = document.querySelectorAll('.gallery-item, .about');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Initialize WhatsApp float button as hidden initially
document.addEventListener('DOMContentLoaded', function() {
    const whatsappFloat = document.getElementById('whatsappFloat');
    whatsappFloat.classList.add('hidden');
    
    const elements = document.querySelectorAll('.gallery-item, .about');
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    window.addEventListener('scroll', fadeInOnScroll);
    fadeInOnScroll(); // Check on load
});

// Add interactive hover effects
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});