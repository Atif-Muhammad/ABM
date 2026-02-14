// This file is a compatibility shim for pages referencing product-listing.js
// It reuses the same logic from products.js

// Ensure products.js is actually loaded or we can just duplicate/include the logic
// For maximum reliability, we'll import/run the same logic.

document.addEventListener('DOMContentLoaded', () => {
    if (typeof loadProducts === 'function') {
        loadProducts();
    } else {
        console.warn('loadProducts not found, please ensure products.js is loaded');
    }
});
