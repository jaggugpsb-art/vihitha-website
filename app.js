/* -------------------------------------------------------------
   VIHITHA E-COMMERCE LOGIC & STATE CONTROLLER
   Luxury Indian Couture Resell Store (India to USA)
------------------------------------------------------------- */

// ==========================================
// 1. INITIAL PRODUCT CATALOG
// ==========================================
const INITIAL_PRODUCTS = [
    {
        id: "prod-1",
        name: "Varanasi Silk Zardozi Saree",
        category: "women",
        price: 245.00,
        description: "An exquisite Banarasi silk saree hand-woven by master weavers in Varanasi. Features intricate gold zari work with traditional floral motifs and Zardozi borders. A masterpiece perfect for weddings and grand festive occasions.",
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80",
        fabric: "Pure Katan Silk",
        work: "Hand-woven Zari & Zardozi",
        color: "Crimson Red & Gold",
        stock: 5,
        sizes: ["OS"]
    },
    {
        id: "prod-2",
        name: "Royal Heritage Bridal Lehenga",
        category: "women",
        price: 480.00,
        description: "A breathtaking bridal lehenga choli set featuring heavy velvet embroidery, sequins, and hand-stitched semi-precious beadwork. Includes a heavily bordered dupatta in soft net fabric.",
        image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80",
        fabric: "Premium Velvet & Net",
        work: "Heavy Zardozi & Stonework",
        color: "Deep Maroon",
        stock: 3,
        sizes: ["S", "M", "L"]
    },
    {
        id: "prod-3",
        name: "Lucknowi Chikankari Georgette Anarkali",
        category: "women",
        price: 185.00,
        description: "Elegant georgette long Anarkali suit set with authentic hand-embroidered Lucknowi Chikankari shadow work. Embellished with subtle Mukaish silver foil detailing.",
        image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80",
        fabric: "Premium Georgette",
        work: "Hand Lucknowi Chikankari",
        color: "Pastel Mint Green",
        stock: 8,
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: "prod-4",
        name: "Artisan Silk Patola Saree",
        category: "women",
        price: 210.00,
        description: "A vibrant double-ikat Patola silk saree reflecting the rich weaving heritage of Gujarat. Features traditional geometric and animal motifs with a luxurious silk pallu.",
        image: "https://images.unsplash.com/photo-1610030469668-93535c17b6b3?auto=format&fit=crop&w=600&q=80",
        fabric: "Pure Rajkot Silk",
        work: "Double Ikat Handloom Weave",
        color: "Multicolor Fuchsia & Mustard",
        stock: 4,
        sizes: ["OS"]
    },
    {
        id: "prod-5",
        name: "Royal Brocade Wedding Sherwani",
        category: "men",
        price: 320.00,
        description: "A majestic sherwani set crafted in premium Banarasi brocade, featuring a high mandarin collar and delicate hand-embroidery on the collar and cuffs. Comes with beige churidar pants.",
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80",
        fabric: "Banarasi Silk Brocade",
        work: "Mandarin Collar & Zari Embroidery",
        color: "Ivory & Champagne Gold",
        stock: 4,
        sizes: ["M", "L", "XL"]
    },
    {
        id: "prod-6",
        name: "Classic Khadi Silk Kurta Pajama",
        category: "men",
        price: 85.00,
        description: "A comfortable yet sophisticated hand-loomed Khadi silk kurta pajama set. Breathable fabric perfect for pre-wedding functions, festivals, and cultural events.",
        image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=600&q=80",
        fabric: "Handloom Khadi Silk",
        work: "Solid Silk Blend with Wooden Buttons",
        color: "Royal Navy Blue",
        stock: 12,
        sizes: ["S", "M", "L", "XL", "XXL"]
    },
    {
        id: "prod-7",
        name: "Designer Floral Nehru Jacket Set",
        category: "men",
        price: 135.00,
        description: "A modern three-piece ensemble containing a silk-blend Nehru jacket with woven floral patterns, a solid cotton-silk kurta, and matching trousers.",
        image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=600&q=80",
        fabric: "Art Silk & Cotton Blend",
        work: "Jacquard Floral Woven Vest",
        color: "Peach & Golden Sand",
        stock: 6,
        sizes: ["M", "L", "XL"]
    },
    {
        id: "prod-8",
        name: "Kids Floral Gota Patti Lehenga Choli",
        category: "kids",
        price: 65.00,
        description: "An adorable lightweight lehenga choli set for young girls, detailed with colorful floral prints and bright gold Gota Patti borders. Soft lining ensures comfort all day.",
        image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=600&q=80",
        fabric: "Mulmul Cotton",
        work: "Gota Patti & Floral Prints",
        color: "Sunshine Yellow & Pink",
        stock: 10,
        sizes: ["4-5Y", "6-7Y", "8-9Y", "10-11Y"]
    },
    {
        id: "prod-9",
        name: "Kids Royal Sherwani Set",
        category: "kids",
        price: 75.00,
        description: "A miniature royal sherwani for boys with soft embroidery, easy-to-button closure, and lightweight cotton pajamas. Crafted for wedding guest styling.",
        image: "https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?auto=format&fit=crop&w=600&q=80",
        fabric: "Silk Blend",
        work: "Threadwork Embroidery",
        color: "Emerald Green & Beige",
        stock: 7,
        sizes: ["4-5Y", "6-7Y", "8-9Y", "10-11Y"]
    }
];

// ==========================================
// 2. STATE STORAGE MANAGEMENT
// ==========================================
class DBStore {
    static get(key, defaultVal) {
        const item = localStorage.getItem(key);
        try {
            return item ? JSON.parse(item) : defaultVal;
        } catch (e) {
            return defaultVal;
        }
    }
    static set(key, val) {
        localStorage.setItem(key, JSON.stringify(val));
    }
}

// Global App State
const state = {
    products: DBStore.get("vihitha_products", INITIAL_PRODUCTS),
    cart: DBStore.get("vihitha_cart", []),
    wishlist: DBStore.get("vihitha_wishlist", []),
    orders: DBStore.get("vihitha_orders", []),
    returns: DBStore.get("vihitha_returns", []),
    users: DBStore.get("vihitha_users", [
        { name: "Demo User", email: "user@domain.com", password: "user123", role: "customer" },
        { name: "System Admin", email: "admin", password: "admin123", role: "admin" } // Demo fast login
    ]),
    currentUser: DBStore.get("vihitha_current_user", null)
};

// State sync helper
function updateState(key, value) {
    state[key] = value;
    DBStore.set(`vihitha_${key}`, value);
    refreshUIBadges();
}

// ==========================================
// 3. COMMON INTERACTION MODULES (Toasts, Modals, Drawers)
// ==========================================

// Toast Notifications
function showToast(msg, type = "success") {
    const container = document.getElementById("toast-messages-container");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    
    let iconClass = "fa-circle-check";
    if (type === "error") iconClass = "fa-triangle-exclamation";
    if (type === "info") iconClass = "fa-circle-info";

    toast.innerHTML = `
        <i class="fa-solid ${iconClass} toast-icon"></i>
        <span class="toast-msg">${msg}</span>
    `;
    container.appendChild(toast);
    
    // Animate in
    setTimeout(() => toast.classList.add("show"), 50);
    
    // Animate out & remove
    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}

// Drawer Toggling
function setupDrawers() {
    const cartBtn = document.getElementById("cart-toggle-btn");
    const closeCartBtn = document.getElementById("close-cart-btn");
    const cartDrawer = document.getElementById("cart-drawer");
    const cartOverlay = document.getElementById("cart-drawer-overlay");

    const wishlistBtn = document.getElementById("wishlist-toggle-btn");
    const closeWishlistBtn = document.getElementById("close-wishlist-btn");
    const wishlistDrawer = document.getElementById("wishlist-drawer");
    const wishlistOverlay = document.getElementById("wishlist-drawer-overlay");

    const openCart = () => {
        renderCartDrawerItems();
        cartDrawer.classList.add("show");
        cartOverlay.classList.add("show");
    };
    const closeCart = () => {
        cartDrawer.classList.remove("show");
        cartOverlay.classList.remove("show");
    };

    const openWishlist = () => {
        renderWishlistDrawerItems();
        wishlistDrawer.classList.add("show");
        wishlistOverlay.classList.add("show");
    };
    const closeWishlist = () => {
        wishlistDrawer.classList.remove("show");
        wishlistOverlay.classList.remove("show");
    };

    cartBtn.addEventListener("click", openCart);
    closeCartBtn.addEventListener("click", closeCart);
    cartOverlay.addEventListener("click", closeCart);

    wishlistBtn.addEventListener("click", openWishlist);
    closeWishlistBtn.addEventListener("click", closeWishlist);
    wishlistOverlay.addEventListener("click", closeWishlist);

    // Global add shortcuts
    window.openCartDrawer = openCart;
}

// User Profile & Account Dropdown Trigger
function setupAccountDropdown() {
    const accountBtn = document.getElementById("account-menu-btn");
    const dropdown = document.getElementById("account-dropdown-menu");
    const loginTrigger = document.getElementById("auth-login-trigger");
    const logoutBtn = document.getElementById("auth-logout-btn");

    accountBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        dropdown.classList.toggle("show");
    });

    document.addEventListener("click", () => {
        dropdown.classList.remove("show");
    });

    loginTrigger.addEventListener("click", (e) => {
        e.preventDefault();
        openAuthModal("login");
    });

    logoutBtn.addEventListener("click", (e) => {
        e.preventDefault();
        updateState("currentUser", null);
        showToast("Logged out successfully");
        renderUserStatus();
        window.location.hash = "#home";
    });
}

// Auth Modals logic
const authModal = document.getElementById("auth-modal");
const authBackdrop = document.getElementById("auth-modal-backdrop");
const closeAuthBtn = document.getElementById("close-auth-modal-btn");
const tabLogin = document.getElementById("tab-login");
const tabRegister = document.getElementById("tab-register");
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");

function openAuthModal(defaultTab = "login") {
    authModal.classList.add("show");
    authBackdrop.classList.add("show");
    switchAuthTab(defaultTab);
}

function closeAuthModal() {
    authModal.classList.remove("show");
    authBackdrop.classList.remove("show");
    loginForm.reset();
    registerForm.reset();
    document.getElementById("login-error-msg").textContent = "";
    document.getElementById("register-error-msg").textContent = "";
}

function switchAuthTab(tab) {
    if (tab === "login") {
        tabLogin.classList.add("active");
        tabRegister.classList.remove("active");
        loginForm.style.display = "flex";
        registerForm.style.display = "none";
    } else {
        tabLogin.classList.remove("active");
        tabRegister.classList.add("active");
        loginForm.style.display = "none";
        registerForm.style.display = "flex";
    }
}

tabLogin.addEventListener("click", () => switchAuthTab("login"));
tabRegister.addEventListener("click", () => switchAuthTab("register"));
closeAuthBtn.addEventListener("click", closeAuthModal);
authBackdrop.addEventListener("click", closeAuthModal);

