function renderNavbar() {
    const container = document.getElementById('navbar-container');
    if (!container) return;

    container.innerHTML = `
        <nav class="fixed w-full z-50 transition-all duration-300 bg-white/80 backdrop-blur-md shadow-sm border-b">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between h-20 items-center">
                    <div class="flex items-center gap-2">
                        <a href="index.html" class="flex items-center gap-2">
                            <div class="w-10 h-10 bg-medical-blue rounded-lg flex items-center justify-center shadow-lg transform transition hover:scale-110">
                                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
                            </div>
                            <span class="text-2xl font-bold font-heading text-navy-dark tracking-tight">ABM</span>
                        </a>
                    </div>
                    
                    <div class="hidden md:flex items-center space-x-8">
                        <a href="index.html" class="text-aesthetic-black font-medium hover:text-medical-blue transition">Home</a>
                        <div class="relative group">
                            <button class="flex items-center gap-1 text-aesthetic-black font-medium group-hover:text-medical-blue transition">
                                Machines
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                            </button>
                            <div class="absolute left-0 mt-2 w-48 bg-white rounded-xl shadow-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 border">
                                <a href="new-machines.html" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-medical-blue">New Machines</a>
                                <a href="used-machines.html" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-medical-blue">Used Machines</a>
                            </div>
                        </div>
                        <a href="parts.html" class="text-aesthetic-black font-medium hover:text-medical-blue transition">Parts</a>
                        <a href="reagents.html" class="text-aesthetic-black font-medium hover:text-medical-blue transition">Reagents</a>
                        <a href="about-us.html" class="text-aesthetic-black font-medium hover:text-medical-blue transition">About</a>
                        <a href="index.html#contact" class="bg-medical-blue text-white px-6 py-2.5 rounded-full font-semibold hover:bg-blue-700 transition shadow-md">Get Started</a>
                    </div>
 
                    <button id="mobile-menu-btn" class="md:hidden p-2 text-gray-600 focus:outline-none">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
                    </button>
                </div>
            </div>

            <!-- Mobile Menu -->
            <div id="mobile-menu" class="hidden md:hidden bg-white border-b border-gray-100 animate-slide-down">
                <div class="px-4 pt-2 pb-6 space-y-2">
                    <a href="index.html" class="block px-4 py-3 rounded-xl text-navy-dark font-medium hover:bg-blue-50 hover:text-medical-blue transition">Home</a>
                    <div class="space-y-1">
                        <div class="px-4 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider">Machines</div>
                        <a href="new-machines.html" class="block px-4 py-3 rounded-xl text-navy-dark font-medium hover:bg-blue-50 hover:text-medical-blue transition">New Machines</a>
                        <a href="used-machines.html" class="block px-4 py-3 rounded-xl text-navy-dark font-medium hover:bg-blue-50 hover:text-medical-blue transition">Used Machines</a>
                    </div>
                    <a href="parts.html" class="block px-4 py-3 rounded-xl text-navy-dark font-medium hover:bg-blue-50 hover:text-medical-blue transition">Parts</a>
                    <a href="reagents.html" class="block px-4 py-3 rounded-xl text-navy-dark font-medium hover:bg-blue-50 hover:text-medical-blue transition">Reagents</a>
                    <a href="about-us.html" class="block px-4 py-3 rounded-xl text-navy-dark font-medium hover:bg-blue-50 hover:text-medical-blue transition">About</a>
                    <a href="index.html#contact" class="block px-4 py-3 rounded-xl bg-medical-blue text-white font-bold text-center shadow-md">Get Started</a>
                </div>
            </div>
        </nav>
    `;

    // Toggle Logic
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');

    if (btn && menu) {
        btn.addEventListener('click', () => {
            menu.classList.toggle('hidden');
        });

        // Close menu when clicking links
        menu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menu.classList.add('hidden');
            });
        });
    }
}
window.renderNavbar = renderNavbar;
window.addEventListener('DOMContentLoaded', renderNavbar);
