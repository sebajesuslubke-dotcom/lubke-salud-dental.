// ============================================
// LUBKE SALUD DENTAL - JAVASCRIPT
// Interactive functionality for the website
// ============================================

// ============================================
// MOBILE MENU TOGGLE
// ============================================
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');

if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');

        // Animate hamburger icon
        const spans = mobileToggle.querySelectorAll('span');
        if (navMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
}

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = mobileToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (currentScroll / windowHeight) * 100;

    // Update progress bar
    const progress = document.getElementById('scrollProgress');
    if (progress) {
        progress.style.width = scrolled + '%';
    }

    // Add shadow when scrolled
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ============================================
// SMOOTH SCROLLING FOR NAVIGATION LINKS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// ACTIVE NAVIGATION LINK ON SCROLL
// ============================================
const sections = document.querySelectorAll('section[id]');

function highlightNavigation() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (navLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink.classList.add('active');
            } else {
                navLink.classList.remove('active');
            }
        }
    });
}

window.addEventListener('scroll', highlightNavigation);

// ============================================
// SCROLL ANIMATIONS
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

// Observe all elements with scroll-animate class
const animateElements = document.querySelectorAll('.scroll-animate');
animateElements.forEach(element => {
    observer.observe(element);
});

// ============================================
// CONTACT FORM HANDLING
// ============================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            message: document.getElementById('message').value
        };

        // Create WhatsApp message
        const whatsappMessage = `Hola! Me llamo ${formData.name}.%0A%0A${formData.message}%0A%0AEmail: ${formData.email}%0ATeléfono: ${formData.phone}`;
        const whatsappURL = `https://wa.me/5493775411218?text=${whatsappMessage}`;

        // Open WhatsApp
        window.open(whatsappURL, '_blank');

        // Reset form
        contactForm.reset();

        // Show success message
        showNotification('¡Mensaje enviado! Te redirigimos a WhatsApp.', 'success');
    });
}

// ============================================
// NOTIFICATION SYSTEM
// ============================================
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#25D366' : 'var(--color-petroleum-dark)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        max-width: 300px;
    `;
    notification.textContent = message;

    // Add to page
    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add notification animations to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// LAZY LOADING IMAGES
// ============================================
const images = document.querySelectorAll('img[data-src]');

const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            imageObserver.unobserve(img);
        }
    });
});

images.forEach(img => imageObserver.observe(img));

// ============================================
// BLOG CONTENT TOGGLE
// ============================================
function toggleBlogContent(button) {
    const blogContent = button.previousElementSibling;
    const icon = button.querySelector('i');

    // Toggle active class
    blogContent.classList.toggle('active');
    button.classList.toggle('active');

    // Change button text
    if (blogContent.classList.contains('active')) {
        blogContent.style.display = 'block';
        button.innerHTML = 'Leer menos <i class="fas fa-chevron-down"></i>';
    } else {
        button.innerHTML = 'Leer más <i class="fas fa-chevron-down"></i>';
    }
}

// ============================================
// GALLERY LIGHTBOX (OPTIONAL ENHANCEMENT)
// ============================================
const galleryItems = document.querySelectorAll('.gallery-item');

galleryItems.forEach(item => {
    item.addEventListener('click', (e) => {
        // Don't open lightbox if clicking on video controls
        if (e.target.tagName === 'VIDEO' && !e.target.paused) {
            return;
        }

        const img = item.querySelector('img');
        const video = item.querySelector('video');
        const caption = item.querySelector('.gallery-caption').textContent;

        // Create lightbox
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.95);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            cursor: pointer;
            animation: fadeIn 0.3s ease-out;
        `;

        const lightboxContent = document.createElement('div');
        lightboxContent.style.cssText = `
            max-width: 90%;
            max-height: 90%;
            text-align: center;
        `;

        // Check if it's a video or image
        if (video) {
            const lightboxVideo = document.createElement('video');
            lightboxVideo.src = video.querySelector('source').src;
            lightboxVideo.controls = true;
            lightboxVideo.autoplay = true;
            lightboxVideo.style.cssText = `
                max-width: 100%;
                max-height: 80vh;
                border-radius: 1rem;
                box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5);
            `;

            // Prevent lightbox close when clicking on video
            lightboxVideo.addEventListener('click', (e) => {
                e.stopPropagation();
            });

            lightboxContent.appendChild(lightboxVideo);
        } else if (img) {
            const lightboxImg = document.createElement('img');
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightboxImg.style.cssText = `
                max-width: 100%;
                max-height: 80vh;
                border-radius: 1rem;
                box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5);
            `;
            lightboxContent.appendChild(lightboxImg);
        }

        const lightboxCaption = document.createElement('p');
        lightboxCaption.textContent = caption;
        lightboxCaption.style.cssText = `
            color: white;
            font-size: 1.5rem;
            margin-top: 1rem;
            font-family: 'Outfit', sans-serif;
        `;

        lightboxContent.appendChild(lightboxCaption);
        lightbox.appendChild(lightboxContent);

        // Close on click (but not on video)
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target === lightboxContent || e.target === lightboxCaption) {
                lightbox.style.animation = 'fadeOut 0.3s ease-out';
                setTimeout(() => {
                    document.body.removeChild(lightbox);
                }, 300);
            }
        });

        document.body.appendChild(lightbox);
    });
});

