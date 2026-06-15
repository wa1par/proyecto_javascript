// PRODUCT DATA
const PRODUCTS = [
    {
        id: "apple-red",
        name: "Manzanas Rojas Seleccionadas",
        category: "frutas",
        price: 3500,
        unit: "kg",
        image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=400&q=80",
        badge: "Fresco",
        badgeClass: ""
    },
    {
        id: "banana-organic",
        name: "Plátanos Orgánicos",
        category: "frutas",
        price: 2200,
        unit: "kg",
        image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=400&q=80",
        badge: "Popular",
        badgeClass: "promo"
    },
    {
        id: "strawberry-fresh",
        name: "Fresas del Campo",
        category: "frutas",
        price: 4500,
        unit: "bandeja",
        image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=400&q=80",
        badge: "Dulce",
        badgeClass: ""
    },
    {
        id: "avocado-hass",
        name: "Aguacate Hass Maduro",
        category: "verduras",
        price: 7800,
        unit: "kg",
        image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=400&q=80",
        badge: "Cremoso",
        badgeClass: ""
    },
    {
        id: "tomato-cherry",
        name: "Tomates Cherry Orgánicos",
        category: "verduras",
        price: 3200,
        unit: "bandeja",
        image: "https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=400&q=80",
        badge: "Orgánico",
        badgeClass: ""
    },
    {
        id: "carrot-fresh",
        name: "Zanahorias Crujientes",
        category: "verduras",
        price: 1800,
        unit: "kg",
        image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=400&q=80",
        badge: "Vitamina A",
        badgeClass: ""
    },
    {
        id: "lettuce-romana",
        name: "Lechuga Romana Fresca",
        category: "verduras",
        price: 2500,
        unit: "unidad",
        image: "https://images.unsplash.com/photo-1556801712-76c8eb07bbc9?auto=format&fit=crop&w=400&q=80",
        badge: "Recién Cortada",
        badgeClass: ""
    },
    {
        id: "combo-familiar",
        name: "Canasta Familiar Orgánica",
        category: "canastas",
        price: 24900,
        unit: "unidad",
        image: "assets/basket_organic.png",
        badge: "Súper Oferta",
        badgeClass: "promo"
    },
    {
        id: "combo-frutas",
        name: "Canasta Frutal Premium",
        category: "canastas",
        price: 18900,
        unit: "unidad",
        image: "https://images.unsplash.com/photo-1610970881699-44a5587caa90?auto=format&fit=crop&w=400&q=80",
        badge: "Vitaminas",
        badgeClass: ""
    }
];

// STATE MANAGEMENT
let cart = JSON.parse(localStorage.getItem('tuvecindad_cart')) || [];
let activeCategory = 'all';
let searchQuery = '';
const WHATSAPP_NUMBER = "573000000000"; // Reemplazar con el número del negocio

// DOM ELEMENTS
const productsGrid = document.getElementById('products-grid');
const noResults = document.getElementById('no-results');
const searchInput = document.getElementById('search-input');
const clearSearchBtn = document.getElementById('clear-search');
const filterBtns = document.querySelectorAll('.filter-btn');
const themeToggleBtn = document.getElementById('theme-toggle');
const cartTrigger = document.getElementById('cart-trigger');
const cartCount = document.getElementById('cart-count');
const cartDrawer = document.getElementById('cart-drawer');
const cartDrawerOverlay = document.getElementById('cart-drawer-overlay');
const closeCartBtn = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartSummary = document.getElementById('cart-summary');
const cartSubtotal = document.getElementById('cart-subtotal');
const cartShipping = document.getElementById('cart-shipping');
const cartTotal = document.getElementById('cart-total');
const shippingInfoAlert = document.getElementById('shipping-info-alert');
const shippingFreeAlert = document.getElementById('shipping-free-alert');
const checkoutBtn = document.getElementById('checkout-btn');
const checkoutModal = document.getElementById('checkout-modal');
const checkoutModalOverlay = document.getElementById('checkout-modal-overlay');
const closeModalBtn = document.getElementById('close-modal');
const cancelCheckoutBtn = document.getElementById('cancel-checkout');
const checkoutForm = document.getElementById('checkout-form');
const contactForm = document.getElementById('contact-form');
const newsletterForm = document.getElementById('newsletter-form');
const faqQuestions = document.querySelectorAll('.faq-question');
const mobileMenuTrigger = document.getElementById('mobile-menu-trigger');
const mobileNav = document.getElementById('mobile-nav');
const toastContainer = document.getElementById('toast-container');

