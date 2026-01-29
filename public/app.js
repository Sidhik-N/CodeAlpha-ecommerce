// State management
let products = [];
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentUser = null;
let isLoginMode = true;

// API base URL
const API_URL = '';

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    loadProducts();
    updateCartCount();
    setupAuthForm();
    setupCheckoutForm();
});

// Authentication functions
async function checkAuth() {
    try {
        const response = await fetch(`${API_URL}/api/user`, {
            credentials: 'include'
        });
        
        if (response.ok) {
            currentUser = await response.json();
            updateAuthUI(true);
        } else {
            updateAuthUI(false);
        }
    } catch (error) {
        console.error('Auth check failed:', error);
        updateAuthUI(false);
    }
}

function updateAuthUI(isLoggedIn) {
    const authLinks = document.getElementById('auth-links');
    if (isLoggedIn) {
        authLinks.innerHTML = `
            <a href="#" onclick="showPage('orders')">Orders</a>
            <button onclick="logout()">Logout</button>
        `;
    } else {
        authLinks.innerHTML = `
            <a href="#" onclick="showPage('login')">Login</a>
        `;
    }
}

function setupAuthForm() {
    const form = document.getElementById('auth-form');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const name = document.getElementById('name').value;
        
        const endpoint = isLoginMode ? '/api/login' : '/api/register';
        const body = isLoginMode 
            ? { email, password }
            : { email, password, name };
        
        try {
            const response = await fetch(`${API_URL}${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify(body)
            });
            
            const data = await response.json();
            
            if (response.ok) {
                currentUser = data.user;
                showMessage('auth-message', data.message, 'success');
                updateAuthUI(true);
                setTimeout(() => {
                    showPage('home');
                }, 1000);
            } else {
                showMessage('auth-message', data.message, 'error');
            }
        } catch (error) {
            showMessage('auth-message', 'An error occurred. Please try again.', 'error');
        }
    });
}

function toggleAuthMode() {
    isLoginMode = !isLoginMode;
    const title = document.getElementById('auth-title');
    const nameGroup = document.getElementById('name-group');
    const toggleText = document.getElementById('auth-toggle-text');
    
    if (isLoginMode) {
        title.textContent = 'Login';
        nameGroup.style.display = 'none';
        toggleText.innerHTML = 'Don\'t have an account? <a onclick="toggleAuthMode()">Register</a>';
    } else {
        title.textContent = 'Register';
        nameGroup.style.display = 'block';
        toggleText.innerHTML = 'Already have an account? <a onclick="toggleAuthMode()">Login</a>';
    }
    
    document.getElementById('auth-message').innerHTML = '';
}

async function logout() {
    try {
        await fetch(`${API_URL}/api/logout`, {
            method: 'POST',
            credentials: 'include'
        });
        
        currentUser = null;
        updateAuthUI(false);
        showPage('home');
    } catch (error) {
        console.error('Logout failed:', error);
    }
}

// Product functions
async function loadProducts() {
    try {
        const response = await fetch(`${API_URL}/api/products`);
        products = await response.json();
        displayProducts();
    } catch (error) {
        console.error('Failed to load products:', error);
    }
}

function displayProducts() {
    const grid = document.getElementById('products-grid');
    grid.innerHTML = products.map(product => `
        <div class="product-card" onclick="showProductDetail(${product.id})">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">$${product.price.toFixed(2)}</div>
            </div>
        </div>
    `).join('');
}

async function showProductDetail(productId) {
    try {
        const response = await fetch(`${API_URL}/api/products/${productId}`);
        const product = await response.json();
        
        const detailDiv = document.getElementById('product-detail');
        detailDiv.innerHTML = `
            <div>
                <img src="${product.image}" alt="${product.name}" class="product-detail-image">
            </div>
            <div class="product-detail-info">
                <div class="product-category">${product.category}</div>
                <h2>${product.name}</h2>
                <div class="product-detail-price">$${product.price.toFixed(2)}</div>
                <p class="product-description">${product.description}</p>
                <div style="font-size: 0.9rem; color: var(--color-sage); margin: 1rem 0;">
                    ${product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                </div>
                <div class="quantity-selector">
                    <button type="button" onclick="changeQuantity(-1)">-</button>
                    <input type="number" id="quantity" value="1" min="1" max="${product.stock}" readonly>
                    <button type="button" onclick="changeQuantity(1)">+</button>
                </div>
                <button class="btn" onclick="addToCart(${product.id})" ${product.stock === 0 ? 'disabled' : ''}>
                    Add to Cart
                </button>
            </div>
        `;
        
        openModal('product-modal');
    } catch (error) {
        console.error('Failed to load product:', error);
    }
}

function changeQuantity(delta) {
    const input = document.getElementById('quantity');
    const currentValue = parseInt(input.value);
    const newValue = currentValue + delta;
    const max = parseInt(input.max);
    
    if (newValue >= 1 && newValue <= max) {
        input.value = newValue;
    }
}

// Cart functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const quantity = parseInt(document.getElementById('quantity').value);
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }
    
    saveCart();
    updateCartCount();
    closeModal('product-modal');
    
    // Show feedback
    showMessage('auth-message', 'Added to cart!', 'success');
    setTimeout(() => {
        document.getElementById('auth-message').innerHTML = '';
    }, 2000);
}

function showCart() {
    const cartContent = document.getElementById('cart-content');
    
    if (cart.length === 0) {
        cartContent.innerHTML = `
            <div class="empty-state">
                <h2>Your cart is empty</h2>
                <p>Add some items to get started</p>
            </div>
        `;
    } else {
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        cartContent.innerHTML = `
            <div class="cart-items">
                ${cart.map((item, index) => `
                    <div class="cart-item">
                        <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                        <div class="cart-item-info">
                            <h3>${item.name}</h3>
                            <p>$${item.price.toFixed(2)} each</p>
                        </div>
                        <div>
                            <div style="display: flex; gap: 0.5rem; align-items: center;">
                                <button onclick="updateCartQuantity(${index}, -1)" style="padding: 0.5rem; border: 1px solid var(--color-border); background: white; cursor: pointer;">-</button>
                                <span style="padding: 0.5rem 1rem;">${item.quantity}</span>
                                <button onclick="updateCartQuantity(${index}, 1)" style="padding: 0.5rem; border: 1px solid var(--color-border); background: white; cursor: pointer;">+</button>
                            </div>
                        </div>
                        <div>
                            <p style="font-weight: 600; font-size: 1.1rem;">$${(item.price * item.quantity).toFixed(2)}</p>
                            <button onclick="removeFromCart(${index})" style="margin-top: 0.5rem; padding: 0.5rem 1rem; background: #dc3545; color: white; border: none; cursor: pointer;">Remove</button>
                        </div>
                    </div>
                `).join('')}
            </div>
            <div class="cart-total">Total: $${total.toFixed(2)}</div>
            <button class="btn" onclick="proceedToCheckout()" style="width: 100%;">Proceed to Checkout</button>
        `;
    }
    
    openModal('cart-modal');
}

function updateCartQuantity(index, delta) {
    cart[index].quantity += delta;
    
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    
    saveCart();
    updateCartCount();
    showCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    updateCartCount();
    showCart();
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = count;
}

// Checkout functions
function proceedToCheckout() {
    if (!currentUser) {
        closeModal('cart-modal');
        showPage('login');
        showMessage('auth-message', 'Please login to checkout', 'error');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('checkout-total').textContent = total.toFixed(2);
    
    closeModal('cart-modal');
    openModal('checkout-modal');
}

function setupCheckoutForm() {
    const form = document.getElementById('checkout-form');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const shippingAddress = {
            name: document.getElementById('shipping-name').value,
            address: document.getElementById('shipping-address').value,
            city: document.getElementById('shipping-city').value,
            postalCode: document.getElementById('shipping-postal').value
        };
        
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        try {
            const response = await fetch(`${API_URL}/api/orders`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({
                    items: cart,
                    total,
                    shippingAddress
                })
            });
            
            const data = await response.json();
            
            if (response.ok) {
                showMessage('checkout-message', 'Order placed successfully!', 'success');
                cart = [];
                saveCart();
                updateCartCount();
                
                setTimeout(() => {
                    closeModal('checkout-modal');
                    showPage('orders');
                }, 1500);
            } else {
                showMessage('checkout-message', data.message, 'error');
            }
        } catch (error) {
            showMessage('checkout-message', 'Failed to place order. Please try again.', 'error');
        }
    });
}

async function loadOrders() {
    try {
        const response = await fetch(`${API_URL}/api/orders`, {
            credentials: 'include'
        });
        
        if (response.ok) {
            const orders = await response.json();
            displayOrders(orders);
        } else {
            document.getElementById('orders-list').innerHTML = `
                <div class="empty-state">
                    <h2>No orders yet</h2>
                    <p>Start shopping to see your orders here</p>
                </div>
            `;
        }
    } catch (error) {
        console.error('Failed to load orders:', error);
    }
}

function displayOrders(orders) {
    const ordersList = document.getElementById('orders-list');
    
    if (orders.length === 0) {
        ordersList.innerHTML = `
            <div class="empty-state">
                <h2>No orders yet</h2>
                <p>Start shopping to see your orders here</p>
            </div>
        `;
        return;
    }
    
    ordersList.innerHTML = orders.map(order => `
        <div style="background: white; border: 1px solid var(--color-border); padding: 2rem; margin-bottom: 2rem;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 1rem;">
                <div>
                    <h3 style="font-family: var(--font-display); font-size: 1.5rem;">Order #${order.id}</h3>
                    <p style="color: #666;">Placed on ${new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <div>
                    <span style="background: var(--color-sage); color: white; padding: 0.5rem 1rem; border-radius: 4px; text-transform: uppercase; font-size: 0.85rem; font-weight: 600;">
                        ${order.status}
                    </span>
                </div>
            </div>
            <div style="border-top: 1px solid var(--color-border); padding-top: 1rem;">
                ${order.items.map(item => `
                    <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                        <span>${item.name} × ${item.quantity}</span>
                        <span>$${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                `).join('')}
            </div>
            <div style="border-top: 1px solid var(--color-border); padding-top: 1rem; margin-top: 1rem; text-align: right;">
                <strong style="font-size: 1.3rem; color: var(--color-accent);">Total: $${order.total.toFixed(2)}</strong>
            </div>
        </div>
    `).join('');
}

// Navigation functions
function showPage(page) {
    document.getElementById('home-page').classList.add('hidden');
    document.getElementById('auth-page').classList.add('hidden');
    document.getElementById('orders-page').classList.add('hidden');
    
    if (page === 'home') {
        document.getElementById('home-page').classList.remove('hidden');
    } else if (page === 'login') {
        document.getElementById('auth-page').classList.remove('hidden');
    } else if (page === 'orders') {
        if (!currentUser) {
            showPage('login');
            return;
        }
        document.getElementById('orders-page').classList.remove('hidden');
        loadOrders();
    }
}

// Modal functions
function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Utility functions
function showMessage(elementId, message, type) {
    const element = document.getElementById(elementId);
    element.innerHTML = `<div class="${type}-message">${message}</div>`;
}

// Close modals when clicking outside
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}
