// Small Town Keepsakes LLC - E-commerce Website JavaScript

// Product Data - Based on Products folder structure
const products = [
    {
        id: 1,
        name: "Custom Music Box - Classic Design",
        description: "A beautiful custom music box with classic design. Perfect for storing your precious memories and playing your favorite tunes.",
        price: 89.99,
        salePrice: 79.99,
        images: [
            "Products/1/main-image-1.jpeg",
            "Products/1/main-image-2.jpeg",
            "Products/1/main-image-3.jpeg",
            "Products/1/main-image-4.jpeg",
            "Products/1/main-image-5.jpeg"
        ],
        variants: ["Oak Wood", "Walnut Wood", "Cherry Wood", "Mahogany"],
        featured: true
    },
    {
        id: 2,
        name: "Custom Music Box - Modern Style",
        description: "Sleek and modern music box design with customizable engraving options. A perfect gift for any occasion.",
        price: 99.99,
        salePrice: 84.99,
        images: [
            "Products/2/main-image-1.jpeg",
            "Products/2/main-image-2.jpeg",
            "Products/2/main-image-3.jpeg",
            "Products/2/main-image-4.jpeg",
            "Products/2/main-image-5.jpeg"
        ],
        variants: ["Black", "White", "Silver", "Gold"],
        featured: true
    },
    {
        id: 3,
        name: "Custom Music Box - Vintage Collection",
        description: "Vintage-inspired music box with intricate carvings and traditional craftsmanship.",
        price: 129.99,
        salePrice: 109.99,
        images: [
            "Products/3/main-image-1.jpeg",
            "Products/3/main-image-2.jpeg",
            "Products/3/main-image-3.jpeg",
            "Products/3/main-image-4.jpeg",
            "Products/3/main-image-5.jpeg"
        ],
        variants: ["Antique Bronze", "Brass", "Copper", "Wood Finish"],
        featured: true
    },
    {
        id: 4,
        name: "Custom Music Box - Heart Shape",
        description: "Romantic heart-shaped music box, perfect for anniversaries and special occasions.",
        price: 69.99,
        salePrice: 59.99,
        images: [
            "Products/4/main-image-1.jpeg",
            "Products/4/main-image-2.jpeg",
            "Products/4/main-image-3.jpeg",
            "Products/4/main-image-4.jpeg",
            "Products/4/main-image-5.jpeg"
        ],
        variants: ["Red", "Pink", "White", "Rose Gold"],
        featured: false
    },
    {
        id: 5,
        name: "Custom Music Box - Rectangle Design",
        description: "Elegant rectangular music box with ample storage space and beautiful melody options.",
        price: 79.99,
        salePrice: 69.99,
        images: [
            "Products/5/main-image-1.jpeg",
            "Products/5/main-image-2.jpeg",
            "Products/5/main-image-3.jpeg",
            "Products/5/main-image-4.jpeg",
            "Products/5/main-image-5.jpeg"
        ],
        variants: ["Natural Wood", "Dark Wood", "Light Wood", "Painted"],
        featured: false
    },
    {
        id: 6,
        name: "Custom Music Box - Premium Edition",
        description: "Premium quality music box with advanced features and exquisite craftsmanship.",
        price: 149.99,
        salePrice: 129.99,
        images: [
            "Products/6/main-image-1.jpeg",
            "Products/6/main-image-2.jpeg",
            "Products/6/main-image-3.jpeg",
            "Products/6/main-image-4.jpeg",
            "Products/6/main-image-5.jpeg"
        ],
        variants: ["Luxury Gold", "Platinum", "Diamond Edition", "Royal Collection"],
        featured: true
    }
];

// Cart Management
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
}

// Update cart badge in navigation
function updateCartBadge() {
    const badge = document.getElementById('cart-badge');
    if (badge) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        badge.textContent = totalItems;
        badge.style.display = totalItems > 0 ? 'inline' : 'none';
    }
}

// Add product to cart
function addToCart(productId, variant, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId && item.variant === variant);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: productId,
            name: product.name,
            price: product.salePrice || product.price,
            image: product.images[0],
            variant: variant,
            quantity: quantity
        });
    }
    
    saveCart();
    showNotification('Product added to cart!');
}