// CURRENCY FORMATTER
const formatter = new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0
});

// INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
    // Render products
    renderProducts();
    
    // Update cart elements
    updateCartUI();
    
    // Set active links for header scroll
    setupNavigationScroll();
    
    // Theme setup from localStorage
    initTheme();
    
    // Initialize Lucide Icons
    if (window.lucide) {
        window.lucide.createIcons();
    }
});

// 1. PRODUCTS RENDER & FILTER LÓGICA
function renderProducts() {
    productsGrid.innerHTML = '';
    
    const filtered = PRODUCTS.filter(product => {
        const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                              product.category.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });
    
    if (filtered.length === 0) {
        noResults.style.display = 'block';
        productsGrid.style.display = 'none';
        return;
    }
    
    noResults.style.display = 'none';
    productsGrid.style.display = 'grid';
    
    filtered.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image-wrapper">
                <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
                ${product.badge ? `<span class="product-badge ${product.badgeClass}">${product.badge}</span>` : ''}
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-meta">
                    <div>
                        <span class="product-price">${formatter.format(product.price)}</span>
                        <span class="product-unit">/ ${product.unit}</span>
                    </div>
                    <button class="add-to-cart-btn" data-id="${product.id}" aria-label="Agregar al carrito">
                        <i data-lucide="shopping-cart"></i>
                    </button>
                </div>
            </div>
        `;
        
        // Add add-to-cart event
        card.querySelector('.add-to-cart-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            addToCart(product.id);
        });
        
        productsGrid.appendChild(card);
    });
    
    // Re-create icons for new elements
    if (window.lucide) {
        window.lucide.createIcons();
    }
}

// Search Listeners
searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    clearSearchBtn.style.display = searchQuery ? 'block' : 'none';
    renderProducts();
});

clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    searchQuery = '';
    clearSearchBtn.style.display = 'none';
    renderProducts();
    searchInput.focus();
});

// Category Filter Listeners
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeCategory = btn.dataset.category;
        renderProducts();
    });
});

// 2. SHOPPING CART LOGIC
function addToCart(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    
    const existing = cart.find(item => item.product.id === productId);
    
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ product, quantity: 1 });
    }
    
    // Bounce animation on count badge
    cartCount.classList.add('bounce');
    setTimeout(() => cartCount.classList.remove('bounce'), 300);
    
    // Show toast notification
    showToast(`¡Agregado: ${product.name}!`);
    
    // Save & update
    saveCart();
    updateCartUI();
}

function changeQuantity(productId, delta) {
    const item = cart.find(item => item.product.id === productId);
    if (!item) return;
    
    item.quantity += delta;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
        updateCartUI();
    }
}

function removeFromCart(productId) {
    const item = cart.find(item => item.product.id === productId);
    if (!item) return;
    
    cart = cart.filter(item => item.product.id !== productId);
    showToast(`Removido: ${item.product.name}`, true);
    
    saveCart();
    updateCartUI();
}

function saveCart() {
    localStorage.setItem('tuvecindad_cart', JSON.stringify(cart));
}

function updateCartUI() {
    const itemsCount = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = itemsCount;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="cart-empty" id="cart-empty">
                <i data-lucide="shopping-bag" class="empty-icon"></i>
                <p>Tu carrito está vacío.</p>
                <button class="btn btn-primary btn-sm close-cart-link">Explorar Catálogo</button>
            </div>
        `;
        cartSummary.style.display = 'none';
        
        // Re-attach close-cart listener to link inside empty cart
        cartItemsContainer.querySelector('.close-cart-link').addEventListener('click', toggleCartDrawer);
    } else {
        cartItemsContainer.innerHTML = '';
        cartSummary.style.display = 'block';
        
        let subtotal = 0;
        
        cart.forEach(item => {
            const itemTotal = item.product.price * item.quantity;
            subtotal += itemTotal;
            
            const div = document.createElement('div');
            div.className = 'cart-item';
            div.innerHTML = `
                <img src="${item.product.image}" alt="${item.product.name}" class="cart-item-img">
                <div class="cart-item-info">
                    <h4>${item.product.name}</h4>
                    <div class="cart-item-price">${formatter.format(item.product.price)} / ${item.product.unit}</div>
                    <div class="cart-item-qty-control">
                        <button class="qty-btn dec-qty" data-id="${item.product.id}" aria-label="Disminuir">-</button>
                        <span class="qty-val">${item.quantity}</span>
                        <button class="qty-btn inc-qty" data-id="${item.product.id}" aria-label="Aumentar">+</button>
                    </div>
                </div>
                <div>
                    <button class="cart-item-remove" data-id="${item.product.id}" aria-label="Eliminar item">
                        <i data-lucide="trash-2"></i>
                    </button>
                </div>
            `;
            
            // Quantity adjust events
            div.querySelector('.dec-qty').addEventListener('click', () => changeQuantity(item.product.id, -1));
            div.querySelector('.inc-qty').addEventListener('click', () => changeQuantity(item.product.id, 1));
            div.querySelector('.cart-item-remove').addEventListener('click', () => removeFromCart(item.product.id));
            
            cartItemsContainer.appendChild(div);
        });
        
        // Shipping rules: Free above $25000 COP, else $3000 COP
        const shippingCost = subtotal >= 25000 ? 0 : 3000;
        const total = subtotal + shippingCost;
        
        cartSubtotal.textContent = formatter.format(subtotal);
        cartShipping.textContent = shippingCost === 0 ? "Gratis" : formatter.format(shippingCost);
        cartTotal.textContent = formatter.format(total);
        
        // Handle shipping alerts
        if (subtotal >= 25000) {
            shippingInfoAlert.style.display = 'none';
            shippingFreeAlert.style.display = 'block';
        } else {
            const missing = 25000 - subtotal;
            shippingInfoAlert.innerHTML = `¡Agrega <strong>${formatter.format(missing)}</strong> más para tener envío <strong>GRATIS</strong>!`;
            shippingInfoAlert.style.display = 'block';
            shippingFreeAlert.style.display = 'none';
        }
    }
    
    // Add event listener to promo banner "Add to Cart" directly
    const addPromoBtn = document.querySelector('.add-promo-btn');
    if (addPromoBtn) {
        addPromoBtn.onclick = () => addToCart('combo-familiar');
    }
    
    // Footer category link events
    document.querySelectorAll('.footer-cat-link').forEach(link => {
        link.onclick = (e) => {
            e.preventDefault();
            const cat = link.dataset.cat;
            const filterBtn = document.querySelector(`.filter-btn[data-category="${cat}"]`);
            if (filterBtn) filterBtn.click();
            document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
        };
    });
    
    if (window.lucide) {
        window.lucide.createIcons();
    }
}

