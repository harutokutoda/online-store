// Product Database
const products = [
    { id: 1, name: "Air Runner", category: "running", price: 89, emoji: "👟" },
    { id: 2, name: "Street Walker", category: "casual", price: 65, emoji: "👞" },
    { id: 3, name: "Pro Sneaker", category: "sneakers", price: 120, emoji: "👟" },
    { id: 4, name: "Speed Boost", category: "running", price: 95, emoji: "👟" },
    { id: 5, name: "Comfy Walk", category: "casual", price: 55, emoji: "🥿" },
    { id: 6, name: "High Top", category: "sneakers", price: 110, emoji: "👟" },
];

// Application State
let cartCount = 0;

/**
 * Renders the products to the grid markup template based on a filter category
 * @param {string} filter 
 */
function renderProducts(filter = 'all') {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;
    
    grid.innerHTML = '';

    const filteredProducts = filter === 'all' 
        ? products 
        : products.filter(p => p.category === filter);

    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        productCard.innerHTML = `
            <div class="product-image">${product.emoji}</div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-price">$${product.price}</div>
                <button class="add-to-cart" onclick="addToCart()">Add to Cart</button>
            </div>
        `;
        grid.appendChild(productCard);
    });
}

/**
 * Handles the click event for category filtering buttons
 * @param {string} category 
 * @param {Event} event 
 */
function filterProducts(category, event) {
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    if (event && event.target) {
        event.target.classList.add('active');
    }
    renderProducts(category);
}

/**
 * Increments the cart counter and updates the UI header element
 */
function addToCart() {
    cartCount++;
    document.getElementById('cartCount').textContent = cartCount;
}

/**
 * Displays the cart summary popup modal
 */
function showCart() {
    document.getElementById('popupCount').textContent = cartCount;
    document.getElementById('overlay').classList.add('show');
    document.getElementById('cartPopup').classList.add('show');
}

/**
 * Hides the cart summary popup modal
 */
function hideCart() {
    document.getElementById('overlay').classList.remove('show');
    document.getElementById('cartPopup').classList.remove('show');
}

// Initial Bootstrapping
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
});