// Update cart item quantity
function updateCartItem(index, quantity) {
    if (quantity <= 0) {
        removeFromCart(index);
        return;
    }
    
    cart[index].quantity = quantity;
    saveCart();
    renderCart();
}

// Remove item from cart
function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    renderCart();
    showNotification('Product removed from cart');
}

// Calculate cart total
function calculateCartTotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// Render cart page
function renderCart() {
    const cartContainer = document.getElementById('cart-items');
    const cartSummary = document.getElementById('cart-summary');
    
    if (!cartContainer) return;
    
    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="col-12 text-center py-5">
                <h3>Your cart is empty</h3>
                <p class="mb-4">Add some beautiful music boxes to your cart!</p>
                <a href="index.html" class="btn btn-primary">Continue Shopping</a>
            </div>
        `;
        if (cartSummary) {
            cartSummary.style.display = 'none';
        }
        return;
    }
    
    let cartHTML = '';
    cart.forEach((item, index) => {
        cartHTML += `
            <div class="cart-item row align-items-center">
                <div class="col-md-2">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                </div>
                <div class="col-md-4 cart-item-info">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <p class="cart-item-variant">Variant: ${item.variant}</p>
                </div>
                <div class="col-md-2">
                    <p class="cart-item-price">$${item.price.toFixed(2)}</p>
                </div>
                <div class="col-md-2">
                    <input type="number" 
                           class="cart-item-quantity" 
                           value="${item.quantity}" 
                           min="1" 
                           onchange="updateCartItem(${index}, parseInt(this.value))">
                </div>
                <div class="col-md-2 text-right">
                    <button class="btn btn-danger btn-sm" onclick="removeFromCart(${index})">
                        <i class="fas fa-trash"></i> Remove
                    </button>
                </div>
            </div>
        `;
    });
    
    cartContainer.innerHTML = cartHTML;
    
    if (cartSummary) {
        cartSummary.style.display = 'block';
        const subtotal = calculateCartTotal();
        const shipping = subtotal > 100 ? 0 : 9.99;
        const total = subtotal + shipping;
        
        cartSummary.innerHTML = `
            <h3>Order Summary</h3>
            <div class="summary-row">
                <span>Subtotal</span>
                <span>$${subtotal.toFixed(2)}</span>
            </div>
            <div class="summary-row">
                <span>Shipping</span>
                <span>${shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2)}</span>
            </div>
            <div class="summary-row total">
                <span>Total</span>
                <span>$${total.toFixed(2)}</span>
            </div>
            <button class="btn btn-primary btn-block mt-3" onclick="checkout()">
                Proceed to Checkout
            </button>
        `;
    }
}

// Checkout function
function checkout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }
    showNotification('Checkout functionality coming soon!');
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #8B4513;
        color: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        z-index: 10000;
        animation: fadeIn 0.3s ease-in;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Render products on product list page
function renderProducts() {
    const productContainer = document.getElementById('products-container');
    if (!productContainer) return;
    
    let productsHTML = '';
    products.forEach(product => {
        const displayPrice = product.salePrice ? product.salePrice : product.price;
        const priceHTML = product.salePrice 
            ? `<span class="product-sale-price">$${product.salePrice.toFixed(2)} <span class="original-price">$${product.price.toFixed(2)}</span></span>`
            : `<span class="product-price">$${product.price.toFixed(2)}</span>`;
        
        productsHTML += `
            <div class="col-md-4 col-sm-6 mb-4">
                <div class="product-card">
                    <img src="${product.images[0]}" alt="${product.name}" class="product-image">
                    <div class="product-info">
                        <h3 class="product-title">${product.name}</h3>
                        ${priceHTML}
                        <a href="product-detail.html?id=${product.id}" class="btn btn-primary btn-block">View Details</a>
                    </div>
                </div>
            </div>
        `;
    });
    
    productContainer.innerHTML = productsHTML;
}

// Render featured products on home page
function renderFeaturedProducts() {
    const featuredContainer = document.getElementById('featured-products');
    if (!featuredContainer) return;
    
    const featuredProducts = products.filter(p => p.featured);
    
    let featuredHTML = '';
    featuredProducts.forEach(product => {
        const displayPrice = product.salePrice ? product.salePrice : product.price;
        const priceHTML = product.salePrice 
            ? `<span class="product-sale-price">$${product.salePrice.toFixed(2)} <span class="original-price">$${product.price.toFixed(2)}</span></span>`
            : `<span class="product-price">$${product.price.toFixed(2)}</span>`;
        
        featuredHTML += `
            <div class="col-md-4 col-sm-6 mb-4">
                <div class="product-card">
                    <img src="${product.images[0]}" alt="${product.name}" class="product-image">
                    <div class="product-info">
                        <h3 class="product-title">${product.name}</h3>
                        ${priceHTML}
                        <a href="product-detail.html?id=${product.id}" class="btn btn-primary btn-block">View Details</a>
                    </div>
                </div>
            </div>
        `;
    });
    
    featuredContainer.innerHTML = featuredHTML;
}

// Render product detail page
function renderProductDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    
    if (!productId) return;
    
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const mainImageContainer = document.getElementById('main-product-image');
    const thumbnailContainer = document.getElementById('thumbnail-container');
    const productInfo = document.getElementById('product-info');
    
    if (mainImageContainer) {
        mainImageContainer.src = product.images[0];
        mainImageContainer.alt = product.name;
    }
    
    if (thumbnailContainer) {
        let thumbnailsHTML = '';
        product.images.forEach((image, index) => {
            const activeClass = index === 0 ? 'active' : '';
            thumbnailsHTML += `
                <img src="${image}" 
                     alt="Thumbnail ${index + 1}" 
                     class="thumbnail ${activeClass}" 
                     onclick="changeMainImage('${image}', this)">
            `;
        });
        thumbnailContainer.innerHTML = thumbnailsHTML;
    }
    
    if (productInfo) {
        const priceHTML = product.salePrice 
            ? `<span class="product-sale-price">$${product.salePrice.toFixed(2)} <span class="original-price">$${product.price.toFixed(2)}</span></span>`
            : `<span class="product-price">$${product.price.toFixed(2)}</span>`;
        
        let variantsHTML = '';
        product.variants.forEach(variant => {
            variantsHTML += `<option value="${variant}">${variant}</option>`;
        });
        
        productInfo.innerHTML = `
            <h2>${product.name}</h2>
            ${priceHTML}
            <p class="mt-3">${product.description}</p>
            
            <div class="variant-selector">
                <label>Select Variant:</label>
                <select id="product-variant">
                    ${variantsHTML}
                </select>
            </div>
            
            <div class="quantity-selector">
                <label>Quantity:</label>
                <input type="number" id="product-quantity" value="1" min="1">
            </div>
            
            <button class="btn btn-primary btn-lg" onclick="addToCartFromDetail(${product.id})">
                Add to Cart
            </button>
        `;
    }
}

// Change main image on product detail page
function changeMainImage(imageSrc, thumbnail) {
    const mainImage = document.getElementById('main-product-image');
    if (mainImage) {
        mainImage.src = imageSrc;
    }
    
    // Update active thumbnail
    document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
    thumbnail.classList.add('active');
}

// Add to cart from product detail page
function addToCartFromDetail(productId) {
    const variant = document.getElementById('product-variant').value;
    const quantity = parseInt(document.getElementById('product-quantity').value);
    
    if (quantity < 1) {
        showNotification('Please enter a valid quantity');
        return;
    }
    
    addToCart(productId, variant, quantity);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartBadge();
    
    // Check current page and render appropriate content
    const currentPage = window.location.pathname.split('/').pop();
    
    if (currentPage === 'products.html' || currentPage === '') {
        renderProducts();
    } else if (currentPage === 'index.html') {
        renderFeaturedProducts();
    } else if (currentPage === 'product-detail.html') {
        renderProductDetail();
    } else if (currentPage === 'cart.html') {
        renderCart();
    }
});

// Add fade out animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-20px);
        }
    }
`;
document.head.appendChild(style);
