async function loadProductDetail() {
    const params = new URLSearchParams(window.location.search);
    const productId = params.get('id');

    if (!productId) {
        window.location.href = 'index.html';
        return;
    }

    const result = await apiRequest(`/api/products/id/${productId}`);
    if (!result || !result.success || !result.data) {
        return;
    }

    const product = result.data;

    // Set basic info
    const nameEl = document.getElementById('product-name');
    const modelEl = document.getElementById('product-model');
    const descEl = document.getElementById('product-description');
    const priceEl = document.getElementById('product-price');
    const buyBtn = document.getElementById('buy-now-btn');

    if (nameEl) nameEl.textContent = product.name;
    if (modelEl) modelEl.textContent = product.model || '';
    if (descEl) descEl.innerHTML = product.description.replace(/\n/g, '<br>');
    if (priceEl) priceEl.textContent = formatPrice(product.price);
    if (buyBtn && product.whatsappLink) buyBtn.href = product.whatsappLink;

    // Handle Images
    const mainImg = document.getElementById('product-image');
    const thumbContainer = document.getElementById('thumbnail-container');

    if (product.images && product.images.length > 0) {
        const primaryImage = product.images.find(img => img.isPrimary)?.url || product.images[0].url;
        if (mainImg) mainImg.src = getImageUrl(primaryImage);

        if (thumbContainer) {
            thumbContainer.innerHTML = product.images.map(img => `
                <img src="${getImageUrl(img.url)}" 
                     onclick="document.getElementById('product-image').src='${getImageUrl(img.url)}'"
                     class="h-16 w-16 object-cover rounded-lg cursor-pointer border-2 border-transparent hover:border-soft-green transition-all shadow-sm">
            `).join('');
        }
    }

    // Handle Specifications
    const specsContainer = document.getElementById('specs-container');
    const specsList = document.getElementById('product-specs');

    if (specsContainer && specsList && product.specifications && Array.isArray(product.specifications) && product.specifications.length > 0) {
        specsContainer.classList.remove('hidden');
        specsList.className = 'flex flex-wrap gap-3';
        specsList.innerHTML = product.specifications.map(spec => `
            <div class="bg-blue-50 text-blue-700 px-4 py-2 rounded-md text-sm font-bold border border-blue-100 shadow-sm flex items-center gap-2">
                <span class="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                ${spec}
            </div>
        `).join('');
    }
}

document.addEventListener('DOMContentLoaded', loadProductDetail);
