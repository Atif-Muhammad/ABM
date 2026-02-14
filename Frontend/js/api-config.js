const API_BASE = 'http://localhost:3000';
const API_BASE_URL = API_BASE;

async function apiRequest(endpoint, options = {}) {
    try {
        const response = await fetch(`${API_BASE}${endpoint}`, options);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error(`API Error on ${endpoint}:`, error);
        return { success: false, message: 'Network error or server unreachable' };
    }
}

function getImageUrl(path) {
    if (!path) return '';
    if (path.startsWith('http')) return path;
    return `${API_BASE}/${path}`;
}

function formatPrice(price) {
    if (!price) return 'Contact for Price';
    return 'Rs. ' + parseFloat(price).toLocaleString('en-PK');
}
