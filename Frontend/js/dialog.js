/**
 * Global Dialog System
 * Replaces native alert() and confirm() with premium Tailwind-styled modals.
 */

const Dialog = {
    _createOverlay() {
        let overlay = document.getElementById('global-dialog-overlay');
        if (overlay) return overlay;

        overlay = document.createElement('div');
        overlay.id = 'global-dialog-overlay';
        overlay.className = 'fixed inset-0 z-[100] flex items-center justify-center p-4 bg-navy-dark/40 backdrop-blur-sm opacity-0 invisible transition-all duration-300';
        overlay.innerHTML = `
            <div id="global-dialog-card" class="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 transform scale-95 opacity-0 transition-all duration-300">
                <div id="global-dialog-icon" class="w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center">
                    <!-- Icon injected here -->
                </div>
                <h3 id="global-dialog-title" class="text-2xl font-heading font-bold text-center text-navy-dark mb-4"></h3>
                <p id="global-dialog-message" class="text-gray-600 text-center leading-relaxed mb-8"></p>
                <div class="flex gap-4" id="global-dialog-buttons">
                    <button id="global-dialog-cancel" class="hidden flex-1 px-6 py-3 border border-gray-200 rounded-xl font-semibold text-gray-500 hover:bg-gray-50 transition">Cancel</button>
                    <button id="global-dialog-confirm" class="flex-1 px-6 py-3 bg-medical-blue text-white rounded-xl font-bold hover:bg-blue-700 transition shadow-lg">OK</button>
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

        // Set Content
        titleEl.textContent = title;
        messageEl.textContent = message;
        confirmBtn.textContent = confirmText;
        cancelBtn.textContent = cancelText;
        cancelBtn.classList.toggle('hidden', !showCancel);

        // Set Theme
        let iconHtml = '';
        let iconBg = '';
        switch (type) {
            case 'success':
                iconHtml = '<svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>';
                iconBg = 'bg-green-100';
                confirmBtn.className = 'flex-1 px-6 py-3 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition shadow-lg';
                break;
            case 'error':
                iconHtml = '<svg class="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M6 18L18 6M6 6l12 12"></path></svg>';
                iconBg = 'bg-red-100';
                confirmBtn.className = 'flex-1 px-6 py-3 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition shadow-lg';
                break;
            case 'confirm':
                iconHtml = '<svg class="w-8 h-8 text-medical-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>';
                iconBg = 'bg-blue-100';
                confirmBtn.className = 'flex-1 px-6 py-3 bg-medical-blue text-white rounded-xl font-bold hover:bg-blue-700 transition shadow-lg';
                break;
            default:
                iconHtml = '<svg class="w-8 h-8 text-medical-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>';
                iconBg = 'bg-blue-100';
                confirmBtn.className = 'flex-1 px-6 py-3 bg-medical-blue text-white rounded-xl font-bold hover:bg-blue-700 transition shadow-lg';
        }

        iconContainer.innerHTML = iconHtml;
        iconContainer.className = `w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center ${iconBg}`;

        // Return Promise
        return new Promise((resolve) => {
            const handleConfirm = () => {
                this.close();
                resolve(true);
            };
            const handleCancel = () => {
                this.close();
                resolve(false);
            };

            confirmBtn.onclick = handleConfirm;
            cancelBtn.onclick = handleCancel;

            // Show
            overlay.classList.remove('invisible', 'opacity-0');
            setTimeout(() => {
                card.classList.remove('scale-95', 'opacity-0');
            }, 10);
        });
    },

    close() {
        const overlay = document.getElementById('global-dialog-overlay');
        const card = document.getElementById('global-dialog-card');
        card.classList.add('scale-95', 'opacity-0');
        overlay.classList.add('opacity-0');
        setTimeout(() => {
            overlay.classList.add('invisible');
        }, 300);
    }
};

// Global Helper Functions
window.showAlert = (title, message, type = 'info') => {
    return Dialog.show({ title, message, type });
};

window.showConfirm = (title, message) => {
    return Dialog.show({
        title,
        message,
        type: 'confirm',
        showCancel: true,
        confirmText: 'Yes, Delete',
        cancelText: 'Cancel'
    });
};

// Override default alert/confirm if desired (optional, safer to use explicit functions)
// window.alert = (msg) => window.showAlert('Notice', msg);
