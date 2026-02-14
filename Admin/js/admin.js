// API Base URL
const API_BASE = 'http://localhost:3000';

/**
 * Global Dialog System Helper
 * Injected for both Frontend and Admin
 */
const Dialog = {
    _createOverlay() {
        let overlay = document.getElementById('global-dialog-overlay');
        if (overlay) return overlay;

        overlay = document.createElement('div');
        overlay.id = 'global-dialog-overlay';
        overlay.className = 'fixed inset-0 z-[100] flex items-center justify-center p-4 bg-navy-dark/40 backdrop-blur-sm opacity-0 invisible transition-all duration-300';
        overlay.innerHTML = `
            <div id="global-dialog-card" class="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-8 transform scale-95 opacity-0 transition-all duration-300">
                <div id="global-dialog-icon" class="w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center"></div>
                <h3 id="global-dialog-title" class="text-xl font-bold text-center text-gray-900 mb-2"></h3>
                <p id="global-dialog-message" class="text-gray-500 text-center text-sm leading-relaxed mb-8"></p>
                <div class="flex gap-3" id="global-dialog-buttons">
                    <button id="global-dialog-cancel" class="hidden flex-1 px-4 py-2.5 border border-gray-200 rounded-xl font-semibold text-gray-500 hover:bg-gray-50 transition">Cancel</button>
                    <button id="global-dialog-confirm" class="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition shadow-lg">OK</button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);
        return overlay;
    },

    show({ title, message, type = 'info', confirmText = 'OK', cancelText = 'Cancel', showCancel = false }) {
        const overlay = this._createOverlay();
        const card = document.getElementById('global-dialog-card');
        const iconContainer = document.getElementById('global-dialog-icon');
        const titleEl = document.getElementById('global-dialog-title');
        const messageEl = document.getElementById('global-dialog-message');
        const confirmBtn = document.getElementById('global-dialog-confirm');
        const cancelBtn = document.getElementById('global-dialog-cancel');

        titleEl.textContent = title;
        messageEl.textContent = message;
        confirmBtn.textContent = confirmText;
        cancelBtn.textContent = cancelText;
        cancelBtn.classList.toggle('hidden', !showCancel);

        let iconHtml = '';
        let iconBg = '';

        if (type === 'success') {
            iconHtml = '<svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>';
            iconBg = 'bg-green-100';
            confirmBtn.className = 'flex-1 px-4 py-2.5 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition shadow-lg';
        } else if (type === 'error') {
            iconHtml = '<svg class="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M6 18L18 6M6 6l12 12"></path></svg>';
            iconBg = 'bg-red-100';
            confirmBtn.className = 'flex-1 px-4 py-2.5 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition shadow-lg';
        } else {
            iconHtml = '<svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>';
            iconBg = 'bg-blue-100';
            confirmBtn.className = 'flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition shadow-lg';
        }

        iconContainer.innerHTML = iconHtml;
        iconContainer.className = `w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center ${iconBg}`;

        return new Promise((resolve) => {
            confirmBtn.onclick = () => { this.close(); resolve(true); };
            cancelBtn.onclick = () => { this.close(); resolve(false); };
            overlay.classList.remove('invisible', 'opacity-0');
            setTimeout(() => card.classList.remove('scale-95', 'opacity-0'), 10);
        });
    },

    close() {
        const overlay = document.getElementById('global-dialog-overlay');
        const card = document.getElementById('global-dialog-card');
        card.classList.add('scale-95', 'opacity-0');
        overlay.classList.add('opacity-0');
        setTimeout(() => overlay.classList.add('invisible'), 300);
    }
};

window.showAlert = (title, message, type = 'info') => Dialog.show({ title, message, type });
window.showConfirm = (title, message) => Dialog.show({ title, message, type: 'confirm', showCancel: true, confirmText: 'Yes, Delete', cancelText: 'Cancel' });


// Get token from localStorage
function getToken() {
    return localStorage.getItem('admin_token');
}

// Check authentication
function checkAuth() {
    const token = getToken();
    if (!token) {
        window.location.href = '/admin/index.html';
        return false;
    }

    // Render sidebar if container exists
    renderSidebar();

    return true;
}

// Also try to render on load just in case
document.addEventListener('DOMContentLoaded', renderSidebar);

// Side navigation links configuration
const NAV_LINKS = [
    { name: 'Dashboard', href: 'dashboard.html', icon: '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>' },
    { name: 'Products', href: 'products.html', icon: '<path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>' },
    { name: 'Hero Slides', href: 'hero-slides.html', icon: '<path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>' },
    { name: 'Team Members', href: 'team.html', icon: '<path d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>' },
    { name: 'Contacts', href: 'contacts.html', icon: '<path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>' },
    { name: 'Settings', href: 'settings.html', icon: '<path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>' }
];

function renderSidebar() {
    const sidebarContainer = document.getElementById('sidebar-container');
    if (!sidebarContainer) return;

    const currentPath = window.location.pathname.split('/').pop() || 'dashboard.html';

    sidebarContainer.innerHTML = `
        <div class="fixed inset-y-0 left-0 w-64 bg-gradient-to-b from-gray-900 to-gray-800 text-white z-50 flex flex-col">
            <div class="p-6">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                        <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
                        </svg>
                    </div>
                    <h1 class="text-2xl font-bold tracking-tight">ABM Admin</h1>
                </div>
            </div>

            <nav class="mt-6 flex-1 px-4 space-y-1">
                ${NAV_LINKS.map(link => {
        const isActive = currentPath === link.href;
        return `
                        <a href="${link.href}" class="flex items-center gap-3 px-4 py-3 rounded-xl transition duration-200 ${isActive ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' : 'text-gray-400 hover:bg-gray-700/50 hover:text-white group'}">
                            <svg class="w-5 h-5 ${isActive ? 'text-white' : 'text-gray-500 group-hover:text-blue-400'}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                ${link.icon}
                            </svg>
                            <span class="text-sm font-medium">${link.name}</span>
                        </a>
                    `;
    }).join('')}
            </nav>

            <div class="p-4 border-t border-gray-700/50">
                <button onclick="logout()" class="w-full flex items-center justify-center gap-2 bg-red-600/10 hover:bg-red-600 text-red-500 hover:text-white px-4 py-3 rounded-xl font-semibold transition duration-300">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                    Logout
                </button>
            </div>
        </div>
    `;
}

// API request helper with JWT token
async function apiRequest(endpoint, options = {}) {
    const token = getToken();

    const headers = {
        ...options.headers
    };

    // Add Authorization header if token exists
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    // Add Content-Type for JSON if body is present and not FormData
    if (options.body && !(options.body instanceof FormData)) {
        headers['Content-Type'] = 'application/json';
    }

    try {
        const response = await fetch(`${API_BASE}${endpoint}`, {
            ...options,
            headers
        });

        const data = await response.json();

        if (response.status === 401) {
            // Token expired or invalid
            localStorage.removeItem('admin_token');
            localStorage.removeItem('admin_user');
            window.location.href = '/admin/index.html';
            return null;
        }

        return data;
    } catch (error) {
        console.error('API Request Error:', error);
        showToast('Network error. Please try again.', 'error');
        return null;
    }
}

// Show toast notification
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    const bgColor = type === 'success' ? 'bg-green-500' : type === 'error' ? 'bg-red-500' : 'bg-blue-500';

    toast.className = `fixed top-4 right-4 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-slide-in`;
    toast.textContent = message;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('animate-fade-out');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Logout function
function logout() {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    window.location.href = '/admin/index.html';
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Format price
function formatPrice(price) {
    if (!price) return 'N/A';
    return 'Rs. ' + parseFloat(price).toLocaleString('en-PK');
}

// Get image URL
function getImageUrl(path) {
    if (!path) return '';
    if (path.startsWith('http')) return path;
    return `${API_BASE}/${path}`;
}

// Modal helper
class Modal {
    constructor(id) {
        this.modal = document.getElementById(id);
        this.closeBtn = this.modal?.querySelector('[data-close-modal]');

        if (this.closeBtn) {
            this.closeBtn.addEventListener('click', () => this.close());
        }

        // Close on backdrop click
        this.modal?.addEventListener('click', (e) => {
            if (e.target === this.modal) this.close();
        });
    }

    open() {
        this.modal?.classList.remove('hidden');
    }

    close() {
        this.modal?.classList.add('hidden');
    }
}

// File preview helper
function previewImage(input, previewElement) {
    if (input.files && input.files[0]) {
        const reader = new FileReader();

        reader.onload = function (e) {
            if (typeof previewElement === 'string') {
                document.getElementById(previewElement).src = e.target.result;
            } else {
                previewElement.src = e.target.result;
            }
        };

        reader.readAsDataURL(input.files[0]);
    }
}

// Loading spinner
function showLoading(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.innerHTML = `
            <div class="flex items-center justify-center py-20">
                <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        `;
    }
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slide-in {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes fade-out {
        from { opacity: 1; }
        to { opacity: 0; }
    }
    .animate-slide-in {
        animation: slide-in 0.3s ease-out;
    }
    .animate-fade-out {
        animation: fade-out 0.3s ease-out;
    }
`;
document.head.appendChild(style);