// Add fadeOut animation
const fadeOutStyle = document.createElement('style');
fadeOutStyle.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
        }
    }
`;
document.head.appendChild(fadeOutStyle);

// ============================================
// WHATSAPP FLOATING BUTTON (OPTIONAL)
// ============================================
function createFloatingWhatsApp() {
    const floatingBtn = document.createElement('a');
    floatingBtn.href = 'https://wa.me/5493775411218?text=Hola!%20Quiero%20reservar%20un%20turno';
    floatingBtn.target = '_blank';
    floatingBtn.rel = 'noopener noreferrer';
    floatingBtn.className = 'floating-whatsapp';
    floatingBtn.innerHTML = '<i class="fab fa-whatsapp"></i>';
    floatingBtn.setAttribute('aria-label', 'Contactar por WhatsApp');

    floatingBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 60px;
        height: 60px;
        background: #25D366;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 2rem;
        color: white;
        box-shadow: 0 4px 12px rgba(37, 211, 102, 0.4);
        z-index: 1000;
        transition: all 0.3s ease;
        animation: pulse 2s infinite;
    `;

    floatingBtn.addEventListener('mouseenter', () => {
        floatingBtn.style.transform = 'scale(1.1)';
        floatingBtn.style.boxShadow = '0 6px 20px rgba(37, 211, 102, 0.6)';
    });

    floatingBtn.addEventListener('mouseleave', () => {
        floatingBtn.style.transform = 'scale(1)';
        floatingBtn.style.boxShadow = '0 4px 12px rgba(37, 211, 102, 0.4)';
    });

    document.body.appendChild(floatingBtn);
}

// Add pulse animation
const pulseStyle = document.createElement('style');
pulseStyle.textContent = `
    @keyframes pulse {
        0%, 100% {
            box-shadow: 0 4px 12px rgba(37, 211, 102, 0.4);
        }
        50% {
            box-shadow: 0 4px 20px rgba(37, 211, 102, 0.8);
        }
    }
    
    @media (max-width: 768px) {
        .floating-whatsapp {
            bottom: 20px !important;
            right: 20px !important;
            width: 55px !important;
            height: 55px !important;
            font-size: 1.75rem !important;
        }
    }
`;
document.head.appendChild(pulseStyle);

// Create floating button on page load
createFloatingWhatsApp();

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================
// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll-heavy functions
window.addEventListener('scroll', debounce(highlightNavigation, 100));

// ============================================
// INITIALIZE ON PAGE LOAD
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    // Initial highlight of navigation
    highlightNavigation();

    // Add loaded class to body for CSS animations
    document.body.classList.add('loaded');

    console.log('Lubke Salud Dental - Website loaded successfully! 🦷✨');
});

// ============================================
// ACCESSIBILITY ENHANCEMENTS
// ============================================
// Skip to main content link
const skipLink = document.createElement('a');
skipLink.href = '#home';
skipLink.textContent = 'Saltar al contenido principal';
skipLink.className = 'skip-link';
skipLink.style.cssText = `
    position: absolute;
    top: -40px;
    left: 0;
    background: var(--color-primary);
    color: white;
    padding: 8px;
    text-decoration: none;
    z-index: 100000;
`;

skipLink.addEventListener('focus', () => {
    skipLink.style.top = '0';
});

skipLink.addEventListener('blur', () => {
    skipLink.style.top = '-40px';
});


