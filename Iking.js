// Product Data with Real Images
const products = {
    shoes: [
        { 
            id: 1, 
            name: "Royal Sneakers", 
            price: 299, 
            image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop",
            description: "Premium leather sneakers with gold accents",
            alt: "White leather sneakers with gold details"
        },
        { 
            id: 2, 
            name: "Elite Loafers", 
            price: 399, 
            image: "https://images.unsplash.com/photo-1614252369475-531eda835b1f?w=400&h=400&fit=crop",
            description: "Handcrafted Italian leather loafers",
            alt: "Brown leather loafers on wooden surface"
        },
        { 
            id: 3, 
            name: "Sport Lux", 
            price: 249, 
            image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop",
            description: "Luxury sports shoes with memory foam",
            alt: "Modern athletic shoes with premium materials"
        },
        { 
            id: 4, 
            name: "Classic Oxfords", 
            price: 449, 
            image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=400&fit=crop",
            description: "Timeless Oxford shoes for formal occasions",
            alt: "Black leather Oxford shoes side by side"
        },
        { 
            id: 5, 
            name: "Urban Boots", 
            price: 349, 
            image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=400&h=400&fit=crop",
            description: "Stylish boots for the modern gentleman",
            alt: "Tan leather boots with rugged sole"
        }
    ],
    jackets: [
        { 
            id: 6, 
            name: "Royal Blazer", 
            price: 599, 
            image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop",
            description: "Tailored blazer with gold buttons",
            alt: "Navy blue blazer with gold button details"
        },
        { 
            id: 7, 
            name: "Leather Legend", 
            price: 799, 
            image: "https://images.unsplash.com/photo-1520975954732-35dd22299614?w=400&h=400&fit=crop",
            description: "Genuine leather jacket with premium finish",
            alt: "Black leather jacket on hanger"
        },
        { 
            id: 8, 
            name: "Winter King", 
            price: 699, 
            image: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=400&h=400&fit=crop",
            description: "Luxurious winter coat with fur lining",
            alt: "Luxurious winter coat with fur collar"
        },
        { 
            id: 9, 
            name: "Casual Elite", 
            price: 449, 
            image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=400&fit=crop",
            description: "Premium casual jacket for everyday wear",
            alt: "Stylish casual jacket in neutral tones"
        },
        { 
            id: 10, 
            name: "Business Crown", 
            price: 549, 
            image: "https://images.unsplash.com/photo-1506629905607-d405b7a20bc8?w=400&h=400&fit=crop",
            description: "Professional business jacket with modern cut",
            alt: "Professional business suit jacket"
        }
    ],
    watches: [
        { 
            id: 11, 
            name: "Golden Crown", 
            price: 1299, 
            image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=400&fit=crop",
            description: "18K gold-plated luxury timepiece",
            alt: "Gold luxury watch with elegant dial"
        },
        { 
            id: 12, 
            name: "Diamond King", 
            price: 2499, 
            image: "https://images.unsplash.com/photo-1548171915-e79a380a2a4b?w=400&h=400&fit=crop",
            description: "Watch with genuine diamond accents",
            alt: "Luxury watch with diamond details"
        },
        { 
            id: 13, 
            name: "Sport Royal", 
            price: 899, 
            image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400&h=400&fit=crop",
            description: "Premium sports watch with smart features",
            alt: "High-end sports watch with black dial"
        },
        { 
            id: 14, 
            name: "Classic Heritage", 
            price: 1599, 
            image: "https://images.unsplash.com/photo-1506796684999-9fa2770ba9c3?w=400&h=400&fit=crop",
            description: "Vintage-inspired luxury watch",
            alt: "Classic vintage-style watch with leather strap"
        },
        { 
            id: 15, 
            name: "Modern Monarch", 
            price: 1099, 
            image: "https://images.unsplash.com/photo-1526045431048-f857369baa09?w=400&h=400&fit=crop",
            description: "Contemporary design with traditional craftsmanship",
            alt: "Modern minimalist watch with silver case"
        }
    ]
};

// Cart State
let cart = [];
let cartCount = 0;

// DOM Elements
const cartModal = document.getElementById('cartModal');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartCountElement = document.querySelector('.cart-count');
const paymentModal = document.getElementById('paymentModal');
const successModal = document.getElementById('successModal');
const imageZoomModal = document.getElementById('imageZoomModal');
const zoomedImage = document.getElementById('zoomedImage');

// Initialize the shop
function init() {
    renderProducts();
    updateCartCount();
}

// Render Products with Real Images
function renderProducts() {
    Object.keys(products).forEach(category => {
        const grid = document.getElementById(`${category}-grid`);
        grid.innerHTML = products[category].map(product => `
            <div class="product-card">
                <div class="product-image" onclick="openImageZoom('${product.image}', '${product.alt}')">
                    <img src="${product.image}" alt="${product.alt}" loading="lazy">
                    <div class="image-overlay">
                        <i class="fas fa-search-plus"></i>
                    </div>
                </div>
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-price">$${product.price}</p>
                    <p class="product-description">${product.description}</p>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        `).join('');
    });
}

// Add to Cart
function addToCart(productId) {
    const product = findProduct(productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    showNotification(`${product.name} added to cart!`);
    
    // Add animation effect
    animateAddToCart(productId);
}

// Find Product
function findProduct(productId) {
    for (let category in products) {
        const product = products[category].find(p => p.id === productId);
        if (product) return product;
    }
    return null;
}

// Update Cart
function updateCart() {
    renderCartItems();
    updateCartTotal();
    updateCartCount();
}

// Render Cart Items
function renderCartItems() {
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #999;">Your cart is empty</p>';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image" onclick="openImageZoom('${item.image}', '${item.alt}')">
                <img src="${item.image}" alt="${item.alt}" loading="lazy">
            </div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price}</div>
            </div>
            <div class="quantity-controls">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');
}