// 3. UI SIDE PANEL DRAWER & MODAL TRIGGERS
function toggleCartDrawer() {
    cartDrawer.classList.toggle('active');
    cartDrawerOverlay.classList.toggle('active');
}

cartTrigger.addEventListener('click', toggleCartDrawer);
closeCartBtn.addEventListener('click', toggleCartDrawer);
cartDrawerOverlay.addEventListener('click', toggleCartDrawer);

// Checkout Modal Actions
function toggleCheckoutModal() {
    checkoutModal.classList.toggle('active');
    checkoutModalOverlay.classList.toggle('active');
    
    // Close cart when opening checkout
    if (checkoutModal.classList.contains('active')) {
        cartDrawer.classList.remove('active');
        cartDrawerOverlay.classList.remove('active');
    }
}

checkoutBtn.addEventListener('click', toggleCheckoutModal);
closeModalBtn.addEventListener('click', toggleCheckoutModal);
cancelCheckoutBtn.addEventListener('click', toggleCheckoutModal);
checkoutModalOverlay.addEventListener('click', toggleCheckoutModal);

// 4. WHATSAPP ORDER SUBMISSION
checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('cust-name').value;
    const phone = document.getElementById('cust-phone').value;
    const address = document.getElementById('cust-address').value;
    const payment = document.getElementById('cust-payment').value;
    const notes = document.getElementById('cust-notes').value;
    
    if (!name || !phone || !address || !payment) {
        alert("Por favor completa los campos requeridos.");
        return;
    }
    
    // Build order list text for WhatsApp message
    let subtotal = 0;
    let itemsText = "";
    
    cart.forEach((item, index) => {
        const itemTotal = item.product.price * item.quantity;
        subtotal += itemTotal;
        itemsText += `🔸 *${item.quantity}x* ${item.product.name} (${formatter.format(item.product.price)} / ${item.product.unit}) -> _${formatter.format(itemTotal)}_\n`;
    });
    
    const shipping = subtotal >= 25000 ? 0 : 3000;
    const total = subtotal + shipping;
    
    const paymentMethods = {
        efectivo: "Efectivo contra entrega",
        transferencia: "Transferencia bancaria (Nequi / Daviplata / Bancolombia)",
        link: "Enlace de pago (Tarjeta)"
    };
    
    const date = new Date().toLocaleString('es-CO', { timeZone: 'America/Bogota' });
    
    const message = `*NUEVO PEDIDO - TU VECINDAD*\n` +
                    `📅 _Fecha: ${date}_\n\n` +
                    `👤 *Cliente:* ${name}\n` +
                    `📞 *Teléfono:* ${phone}\n` +
                    `📍 *Dirección:* ${address}\n` +
                    `💳 *Pago:* ${paymentMethods[payment]}\n` +
                    `${notes ? `📝 *Notas:* ${notes}\n` : ''}\n` +
                    `🛒 *PRODUCTOS Y DETALLES:*\n` +
                    `-----------------------------\n` +
                    `${itemsText}` +
                    `-----------------------------\n` +
                    `Subtotal: ${formatter.format(subtotal)}\n` +
                    `Envío: ${shipping === 0 ? "Gratis" : formatter.format(shipping)}\n` +
                    `*TOTAL COMPRA: ${formatter.format(total)}*\n\n` +
                    `¡Muchas gracias por apoyar nuestra huerta local! 🥦🍅`;
                    
    const encodedText = encodeURIComponent(message);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodedText}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    
    // Clear cart and UI state
    cart = [];
    saveCart();
    updateCartUI();
    toggleCheckoutModal();
    
    // Reset form
    checkoutForm.reset();
    
    // Show success dialog / toast
    showToast("¡Pedido enviado con éxito!", false);
});