// Login & Signup Submission
loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value.trim();
    const pass = document.getElementById("login-password").value;
    const errorEl = document.getElementById("login-error-msg");

    const matched = state.users.find(u => (u.email === email || u.name === email) && u.password === pass);
    if (matched) {
        updateState("currentUser", matched);
        showToast(`Welcome back, ${matched.name}!`);
        closeAuthModal();
        renderUserStatus();
        
        // If admin logged in, take them to admin page
        if (matched.role === "admin") {
            window.location.hash = "#admin";
        } else {
            // Re-render current page
            router();
        }
    } else {
        errorEl.textContent = "Invalid username/email or password.";
    }
});

// Guest Login Action
document.getElementById("guest-login-btn").addEventListener("click", () => {
    const guestId = Math.floor(1000 + Math.random() * 9000);
    const guestUser = {
        name: `Guest Buyer #${guestId}`,
        email: `guest_${guestId}@vihithaclothing.com`,
        role: "customer"
    };
    
    updateState("currentUser", guestUser);
    showToast(`Signed in as Guest #${guestId}!`);
    closeAuthModal();
    renderUserStatus();
    router();
});

registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("reg-name").value.trim();
    const email = document.getElementById("reg-email").value.trim();
    const pass = document.getElementById("reg-password").value;
    const errorEl = document.getElementById("register-error-msg");

    if (state.users.some(u => u.email === email)) {
        errorEl.textContent = "An account with this email already exists.";
        return;
    }

    const newUser = { name, email, password: pass, role: "customer" };
    const updatedUsers = [...state.users, newUser];
    updateState("users", updatedUsers);
    updateState("currentUser", newUser);

    showToast("Registration successful! Welcome to VIHITHA.");
    closeAuthModal();
    renderUserStatus();
    router();
});

// Update the user display on navigation headers
function renderUserStatus() {
    const userInfoEl = document.getElementById("account-dropdown-user-info");
    const loginTrigger = document.getElementById("auth-login-trigger");
    const logoutBtn = document.getElementById("auth-logout-btn");
    const profileLink = document.getElementById("account-profile-link");
    const adminLink = document.getElementById("admin-panel-link");

    if (state.currentUser) {
        userInfoEl.querySelector(".user-name").textContent = state.currentUser.name;
        userInfoEl.querySelector(".user-role").textContent = state.currentUser.role === "admin" ? "Store Administrator" : "Couture Collector";
        
        loginTrigger.style.display = "none";
        logoutBtn.style.display = "flex";
        profileLink.style.display = "flex";

        if (state.currentUser.role === "admin") {
            adminLink.style.display = "flex";
        } else {
            adminLink.style.display = "none";
        }
    } else {
        userInfoEl.querySelector(".user-name").textContent = "Guest User";
        userInfoEl.querySelector(".user-role").textContent = "Sign in to shop";
        
        loginTrigger.style.display = "flex";
        logoutBtn.style.display = "none";
        profileLink.style.display = "none";
        adminLink.style.display = "none";
    }
}

// UI Badges updater
function refreshUIBadges() {
    document.getElementById("cart-count-badge").textContent = state.cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById("wishlist-count-badge").textContent = state.wishlist.length;
}

