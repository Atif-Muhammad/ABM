async function renderFooter() {
    const container = document.getElementById('footer-container');
    if (!container) return;

    // Fetch dynamic contact info
    let contactInfo = {
        location: 'Karachi, Pakistan',
        phone: '+92 321 2169542',
        email: 'info@abm-diagnostics.com'
    };

    try {
        const response = await fetch(`${API_BASE_URL}/api/settings`);
        const result = await response.json();
        if (result?.success && result.data) {
            contactInfo.location = result.data.location || contactInfo.location;
            contactInfo.phone = result.data.phone || contactInfo.phone;
            contactInfo.email = result.data.email || contactInfo.email;
        }
    } catch (e) {
        console.warn('Footer: Could not load dynamic contact info, using defaults.');
    }

    container.innerHTML = `
        <footer class="bg-navy-dark text-white pt-20 pb-10">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    <div>
                        <div class="flex items-center gap-2 mb-6">
                            <div class="w-8 h-8 bg-medical-blue rounded flex items-center justify-center">
                                <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
                            </div>
                            <span class="text-2xl font-bold font-heading italic tracking-tighter">ABM</span>
                        </div>
                        <p class="text-gray-400 leading-relaxed mb-6">
                            Reliable engineering machines and laboratory solutions. Helping healthcare providers in Pakistan with quality diagnostics and equipment.
                        </p>
                    </div>

                    <div>
                        <h4 class="text-lg font-bold mb-6 font-heading">Solutions</h4>
                        <ul class="space-y-4 text-gray-400">
                            <li><a href="new-machines.html" class="hover:text-medical-blue transition">New Machines</a></li>
                            <li><a href="used-machines.html" class="hover:text-medical-blue transition">Used Machines</a></li>
                            <li><a href="parts.html" class="hover:text-medical-blue transition">Parts & Spares</a></li>
                            <li><a href="reagents.html" class="hover:text-medical-blue transition">Reagents</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 class="text-lg font-bold mb-6 font-heading">Company</h4>
                        <ul class="space-y-4 text-gray-400">
                            <li><a href="about-us.html" class="hover:text-medical-blue transition">About Us</a></li>
                            <li><a href="index.html#vision" class="hover:text-medical-blue transition">Our Vision</a></li>
                            <li><a href="about-us.html#team" class="hover:text-medical-blue transition">Management Team</a></li>
                            <li><a href="index.html#contact" class="hover:text-medical-blue transition">Contact Support</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 class="text-lg font-bold mb-6 font-heading">Contact Us</h4>
                        <p class="text-gray-400 mb-2">${contactInfo.location}</p>
                        <p class="text-gray-400 mb-2">${contactInfo.phone}</p>
                        <p class="text-gray-400 mb-6">${contactInfo.email}</p>
                    </div>
                </div>
                <div class="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
                    <p>&copy; ${new Date().getFullYear()} ABM. All rights reserved.</p>
                    <div class="flex gap-6 mt-4 md:mt-0">
                        <a href="#" class="hover:text-white transition">Privacy Policy</a>
                        <a href="#" class="hover:text-white transition">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    `;
}
window.renderFooter = renderFooter;
window.addEventListener('DOMContentLoaded', renderFooter);
