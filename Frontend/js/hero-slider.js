async function initHeroSlider() {
    const container = document.getElementById('hero-slider');
    if (!container) return;

    const result = await apiRequest('/api/hero-slides');
    if (!result || !result.success || result.data.length === 0) {
        // Fallback or handle empty
        container.innerHTML = `
            <div class="relative w-full h-full bg-navy-dark flex items-center justify-center">
                <div class="text-center text-white px-4">
                    <h1 class="text-5xl md:text-7xl font-bold font-heading mb-6 tracking-tight">ABM Engineering</h1>
                    <p class="text-xl md:text-2xl text-gray-300 font-light max-w-2xl mx-auto">Reliable Healthcare Solutions across Pakistan</p>
                </div>
            </div>
        `;
        return;
    }

    const slides = result.data;
    let currentSlide = 0;

    container.innerHTML = slides.map((slide, index) => `
        <div class="hero-slide absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${index === 0 ? 'opacity-100' : 'opacity-0'}" data-index="${index}">
            <div class="absolute inset-0 bg-black/40 z-10"></div>
            <img src="${slide.image_url}" class="w-full h-full object-cover" alt="${slide.title}">
            <div class="absolute inset-0 z-20 flex items-center justify-center">
                <div class="max-w-4xl mx-auto px-4 text-center">
                    <h1 class="text-5xl md:text-7xl font-bold text-white font-heading mb-6 translate-y-10 opacity-0 transition-all duration-700 animate-slide-up">${slide.title}</h1>
                    <p class="text-xl md:text-2xl text-gray-200 font-light mb-10 translate-y-10 opacity-0 transition-all duration-700 delay-300 animate-slide-up">${slide.subtitle || ''}</p>
                    ${slide.link_url ? `
                        <a href="${slide.link_url}" class="inline-block bg-medical-blue text-white px-10 py-4 rounded-full font-bold hover:bg-blue-700 transition shadow-xl hover:shadow-medical-blue/20 transform hover:-translate-y-1 translate-y-10 opacity-0 delay-500 animate-slide-up">
                            ${slide.link_text || 'Learn More'}
                        </a>
                    ` : ''}
                </div>
            </div>
        </div>
    `).join('');

    // Slide styles for animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slide-up {
            from { transform: translateY(40px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
        .animate-slide-up {
            animation: slide-up 0.8s forwards;
        }
    `;
    document.head.appendChild(style);

    function nextSlide() {
        const slidesEl = document.querySelectorAll('.hero-slide');
        slidesEl[currentSlide].classList.remove('opacity-100');
        slidesEl[currentSlide].classList.add('opacity-0');

        currentSlide = (currentSlide + 1) % slides.length;

        slidesEl[currentSlide].classList.remove('opacity-0');
        slidesEl[currentSlide].classList.add('opacity-100');
    }

    setInterval(nextSlide, 6000);
}

document.addEventListener('DOMContentLoaded', initHeroSlider);