// ==========================================
// 4. CLIENT CART & WISHLIST DRAWER DRAWERS
// ==========================================
function renderCartDrawerItems() {
    const container = document.getElementById("cart-drawer-items");
    const footer = document.getElementById("cart-drawer-footer");
    const qtyVal = document.getElementById("cart-total-qty");

    if (state.cart.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-bag-shopping empty-icon"></i>
                <p>Your shopping bag is empty</p>
                <button onclick="document.getElementById('close-cart-btn').click(); window.location.hash='#category/women'" class="btn btn-primary btn-sm">Explore Collection</button>
            </div>
        `;
        footer.style.display = "none";
        qtyVal.textContent = "0";
        return;
    }

    qtyVal.textContent = state.cart.reduce((sum, item) => sum + item.qty, 0);
    footer.style.display = "block";

    let html = "";
    let subtotal = 0;

    state.cart.forEach((item, index) => {
        const itemTotal = item.product.price * item.qty;
        subtotal += itemTotal;
        html += `
            <div class="drawer-item" data-id="${item.product.id}" data-size="${item.size}">
                <img src="${item.product.image}" alt="${item.product.name}" class="drawer-item-img">
                <div class="drawer-item-details">
                    <h4 class="drawer-item-title">${item.product.name}</h4>
                    <p class="drawer-item-meta">Size: <strong>${item.size}</strong> | Fabric: ${item.product.fabric}</p>
                    <p class="drawer-item-price">$${item.product.price.toFixed(2)}</p>
                    <div class="drawer-item-qty">
                        <button class="qty-item-btn btn-minus" onclick="changeCartQty(${index}, -1)">-</button>
                        <span class="qty-val">${item.qty}</span>
                        <button class="qty-item-btn btn-plus" onclick="changeCartQty(${index}, 1)">+</button>
                        <button class="remove-item-btn" onclick="removeFromCart(${index})" aria-label="Delete"><i class="fa-regular fa-trash-can"></i></button>
                    </div>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
    document.getElementById("cart-subtotal-val").textContent = `$${subtotal.toFixed(2)}`;
    
    // Dynamic Shipping rule
    const shippingVal = document.getElementById("cart-shipping-val");
    if (subtotal >= 150) {
        shippingVal.innerHTML = `<span style="color:#34D399; font-weight:700;">FREE EXPRESS</span>`;
    } else {
        shippingVal.textContent = "$15.00";
    }
}

window.changeCartQty = function(index, delta) {
    const cartCopy = [...state.cart];
    cartCopy[index].qty += delta;

    if (cartCopy[index].qty <= 0) {
        cartCopy.splice(index, 1);
        showToast("Item removed from cart", "info");
    }
    updateState("cart", cartCopy);
    renderCartDrawerItems();
};

window.removeFromCart = function(index) {
    const cartCopy = [...state.cart];
    cartCopy.splice(index, 1);
    updateState("cart", cartCopy);
    showToast("Item removed from cart", "info");
    renderCartDrawerItems();
};

function renderWishlistDrawerItems() {
    const container = document.getElementById("wishlist-drawer-items");
    const qtyVal = document.getElementById("wishlist-total-qty");

    qtyVal.textContent = state.wishlist.length;

    if (state.wishlist.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fa-regular fa-heart empty-icon"></i>
                <p>Your wishlist is empty</p>
                <button onclick="document.getElementById('close-wishlist-btn').click(); window.location.hash='#category/women'" class="btn btn-primary btn-sm">Explore Collection</button>
            </div>
        `;
        return;
    }

    let html = "";
    state.wishlist.forEach((prod, index) => {
        html += `
            <div class="drawer-item" data-id="${prod.id}">
                <img src="${prod.image}" alt="${prod.name}" class="drawer-item-img">
                <div class="drawer-item-details">
                    <h4 class="drawer-item-title">${prod.name}</h4>
                    <p class="drawer-item-meta">${prod.fabric}</p>
                    <p class="drawer-item-price">$${prod.price.toFixed(2)}</p>
                    <div style="display:flex; gap:10px; margin-top:10px;">
                        <button class="btn btn-primary btn-sm btn-block" style="padding:6px; font-size:0.7rem;" onclick="moveFromWishlistToCart(${index})">Add to Bag</button>
                        <button class="remove-item-btn" onclick="removeFromWishlist(${index})" style="margin:0; padding:8px;"><i class="fa-regular fa-trash-can"></i></button>
                    </div>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
}

window.removeFromWishlist = function(index) {
    const wlCopy = [...state.wishlist];
    wlCopy.splice(index, 1);
    updateState("wishlist", wlCopy);
    showToast("Item removed from favorites", "info");
    renderWishlistDrawerItems();
};

window.moveFromWishlistToCart = function(index) {
    const product = state.wishlist[index];
    const defaultSize = product.sizes[0] || "S";
    
    // Add to cart logic
    addToCartAction(product, defaultSize, 1);
    
    // Remove from wishlist
    const wlCopy = [...state.wishlist];
    wlCopy.splice(index, 1);
    updateState("wishlist", wlCopy);
    
    renderWishlistDrawerItems();
};

// Universal cart addition logic
function addToCartAction(product, size, qty = 1) {
    const existing = state.cart.find(item => item.product.id === product.id && item.size === size);
    if (existing) {
        existing.qty += qty;
        updateState("cart", state.cart);
    } else {
        const cartCopy = [...state.cart, { product, size, qty }];
        updateState("cart", cartCopy);
    }
    showToast(`Added ${product.name} (${size}) to your bag!`);
}

// Expose handlers globally
window.toggleWishlist = function(productId, btnEl) {
    const product = state.products.find(p => p.id === productId);
    if (!product) return;

    const wlIndex = state.wishlist.findIndex(p => p.id === productId);
    if (wlIndex > -1) {
        // Remove
        const wlCopy = [...state.wishlist];
        wlCopy.splice(wlIndex, 1);
        updateState("wishlist", wlCopy);
        if (btnEl) btnEl.classList.remove("favorited");
        showToast("Removed from favorites", "info");
    } else {
        // Add
        const wlCopy = [...state.wishlist, product];
        updateState("wishlist", wlCopy);
        if (btnEl) btnEl.classList.add("favorited");
        showToast("Added to favorites!");
    }
};

window.quickAddToCart = function(productId) {
    const product = state.products.find(p => p.id === productId);
    if (!product) return;

    const size = product.sizes[0] || "OS";
    addToCartAction(product, size, 1);
};

// ==========================================
// 5. CLIENT PORTAL RENDERING MODULES
// ==========================================

// Global Product details click handler (for product modal details)
window.openQuickView = function(productId) {
    const product = state.products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById("product-quick-view-modal");
    const backdrop = document.getElementById("product-quick-view-backdrop");
    const wrapper = document.getElementById("quick-view-content-wrapper");

    const inWishlist = state.wishlist.some(p => p.id === productId);

    let sizeBtns = "";
    product.sizes.forEach((s, idx) => {
        sizeBtns += `<button class="size-btn ${idx === 0 ? 'active' : ''}" onclick="selectQuickViewSize(this, '${s}')">${s}</button>`;
    });

    wrapper.innerHTML = `
        <div class="quick-view-img-container">
            <img src="${product.image}" alt="${product.name}" class="quick-view-img">
        </div>
        <div class="quick-view-info">
            <span class="details-category">${product.category}</span>
            <h2 class="details-title" style="font-size:1.8rem; margin-bottom:10px;">${product.name}</h2>
            <p class="details-price" style="font-size:1.4rem; margin-bottom:15px;">$${product.price.toFixed(2)}</p>
            <p class="details-desc" style="font-size:0.85rem; margin-bottom:20px;">${product.description}</p>
            
            <div class="product-meta-specs" style="margin-bottom:20px; font-size:0.8rem;">
                <div class="spec-row"><span class="spec-label" style="width:100px;">Fabric</span><span class="spec-val">${product.fabric}</span></div>
                <div class="spec-row"><span class="spec-label" style="width:100px;">Work</span><span class="spec-val">${product.work}</span></div>
                <div class="spec-row"><span class="spec-label" style="width:100px;">Color</span><span class="spec-val">${product.color}</span></div>
            </div>

            <div class="options-block" style="margin-bottom:20px;">
                <h5 class="options-label">Select Size</h5>
                <div class="size-selectors" id="quick-view-sizes">
                    ${sizeBtns}
                </div>
            </div>

            <div class="action-row" style="margin-bottom:0;">
                <button class="btn btn-primary" style="flex:1;" onclick="submitQuickViewAdd('${product.id}')">Add to Bag</button>
                <button class="favorite-btn ${inWishlist ? 'favorited' : ''}" style="position:static; width:48px; height:48px;" onclick="toggleWishlist('${product.id}', this)"><i class="fa-solid fa-heart"></i></button>
            </div>
        </div>
    `;

    // Active size state
    window.selectedQuickViewSize = product.sizes[0] || "OS";

    modal.classList.add("show");
    backdrop.classList.add("show");
};

window.selectQuickViewSize = function(btn, size) {
    document.querySelectorAll("#quick-view-sizes .size-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    window.selectedQuickViewSize = size;
};

window.submitQuickViewAdd = function(productId) {
    const product = state.products.find(p => p.id === productId);
    if (!product) return;

    addToCartAction(product, window.selectedQuickViewSize, 1);
    
    // Close modal
    document.getElementById("close-product-modal-btn").click();
};

// Modal Close events
document.getElementById("close-product-modal-btn").addEventListener("click", () => {
    document.getElementById("product-quick-view-modal").classList.remove("show");
    document.getElementById("product-quick-view-backdrop").classList.remove("show");
});
document.getElementById("product-quick-view-backdrop").addEventListener("click", () => {
    document.getElementById("close-product-modal-btn").click();
});

// 5a. Homepage Renderer
function renderHome() {
    const view = document.getElementById("app-view");
    
    // Generate trending catalog items
    let productsHtml = "";
    state.products.slice(0, 4).forEach(prod => {
        const inWishlist = state.wishlist.some(p => p.id === prod.id);
        productsHtml += `
            <div class="product-card">
                <div class="product-card-img-wrapper">
                    <span class="badge badge-gold product-label">Artisan Care</span>
                    <button class="favorite-btn ${inWishlist ? 'favorited' : ''}" onclick="toggleWishlist('${prod.id}', this)" aria-label="Favorite"><i class="fa-solid fa-heart"></i></button>
                    <img src="${prod.image}" alt="${prod.name}" class="product-card-img">
                    <div class="product-card-actions">
                        <button class="action-btn" onclick="openQuickView('${prod.id}')" aria-label="Quick View"><i class="fa-solid fa-eye"></i></button>
                        <button class="action-btn action-btn-wide" onclick="quickAddToCart('${prod.id}')">Quick Add</button>
                    </div>
                </div>
                <div class="product-card-info">
                    <span class="product-card-cat">${prod.category}</span>
                    <a href="#product/${prod.id}" class="product-card-title">${prod.name}</a>
                    <span class="product-card-price">$${prod.price.toFixed(2)}</span>
                </div>
            </div>
        `;
    });

    view.innerHTML = `
        <div class="fade-in-view">
            <!-- Hero Slider -->
            <section class="hero-slider">
                <div class="hero-slide" style="background-image: url('https://images.unsplash.com/photo-1610030470298-40b355e717bf?auto=format&fit=crop&w=1500&q=80');">
                    <div class="hero-content">
                        <span class="hero-tagline"><i class="fa-solid fa-gem"></i> Curated Luxe Couture</span>
                        <h1 class="hero-title">Timeless Heritage, Delivered to USA</h1>
                        <p class="hero-desc">Bridging skilled Indian handloom weavers and modern style connoisseurs in the United States. Handcrafted sarees, royal sherwanis, and festive collections.</p>
                        <div class="hero-buttons">
                            <a href="#category/women" class="btn btn-primary">Shop Women</a>
                            <a href="#category/men" class="btn btn-secondary">Explore Men</a>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Category Portals -->
            <section class="home-categories">
                <h2 class="section-title">Shop by Category</h2>
                <p class="section-subtitle">Crafted in India, Packaged for USA</p>
                <div class="categories-grid">
                    <div class="category-card">
                        <img src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80" alt="Women" class="category-img">
                        <div class="category-overlay">
                            <h3>Women</h3>
                            <p>Sarees, Lehengas & Suits</p>
                            <a href="#category/women" class="btn btn-primary btn-sm">View Couture</a>
                        </div>
                    </div>
                    <div class="category-card">
                        <img src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80" alt="Men" class="category-img">
                        <div class="category-overlay">
                            <h3>Men</h3>
                            <p>Sherwanis & Kurta Pajamas</p>
                            <a href="#category/men" class="btn btn-primary btn-sm">View Groomswear</a>
                        </div>
                    </div>
                    <div class="category-card">
                        <img src="https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?auto=format&fit=crop&w=600&q=80" alt="Kids" class="category-img">
                        <div class="category-overlay">
                            <h3>Kids</h3>
                            <p>Traditional Festive Wear</p>
                            <a href="#category/kids" class="btn btn-primary btn-sm">View Kids</a>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Value Highlights -->
            <section class="features-highlights">
                <div class="features-grid">
                    <div class="feature-box">
                        <div class="feature-icon"><i class="fa-solid fa-anchor"></i></div>
                        <h4>Artisan Handcrafted</h4>
                        <p>Sourced directly from authentic weaver cooperatives in Varanasi, Lucknow, and Kanchipuram.</p>
                    </div>
                    <div class="feature-box">
                        <div class="feature-icon"><i class="fa-solid fa-truck-fast"></i></div>
                        <h4>Express USA Delivery</h4>
                        <p>Fully customs-cleared tracked delivery to your USA doorstep in 5-7 business days.</p>
                    </div>
                    <div class="feature-box">
                        <div class="feature-icon"><i class="fa-solid fa-rotate-left"></i></div>
                        <h4>Easy USA Returns</h4>
                        <p>Not the perfect fit? Return locally to our distribution center in Chicago, IL.</p>
                    </div>
                    <div class="feature-box">
                        <div class="feature-icon"><i class="fa-solid fa-shield-halved"></i></div>
                        <h4>Inspected Quality</h4>
                        <p>Every piece undergoes strict dual-country quality checks before dispatched.</p>
                    </div>
                </div>
            </section>

            <!-- Trending Collections -->
            <section class="products-section">
                <h2 class="section-title">Trending Couture</h2>
                <p class="section-subtitle">Exquisite Handlooms</p>
                <div class="products-grid">
                    ${productsHtml}
                </div>
                <div style="text-align:center; margin-top:50px;">
                    <a href="#category/women" class="btn btn-secondary">View Entire Store</a>
                </div>
            </section>
        </div>
    `;
}

// 5b. Product Listing Category Page
function renderCategory(cat) {
    const view = document.getElementById("app-view");
    
    // Filter and sort state holders (local variables)
    let filtered = state.products.filter(p => p.category === cat.toLowerCase());
    let fabricFilter = "all";
    let sortVal = "featured";

    function generateGridHtml(items) {
        if (items.length === 0) {
            return `
                <div class="empty-state" style="grid-column:1/-1; padding:80px 0;">
                    <i class="fa-solid fa-wand-magic-sparkles empty-icon"></i>
                    <h3>No items found</h3>
                    <p>Try resetting the filters or check back later!</p>
                </div>
            `;
        }
        let html = "";
        items.forEach(prod => {
            const inWishlist = state.wishlist.some(p => p.id === prod.id);
            html += `
                <div class="product-card">
                    <div class="product-card-img-wrapper">
                        <span class="badge badge-gold product-label">${prod.stock <= 3 ? 'LOW STOCK' : 'Premium'}</span>
                        <button class="favorite-btn ${inWishlist ? 'favorited' : ''}" onclick="toggleWishlist('${prod.id}', this)" aria-label="Favorite"><i class="fa-solid fa-heart"></i></button>
                        <img src="${prod.image}" alt="${prod.name}" class="product-card-img">
                        <div class="product-card-actions">
                            <button class="action-btn" onclick="openQuickView('${prod.id}')" aria-label="Quick View"><i class="fa-solid fa-eye"></i></button>
                            <button class="action-btn action-btn-wide" onclick="quickAddToCart('${prod.id}')">Quick Add</button>
                        </div>
                    </div>
                    <div class="product-card-info">
                        <span class="product-card-cat">${prod.fabric}</span>
                        <a href="#product/${prod.id}" class="product-card-title">${prod.name}</a>
                        <span class="product-card-price">$${prod.price.toFixed(2)}</span>
                    </div>
                </div>
            `;
        });
        return html;
    }

    // Extrapolate available fabrics for selection dropdown
    const fabrics = [...new Set(state.products.filter(p => p.category === cat.toLowerCase()).map(p => p.fabric))];
    let fabricOptions = `<option value="all">All Fabrics</option>`;
    fabrics.forEach(f => {
        fabricOptions += `<option value="${f}">${f}</option>`;
    });

    view.innerHTML = `
        <div class="products-section fade-in-view">
            <h1 class="section-title" style="text-transform: capitalize;">${cat}'s Couture</h1>
            <p class="section-subtitle">Exquisite Indian wear for USA</p>

            <div class="filter-bar">
                <div class="filter-group">
                    <select class="filter-select" id="cat-sort-by">
                        <option value="featured">Featured</option>
                        <option value="price-low">Price: Low to High</option>
                        <option value="price-high">Price: High to Low</option>
                    </select>
                    <select class="filter-select" id="cat-filter-fabric">
                        ${fabricOptions}
                    </select>
                </div>
                <div class="product-count">
                    Showing <span id="cat-products-count">${filtered.length}</span> pieces
                </div>
            </div>

            <div class="products-grid" id="category-products-grid">
                ${generateGridHtml(filtered)}
            </div>
        </div>
    `;

    // Sorting & Filtering listeners
    const sortSelect = document.getElementById("cat-sort-by");
    const fabricSelect = document.getElementById("cat-filter-fabric");
    const gridEl = document.getElementById("category-products-grid");
    const countEl = document.getElementById("cat-products-count");

    const applyFiltersAndSort = () => {
        let temp = state.products.filter(p => p.category === cat.toLowerCase());
        
        // Apply fabric filter
        fabricFilter = fabricSelect.value;
        if (fabricFilter !== "all") {
            temp = temp.filter(p => p.fabric === fabricFilter);
        }

        // Apply sorting
        sortVal = sortSelect.value;
        if (sortVal === "price-low") {
            temp.sort((a, b) => a.price - b.price);
        } else if (sortVal === "price-high") {
            temp.sort((a, b) => b.price - a.price);
        }

        gridEl.innerHTML = generateGridHtml(temp);
        countEl.textContent = temp.length;
    };

    sortSelect.addEventListener("change", applyFiltersAndSort);
    fabricSelect.addEventListener("change", applyFiltersAndSort);
}

// 5c. Product Detail Page
function renderProduct(prodId) {
    const view = document.getElementById("app-view");
    const product = state.products.find(p => p.id === prodId);

    if (!product) {
        view.innerHTML = `
            <div class="empty-state" style="padding:100px 0;">
                <i class="fa-solid fa-circle-question empty-icon"></i>
                <h2>Product Not Found</h2>
                <p>The product code is invalid or the item was discontinued.</p>
                <a href="#home" class="btn btn-primary">Return Home</a>
            </div>
        `;
        return;
    }

    const inWishlist = state.wishlist.some(p => p.id === product.id);

    let sizeBtns = "";
    product.sizes.forEach((s, idx) => {
        sizeBtns += `<button class="size-btn ${idx === 0 ? 'active' : ''}" onclick="selectProductSize(this, '${s}')">${s}</button>`;
    });

    view.innerHTML = `
        <div class="product-details-container fade-in-view">
            <div class="details-grid">
                <!-- Gallery -->
                <div class="details-image-gallery">
                    <div class="main-detail-img-container">
                        <img src="${product.image}" alt="${product.name}" class="main-detail-img" id="product-detail-main-image">
                    </div>
                </div>

                <!-- Info -->
                <div class="details-info">
                    <span class="details-category">${product.category} Collection</span>
                    <h1 class="details-title">${product.name}</h1>
                    <div class="details-price">$${product.price.toFixed(2)}</div>
                    
                    <p class="details-desc">${product.description}</p>

                    <!-- Technical Specifications -->
                    <div class="product-meta-specs">
                        <div class="spec-row">
                            <span class="spec-label">Fabric Material</span>
                            <span class="spec-val">${product.fabric}</span>
                        </div>
                        <div class="spec-row">
                            <span class="spec-label">Craft & Work</span>
                            <span class="spec-val">${product.work}</span>
                        </div>
                        <div class="spec-row">
                            <span class="spec-label">Artisan Location</span>
                            <span class="spec-val">India Direct</span>
                        </div>
                        <div class="spec-row">
                            <span class="spec-label">Reseller Dispatch</span>
                            <span class="spec-val">Chicago, IL (3-5 days delivery)</span>
                        </div>
                    </div>

                    <!-- Size option -->
                    <div class="options-block">
                        <h5 class="options-label">Select Size (US / Standard)</h5>
                        <div class="size-selectors" id="product-page-sizes">
                            ${sizeBtns}
                        </div>
                    </div>

                    <!-- Quantity option -->
                    <div class="options-block">
                        <h5 class="options-label">Quantity</h5>
                        <div class="quantity-selector">
                            <button class="qty-btn" onclick="adjustProductPageQty(-1)">-</button>
                            <span class="qty-val" id="product-page-qty-val">1</span>
                            <button class="qty-btn" onclick="adjustProductPageQty(1)">+</button>
                        </div>
                    </div>

                    <!-- Actions -->
                    <div class="action-row">
                        <button class="btn btn-primary" style="flex:1;" onclick="addProductPageToCart('${product.id}')">Add to Shopping Bag</button>
                        <button class="favorite-btn ${inWishlist ? 'favorited' : ''}" style="position:static; width:48px; height:48px;" onclick="toggleWishlist('${product.id}', this)" aria-label="Wishlist"><i class="fa-solid fa-heart"></i></button>
                    </div>

                    <!-- Shipping Alert Box -->
                    <div class="shipping-info-badge">
                        <i class="fa-solid fa-plane"></i>
                        <div>
                            <strong>Direct India Imports</strong>
                            <p>Hand-woven and custom checked in India. Standard express delivery tracks right to your US door via DHL/FedEx. Free returns accepted at our Chicago hub.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Local states
    window.selectedProductPageSize = product.sizes[0] || "OS";
    window.selectedProductPageQty = 1;
}

window.selectProductSize = function(btn, size) {
    document.querySelectorAll("#product-page-sizes .size-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    window.selectedProductPageSize = size;
};

window.adjustProductPageQty = function(delta) {
    const el = document.getElementById("product-page-qty-val");
    let val = window.selectedProductPageQty + delta;
    if (val < 1) val = 1;
    window.selectedProductPageQty = val;
    el.textContent = val;
};

window.addProductPageToCart = function(productId) {
    const product = state.products.find(p => p.id === productId);
    if (!product) return;

    addToCartAction(product, window.selectedProductPageSize, window.selectedProductPageQty);
};

// 5d. Shopping Cart & Checkout Page
function renderCartCheckout() {
    const view = document.getElementById("app-view");

    if (state.cart.length === 0) {
        view.innerHTML = `
            <div class="empty-state fade-in-view" style="padding:100px 0;">
                <i class="fa-solid fa-bag-shopping empty-icon"></i>
                <h2>Your shopping bag is empty</h2>
                <p>Browse our handpicked Indian collections to get started.</p>
                <a href="#category/women" class="btn btn-primary">Continue Shopping</a>
            </div>
        `;
        return;
    }

    let subtotal = 0;
    let itemsHtml = "";
    state.cart.forEach(item => {
        const total = item.product.price * item.qty;
        subtotal += total;
        itemsHtml += `
            <div class="summary-item-line">
                <span>${item.product.name} (x${item.qty}) [Size: ${item.size}]</span>
                <span>$${total.toFixed(2)}</span>
            </div>
        `;
    });

    const shipping = subtotal >= 150 ? 0 : 15.00;
    const finalTotal = subtotal + shipping;

    const userEmail = state.currentUser ? state.currentUser.email : "";
    const userName = state.currentUser ? state.currentUser.name : "";

    view.innerHTML = `
        <div class="checkout-container fade-in-view">
            <h1 class="section-title">Secure Checkout</h1>
            <p class="section-subtitle">USA Delivery Clearance Form</p>
            
            <div class="checkout-grid">
                <!-- Forms -->
                <div class="checkout-form-box">
                    <form id="checkout-form-submit">
                        <div class="checkout-section-title">
                            <i class="fa-solid fa-address-card"></i> 1. Shipping Details (USA Address)
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label for="ship-name">Full Name</label>
                                <input type="text" id="ship-name" required value="${userName}" placeholder="Jane Doe">
                            </div>
                            <div class="form-group">
                                <label for="ship-email">Email Address</label>
                                <input type="email" id="ship-email" required value="${userEmail}" placeholder="jane@domain.com">
                            </div>
                        </div>
                        <div class="form-group">
                            <label for="ship-address">Street Address</label>
                            <input type="text" id="ship-address" required placeholder="123 Luxury Lane">
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label for="ship-city">City</label>
                                <input type="text" id="ship-city" required placeholder="Chicago">
                            </div>
                            <div class="form-group">
                                <label for="ship-state">State</label>
                                <select id="ship-state" required>
                                    <option value="IL">Illinois (IL)</option>
                                    <option value="NY">New York (NY)</option>
                                    <option value="CA">California (CA)</option>
                                    <option value="TX">Texas (TX)</option>
                                    <option value="NJ">New Jersey (NJ)</option>
                                    <option value="VA">Virginia (VA)</option>
                                    <option value="GA">Georgia (GA)</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="ship-zip">Zip Code</label>
                                <input type="text" id="ship-zip" required placeholder="60601">
                            </div>
                        </div>

                        <div class="checkout-section-title" style="margin-top:40px;">
                            <i class="fa-solid fa-credit-card"></i> 2. Payment Gateway Integration
                        </div>
                        <p style="font-size:0.8rem; color:var(--color-text-muted); margin-bottom:15px;">We support simulated secure merchant billing for quick processing.</p>
                        
                        <div class="payment-gateway-mock">
                            <div class="payment-card-visual">
                                <div class="card-logo">VIHITHA PAY</div>
                                <div class="card-chip"></div>
                                <div class="card-number" id="card-num-mirror">•••• •••• •••• ••••</div>
                                <div class="card-footer">
                                    <span id="card-name-mirror">${userName || "CARDHOLDER"}</span>
                                    <span id="card-expiry-mirror">MM/YY</span>
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="card-num">Card Number</label>
                                <input type="text" id="card-num" required maxlength="19" placeholder="4111 2222 3333 4444" oninput="formatCardNum(this)">
                            </div>
                            <div class="form-row">
                                <div class="form-group">
                                    <label for="card-expiry">Expiry Date</label>
                                    <input type="text" id="card-expiry" required maxlength="5" placeholder="MM/YY" oninput="formatExpiry(this)">
                                </div>
                                <div class="form-group">
                                    <label for="card-cvv">CVV</label>
                                    <input type="password" id="card-cvv" required maxlength="3" placeholder="123">
                                </div>
                            </div>
                        </div>

                        <button type="submit" class="btn btn-primary btn-block" style="margin-top:40px; font-size:1.05rem;" id="submit-order-loading-btn">
                            <i class="fa-solid fa-lock"></i> Authorize Payment & Place Order
                        </button>
                    </form>
                </div>

                <!-- Summary Side -->
                <div class="checkout-summary-box">
                    <div class="checkout-section-title">
                        <i class="fa-solid fa-receipt"></i> Order Summary
                    </div>
                    <div class="order-summary-items">
                        ${itemsHtml}
                    </div>

                    <div class="total-row">
                        <span>Cart Subtotal</span>
                        <span>$${subtotal.toFixed(2)}</span>
                    </div>
                    <div class="total-row">
                        <span>Customs Clearance & Shipping</span>
                        <span>${shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
                    </div>
                    <div class="total-row">
                        <span>Grand Total (USD)</span>
                        <span style="color:var(--color-primary); font-size:1.3rem;">$${finalTotal.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Simulated Visual Card Mirroring
    const cardInput = document.getElementById("card-num");
    const nameInput = document.getElementById("ship-name");
    const expiryInput = document.getElementById("card-expiry");

    window.formatCardNum = function(el) {
        let val = el.value.replace(/\D/g, "");
        let formatted = "";
        for (let i = 0; i < val.length; i++) {
            if (i > 0 && i % 4 === 0) formatted += " ";
            formatted += val[i];
        }
        el.value = formatted;
        document.getElementById("card-num-mirror").textContent = formatted || "•••• •••• •••• ••••";
    };

    window.formatExpiry = function(el) {
        let val = el.value.replace(/\D/g, "");
        if (val.length > 2) {
            val = val.substring(0, 2) + "/" + val.substring(2);
        }
        el.value = val;
        document.getElementById("card-expiry-mirror").textContent = val || "MM/YY";
    };

    nameInput.addEventListener("input", (e) => {
        document.getElementById("card-name-mirror").textContent = e.target.value.toUpperCase() || "CARDHOLDER";
    });

    // Form Submission
    document.getElementById("checkout-form-submit").addEventListener("submit", (e) => {
        e.preventDefault();
        
        const name = document.getElementById("ship-name").value;
        const email = document.getElementById("ship-email").value;
        const address = document.getElementById("ship-address").value;
        const city = document.getElementById("ship-city").value;
        const stateVal = document.getElementById("ship-state").value;
        const zip = document.getElementById("ship-zip").value;

        // Button loading simulation
        const btn = document.getElementById("submit-order-loading-btn");
        btn.disabled = true;
        btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Contacting Bank gateway...`;

        setTimeout(() => {
            // Success order generation
            const orderId = "VIHI-" + Math.floor(100000 + Math.random() * 900000);
            const newOrder = {
                id: orderId,
                date: new Date().toLocaleDateString(),
                customer: { name, email, address: `${address}, ${city}, ${stateVal} ${zip}` },
                items: [...state.cart],
                subtotal: subtotal,
                shipping: shipping,
                total: finalTotal,
                status: "Pending"
            };

            const updatedOrders = [newOrder, ...state.orders];
            updateState("orders", updatedOrders);
            updateState("cart", []); // Reset cart

            showToast("Payment Authorized Successfully!", "success");
            
            // Redirect to Order Confirmation
            window.location.hash = `#confirmation/${orderId}`;
        }, 2000);
    });
}

// 5e. Order Confirmation Page
function renderOrderConfirmation(orderId) {
    const view = document.getElementById("app-view");
    const order = state.orders.find(o => o.id === orderId);

    if (!order) {
        view.innerHTML = `
            <div class="empty-state" style="padding:100px 0;">
                <i class="fa-solid fa-circle-exclamation empty-icon"></i>
                <h2>Receipt Error</h2>
                <p>Order record could not be located.</p>
                <a href="#home" class="btn btn-primary">Go to Homepage</a>
            </div>
        `;
        return;
    }

    let itemsHtml = "";
    order.items.forEach(i => {
        itemsHtml += `
            <div class="receipt-row">
                <span>${i.product.name} (x${i.qty})</span>
                <span>$${(i.product.price * i.qty).toFixed(2)}</span>
            </div>
        `;
    });

    view.innerHTML = `
        <div class="confirmation-box fade-in-view">
            <i class="fa-solid fa-circle-check success-icon"></i>
            <h2>Thank You for Your Order!</h2>
            <p>Your premium couture selection is reserved. We are processing export clearance from India.</p>
            
            <div class="order-receipt">
                <div class="receipt-row" style="font-weight:700;">
                    <span>Order Reference</span>
                    <span style="color:var(--color-primary);">${order.id}</span>
                </div>
                <div class="receipt-row">
                    <span>Order Date</span>
                    <span>${order.date}</span>
                </div>
                <div class="receipt-row">
                    <span>Shipping Address</span>
                    <span>${order.customer.address}</span>
                </div>
                <hr style="border:none; border-bottom:1px solid rgba(255,255,255,0.08); margin:15px 0;">
                ${itemsHtml}
                <div class="receipt-row">
                    <span>Shipping from India</span>
                    <span>${order.shipping === 0 ? "FREE" : `$${order.shipping.toFixed(2)}`}</span>
                </div>
                <div class="receipt-row">
                    <span>Grand Total</span>
                    <span>$${order.total.toFixed(2)}</span>
                </div>
            </div>

            <div style="display:flex; flex-direction:column; gap:12px;">
                <a href="#account" class="btn btn-primary btn-block">Track My Order</a>
                <a href="#home" class="btn btn-secondary btn-block">Continue Shopping</a>
            </div>
        </div>
    `;
}

// 5f. Returns Request Portal
function renderReturnsPortal() {
    const view = document.getElementById("app-view");

    view.innerHTML = `
        <div class="returns-portal-container fade-in-view">
            <div class="returns-box">
                <h1 class="section-title" style="font-size:1.8rem; margin-bottom:10px;">Returns & Refund Center</h1>
                <p class="section-subtitle" style="margin-bottom:30px;">Local USA Return processing</p>

                <!-- Order Lookup -->
                <div id="return-step-1">
                    <p style="font-size:0.9rem; color:var(--color-text-muted); margin-bottom:20px;">Every order placed with VIHITHA comes with easy local return processing. Enter your Order ID and Email to choose items you want to return.</p>
                    <div class="form-group">
                        <label for="ret-order-id">Order Reference ID</label>
                        <input type="text" id="ret-order-id" placeholder="VIHI-XXXXXX">
                    </div>
                    <div class="form-group">
                        <label for="ret-email">Email Address</label>
                        <input type="email" id="ret-email" placeholder="jane@domain.com">
                    </div>
                    <button class="btn btn-primary btn-block" onclick="lookupOrderForReturn()">Locate Order</button>
                </div>

                <!-- Select Return Items (Hidden by default) -->
                <div id="return-step-2" style="display:none;">
                    <h3 style="font-size:1.1rem; margin-bottom:15px; color:var(--color-primary);">Select Items to Return</h3>
                    <div class="order-items-return-list" id="return-items-selection-box"></div>
                    
                    <div class="form-group">
                        <label for="ret-reason">Reason for Return</label>
                        <select id="ret-reason">
                            <option value="incorrect-size">Incorrect Size / Doesn't Fit</option>
                            <option value="not-as-pictured">Product Not as Described</option>
                            <option value="quality-issue">Quality Defect / Faulty Seams</option>
                            <option value="changed-mind">Changed Mind</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label for="ret-notes">Additional Details / Feedback</label>
                        <textarea id="ret-notes" rows="3" placeholder="Please provide any helpful comments..."></textarea>
                    </div>

                    <button class="btn btn-primary btn-block" onclick="submitReturnRequest()">Submit Return Request</button>
                    <button class="btn btn-secondary btn-block" style="margin-top:10px;" onclick="resetReturnLookup()">Back</button>
                </div>
            </div>
        </div>
    `;

    // Locate order function
    window.lookupOrderForReturn = function() {
        const orderId = document.getElementById("ret-order-id").value.trim();
        const email = document.getElementById("ret-email").value.trim().toLowerCase();

        const order = state.orders.find(o => o.id === orderId && o.customer.email.toLowerCase() === email);

        if (!order) {
            showToast("Order not found or email verification failed.", "error");
            return;
        }

        if (order.status === "Cancelled") {
            showToast("This order has been cancelled and cannot be returned.", "error");
            return;
        }

        // Check if there is already a return request for this order
        if (state.returns.some(r => r.orderId === orderId)) {
            showToast("A return request has already been filed for this order.", "error");
            return;
        }

        // Render Step 2
        document.getElementById("return-step-1").style.display = "none";
        const step2 = document.getElementById("return-step-2");
        step2.style.display = "block";

        const itemsBox = document.getElementById("return-items-selection-box");
        let html = "";
        order.items.forEach((item, index) => {
            html += `
                <div class="return-item-row" id="ret-row-${index}">
                    <input type="checkbox" id="check-ret-${index}" value="${index}" onchange="toggleReturnItemStyle(${index})">
                    <img src="${item.product.image}" alt="${item.product.name}" style="width:40px; height:50px; object-fit:cover; border-radius:4px;">
                    <div style="flex-grow:1; font-size:0.85rem;">
                        <strong>${item.product.name}</strong>
                        <p>Size: ${item.size} | Qty: ${item.qty} | Value: $${(item.product.price * item.qty).toFixed(2)}</p>
                    </div>
                </div>
            `;
        });
        itemsBox.innerHTML = html;
        window.activeReturnOrder = order;
    };

    window.toggleReturnItemStyle = function(index) {
        const chk = document.getElementById(`check-ret-${index}`);
        const row = document.getElementById(`ret-row-${index}`);
        if (chk.checked) {
            row.classList.add("selected");
        } else {
            row.classList.remove("selected");
        }
    };

    window.resetReturnLookup = function() {
        document.getElementById("return-step-1").style.display = "block";
        document.getElementById("return-step-2").style.display = "none";
    };

    window.submitReturnRequest = function() {
        const order = window.activeReturnOrder;
        const selectedCheckboxes = document.querySelectorAll("#return-items-selection-box input[type='checkbox']:checked");
        
        if (selectedCheckboxes.length === 0) {
            showToast("Please select at least one item to return.", "error");
            return;
        }

        const returnItems = [];
        selectedCheckboxes.forEach(cb => {
            const index = parseInt(cb.value);
            returnItems.push(order.items[index]);
        });

        const reason = document.getElementById("ret-reason").value;
        const notes = document.getElementById("ret-notes").value.trim();

        const returnReq = {
            id: "RET-" + Math.floor(100000 + Math.random() * 900000),
            orderId: order.id,
            date: new Date().toLocaleDateString(),
            customerEmail: order.customer.email,
            customerName: order.customer.name,
            items: returnItems,
            reason: reason,
            notes: notes,
            status: "Pending Approval"
        };

        const updatedReturns = [returnReq, ...state.returns];
        updateState("returns", updatedReturns);

        showToast("Return request submitted! An agent will review shortly.", "success");
        
        // Success panel render
        const box = document.querySelector(".returns-box");
        box.innerHTML = `
            <div style="text-align:center; padding:40px 0;">
                <i class="fa-solid fa-circle-check success-icon"></i>
                <h2>Request Submitted!</h2>
                <p>We've received your request under reference <strong>${returnReq.id}</strong>.</p>
                <p style="font-size:0.85rem; color:var(--color-text-muted); margin-bottom:30px;">A pre-paid USA return shipping label will be sent to <strong>${returnReq.customerEmail}</strong> upon approval.</p>
                <a href="#home" class="btn btn-primary">Return Home</a>
            </div>
        `;
    };
}

// 5g. Contact Us Page
function renderContact() {
    const view = document.getElementById("app-view");

    view.innerHTML = `
        <div class="contact-container fade-in-view">
            <h1 class="section-title">Contact Us</h1>
            <p class="section-subtitle">Reach our USA & India Hubs</p>

            <div class="contact-grid">
                <!-- Info cards -->
                <div class="contact-info-cards">
                    <div class="contact-card">
                        <i class="fa-solid fa-envelope contact-card-icon"></i>
                        <div class="contact-card-info">
                            <h5>Client Concierge</h5>
                            <p>For custom fittings, resizing help, and shipping status queries.</p>
                            <strong style="color:var(--color-primary); margin-top:8px; display:block;">Contact@vihithaclothing.com</strong>
                        </div>
                    </div>
                    <div class="contact-card">
                        <i class="fa-solid fa-house-chimney contact-card-icon"></i>
                        <div class="contact-card-info">
                            <h5>USA Logistics Office</h5>
                            <p>Returns processing center and quality checks.</p>
                            <p style="margin-top:6px;"><i class="fa-solid fa-location-dot" style="font-size:0.75rem;"></i> 400 N Michigan Ave, Chicago, IL 60611</p>
                        </div>
                    </div>

                </div>

                <!-- Form -->
                <div class="contact-form-box">
                    <form id="contact-form-submit">
                        <div class="form-group">
                            <label for="con-name">Full Name</label>
                            <input type="text" id="con-name" required placeholder="Jane Doe">
                        </div>
                        <div class="form-group">
                            <label for="con-email">Email Address</label>
                            <input type="email" id="con-email" required placeholder="jane@domain.com">
                        </div>
                        <div class="form-group">
                            <label for="con-subject">Subject</label>
                            <select id="con-subject">
                                <option value="size">Resizing & Custom Fitting</option>
                                <option value="delivery">Customs & Shipping Inquiry</option>
                                <option value="return">Return Sizing Query</option>
                                <option value="partnership">Artisan Partnerships</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="con-msg">Your Message</label>
                            <textarea id="con-msg" rows="4" required placeholder="Tell us how we can help..."></textarea>
                        </div>
                        <button type="submit" class="btn btn-primary btn-block">Send Message</button>
                    </form>
                </div>
            </div>
        </div>
    `;

    document.getElementById("contact-form-submit").addEventListener("submit", (e) => {
        e.preventDefault();
        showToast("Message Sent! A concierge will reply within 24 hours.", "success");
        e.target.reset();
    });
}

// 5h. Account/My Orders Tracking Dashboard
function renderAccount() {
    const view = document.getElementById("app-view");

    if (!state.currentUser) {
        view.innerHTML = `
            <div class="empty-state fade-in-view" style="padding:100px 0;">
                <i class="fa-solid fa-lock empty-icon"></i>
                <h2>Member Login Required</h2>
                <p>Sign in to view your orders, track shipping status, or save favorites.</p>
                <button class="btn btn-primary" onclick="openAuthModal('login')">Sign In Now</button>
            </div>
        `;
        return;
    }

    // Filter orders matching logged in email
    const userOrders = state.orders.filter(o => o.customer.email.toLowerCase() === state.currentUser.email.toLowerCase());

    let ordersHtml = "";
    if (userOrders.length === 0) {
        ordersHtml = `
            <tr>
                <td colspan="5" style="text-align:center; padding:40px; color:var(--color-text-muted);">
                    No orders placed yet. Explore our collection!
                </td>
            </tr>
        `;
    } else {
        userOrders.forEach(o => {
            let statusBadge = `<span class="badge badge-warning">${o.status}</span>`;
            if (o.status === "Shipped") statusBadge = `<span class="badge badge-gold">SHIPPED</span>`;
            if (o.status === "Delivered") statusBadge = `<span class="badge badge-success">DELIVERED</span>`;
            if (o.status === "Cancelled") statusBadge = `<span class="badge badge-danger">CANCELLED</span>`;

            ordersHtml += `
                <tr>
                    <td><strong>${o.id}</strong></td>
                    <td>${o.date}</td>
                    <td>${o.items.reduce((s,i)=>s+i.qty,0)} Items</td>
                    <td>$${o.total.toFixed(2)}</td>
                    <td>${statusBadge}</td>
                </tr>
            `;
        });
    }

    const firstChar = state.currentUser.name.charAt(0).toUpperCase();

    view.innerHTML = `
        <div class="account-container fade-in-view">
            <div class="account-dashboard-grid">
                <!-- Sidebar -->
                <div class="account-sidebar">
                    <div class="account-user-card">
                        <div class="account-user-avatar">${firstChar}</div>
                        <h3>${state.currentUser.name}</h3>
                        <p style="font-size:0.8rem; color:var(--color-text-muted);">${state.currentUser.email}</p>
                    </div>
                    <div class="account-menu">
                        <a href="#account" class="account-menu-item active"><i class="fa-solid fa-box"></i> My Orders</a>
                        <a href="#returns" class="account-menu-item"><i class="fa-solid fa-arrow-rotate-left"></i> Return Portal</a>
                        <a href="#contact" class="account-menu-item"><i class="fa-solid fa-headset"></i> Support</a>
                    </div>
                </div>

                <!-- Main dashboard content -->
                <div class="account-content">
                    <h2 style="font-family:var(--font-heading); font-size:1.8rem; margin-bottom:20px;">Order Tracking History</h2>
                    <p style="font-size:0.85rem; color:var(--color-text-muted); margin-bottom:30px;">Track items shipped directly from India to your door.</p>

                    <div class="orders-table-wrapper">
                        <table class="orders-table">
                            <thead>
                                <tr>
                                    <th>Order Reference</th>
                                    <th>Date</th>
                                    <th>Quantity</th>
                                    <th>Total Value</th>
                                    <th>Shipping Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${ordersHtml}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// ==========================================
// 6. ADMIN PANEL CONTROLLER & ACTIONS
// ==========================================

// Render SVG Chart for Dashboard Analytics
function generateSVGChart(orders) {
    // Generate a beautiful gradient-filled line chart
    // We mock the sales dates over the last week
    const salesData = [1200, 1600, 1400, 2100, 1800, 2400, 0];
    
    // Add real sales of today (calculate total of orders)
    const todaySales = orders.reduce((sum, o) => sum + o.total, 0);
    salesData[6] = todaySales || 900; // default mock if no orders today

    const max = Math.max(...salesData) * 1.2;
    const height = 200;
    const width = 800;
    const padding = 30;

    // Map points to SVG coordinates
    const points = salesData.map((val, idx) => {
        const x = padding + (idx * (width - 2 * padding) / (salesData.length - 1));
        const y = height - padding - (val * (height - 2 * padding) / max);
        return { x, y, val };
    });

    let pathD = `M ${points[0].x} ${points[0].y} `;
    for (let i = 1; i < points.length; i++) {
        pathD += `L ${points[i].x} ${points[i].y} `;
    }

    let areaD = pathD + `L ${points[points.length-1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`;

    let grids = "";
    // Draw horizontal grids
    for (let i = 1; i <= 4; i++) {
        const y = padding + (i * (height - 2 * padding) / 5);
        grids += `<line x1="${padding}" y1="${y}" x2="${width - padding}" y2="${y}" stroke="rgba(255,255,255,0.05)" stroke-width="1" />`;
    }

    let circles = "";
    let labels = "";
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    points.forEach((p, idx) => {
        circles += `
            <circle cx="${p.x}" cy="${p.y}" r="5" fill="#D4AF37" />
            <circle cx="${p.x}" cy="${p.y}" r="9" fill="rgba(212,175,55,0.2)" />
        `;
        labels += `
            <text x="${p.x}" y="${height - 5}" fill="#9CA3AF" font-size="10" text-anchor="middle" font-family="inherit">${days[idx]}</text>
            <text x="${p.x}" y="${p.y - 12}" fill="#F3F4F6" font-size="9" font-weight="700" text-anchor="middle">$${Math.round(p.val)}</text>
        `;
    });

    return `
        <svg viewBox="0 0 ${width} ${height}" style="width:100%; height:100%; display:block;">
            <defs>
                <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="rgba(212, 175, 55, 0.25)" />
                    <stop offset="100%" stop-color="rgba(212, 175, 55, 0)" />
                </linearGradient>
            </defs>
            ${grids}
            <!-- Area under line -->
            <path d="${areaD}" fill="url(#chart-grad)" />
            <!-- Line path -->
            <path d="${pathD}" fill="none" stroke="#D4AF37" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
            ${circles}
            ${labels}
        </svg>
    `;
}

function renderAdmin() {
    const view = document.getElementById("app-view");

    // Route guard: Check if logged in user is admin
    if (!state.currentUser || state.currentUser.role !== "admin") {
        view.innerHTML = `
            <div class="admin-login-box fade-in-view">
                <h2 class="admin-login-title">Admin Console</h2>
                <p class="admin-login-desc">Secure Management Portal Access</p>
                <form id="admin-login-form-submit">
                    <div class="form-group">
                        <label for="adm-user">Username</label>
                        <input type="text" id="adm-user" required placeholder="admin">
                    </div>
                    <div class="form-group">
                        <label for="adm-pass">Password</label>
                        <input type="password" id="adm-pass" required placeholder="admin123">
                    </div>
                    <div class="form-feedback error" id="admin-login-error"></div>
                    <button type="submit" class="btn btn-primary btn-block" style="margin-top:20px;">Secure Login</button>
                </form>
                <div style="margin-top:20px; font-size:0.75rem; text-align:center; color:var(--color-text-muted);">
                    Demo Mode Username: <strong>admin</strong> | Password: <strong>admin123</strong>
                </div>
            </div>
        `;

        document.getElementById("admin-login-form-submit").addEventListener("submit", (e) => {
            e.preventDefault();
            const user = document.getElementById("adm-user").value.trim();
            const pass = document.getElementById("adm-pass").value;
            const errorEl = document.getElementById("admin-login-error");

            const matched = state.users.find(u => u.email === user && u.password === pass && u.role === "admin");
            if (matched) {
                updateState("currentUser", matched);
                showToast("Admin Dashboard Initialized");
                renderUserStatus();
                router();
            } else {
                errorEl.textContent = "Unauthorized access attempt or invalid credentials.";
            }
        });
        return;
    }

    // Calculating dashboard stats
    const totalSales = state.orders.reduce((sum, o) => sum + o.total, 0) + 10500; // mock historic starting base
    const totalOrders = state.orders.length + 42;
    const totalReturns = state.returns.filter(r => r.status === "Pending Approval").length;
    const totalCustomers = state.users.filter(u => u.role === "customer").length + 18;

    // Render Admin Console Shell
    view.innerHTML = `
        <div class="admin-container fade-in-view">
            <h1 class="section-title" style="text-align:left; font-size:2rem; margin-bottom:5px;">VIHITHA Control Center</h1>
            <p class="section-subtitle" style="text-align:left; margin-bottom:30px;">Global Administrative Management</p>

            <!-- Dashboard Analytics KPI Row -->
            <div class="admin-dashboard-kpis">
                <div class="kpi-card">
                    <div class="kpi-info">
                        <h4>Total Revenue</h4>
                        <div class="kpi-value">$${totalSales.toFixed(2)}</div>
                    </div>
                    <i class="fa-solid fa-sack-dollar kpi-icon"></i>
                </div>
                <div class="kpi-card kpi-orders">
                    <div class="kpi-info">
                        <h4>Processed Orders</h4>
                        <div class="kpi-value">${totalOrders}</div>
                    </div>
                    <i class="fa-solid fa-boxes-packing kpi-icon"></i>
                </div>
                <div class="kpi-card kpi-returns">
                    <div class="kpi-info">
                        <h4>Pending Returns</h4>
                        <div class="kpi-value">${totalReturns}</div>
                    </div>
                    <i class="fa-solid fa-arrow-rotate-left kpi-icon"></i>
                </div>
                <div class="kpi-card kpi-customers">
                    <div class="kpi-info">
                        <h4>Total Members</h4>
                        <div class="kpi-value">${totalCustomers}</div>
                    </div>
                    <i class="fa-solid fa-users-line kpi-icon"></i>
                </div>
            </div>

            <!-- Revenue Trend Chart -->
            <div class="admin-chart-row">
                <div class="chart-header">
                    <h3 class="chart-title">Weekly Sales Trend (India to USA Express Orders)</h3>
                </div>
                <div class="chart-container" id="admin-sales-trend-svg-box">
                    ${generateSVGChart(state.orders)}
                </div>
            </div>

            <!-- Tabs Controls -->
            <div class="admin-tabs">
                <button class="admin-tab-btn active" id="adm-tab-products" onclick="switchAdminTab('products')">Products CRUD</button>
                <button class="admin-tab-btn" id="adm-tab-orders" onclick="switchAdminTab('orders')">Manage Orders</button>
                <button class="admin-tab-btn" id="adm-tab-returns" onclick="switchAdminTab('returns')">Manage Returns</button>
                <button class="admin-tab-btn" id="adm-tab-customers" onclick="switchAdminTab('customers')">Customers</button>
            </div>

            <!-- TAB 1: Products Crud -->
            <div class="admin-tab-content active" id="adm-content-products">
                <div class="admin-section-header">
                    <h3>Current Inventory (${state.products.length} Items)</h3>
                    <button class="btn btn-primary btn-sm" onclick="openProductCRUDModal('add')">
                        <i class="fa-solid fa-plus"></i> Add New Product
                    </button>
                </div>
                <div class="admin-table-wrapper">
                    <table class="admin-table">
                        <thead>
                            <tr>
                                <th>Thumbnail</th>
                                <th>Name</th>
                                <th>Category</th>
                                <th>Fabric</th>
                                <th>Price</th>
                                <th>Stock</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody id="admin-products-table-body">
                            <!-- Injected by sub-renderer -->
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- TAB 2: Manage Orders -->
            <div class="admin-tab-content" id="adm-content-orders">
                <div class="admin-section-header">
                    <h3>Order Trackings</h3>
                </div>
                <div class="admin-table-wrapper">
                    <table class="admin-table">
                        <thead>
                            <tr>
                                <th>Order Ref</th>
                                <th>Customer Name</th>
                                <th>Address</th>
                                <th>Items</th>
                                <th>Total</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody id="admin-orders-table-body">
                            <!-- Injected by sub-renderer -->
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- TAB 3: Manage Returns -->
            <div class="admin-tab-content" id="adm-content-returns">
                <div class="admin-section-header">
                    <h3>USA Returns Claims</h3>
                </div>
                <div class="admin-table-wrapper">
                    <table class="admin-table">
                        <thead>
                            <tr>
                                <th>Return Ref</th>
                                <th>Order Ref</th>
                                <th>Customer Name</th>
                                <th>Items</th>
                                <th>Reason</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody id="admin-returns-table-body">
                            <!-- Injected by sub-renderer -->
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- TAB 4: Manage Customers -->
            <div class="admin-tab-content" id="adm-content-customers">
                <div class="admin-section-header">
                    <h3>Registered Accounts</h3>
                </div>
                <div class="admin-table-wrapper">
                    <table class="admin-table">
                        <thead>
                            <tr>
                                <th>Full Name</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Orders Placed</th>
                            </tr>
                        </thead>
                        <tbody id="admin-customers-table-body">
                            <!-- Injected by sub-renderer -->
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <!-- Add/Edit Product CRUD Modal -->
        <div class="modal-backdrop" id="crud-modal-backdrop"></div>
        <div class="admin-modal" id="crud-modal">
            <button class="close-modal-btn" onclick="closeProductCRUDModal()" aria-label="Close form">
                <i class="fa-solid fa-xmark"></i>
            </button>
            <h3 class="admin-modal-title" id="crud-modal-title">Add Couture Piece</h3>
            <form id="crud-product-form">
                <input type="hidden" id="crud-prod-id">
                
                <div class="form-group">
                    <label for="crud-name">Product Title</label>
                    <input type="text" id="crud-name" required placeholder="Varanasi Silk Zardozi Saree">
                </div>
                
                <div class="form-row">
                    <div class="form-group">
                        <label for="crud-cat">Category</label>
                        <select id="crud-cat" required>
                            <option value="women">Women</option>
                            <option value="men">Men</option>
                            <option value="kids">Kids</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="crud-price">Price (USD)</label>
                        <input type="number" id="crud-price" required step="0.01" min="0" placeholder="250.00">
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="crud-fabric">Fabric Material</label>
                        <input type="text" id="crud-fabric" required placeholder="Pure Silk">
                    </div>
                    <div class="form-group">
                        <label for="crud-work">Craft Work</label>
                        <input type="text" id="crud-work" required placeholder="Zari Handloom">
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="crud-color">Color Shade</label>
                        <input type="text" id="crud-color" required placeholder="Red & Gold">
                    </div>
                    <div class="form-group">
                        <label for="crud-stock">Available Stock</label>
                        <input type="number" id="crud-stock" required min="0" placeholder="5">
                    </div>
                </div>

                <div class="form-group">
                    <label for="crud-image">Image URL</label>
                    <input type="url" id="crud-image" required placeholder="https://images.unsplash.com/...">
                </div>

                <div class="form-group">
                    <label for="crud-desc">Product Description</label>
                    <textarea id="crud-desc" rows="3" required placeholder="Provide luxury catalog descriptions..."></textarea>
                </div>

                <button type="submit" class="btn btn-primary btn-block" style="margin-top:20px;">Save Product</button>
            </form>
        </div>
    `;

    // Render Subtables
    renderAdminProductsTable();
    renderAdminOrdersTable();
    renderAdminReturnsTable();
    renderAdminCustomersTable();

    // Setup CRUD Modal form submits
    document.getElementById("crud-product-form").addEventListener("submit", submitProductCRUD);
}

// Admin Tab switcher
window.switchAdminTab = function(tabName) {
    document.querySelectorAll(".admin-tab-btn").forEach(btn => btn.classList.remove("active"));
    document.querySelectorAll(".admin-tab-content").forEach(content => content.classList.remove("active"));

    document.getElementById(`adm-tab-${tabName}`).classList.add("active");
    document.getElementById(`adm-content-${tabName}`).classList.add("active");
};

// Admin Table sub-renderers
function renderAdminProductsTable() {
    const tbody = document.getElementById("admin-products-table-body");
    let html = "";
    state.products.forEach(p => {
        html += `
            <tr id="adm-prod-row-${p.id}">
                <td><img src="${p.image}" alt="${p.name}" class="table-thumbnail"></td>
                <td><strong>${p.name}</strong></td>
                <td style="text-transform:capitalize;">${p.category}</td>
                <td>${p.fabric}</td>
                <td>$${p.price.toFixed(2)}</td>
                <td>${p.stock} pcs</td>
                <td>
                    <div class="action-links">
                        <a href="javascript:void(0)" class="action-link edit" onclick="openProductCRUDModal('edit', '${p.id}')">Edit</a>
                        <a href="javascript:void(0)" class="action-link delete" onclick="deleteProductAction('${p.id}')">Delete</a>
                    </div>
                </td>
            </tr>
        `;
    });
    tbody.innerHTML = html;
}

function renderAdminOrdersTable() {
    const tbody = document.getElementById("admin-orders-table-body");
    let html = "";
    if (state.orders.length === 0) {
        html = `<tr><td colspan="7" style="text-align:center; padding:20px; color:var(--color-text-muted);">No orders placed yet.</td></tr>`;
    } else {
        state.orders.forEach(o => {
            const itemsSummary = o.items.map(i => `${i.product.name} (${i.size} x${i.qty})`).join("<br>");
            let statusSelect = `
                <select class="filter-select" style="padding:4px; font-size:0.75rem;" onchange="updateOrderStatus('${o.id}', this.value)">
                    <option value="Pending" ${o.status === "Pending" ? "selected" : ""}>Pending</option>
                    <option value="Shipped" ${o.status === "Shipped" ? "selected" : ""}>Shipped</option>
                    <option value="Delivered" ${o.status === "Delivered" ? "selected" : ""}>Delivered</option>
                    <option value="Cancelled" ${o.status === "Cancelled" ? "selected" : ""}>Cancelled</option>
                </select>
            `;

            html += `
                <tr>
                    <td><strong>${o.id}</strong></td>
                    <td>${o.customer.name}<br><small>${o.customer.email}</small></td>
                    <td style="max-width:200px; font-size:0.75rem;">${o.customer.address}</td>
                    <td style="font-size:0.75rem;">${itemsSummary}</td>
                    <td>$${o.total.toFixed(2)}</td>
                    <td>${statusSelect}</td>
                    <td>
                        <a href="#confirmation/${o.id}" class="action-link view">View Receipt</a>
                    </td>
                </tr>
            `;
        });
    }
    tbody.innerHTML = html;
}

function renderAdminReturnsTable() {
    const tbody = document.getElementById("admin-returns-table-body");
    let html = "";
    if (state.returns.length === 0) {
        html = `<tr><td colspan="7" style="text-align:center; padding:20px; color:var(--color-text-muted);">No returns claims registered.</td></tr>`;
    } else {
        state.returns.forEach(r => {
            const itemsSummary = r.items.map(i => `${i.product.name} (x${i.qty})`).join("<br>");
            let actionBtn = "";
            if (r.status === "Pending Approval") {
                actionBtn = `
                    <div class="action-links">
                        <button class="btn btn-primary btn-sm" style="padding:4px 8px; font-size:0.7rem;" onclick="processReturnRequest('${r.id}', 'Approved')">Approve</button>
                        <button class="btn btn-danger btn-sm" style="padding:4px 8px; font-size:0.7rem;" onclick="processReturnRequest('${r.id}', 'Declined')">Decline</button>
                    </div>
                `;
            } else {
                actionBtn = `<span style="font-size:0.75rem; color:var(--color-text-muted); font-weight:700;">PROCESSED</span>`;
            }

            let statusBadge = `<span class="badge badge-warning">${r.status}</span>`;
            if (r.status === "Approved") statusBadge = `<span class="badge badge-success">APPROVED</span>`;
            if (r.status === "Declined") statusBadge = `<span class="badge badge-danger">DECLINED</span>`;

            html += `
                <tr>
                    <td><strong>${r.id}</strong></td>
                    <td>${r.orderId}</td>
                    <td>${r.customerName}</td>
                    <td style="font-size:0.75rem;">${itemsSummary}</td>
                    <td><small>${r.reason}: ${r.notes || "No notes"}</small></td>
                    <td>${statusBadge}</td>
                    <td>${actionBtn}</td>
                </tr>
            `;
        });
    }
    tbody.innerHTML = html;
}

function renderAdminCustomersTable() {
    const tbody = document.getElementById("admin-customers-table-body");
    let html = "";
    const customerAccounts = state.users.filter(u => u.role === "customer");
    customerAccounts.forEach(c => {
        const orderCount = state.orders.filter(o => o.customer.email.toLowerCase() === c.email.toLowerCase()).length;
        html += `
            <tr>
                <td><strong>${c.name}</strong></td>
                <td>${c.email}</td>
                <td>Customer</td>
                <td>${orderCount} orders</td>
            </tr>
        `;
    });
    tbody.innerHTML = html;
}

// Product CRUD operations
window.openProductCRUDModal = function(mode, productId = null) {
    const modal = document.getElementById("crud-modal");
    const backdrop = document.getElementById("crud-modal-backdrop");
    const form = document.getElementById("crud-product-form");
    const title = document.getElementById("crud-modal-title");

    form.reset();

    if (mode === "add") {
        title.textContent = "Add Couture Piece";
        document.getElementById("crud-prod-id").value = "";
    } else if (mode === "edit") {
        title.textContent = "Edit Couture Specs";
        const prod = state.products.find(p => p.id === productId);
        if (!prod) return;

        document.getElementById("crud-prod-id").value = prod.id;
        document.getElementById("crud-name").value = prod.name;
        document.getElementById("crud-cat").value = prod.category;
        document.getElementById("crud-price").value = prod.price;
        document.getElementById("crud-fabric").value = prod.fabric;
        document.getElementById("crud-work").value = prod.work;
        document.getElementById("crud-color").value = prod.color;
        document.getElementById("crud-stock").value = prod.stock;
        document.getElementById("crud-image").value = prod.image;
        document.getElementById("crud-desc").value = prod.description;
    }

    modal.classList.add("show");
    backdrop.classList.add("show");
};

window.closeProductCRUDModal = function() {
    document.getElementById("crud-modal").classList.remove("show");
    document.getElementById("crud-modal-backdrop").classList.remove("show");
};

function submitProductCRUD(e) {
    e.preventDefault();

    const id = document.getElementById("crud-prod-id").value;
    const name = document.getElementById("crud-name").value.trim();
    const category = document.getElementById("crud-cat").value;
    const price = parseFloat(document.getElementById("crud-price").value);
    const fabric = document.getElementById("crud-fabric").value.trim();
    const work = document.getElementById("crud-work").value.trim();
    const color = document.getElementById("crud-color").value.trim();
    const stock = parseInt(document.getElementById("crud-stock").value);
    const image = document.getElementById("crud-image").value.trim();
    const description = document.getElementById("crud-desc").value.trim();

    let updatedProducts = [...state.products];

    if (id) {
        // Edit mode
        const index = updatedProducts.findIndex(p => p.id === id);
        if (index > -1) {
            updatedProducts[index] = {
                ...updatedProducts[index],
                name, category, price, fabric, work, color, stock, image, description
            };
            showToast("Product specs updated successfully");
        }
    } else {
        // Add mode
        const newId = "prod-" + (Date.now());
        const newProd = {
            id: newId,
            name, category, price, fabric, work, color, stock, image, description,
            sizes: category === "women" ? ["OS"] : (category === "men" ? ["M", "L", "XL"] : ["6-7Y", "8-9Y"])
        };
        updatedProducts = [newProd, ...updatedProducts];
        showToast("New couture added to collection");
    }

    updateState("products", updatedProducts);
    closeProductCRUDModal();
    renderAdminProductsTable();
}

window.deleteProductAction = function(productId) {
    if (confirm("Are you sure you want to remove this piece from the store collection?")) {
        const filtered = state.products.filter(p => p.id !== productId);
        updateState("products", filtered);
        showToast("Product deleted from inventory", "info");
        renderAdminProductsTable();
    }
};

window.updateOrderStatus = function(orderId, status) {
    const ordersCopy = [...state.orders];
    const idx = ordersCopy.findIndex(o => o.id === orderId);
    if (idx > -1) {
        ordersCopy[idx].status = status;
        updateState("orders", ordersCopy);
        showToast(`Order status updated to: ${status}`);
    }
};

window.processReturnRequest = function(returnId, status) {
    const returnsCopy = [...state.returns];
    const idx = returnsCopy.findIndex(r => r.id === returnId);
    if (idx > -1) {
        returnsCopy[idx].status = status;
        updateState("returns", returnsCopy);
        
        // If approved, trigger order cancel/status modification
        if (status === "Approved") {
            const orderId = returnsCopy[idx].orderId;
            const ordersCopy = [...state.orders];
            const oIdx = ordersCopy.findIndex(o => o.id === orderId);
            if (oIdx > -1) {
                ordersCopy[oIdx].status = "Returned (Refunded)";
                updateState("orders", ordersCopy);
            }
            showToast("Return claim APPROVED. Refund issued to card.");
        } else {
            showToast("Return claim DECLINED.", "info");
        }
        
        renderAdminReturnsTable();
        renderAdminOrdersTable();
    }
};

// ==========================================
// 7. ROUTING CONTROLLER (Single Page Router)
// ==========================================
function router() {
    const hash = window.location.hash || "#home";
    
    // Close nav overlays in mobile if open
    document.getElementById("nav-navigation-menu").classList.remove("show");

    // Close drawers on path transition
    document.getElementById("cart-drawer").classList.remove("show");
    document.getElementById("cart-drawer-overlay").classList.remove("show");
    document.getElementById("wishlist-drawer").classList.remove("show");
    document.getElementById("wishlist-drawer-overlay").classList.remove("show");

    // Clear active headers items
    document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));

    // Route parser
    if (hash === "#home" || hash === "#") {
        document.getElementById("nav-link-home").classList.add("active");
        renderHome();
    } else if (hash.startsWith("#category/")) {
        const cat = hash.split("/")[1];
        const tabEl = document.getElementById(`nav-link-${cat}`);
        if (tabEl) tabEl.classList.add("active");
        renderCategory(cat);
    } else if (hash.startsWith("#product/")) {
        const prodId = hash.split("/")[1];
        renderProduct(prodId);
    } else if (hash === "#cart" || hash === "#checkout") {
        renderCartCheckout();
    } else if (hash.startsWith("#confirmation/")) {
        const orderId = hash.split("/")[1];
        renderOrderConfirmation(orderId);
    } else if (hash === "#returns") {
        document.getElementById("nav-link-returns").classList.add("active");
        renderReturnsPortal();
    } else if (hash === "#contact") {
        document.getElementById("nav-link-contact").classList.add("active");
        renderContact();
    } else if (hash === "#account") {
        renderAccount();
    } else if (hash === "#admin") {
        renderAdmin();
    } else {
        // Fallback
        renderHome();
    }

    // Scroll to top of viewport
    window.scrollTo(0, 0);
}

// Mobile Menu Drawer setup
document.getElementById("mobile-menu-toggle").addEventListener("click", () => {
    document.getElementById("nav-navigation-menu").classList.toggle("show");
});

// Search suggestions dynamic bar setup
const searchField = document.getElementById("search-input-field");
const searchDropdown = document.getElementById("search-dropdown-suggestions");

searchField.addEventListener("input", (e) => {
    const val = e.target.value.trim().toLowerCase();
    if (!val) {
        searchDropdown.style.display = "none";
        return;
    }

    const matches = state.products.filter(p => 
        p.name.toLowerCase().includes(val) || 
        p.fabric.toLowerCase().includes(val) || 
        p.description.toLowerCase().includes(val)
    ).slice(0, 5);

    if (matches.length === 0) {
        searchDropdown.innerHTML = `<div style="padding:15px; font-size:0.8rem; text-align:center; color:var(--color-text-muted);">No designer matches found</div>`;
    } else {
        let html = "";
        matches.forEach(p => {
            html += `
                <div class="suggestion-item" onclick="window.location.hash='#product/${p.id}'; document.getElementById('search-input-field').value=''; document.getElementById('search-dropdown-suggestions').style.display='none';">
                    <img src="${p.image}" alt="${p.name}" class="suggestion-img">
                    <div class="suggestion-info">
                        <h5>${p.name}</h5>
                        <p>$${p.price.toFixed(2)}</p>
                    </div>
                </div>
            `;
        });
        searchDropdown.innerHTML = html;
    }
    searchDropdown.style.display = "block";
});

// Close suggestions on outside click
document.addEventListener("click", (e) => {
    if (!document.getElementById("search-bar-wrapper").contains(e.target)) {
        searchDropdown.style.display = "none";
    }
});

// Search trigger submit (enter key)
searchField.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        const val = searchField.value.trim();
        if (val) {
            // Take them to search results category page
            // We search across all items
            window.location.hash = `#search/${encodeURIComponent(val)}`;
            searchField.value = "";
            searchDropdown.style.display = "none";
        }
    }
});

// Handle custom search route
function handleSearchRoute(query) {
    const view = document.getElementById("app-view");
    const term = decodeURIComponent(query).toLowerCase();
    const results = state.products.filter(p => 
        p.name.toLowerCase().includes(term) || 
        p.fabric.toLowerCase().includes(term) || 
        p.description.toLowerCase().includes(term)
    );

    let html = "";
    if (results.length === 0) {
        html = `
            <div class="empty-state" style="padding:80px 0;">
                <i class="fa-solid fa-magnifying-glass empty-icon"></i>
                <h2>No Results Found</h2>
                <p>We couldn't find matches for "${query}". Try searching other materials like "Silk", "Lace" or categories.</p>
                <a href="#category/women" class="btn btn-primary">Browse Women</a>
            </div>
        `;
    } else {
        let cardsHtml = "";
        results.forEach(prod => {
            const inWishlist = state.wishlist.some(p => p.id === prod.id);
            cardsHtml += `
                <div class="product-card">
                    <div class="product-card-img-wrapper">
                        <button class="favorite-btn ${inWishlist ? 'favorited' : ''}" onclick="toggleWishlist('${prod.id}', this)" aria-label="Favorite"><i class="fa-solid fa-heart"></i></button>
                        <img src="${prod.image}" alt="${prod.name}" class="product-card-img">
                        <div class="product-card-actions">
                            <button class="action-btn" onclick="openQuickView('${prod.id}')" aria-label="Quick View"><i class="fa-solid fa-eye"></i></button>
                            <button class="action-btn action-btn-wide" onclick="quickAddToCart('${prod.id}')">Quick Add</button>
                        </div>
                    </div>
                    <div class="product-card-info">
                        <span class="product-card-cat">${prod.fabric}</span>
                        <a href="#product/${prod.id}" class="product-card-title">${prod.name}</a>
                        <span class="product-card-price">$${prod.price.toFixed(2)}</span>
                    </div>
                </div>
            `;
        });

        html = `
            <div class="products-section fade-in-view">
                <h1 class="section-title">Search Results</h1>
                <p class="section-subtitle">Found ${results.length} matches for "${query}"</p>
                <div class="products-grid">
                    ${cardsHtml}
                </div>
            </div>
        `;
    }

    view.innerHTML = html;
}

// Intercept routing logic to support search parameters
const originalRouter = router;
router = function() {
    const hash = window.location.hash || "#home";
    if (hash.startsWith("#search/")) {
        const query = hash.split("/")[1];
        handleSearchRoute(query);
    } else {
        originalRouter();
    }
};

// ==========================================
// 8. GLOBAL INITIALIZATION
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    setupDrawers();
    setupAccountDropdown();
    renderUserStatus();
    refreshUIBadges();
    
    // Hash change handler
    window.addEventListener("hashchange", router);
    
    // Initial Route trigger
    router();
});
