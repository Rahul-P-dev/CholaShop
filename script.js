
/* --- High Performance Dynamic E-Commerce Control Matrix --- */

// 1. Comprehensive Product Inventory Pool Object Matrix (20 Products)
const productsData = [
    { id: 1, name: "Quantum Sound Wireless Headphones", category: "electronics", price: 129.99, oldPrice: 199.99, rating: 4.8, img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80", stock: "in-stock", desc: "Experience spatial audio engineering with dynamic active acoustic cancellation and 40-hour battery performance capacity." },
    { id: 2, name: "AeroSport Breathable Running Kicks", category: "fashion", price: 89.50, oldPrice: 120.00, rating: 4.5, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80", stock: "in-stock", desc: "Engineered mesh framework offers ultimate thermal dissipation. Features responsive structural responsive shock foam soles." },
    { id: 3, name: "Vortex Pro 5G Smartphone", category: "mobiles", price: 799.00, oldPrice: 949.00, rating: 4.9, img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=400&q=80", stock: "low-stock", desc: "Stunning 120Hz micro-OLED panel driven by global top tier architectural processing nodes and a cinematic camera layout." },
    { id: 4, name: "Zenith Core 14\" Ultrabook", category: "laptops", price: 1150.00, oldPrice: 1399.00, rating: 4.7, img: "https://images.unsplash.com/photo-1496181130204-7552cc1524e2?auto=format&fit=crop&w=400&q=80", stock: "in-stock", desc: "Machined aerospace aluminum chassis featuring a hyper-threaded silicon machine processor and all-day multi-tasking lifecycle." },
    { id: 5, name: "Organic Cold-Pressed Matcha Blend", category: "grocery", price: 24.95, oldPrice: 35.00, rating: 4.6, img: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=400&q=80", stock: "in-stock", desc: "Artisanal ceremonial-grade pure matcha powder harvested from shade-grown fields inside Japan." },
    { id: 6, name: "Lumina Glow Hydrating Serum", category: "beauty", price: 45.00, oldPrice: 60.00, rating: 4.4, img: "https://images.unsplash.com/photo-1608248597481-496100c8c836?auto=format&fit=crop&w=400&q=80", stock: "in-stock", desc: "Infused with pure bio-designed hyaluronic acids and clean organic extracts to yield a highly structured radiant finish." },
    { id: 7, name: "ErgoComfort Orthopedic Work Chair", category: "furniture", price: 289.00, oldPrice: 399.00, rating: 4.7, img: "https://images.unsplash.com/photo-1505797149-43b0069ec26b?auto=format&fit=crop&w=400&q=80", stock: "in-stock", desc: "Synchronous tilt engine mechanisms configured with dynamic lumbar supports and 4D personalized structural armrests." },
    { id: 8, name: "HydraForge Insulated Flask 1L", category: "sports", price: 34.99, oldPrice: 45.00, rating: 4.8, img: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=400&q=80", stock: "in-stock", desc: "Double-walled vacuum thermal protection shell preserves precise temperature matrices for up to 24 linear hours." },
    { id: 9, name: "Retro Arc Cyber-Console Mini", category: "toys", price: 75.00, oldPrice: 99.99, rating: 4.3, img: "https://images.unsplash.com/photo-1531525645387-7f14be1bdbbd?auto=format&fit=crop&w=400&q=80", stock: "low-stock", desc: "Preloaded emulation arrays containing 500+ definitive arcade hits. Includes dual mechanical wireless gaming pads." },
    { id: 10, name: "Minimalist Nordic Oak Coffee Table", category: "furniture", price: 195.00, oldPrice: 260.00, rating: 4.6, img: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=400&q=80", stock: "in-stock", desc: "Handcrafted from solid white European oak structural elements using natural non-toxic surface sealants." },
    { id: 11, name: "Titan Precision Chronograph Watch", category: "fashion", price: 210.00, oldPrice: 320.00, rating: 4.7, img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=400&q=80", stock: "in-stock", desc: "Waterproof sapphire crystal display engine housing high-frequency Japanese quartz tracking assemblies." },
    { id: 12, name: "SonicPulse Smart Toothbrush", category: "beauty", price: 79.99, oldPrice: 119.99, rating: 4.5, img: "https://images.unsplash.com/photo-1559591937-e620a539e6a2?auto=format&fit=crop&w=400&q=80", stock: "in-stock", desc: "40,000 automated micro-vibrations per minute calibrated with quad intelligent profiling tracking sensors." },
    { id: 13, name: "Apex Pro Mechanical Keyboard", category: "electronics", price: 149.00, oldPrice: 199.00, rating: 4.9, img: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=400&q=80", stock: "in-stock", desc: "Linear hot-swappable mechanical logic switches featuring per-key customizable dynamic RGB matrix illumination profiles." },
    { id: 14, name: "Nova Ultra HD Action Camera", category: "electronics", price: 249.99, oldPrice: 349.99, rating: 4.6, img: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80", stock: "in-stock", desc: "True native 4K capturing at 60FPS built-in with dual state electronic gimbal micro-stabilization layers." },
    { id: 15, name: "Pro-Grip Smart Fitness Dumbbell Pair", category: "sports", price: 180.00, oldPrice: 240.00, rating: 4.4, img: "https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?auto=format&fit=crop&w=400&q=80", stock: "low-stock", desc: "Rapid dial adjustment configurations dynamically shift mechanical plates scaling across 5 to 50 lbs seamlessly." },
    { id: 16, name: "PureBrew Barista Espresso Station", category: "home", price: 499.00, oldPrice: 650.00, rating: 4.8, img: "https://images.unsplash.com/photo-1517256064527-09c53b2d0c6b?auto=format&fit=crop&w=400&q=80", stock: "in-stock", desc: "19-bar extraction pressure infrastructure featuring built-in microfine conical structural bean grinders." },
    { id: 17, name: "SmartHome Ambient Mesh Pods", category: "electronics", price: 110.00, oldPrice: 160.00, rating: 4.5, img: "https://images.unsplash.com/photo-1546054454-aa26e2b734c7?auto=format&fit=crop&w=400&q=80", stock: "in-stock", desc: "Tri-band coverage array forming structural smart-routing data maps elimination layout dead zones." },
    { id: 18, name: "Urban Explorer Daily Pack", category: "fashion", price: 65.00, oldPrice: 90.00, rating: 4.2, img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80", stock: "in-stock", desc: "Water-resistant ballistic nylon fabrics fitted with a padded compartment optimized to isolate 16\" laptops." },
    { id: 19, name: "Starlight Deep Sky Telescope", category: "toys", price: 320.00, oldPrice: 450.00, rating: 4.7, img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80", stock: "in-stock", desc: "70mm structural aperture optical tracking config equipped with fully-coated lens arrays and smart phone mounting bays." },
    { id: 20, name: "Velvet Rest Luxury Accent Pillow", category: "home", price: 35.00, oldPrice: 50.00, rating: 4.6, img: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=400&q=80", stock: "in-stock", desc: "Plush, hypoallergenic structural core design layered inside a dynamic micro-woven removable velvet wrap." }
];

// 2. Global State Engine Initialization
let cart = JSON.parse(localStorage.getItem('CholaCart')) || [];
let wishlist = JSON.parse(localStorage.getItem('CholaWishlist')) || [];
let recentlyViewed = JSON.parse(localStorage.getItem('CholaRecent')) || [];

let currentCategory = "all";
let currentSearch = "";
let currentPriceMax = 2000;
let currentSort = "default";
let currentPage = 1;
const productsPerPage = 8;

// 3. Main DOM Initialization Lifecycle Hook
document.addEventListener("DOMContentLoaded", () => {
    initApp();
    setupEventListeners();
    setupCarousel();
    setupFlashCountdown();
});

function initApp() {
    // Kill loading presentation
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if(loader) loader.classList.add('hidden');
    }, 600);

    renderProductsGrid();
    renderCart();
    renderWishlist();
    renderRecentlyViewed();
    updateHeaderCounters();
    initTheme();
}

/* --- Core Render Engine Matrices --- */

function renderProductsGrid() {
    const grid = document.getElementById("products-grid");
    if (!grid) return;

    // Filter Logic Pipeline
    let filtered = productsData.filter(p => {
        const matchesCategory = (currentCategory === "all" || p.category === currentCategory);
        const matchesSearch = p.name.toLowerCase().includes(currentSearch.toLowerCase());
        const matchesPrice = p.price <= currentPriceMax;
        return matchesCategory && matchesSearch && matchesPrice;
    });

    // Sorting Logic Pipeline
    if (currentSort === "price-low") filtered.sort((a,b) => a.price - b.price);
    else if (currentSort === "price-high") filtered.sort((a,b) => b.price - a.price);
    else if (currentSort === "rating") filtered.sort((a,b) => b.rating - a.rating);

    // Pagination Logic Pipeline
    const totalItems = filtered.length;
    const totalPages = Math.ceil(totalItems / productsPerPage);
    if(currentPage > totalPages && totalPages > 0) currentPage = totalPages;
    
    const startIdx = (currentPage - 1) * productsPerPage;
    const paginatedItems = filtered.slice(startIdx, startIdx + productsPerPage);

    if (paginatedItems.length === 0) {
        grid.innerHTML = `<div class="empty-message" style="grid-column: 1/-1;"><i class="fas fa-search"></i><p>No products align with your current configuration filters.</p></div>`;
        renderPagination(0);
        return;
    }

    grid.innerHTML = paginatedItems.map(p => {
        const discount = Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100);
        const isWish = wishlist.some(item => item.id === p.id) ? "active" : "";
        
        return `
            <article class="product-card" data-id="${p.id}">
                <div class="product-badge">-${discount}%</div>
                <button class="wishlist-toggle-btn ${isWish}" aria-label="Save Item" onclick="toggleWishlist(${p.id})">
                    <i class="fas fa-heart"></i>
                </button>
                <div class="product-img-box">
                    <img src="${p.img}" alt="${p.name}" loading="lazy">
                    <div class="product-overlay-actions">
                        <button class="btn btn-primary" onclick="triggerQuickView(${p.id})"><i class="fas fa-eye"></i> Quick View</button>
                    </div>
                </div>
                <div class="product-details">
                    <span class="product-category">${p.category}</span>
                    <a href="javascript:void(0)" onclick="triggerQuickView(${p.id})" class="product-title">${p.name}</a>
                    <div class="rating-stars">
                        ${renderStars(p.rating)} <span>(${p.rating})</span>
                    </div>
                    <span class="stock-status ${p.stock}">${p.stock === 'in-stock' ? 'In Stock' : 'Low Stock'}</span>
                    <div class="price-row">
                        <span class="current-price">$${p.price.toFixed(2)}</span>
                        <span class="old-price">$${p.oldPrice.toFixed(2)}</span>
                    </div>
                    <button class="btn btn-primary btn-block" onclick="addToCart(${p.id})">
                        <i class="fas fa-shopping-cart"></i> Add To Cart
                    </button>
                </div>
            </article>
        `;
    }).join("");

    renderPagination(totalPages);
}

function renderPagination(totalPages) {
    const nav = document.getElementById("pagination");
    if(!nav) return;
    if(totalPages <= 1) { nav.innerHTML = ""; return; }

    let html = "";
    for(let i = 1; i <= totalPages; i++) {
        html += `<button class="page-btn ${i === currentPage ? 'active' : ''}" onclick="setPage(${i})">${i}</button>`;
    }
    nav.innerHTML = html;
}

function renderStars(rating) {
    let starHtml = "";
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    for(let i=1; i<=5; i++) {
        if(i <= full) starHtml += `<i class="fas fa-star"></i>`;
        else if(i === full + 1 && half) starHtml += `<i class="fas fa-star-half-alt"></i>`;
        else starHtml += `<i class="far fa-star"></i>`;
    }
    return starHtml;
}

/* --- State Mutation Engine Handlers --- */

window.setPage = function(page) {
    currentPage = page;
    renderProductsGrid();
    document.getElementById("shop").scrollIntoView();
};

window.addToCart = function(id) {
    const existing = cart.find(item => item.id === id);
    if(existing) {
        existing.qty++;
    } else {
        const prod = productsData.find(p => p.id === id);
        cart.push({...prod, qty: 1});
    }
    saveCart();
    showToast("Product successfully added to cart!", "success");
    trackRecentView(id);
};

window.toggleWishlist = function(id) {
    const idx = wishlist.findIndex(item => item.id === id);
    if(idx > -1) {
        wishlist.splice(idx, 1);
        showToast("Removed from Wishlist.", "info");
    } else {
        const prod = productsData.find(p => p.id === id);
        wishlist.push(prod);
        showToast("Added item to Wishlist!", "success");
    }
    localStorage.setItem('CholaWishlist', JSON.stringify(wishlist));
    renderWishlist();
    renderProductsGrid();
    updateHeaderCounters();
};

window.updateCartQty = function(id, offset) {
    const item = cart.find(c => c.id === id);
    if(item) {
        item.qty += offset;
        if(item.qty <= 0) {
            cart = cart.filter(c => c.id !== id);
        }
        saveCart();
    }
};

window.removeFromCart = function(id) {
    cart = cart.filter(c => c.id !== id);
    saveCart();
    showToast("Item purged from cart configuration.", "info");
};

function saveCart() {
    localStorage.setItem('CholaCart', JSON.stringify(cart));
    renderCart();
    updateHeaderCounters();
}

function updateHeaderCounters() {
    const cartCount = document.getElementById("cart-count");
    const drawerCartCount = document.getElementById("drawer-cart-count");
    const wishCount = document.getElementById("wishlist-count");
    
    const totalItems = cart.reduce((acc, curr) => acc + curr.qty, 0);
    
    if(cartCount) cartCount.innerText = totalItems;
    if(drawerCartCount) drawerCartCount.innerText = totalItems;
    if(wishCount) wishCount.innerText = wishlist.length;
}

/* --- Module Drawers Renderer View --- */

function renderCart() {
    const box = document.getElementById("cart-drawer-items");
    const totalLabel = document.getElementById("cart-total-price");
    if(!box) return;

    if(cart.length === 0) {
        box.innerHTML = `<div class="empty-message"><i class="fas fa-shopping-basket"></i><p>Your shopping cart is bare.</p></div>`;
        if(totalLabel) totalLabel.innerText = "$0.00";
        return;
    }

    box.innerHTML = cart.map(item => `
        <div class="drawer-item">
            <img src="${item.img}" alt="${item.name}">
            <div class="drawer-item-details">
                <h4 class="drawer-item-title">${item.name}</h4>
                <div class="drawer-item-price">$${(item.price * item.qty).toFixed(2)}</div>
                <div class="quantity-ctrl">
                    <button onclick="updateCartQty(${item.id}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button onclick="updateCartQty(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="delete-item-btn" onclick="removeFromCart(${item.id})"><i class="fas fa-trash-alt"></i></button>
        </div>
    `).join("");

    const total = cart.reduce((acc, curr) => acc + (curr.price * curr.qty), 0);
    if(totalLabel) totalLabel.innerText = `$${total.toFixed(2)}`;
}

function renderWishlist() {
    const box = document.getElementById("wishlist-drawer-items");
    if(!box) return;

    if(wishlist.length === 0) {
        box.innerHTML = `<div class="empty-message"><i class="fas fa-heart-broken"></i><p>Wishlist looks clear.</p></div>`;
        return;
    }

    box.innerHTML = wishlist.map(item => `
        <div class="drawer-item">
            <img src="${item.img}" alt="${item.name}">
            <div class="drawer-item-details">
                <h4 class="drawer-item-title">${item.name}</h4>
                <div class="drawer-item-price">$${item.price.toFixed(2)}</div>
                <button class="btn btn-primary" style="padding: 6px 12px; font-size:0.8rem; margin-top:8px;" onclick="addToCart(${item.id})">Add to Cart</button>
            </div>
            <button class="delete-item-btn" onclick="toggleWishlist(${item.id})"><i class="fas fa-times"></i></button>
        </div>
    `).join("");
}

/* --- Tracking Recently Viewed System --- */

function trackRecentView(id) {
    recentlyViewed = recentlyViewed.filter(pId => pId !== id);
    recentlyViewed.unshift(id);
    if(recentlyViewed.length > 4) recentlyViewed.pop(); // clamp to max 4 items
    localStorage.setItem('CholaRecent', JSON.stringify(recentlyViewed));
    renderRecentlyViewed();
}

function renderRecentlyViewed() {
    const wrap = document.getElementById("recent-view");
    const grid = document.getElementById("recent-grid");
    if(!grid || !wrap) return;

    if(recentlyViewed.length === 0) {
        wrap.classList.add("hidden");
        return;
    }

    wrap.classList.remove("hidden");
    const items = recentlyViewed.map(id => productsData.find(p => p.id === id)).filter(Boolean);

    grid.innerHTML = items.map(p => `
        <div class="product-card" style="padding:10px;">
            <div class="product-img-box" style="height:140px;">
                <img src="${p.img}" alt="${p.name}">
            </div>
            <div class="product-details" style="padding: 10px 5px;">
                <a href="javascript:void(0)" onclick="triggerQuickView(${p.id})" class="product-title" style="font-size:0.85rem; height:34px; overflow:hidden;">${p.name}</a>
                <span class="current-price" style="font-size:1rem; margin-top:5px;">$${p.price.toFixed(2)}</span>
            </div>
        </div>
    `).join("");
}

/* --- Interactive Quick View Modal Popup & Zoom Architecture --- */

window.triggerQuickView = function(id) {
    const prod = productsData.find(p => p.id === id);
    if(!prod) return;

    const modal = document.getElementById("product-modal");
    const content = document.getElementById("modal-product-content");
    if(!modal || !content) return;

    content.innerHTML = `
        <div class="modal-img-container" id="zoom-img-box">
            <img src="${prod.img}" id="modal-target-img" alt="${prod.name}">
        </div>
        <div class="modal-info-box">
            <h2>${prod.name}</h2>
            <div class="rating-stars" style="margin-bottom:10px;">${renderStars(prod.rating)}</div>
            <div class="price-row" style="margin-bottom:15px;">
                <span class="current-price" style="font-size:1.6rem;">$${prod.price.toFixed(2)}</span>
                <span class="old-price" style="font-size:1.2rem;">$${prod.oldPrice.toFixed(2)}</span>
            </div>
            <p class="product-desc">${prod.desc}</p>
            <button class="btn btn-primary btn-block" onclick="addToCart(${prod.id}); document.getElementById('product-modal').classList.add('hidden');">
                <i class="fas fa-shopping-cart"></i> Commit To Cart
            </button>
        </div>
    `;

    modal.classList.remove("hidden");
    trackRecentView(id);
    setupZoomEngine();
};

function setupZoomEngine() {
    const box = document.getElementById("zoom-img-box");
    const img = document.getElementById("modal-target-img");
    if(!box || !img) return;

    box.addEventListener("mousemove", (e) => {
        const rect = box.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        img.style.transformOrigin = `${x}% ${y}%`;
        img.style.transform = "scale(1.8)";
    });

    box.addEventListener("mouseleave", () => {
        img.style.transform = "scale(1)";
        img.style.transformOrigin = "center center";
    });
}

/* --- Search Engine Automation Interactivity Suggestions --- */

function setupEventListeners() {
    // Structural Category Actions
    document.querySelectorAll(".category-card").forEach(card => {
        card.addEventListener("click", () => {
            currentCategory = card.getAttribute("data-category");
            currentPage = 1;
            renderProductsGrid();
            document.getElementById("shop").scrollIntoView();
        });
    });

    // Filtering Controls
    const categorySelect = document.getElementById("category-select");
    if (categorySelect) {
        categorySelect.addEventListener("change", (e) => {
            currentCategory = e.target.value;
            currentPage = 1;
            renderProductsGrid();
        });
    }

    const sortSelect = document.getElementById("sort-select");
    if(sortSelect) {
        sortSelect.addEventListener("change", (e) => {
            currentSort = e.target.value;
            renderProductsGrid();
        });
    }

    const priceRange = document.getElementById("price-range");
    const priceMaxLabel = document.getElementById("price-max-label");
    if(priceRange) {
        priceRange.addEventListener("input", (e) => {
            currentPriceMax = Number(e.target.value);
            if(priceMaxLabel) priceMaxLabel.innerText = `$${currentPriceMax}`;
            renderProductsGrid();
        });
    }

    const clearFilters = document.getElementById("clear-filters");
    if(clearFilters) {
        clearFilters.addEventListener("click", () => {
            currentCategory = "all";
            currentPriceMax = 2000;
            currentSort = "default";
            currentSearch = "";
            if(categorySelect) categorySelect.value = "all";
            if(sortSelect) sortSelect.value = "default";
            if(priceRange) priceRange.value = 2000;
            if(priceMaxLabel) priceMaxLabel.innerText = "$2000";
            const searchInput = document.getElementById("search-input");
            if(searchInput) searchInput.value = "";
            currentPage = 1;
            renderProductsGrid();
        });
    }

    // Input Search Mechanics
    const searchInput = document.getElementById("search-input");
    const suggestionsBox = document.getElementById("search-suggestions");
    if(searchInput) {
        searchInput.addEventListener("input", (e) => {
            currentSearch = e.target.value.trim();
            currentPage = 1;
            renderProductsGrid();
            
            // Suggestion Box Pipeline
            if(currentSearch.length > 1) {
                const matches = productsData.filter(p => p.name.toLowerCase().includes(currentSearch.toLowerCase())).slice(0, 5);
                if(matches.length > 0) {
                    suggestionsBox.innerHTML = matches.map(m => `<div class="suggestion-item" onclick="triggerQuickView(${m.id}); document.getElementById('search-suggestions').classList.add('hidden');"><i class="fas fa-search"></i> ${m.name}</div>`).join("");
                    suggestionsBox.classList.remove("hidden");
                } else {
                    suggestionsBox.classList.add("hidden");
                }
            } else {
                suggestionsBox.classList.add("hidden");
            }
        });
    }

    // Toggle Drawers Infrastructure
    toggleDrawerBind("cart-btn", "close-cart", "cart-drawer");
    toggleDrawerBind("wishlist-btn", "close-wishlist", "wishlist-drawer");

    // Exit Modal Bindings
    const closeModal = document.getElementById("close-modal");
    if(closeModal) {
        closeModal.addEventListener("click", () => document.getElementById("product-modal").classList.add("hidden"));
    }

    // Mobile Hamburger Integration
    const burger = document.getElementById("hamburger");
    const navMenu = document.getElementById("nav-menu");
    if(burger && navMenu) {
        burger.addEventListener("click", () => navMenu.classList.toggle("active"));
    }

    // Back to top scroll metrics execution
    const btt = document.getElementById("back-to-top");
    window.addEventListener("scroll", () => {
        if(window.scrollY > 400) btt.classList.add("visible");
        else btt.classList.remove("visible");
    });
    if(btt) {
        btt.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));
    }

    // Forms intercepts submissions gracefully
    const newsForm = document.getElementById("newsletter-form");
    if(newsForm) {
        newsForm.addEventListener("submit", (e) => {
            e.preventDefault();
            showToast("Successfully registered inside ecosystem parameters!", "success");
            newsForm.reset();
        });
    }
    
    const checkoutBtn = document.getElementById("checkout-btn");
    if(checkoutBtn) {
        checkoutBtn.addEventListener("click", () => {
            if(cart.length === 0) {
                showToast("Your cart is vacant.", "info");
                return;
            }
            showToast("Checkout pipeline framework initialized!", "success");
            cart = [];
            saveCart();
            document.getElementById("cart-drawer").classList.remove("open");
        });
    }
}

function toggleDrawerBind(btnId, closeId, drawerId) {
    const btn = document.getElementById(btnId);
    const close = document.getElementById(closeId);
    const drawer = document.getElementById(drawerId);
    if(!btn || !drawer) return;

    btn.addEventListener("click", () => drawer.classList.add("open"));
    if(close) close.addEventListener("click", () => drawer.classList.remove("open"));
    const overlay = drawer.querySelector(".drawer-overlay");
    if(overlay) overlay.addEventListener("click", () => drawer.classList.remove("open"));
}

/* --- Structural Toast Generator Engine --- */

function showToast(msg, type = "success") {
    const box = document.getElementById("toast-container");
    if(!box) return;

    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? 'fa-check-circle' : 'fa-info-circle';
    toast.innerHTML = `<i class="fas ${icon}"></i> <span>${msg}</span>`;
    
    box.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = "0";
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}

/* --- Dark Mode Management --- */

function initTheme() {
    const toggle = document.getElementById("theme-toggle");
    const currentTheme = localStorage.getItem("CholaTheme") || "light";
    document.documentElement.setAttribute("data-theme", currentTheme);
    updateThemeIcon(currentTheme);

    if(toggle) {
        toggle.addEventListener("click", () => {
            let theme = document.documentElement.getAttribute("data-theme");
            let targetTheme = theme === "dark" ? "light" : "dark";
            document.documentElement.setAttribute("data-theme", targetTheme);
            localStorage.setItem("CholaTheme", targetTheme);
            updateThemeIcon(targetTheme);
        });
    }
}

function updateThemeIcon(theme) {
    const icon = document.querySelector("#theme-toggle i");
    if(!icon) return;
    if(theme === "dark") {
        icon.className = "fas fa-sun";
    } else {
        icon.className = "fas fa-moon";
    }
}

/* --- Auto Carousel Slider Engine --- */

function setupCarousel() {
    const slides = document.querySelectorAll(".carousel-slide");
    const nextBtn = document.getElementById("next-slide");
    const prevBtn = document.getElementById("prev-slide");
    if(slides.length === 0) return;

    let currentIdx = 0;
    let timer = setInterval(nextSlide, 6000);

    function showSlide(idx) {
        slides.forEach(s => s.classList.remove("active"));
        slides[idx].classList.add("active");
    }

    function nextSlide() {
        currentIdx = (currentIdx + 1) % slides.length;
        showSlide(currentIdx);
    }

    function prevSlide() {
        currentIdx = (currentIdx - 1 + slides.length) % slides.length;
        showSlide(currentIdx);
    }

    if(nextBtn) {
        nextBtn.addEventListener("click", () => {
            nextSlide();
            clearInterval(timer);
            timer = setInterval(nextSlide, 6000);
        });
    }
    if(prevBtn) {
        prevBtn.addEventListener("click", () => {
            prevSlide();
            clearInterval(timer);
            timer = setInterval(nextSlide, 6000);
        });
    }
}

/* --- Flash Sale Countdown Timer Clock Engine --- */

function setupFlashCountdown() {
    // Generate static targeted future date marker 4 days out
    let targetedTime = new Date().getTime() + (4 * 24 * 60 * 60 * 1000);

    const daysEl = document.getElementById("days");
    const hoursEl = document.getElementById("hours");
    const minsEl = document.getElementById("minutes");
    const secsEl = document.getElementById("seconds");

    function updateClock() {
        const now = new Date().getTime();
        const difference = targetedTime - now;

        if (difference <= 0) {
            clearInterval(clockInterval);
            return;
        }

        const d = Math.floor(difference / (1000 * 60 * 60 * 24));
        const h = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((difference % (1000 * 60)) / 1000);

        if(daysEl) daysEl.innerText = String(d).padStart(2, "0");
        if(hoursEl) hoursEl.innerText = String(h).padStart(2, "0");
        if(minsEl) minsEl.innerText = String(m).padStart(2, "0");
        if(secsEl) secsEl.innerText = String(s).padStart(2, "0");
    }

    updateClock();
    const clockInterval = setInterval(updateClock, 1000);
}