// 5. TOAST NOTIFICATIONS SYSTEM
function showToast(message, isRemove = false) {
    const toast = document.createElement('div');
    toast.className = `toast ${isRemove ? 'toast-remove' : ''}`;
    toast.innerHTML = `
        <i data-lucide="${isRemove ? 'trash-2' : 'check-circle-2'}"></i>
        <span>${message}</span>
    `;
    
    toastContainer.appendChild(toast);
    
    if (window.lucide) {
        window.lucide.createIcons();
    }
    
    // Remove after 3s
    setTimeout(() => {
        toast.style.animation = 'none';
        toast.style.transition = 'opacity 0.3s, transform 0.3s';
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-20px)';
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

// 6. DARK / LIGHT THEME TOGGLE
function initTheme() {
    const savedTheme = localStorage.getItem('tuvecindad_theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcons(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('tuvecindad_theme', newTheme);
    updateThemeIcons(newTheme);
}

function updateThemeIcons(theme) {
    const darkIcon = themeToggleBtn.querySelector('.dark-icon');
    const lightIcon = themeToggleBtn.querySelector('.light-icon');
    
    if (theme === 'dark') {
        darkIcon.style.display = 'none';
        lightIcon.style.display = 'block';
    } else {
        darkIcon.style.display = 'block';
        lightIcon.style.display = 'none';
    }
}

themeToggleBtn.addEventListener('click', toggleTheme);

// 7. FAQ ACCORDION LOGIC
faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const item = question.parentElement;
        const isActive = item.classList.contains('active');
        
        // Close all items
        document.querySelectorAll('.faq-item').forEach(i => {
            i.classList.remove('active');
            const ans = i.querySelector('.faq-answer');
            if (ans) ans.style.maxHeight = null;
        });
        
        // If clicked item wasn't active, open it
        if (!isActive) {
            item.classList.add('active');
            const answer = item.querySelector('.faq-answer');
            answer.style.maxHeight = answer.scrollHeight + "px";
        }
    });
});

// 8. NAVIGATION INTERACTIONS
function setupNavigationScroll() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY + 120; // offset header
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
}

// Mobile navigation dropdown toggle
mobileMenuTrigger.addEventListener('click', () => {
    mobileNav.classList.toggle('active');
    const menuIcon = mobileMenuTrigger.querySelector('i');
    
    const isOpened = mobileNav.classList.contains('active');
    menuIcon.setAttribute('data-lucide', isOpened ? 'x' : 'menu');
    if (window.lucide) {
        window.lucide.createIcons();
    }
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileNav.classList.remove('active');
        const menuIcon = mobileMenuTrigger.querySelector('i');
        menuIcon.setAttribute('data-lucide', 'menu');
        if (window.lucide) {
            window.lucide.createIcons();
        }
    });
});

// 9. GENERAL CONTACT & NEWSLETTER FORM SUBMISSIONS
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name').value;
    showToast(`¡Mensaje de ${name} recibido!`);
    contactForm.reset();
});

newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast("¡Te has suscrito con éxito!");
    newsletterForm.reset();
});
