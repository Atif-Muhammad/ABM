// Initialize Intersection Observer for scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.scroll-animate-left, .scroll-animate-right').forEach(el => {
        observer.observe(el);
    });
}

// Global initialization
document.addEventListener('DOMContentLoaded', () => {
    initScrollAnimations();

    // Navbar background change on scroll
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('nav');
        if (window.scrollY > 50) {
            nav.classList.add('py-4');
            nav.classList.remove('py-6');
        } else {
            nav.classList.add('py-6');
            nav.classList.remove('py-4');
        }
    });
});