// ============================================
// FACILITIES CAROUSEL
// ============================================
const track = document.querySelector('.carousel-track');
if (track) {
    const slides = Array.from(track.children);
    const nextButton = document.querySelector('.carousel-button--right');
    const prevButton = document.querySelector('.carousel-button--left');
    const dotsNav = document.querySelector('.carousel-nav');
    const dots = Array.from(dotsNav.children);

    const slideWidth = slides[0].getBoundingClientRect().width;

    // Arrange the slides next to one another
    const setSlidePosition = (slide, index) => {
        slide.style.left = slideWidth * index + 'px';
    };
    slides.forEach(setSlidePosition);

    const moveToSlide = (track, currentSlide, targetSlide) => {
        track.style.transform = 'translateX(-' + targetSlide.style.left + ')';
        currentSlide.classList.remove('current-slide');
        targetSlide.classList.add('current-slide');
    }

    const updateDots = (currentDot, targetDot) => {
        currentDot.classList.remove('current-slide');
        targetDot.classList.add('current-slide');
    }

    const hideShowArrows = (slides, prevButton, nextButton, targetIndex) => {
        if (targetIndex === 0) {
            prevButton.classList.add('is-hidden');
            nextButton.classList.remove('is-hidden');
        } else if (targetIndex === slides.length - 1) {
            prevButton.classList.remove('is-hidden');
            nextButton.classList.add('is-hidden');
        } else {
            prevButton.classList.remove('is-hidden');
            nextButton.classList.remove('is-hidden');
        }
    }

    // Click left, move slides to the left
    prevButton.addEventListener('click', e => {
        const currentSlide = track.querySelector('.current-slide');
        const prevSlide = currentSlide.previousElementSibling;
        const currentDot = dotsNav.querySelector('.current-slide');
        const prevDot = currentDot.previousElementSibling;
        const prevIndex = slides.findIndex(slide => slide === prevSlide);

        moveToSlide(track, currentSlide, prevSlide);
        updateDots(currentDot, prevDot);
        hideShowArrows(slides, prevButton, nextButton, prevIndex);
    });

    // Click right, move slides to the right
    nextButton.addEventListener('click', e => {
        const currentSlide = track.querySelector('.current-slide');
        const nextSlide = currentSlide.nextElementSibling;
        const currentDot = dotsNav.querySelector('.current-slide');
        const nextDot = currentDot.nextElementSibling;
        const nextIndex = slides.findIndex(slide => slide === nextSlide);

        moveToSlide(track, currentSlide, nextSlide);
        updateDots(currentDot, nextDot);
        hideShowArrows(slides, prevButton, nextButton, nextIndex);
    });

    // Click nav indicators, move to that slide
    dotsNav.addEventListener('click', e => {
        // What indicator was clicked on?
        const targetDot = e.target.closest('button');

        if (!targetDot) return;

        const currentSlide = track.querySelector('.current-slide');
        const currentDot = dotsNav.querySelector('.current-slide');
        const targetIndex = dots.findIndex(dot => dot === targetDot);
        const targetSlide = slides[targetIndex];

        moveToSlide(track, currentSlide, targetSlide);
        updateDots(currentDot, targetDot);
        hideShowArrows(slides, prevButton, nextButton, targetIndex);
    });

    // Auto play
    let autoPlayInterval;

    const startAutoPlay = () => {
        autoPlayInterval = setInterval(() => {
            const currentSlide = track.querySelector('.current-slide');
            const nextSlide = currentSlide.nextElementSibling || slides[0];
            const currentDot = dotsNav.querySelector('.current-slide');
            const nextDot = nextSlide === slides[0] ? dots[0] : currentDot.nextElementSibling;
            const nextIndex = slides.findIndex(slide => slide === nextSlide);

            moveToSlide(track, currentSlide, nextSlide);
            updateDots(currentDot, nextDot);
            hideShowArrows(slides, prevButton, nextButton, nextIndex);
        }, 4000); // Change slide every 4 seconds
    };

    const stopAutoPlay = () => {
        clearInterval(autoPlayInterval);
    };

    // Start auto play
    startAutoPlay();

    // Stop auto play on interaction
    track.addEventListener('mouseenter', stopAutoPlay);
    track.addEventListener('mouseleave', startAutoPlay);
    prevButton.addEventListener('mouseenter', stopAutoPlay);
    prevButton.addEventListener('mouseleave', startAutoPlay);
    nextButton.addEventListener('mouseenter', stopAutoPlay);
    nextButton.addEventListener('mouseleave', startAutoPlay);
    dotsNav.addEventListener('mouseenter', stopAutoPlay);
    dotsNav.addEventListener('mouseleave', startAutoPlay);

    // Update slide position on window resize
    window.addEventListener('resize', () => {
        const newSlideWidth = slides[0].getBoundingClientRect().width;
        slides.forEach((slide, index) => {
            slide.style.left = newSlideWidth * index + 'px';
        });
        const currentSlide = track.querySelector('.current-slide');
        const currentIndex = slides.findIndex(slide => slide === currentSlide);
        track.style.transform = 'translateX(-' + (newSlideWidth * currentIndex) + 'px)';
    });
}

// ============================================
// ABOUT SECTION CAROUSEL (AUTOMATIC)
// ============================================
function initAboutCarousel() {
    const aboutSlides = document.querySelectorAll('.about-slide');
    if (aboutSlides.length === 0) return;

    let currentAboutSlide = 0;
    const aboutSlideCount = aboutSlides.length;

    setInterval(() => {
        // Remove active class from current slide
        aboutSlides[currentAboutSlide].classList.remove('active');

        // Move to next slide
        currentAboutSlide = (currentAboutSlide + 1) % aboutSlideCount;

        // Add active class to new slide
        aboutSlides[currentAboutSlide].classList.add('active');
    }, 4000); // Switch every 4 seconds
}

document.addEventListener('DOMContentLoaded', () => {
    initAboutCarousel();
});
