async function loadProducts() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    // Determine category and other options from data attributes
    const category = grid.dataset.page || document.body.dataset.page || 'new-machines';
    const limit = grid.dataset.limit || 50;
    const random = grid.dataset.random || 'false';

    // Fetch products
    const result = await apiRequest(`/api/products?category=${category}&limit=${limit}&random=${random}`);

    // Handle the nested structure: { success: true, data: { products: [...] } }
    const products = result?.data?.products || [];

    if (!result || !result.success || products.length === 0) {
        grid.innerHTML = '<div class="col-span-full text-center py-20 text-gray-500">No products found in this category.</div>';
        return;
    }

    grid.innerHTML = products.map(product => `
        <div class="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
            <div class="relative h-64 bg-gray-50">
                <img src="${product.images && product.images.length > 0 ? getImageUrl(product.images.find(img => img.isPrimary)?.url || product.images[0].url) : 'https://via.placeholder.com/400x300?text=No+Image'}" 
                     class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                     alt="${product.name}">
                <div class="absolute top-4 right-4">
                    <span class="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-navy-dark shadow-sm uppercase tracking-wider">${product.status || 'Active'}</span>
                </div>
            </div>
            <div class="p-6">
                <h3 class="font-heading font-bold text-xl text-navy-dark mb-2 group-hover:text-medical-blue transition uppercase truncate">${product.name}</h3>
                
                <!-- Specifications Snippet (Moved & Thinner Font) -->
                ${product.specifications && product.specifications.length > 0 ? `
                <div class="flex flex-wrap gap-2 mb-4">
                    ${product.specifications.slice(0, 3).map(spec => `
                        <div class="bg-blue-50 text-blue-700 px-3 py-1 rounded-md text-[10px] font-medium border border-blue-100 uppercase tracking-tight truncate max-w-full">
                            ${spec}
                        </div>
                    `).join('')}
                    ${product.specifications.length > 3 ? `<div class="bg-gray-50 text-gray-500 px-2 py-1 rounded-md text-[10px] font-medium border border-gray-100">+ ${product.specifications.length - 3}</div>` : ''}
                </div>
                ` : ''}

                <p class="text-gray-500 text-sm mb-6 line-clamp-2">${product.description}</p>
                
                <a href="machine-detail.html?id=${product._id}" 
                   class="w-full bg-navy-dark text-white py-3 rounded-lg font-bold text-center text-sm hover:bg-blue-900 transition-all block shadow-md hover:shadow-lg mt-auto">
                   View Details
                </a>
            </div>
        </div>
    `).join('');
}

// In case some pages call it "products.js" and expect different global init
window.loadProducts = loadProducts;
document.addEventListener('DOMContentLoaded', loadProducts);