// Image Zoom Functions
function openImageZoom(imageSrc, altText) {
    zoomedImage.src = imageSrc;
    zoomedImage.alt = altText;
    imageZoomModal.style.display = 'block';
}

function closeImageZoom() {
    imageZoomModal.style.display = 'none';
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCart();
    }
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// Update Cart Total
function updateCartTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2);
}

// Update Cart Count
function updateCartCount() {
    cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElement.textContent = cartCount;
    cartCountElement.style.display = cartCount > 0 ? 'flex' : 'none';
}

// Toggle Cart
function toggleCart() {
    cartModal.style.display = cartModal.style.display === 'block' ? 'none' : 'block';
}

// Close Cart
function closeCart() {
    cartModal.style.display = 'none';
}

// Proceed to Checkout
function proceedToCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }
    closeCart();
    openPaymentModal();
}

// Payment Modal Functions
function openPaymentModal() {
    paymentModal.style.display = 'block';
}

function closePaymentModal() {
    paymentModal.style.display = 'none';
    document.getElementById('paymentForm').innerHTML = '';
    document.getElementById('paymentForm').classList.remove('active');
}

function selectPayment(method) {
    const paymentForm = document.getElementById('paymentForm');
    let formHTML = '';

    switch(method) {
        case 'card':
            formHTML = `
                <div class="form-group">
                    <label>Card Number</label>
                    <input type="text" placeholder="1234 5678 9012 3456" maxlength="19">
                </div>
                <div class="form-group">
                    <label>Cardholder Name</label>
                    <input type="text" placeholder="John Doe">
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                    <div class="form-group">
                        <label>Expiry Date</label>
                        <input type="text" placeholder="MM/YY" maxlength="5">
                    </div>
                    <div class="form-group">
                        <label>CVV</label>
                        <input type="text" placeholder="123" maxlength="3">
                    </div>
                </div>
                <button class="pay-now-btn" onclick="processPayment('Credit Card')">
                    Pay $${cartTotal.textContent}
                </button>
            `;
            break;
        case 'paypal':
            formHTML = `
                <div class="form-group">
                    <label>PayPal Email</label>
                    <input type="email" placeholder="your@email.com">
                </div>
                <div class="form-group">
                    <label>Password</label>
                    <input type="password" placeholder="••••••••">
                </div>
                <button class="pay-now-btn" onclick="processPayment('PayPal')">
                    Pay with PayPal $${cartTotal.textContent}
                </button>
            `;
            break;
        case 'apple':
            formHTML = `
                <div style="text-align: center; padding: 2rem;">
                    <i class="fab fa-apple-pay" style="font-size: 4rem; color: #000;"></i>
                    <p style="margin-top: 1rem;">Touch ID to pay with Apple Pay</p>
                    <div style="width: 60px; height: 60px; border: 2px solid #000; border-radius: 50%; margin: 2rem auto; display: flex; align-items: center; justify-content: center;">
                        <i class="fas fa-fingerprint" style="font-size: 2rem;"></i>
                    </div>
                    <button class="pay-now-btn" onclick="processPayment('Apple Pay')">
                        Authenticate & Pay $${cartTotal.textContent}
                    </button>
                </div>
            `;
            break;
        case 'google':
            formHTML = `
                <div style="text-align: center; padding: 2rem;">
                    <i class="fab fa-google-pay" style="font-size: 4rem; color: #4285f4;"></i>
                    <p style="margin-top: 1rem;">Complete payment with Google Pay</p>
                    <button class="pay-now-btn" onclick="processPayment('Google Pay')">
                        Pay with Google Pay $${cartTotal.textContent}
                    </button>
                </div>
            `;
            break;
    }

    paymentForm.innerHTML = formHTML;
    paymentForm.classList.add('active');
}

// Process Payment
function processPayment(method) {
    // Simulate payment processing
    showNotification(`Processing ${method} payment...`, 'info');
    
    setTimeout(() => {
        closePaymentModal();
        showSuccessModal();
        clearCart();
    }, 2000);
}

// Success Modal
function showSuccessModal() {
    successModal.style.display = 'block';
}

function closeSuccessModal() {
    successModal.style.display = 'none';
}

// Clear Cart
function clearCart() {
    cart = [];
    updateCart();
}

// Show Notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 5000;
        animation: slideInRight 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Animate Add to Cart
function animateAddToCart(productId) {
    const button = event.target;
    const originalText = button.textContent;
    
    button.textContent = '✓ Added!';
    button.style.backgroundColor = '#4CAF50';
    
    setTimeout(() => {
        button.textContent = originalText;
        button.style.backgroundColor = '';
    }, 1000);
}

// Utility Functions
function scrollToProducts() {
    document.querySelector('.products-container').scrollIntoView({ behavior: 'smooth' });
}

// Close modals when clicking outside
window.onclick = function(event) {
    if (event.target === cartModal) {
        closeCart();
    }
    if (event.target === paymentModal) {
        closePaymentModal();
    }
    if (event.target === successModal) {
        closeSuccessModal();
    }
    if (event.target === imageZoomModal) {
        closeImageZoom();
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', init);
