// Bloom Bliss - Premium Luxury Florist JavaScript

// Bouquet Database representing luxury florist photography
const bouquets = [
  {
    id: 1,
    name: "Peony Garden Symphony",
    category: "Mixed Bouquets",
    price: 6999.00,
    originalPrice: 8999.00,
    rating: 5,
    tag: "Fresh Today",
    image: "images/product_peony_symphony.png",
    description: "A gorgeous luxury bouquet blending pink peonies, hydrangeas, garden roses, and structural eucalyptus foliage."
  },
  {
    id: 2,
    name: "Royal Crimson Roses",
    category: "Red Roses",
    price: 7999.00,
    originalPrice: 9999.00,
    rating: 5,
    tag: "Best Seller",
    image: "images/product_royal_crimson.png",
    description: "Deep, velvety red heritage roses wrapped in premium textured paper, signifying luxury, elegance, and classic beauty."
  },
  {
    id: 3,
    name: "Golden Sunflower Charm",
    category: "Sunflowers",
    price: 4999.00,
    originalPrice: 6499.00,
    rating: 4,
    tag: "Fresh Today",
    image: "images/product_golden_sunflower.png",
    description: "Vibrant local farm-fresh sunflowers coupled with chamomile daisies, sprigs of solidago, and wrapped in organic linen."
  },
  {
    id: 4,
    name: "Tulip Bliss Collection",
    category: "Tulips",
    price: 5999.00,
    originalPrice: 7499.00,
    rating: 5,
    tag: "Fresh Today",
    image: "images/product_tulip_bliss.png",
    description: "Soft multi-hued double-layered Dutch tulips arranged in a blush glass vase, bringing spring brightness into any room."
  },
  {
    id: 5,
    name: "Ivory Wedding Roses",
    category: "Wedding Bouquets",
    price: 9999.00,
    originalPrice: 12999.00,
    rating: 5,
    tag: "Signature",
    image: "images/product_ivory_wedding.png",
    description: "Curated hand-tied wedding bouquet composed of ivory garden roses, pure white peonies, white waxflowers, and sage olive branches."
  },
  {
    id: 6,
    name: "Blush Lily Elegance",
    category: "Mixed Bouquets",
    price: 5499.00,
    originalPrice: 6999.00,
    rating: 5,
    tag: "Fresh Today",
    image: "images/product_blush_lily.png",
    description: "A striking white design featuring highly fragrant Casablanca lilies, snowy ranunculus, and baby's breath."
  },
  {
    id: 7,
    name: "Parisian Mixed Bouquet",
    category: "Mixed Bouquets",
    price: 8999.00,
    originalPrice: 10999.00,
    rating: 5,
    tag: "Best Seller",
    image: "images/product_parisian_mixed.png",
    description: "An elegant, premium bouquet crafted with blush pink peonies, heritage roses, silver dollar eucalyptus, and baby's breath."
  },
  {
    id: 8,
    name: "Orchid Luxe Arrangement",
    category: "Mixed Bouquets",
    price: 6499.00,
    originalPrice: 7999.00,
    rating: 4,
    tag: "Fresh Today",
    image: "images/product_orchid_luxe.png",
    description: "Delicate pastel ranunculus, cream spray roses, lavender stems, and loose orchid blossoms for a soft, calming arrangement."
  }
];

// Helper to format prices in Indian Rupees (₹)
function formatPrice(amount) {
  return "₹" + amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// App State management
let cart = JSON.parse(localStorage.getItem('bloombliss_cart')) || [];
let wishlist = new Set(JSON.parse(localStorage.getItem('bloombliss_wishlist')) || []);
let activeCategory = 'all';
let appliedCoupon = JSON.parse(localStorage.getItem('bloombliss_coupon')) || null;

// Save states helper functions
function saveCart() {
  localStorage.setItem('bloombliss_cart', JSON.stringify(cart));
}
function saveWishlist() {
  localStorage.setItem('bloombliss_wishlist', JSON.stringify(Array.from(wishlist)));
}

// DOM Handlers
document.addEventListener("DOMContentLoaded", () => {
  const bouquetsGrid = document.getElementById("bouquets-grid");
  const cartIconBtn = document.getElementById("cart-icon-btn");
  const cartDrawerOverlay = document.getElementById("cart-drawer-overlay");
  const cartDrawer = document.getElementById("cart-drawer");
  const cartCloseBtn = document.getElementById("cart-close-btn");
  const cartContinueBtn = document.getElementById("cart-continue-shopping");
  const cartBadge = document.getElementById("cart-badge");
  const drawerItemsList = document.getElementById("drawer-items-list");
  const emptyCartScreen = document.getElementById("empty-cart-screen");
  const cartSummarySection = document.getElementById("cart-summary-section");
  const drawerItemCount = document.getElementById("drawer-item-count");
  
  const wishlistIconBtn = document.getElementById("wishlist-icon-btn");
  const wishlistDrawerOverlay = document.getElementById("wishlist-drawer-overlay");
  const wishlistDrawer = document.getElementById("wishlist-drawer");
  const wishlistCloseBtn = document.getElementById("wishlist-close-btn");
  const wishlistContinueBtn = document.getElementById("wishlist-continue-shopping");
  const wishlistBadge = document.getElementById("wishlist-badge");
  const wishlistItemsList = document.getElementById("wishlist-items-list");
  const emptyWishlistScreen = document.getElementById("empty-wishlist-screen");
  const wishlistDrawerCount = document.getElementById("wishlist-drawer-count");

  const summarySubtotal = document.getElementById("summary-subtotal");
  const summaryDiscountRow = document.getElementById("summary-discount-row");
  const summaryDiscount = document.getElementById("summary-discount");
  const summaryTax = document.getElementById("summary-tax");
  const summaryTotal = document.getElementById("summary-total");

  // Sticky Header scroll styling
  const mainHeader = document.getElementById("main-header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      mainHeader.classList.add("sticky-active");
    } else {
      mainHeader.classList.remove("sticky-active");
    }
  });

  // Mobile navigation drawer toggle
  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const hamburgerIcon = document.getElementById("hamburger-icon");
  const closeIcon = document.getElementById("close-icon");

  if (mobileMenuToggle && mobileNav) {
    mobileMenuToggle.addEventListener("click", () => {
      mobileNav.classList.toggle("hidden");
      mobileNav.classList.toggle("flex");
      hamburgerIcon.classList.toggle("hidden");
      closeIcon.classList.toggle("hidden");
    });
  }

  // Smooth scroll anchors
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");
  const mobileLoginBtn = document.getElementById("mobile-login-btn");
  const loginBtn = document.getElementById("login-btn");
  const loginModalOverlay = document.getElementById("login-modal-overlay");
  const loginModalClose = document.getElementById("login-modal-close");
  const loginForm = document.getElementById("login-form");

  mobileLinks.forEach(link => {
    link.addEventListener("click", () => {
      mobileNav.classList.add("hidden");
      mobileNav.classList.remove("flex");
      hamburgerIcon.classList.remove("hidden");
      closeIcon.classList.add("hidden");
    });
  });

  function openLoginModal() {
    if (!loginModalOverlay) return;
    loginModalOverlay.classList.remove("hidden");
    setTimeout(() => loginModalOverlay.classList.add("opacity-100"), 50);
  }

  function closeLoginModal() {
    if (!loginModalOverlay) return;
    loginModalOverlay.classList.remove("opacity-100");
    setTimeout(() => loginModalOverlay.classList.add("hidden"), 300);
  }

  if (loginBtn) loginBtn.addEventListener("click", openLoginModal);
  if (mobileLoginBtn) mobileLoginBtn.addEventListener("click", openLoginModal);
  if (loginModalClose) loginModalClose.addEventListener("click", closeLoginModal);
  if (loginModalOverlay) {
    loginModalOverlay.addEventListener("click", (e) => {
      if (e.target === loginModalOverlay) closeLoginModal();
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("login-email").value;
      showToastNotification(`Welcome back, ${email.split("@")[0]}!`, "gold");
      closeLoginModal();
      loginForm.reset();
    });
  }

  // Canvas Petals Particle Animation System
  initPetalsCanvas();

  // Load and render bouquets list
  renderBouquets('all');
  updateCartUI();
  updateWishlistUI();

  // Render Product Catalog Bouquets
  function renderBouquets(filter = 'all') {
    if (!bouquetsGrid) return;
    
    bouquetsGrid.innerHTML = "";
    
    const filtered = bouquets.filter(b => {
      if (filter === 'all') return true;
      return b.category.toLowerCase().replace("'", "").includes(filter.toLowerCase());
    });

    filtered.forEach(bouquet => {
      const isWishlisted = wishlist.has(bouquet.id);
      const ratingStars = "★".repeat(bouquet.rating) + "☆".repeat(5 - bouquet.rating);
      
      const card = document.createElement("div");
      card.className = "group bg-white border border-slate-100/80 rounded-3xl p-4 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col justify-between relative overflow-hidden animate-fade-in-up";
      
      card.innerHTML = `
        <div class="relative overflow-hidden bg-bloom-blush/35 rounded-2xl aspect-square flex items-center justify-center mb-5 border border-slate-100/50">
          <img src="${bouquet.image}" alt="${bouquet.name}" class="hover-zoom-img max-h-[90%] max-w-[90%] object-contain" />
          
          <!-- Category Accent Tag -->
          <span class="absolute bottom-3 left-3 text-[9px] font-bold uppercase tracking-wider bg-white/95 text-bloom-lavender px-3 py-1 rounded-full shadow-xs">
            ${bouquet.category}
          </span>
          
          <!-- Fresh Tag -->
          ${bouquet.tag ? `
            <span class="absolute top-3 left-3 text-[9px] font-extrabold uppercase bg-bloom-lavender text-white px-3 py-1 rounded-full shadow-xs tracking-wider">
              ${bouquet.tag}
            </span>
          ` : ''}

          <!-- Wishlist heart button -->
          <button data-id="${bouquet.id}" class="btn-wishlist absolute top-3 right-3 w-8.5 h-8.5 rounded-full bg-white/95 flex items-center justify-center shadow-sm hover:scale-110 active:scale-95 transition-all text-slate-400 hover:text-bloom-gold cursor-pointer z-10">
            <svg xmlns="http://www.w3.org/2000/svg" fill="${isWishlisted ? '#d4af37' : 'none'}" viewBox="0 0 24 24" stroke-width="2" stroke="${isWishlisted ? '#d4af37' : 'currentColor'}" class="w-4.5 h-4.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
            </svg>
          </button>
        </div>
        
        <div class="flex-grow flex flex-col justify-between">
          <div>
            <h3 class="font-display font-bold text-lg text-slate-800 mb-1 group-hover:text-bloom-lavender transition-colors">
              ${bouquet.name}
            </h3>
            <p class="text-slate-400 font-light text-xs leading-relaxed mb-4 line-clamp-2">${bouquet.description}</p>
          </div>
          
          <div>
            <div class="flex items-center gap-1 mb-4 text-amber-500 text-xs">
              <span>${ratingStars}</span>
              <span class="text-[10px] text-slate-400 font-semibold ml-1">(5.0)</span>
            </div>
            
            <div class="flex items-center justify-between pt-3 border-t border-slate-100">
              <div class="flex flex-col">
                <span class="font-mono text-base font-extrabold text-slate-900">${formatPrice(bouquet.price)}</span>
                ${bouquet.originalPrice ? `<span class="font-mono text-[10px] text-slate-400 line-through">${formatPrice(bouquet.originalPrice)}</span>` : ''}
              </div>
              
              <button data-id="${bouquet.id}" class="btn-add-cart px-4 py-2.5 rounded-full bg-bloom-lavender hover:bg-bloom-lavender-dark text-white text-[10px] font-bold uppercase tracking-wider shadow-xs transition-all hover:scale-105 active:scale-95 cursor-pointer">
                Add To Cart
              </button>
            </div>
          </div>
        </div>
      `;
      bouquetsGrid.appendChild(card);
    });

    attachCatalogEvents();
  }

  // Handle category navigation tab filter clicks
  const categoryFilters = document.querySelectorAll(".category-filter-btn");
  categoryFilters.forEach(btn => {
    btn.addEventListener("click", () => {
      categoryFilters.forEach(b => {
        b.classList.remove("bg-bloom-lavender", "text-white", "shadow-md");
        b.classList.add("bg-white", "text-slate-600");
      });

      btn.classList.add("bg-bloom-lavender", "text-white", "shadow-md");
      btn.classList.remove("bg-white", "text-slate-600");

      activeCategory = btn.getAttribute("data-category");
      renderBouquets(activeCategory);
    });
  });

  const showAllBtn = document.getElementById("show-all-btn");
  if (showAllBtn) {
    showAllBtn.addEventListener("click", () => {
      categoryFilters.forEach(b => {
        b.classList.remove("bg-bloom-lavender", "text-white", "shadow-md");
        b.classList.add("bg-white", "text-slate-600");
      });
      activeCategory = 'all';
      renderBouquets('all');
    });
  }

  // Attach buttons events inside the newly compiled bouquet cards
  function attachCatalogEvents() {
    // Add to Cart
    document.querySelectorAll(".btn-add-cart").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.getAttribute("data-id"));
        addToCart(id);
      });
    });

    // Wishlist Toggle
    document.querySelectorAll(".btn-wishlist").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.getAttribute("data-id"));
        const svg = btn.querySelector("svg");
        
        if (wishlist.has(id)) {
          wishlist.delete(id);
          svg.setAttribute("fill", "none");
          svg.setAttribute("stroke", "currentColor");
          saveWishlist();
          updateWishlistUI();
          showToastNotification("Removed from wishlist");
        } else {
          wishlist.add(id);
          svg.setAttribute("fill", "#d4af37");
          svg.setAttribute("stroke", "#d4af37");
          saveWishlist();
          updateWishlistUI();
          showToastNotification("Added to wishlist", "gold");
        }
      });
    });
  }

  // --- CART PANEL LOGIC ---
  function openCart() {
    if (!cartDrawerOverlay || !cartDrawer) return;
    cartDrawerOverlay.classList.remove("hidden");
    setTimeout(() => {
      cartDrawerOverlay.classList.add("opacity-100");
      cartDrawer.classList.remove("translate-x-full");
    }, 50);
  }

  function closeCart() {
    if (!cartDrawerOverlay || !cartDrawer) return;
    cartDrawerOverlay.classList.remove("opacity-100");
    cartDrawer.classList.add("translate-x-full");
    setTimeout(() => {
      cartDrawerOverlay.classList.add("hidden");
    }, 300);
  }

  if (cartIconBtn) cartIconBtn.addEventListener("click", openCart);
  if (cartCloseBtn) cartCloseBtn.addEventListener("click", closeCart);
  if (cartContinueBtn) cartContinueBtn.addEventListener("click", closeCart);
  if (cartDrawerOverlay) {
    cartDrawerOverlay.addEventListener("click", (e) => {
      if (e.target === cartDrawerOverlay) closeCart();
    });
  }

  // Add Bouquet to Cart
  function addToCart(id, qty = 1) {
    const item = bouquets.find(b => b.id === id);
    if (!item) return;

    const existingIndex = cart.findIndex(c => c.id === id);
    if (existingIndex > -1) {
      cart[existingIndex].quantity += qty;
    } else {
      cart.push({
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
        category: item.category,
        quantity: qty
      });
    }

    saveCart();
    updateCartUI();
    openCart();
    showToastNotification(`Added "${item.name}" to cart`, "gold");
  }

  function removeFromCart(id) {
    cart = cart.filter(c => c.id !== id);
    saveCart();
    updateCartUI();
  }

  function updateQty(id, delta) {
    const item = cart.find(c => c.id === id);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
      removeFromCart(id);
    } else {
      saveCart();
      updateCartUI();
    }
  }

  // Update Shopping Cart Side Panel UI
  function updateCartUI() {
    if (!cartBadge) return;
    const totalItems = cart.reduce((sum, c) => sum + c.quantity, 0);

    if (totalItems > 0) {
      cartBadge.innerText = totalItems;
      cartBadge.classList.remove("scale-0");
      cartBadge.classList.add("scale-100");
      if (drawerItemCount) drawerItemCount.innerText = totalItems;
      if (emptyCartScreen) emptyCartScreen.classList.add("hidden");
      if (cartSummarySection) cartSummarySection.classList.remove("hidden");
    } else {
      cartBadge.classList.add("scale-0");
      cartBadge.classList.remove("scale-100");
      if (drawerItemCount) drawerItemCount.innerText = 0;
      if (emptyCartScreen) emptyCartScreen.classList.remove("hidden");
      if (cartSummarySection) cartSummarySection.classList.add("hidden");
    }

    // Clear old drawer entries
    const oldCards = drawerItemsList ? drawerItemsList.querySelectorAll(".cart-item-card") : [];
    oldCards.forEach(c => c.remove());

    if (drawerItemsList) {
      cart.forEach(item => {
        const row = document.createElement("div");
        row.className = "cart-item-card flex items-center gap-4 bg-slate-50 border border-slate-100/50 p-3 rounded-2xl";
        row.innerHTML = `
          <div class="w-16 h-16 bg-white rounded-xl flex items-center justify-center border border-slate-100/80 shrink-0">
            <img src="${item.image}" alt="${item.name}" class="max-h-[90%] max-w-[90%] object-contain" />
          </div>
          <div class="flex-grow text-left">
            <h4 class="text-xs font-bold text-slate-800 line-clamp-1">${item.name}</h4>
            <p class="text-[9px] text-bloom-lavender font-semibold uppercase tracking-wider mb-2">${item.category}</p>
            <div class="flex items-center justify-between">
              <span class="font-mono text-xs font-extrabold text-slate-900">${formatPrice(item.price)}</span>
              
              <div class="flex items-center border border-slate-200 rounded-full bg-white px-2 py-0.5 scale-90">
                <button class="qty-minus text-slate-400 hover:text-bloom-lavender px-1 font-bold cursor-pointer" data-id="${item.id}">−</button>
                <span class="qty-count font-mono text-xs font-semibold px-2 min-w-4 text-center text-slate-800">${item.quantity}</span>
                <button class="qty-plus text-slate-400 hover:text-bloom-lavender px-1 font-bold cursor-pointer" data-id="${item.id}">+</button>
              </div>
            </div>
          </div>
          <button class="remove-item text-slate-300 hover:text-rose-500 p-1 cursor-pointer" data-id="${item.id}">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.2" stroke="currentColor" class="w-4 h-4">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        `;

        row.querySelector(".qty-minus").addEventListener("click", () => updateQty(item.id, -1));
        row.querySelector(".qty-plus").addEventListener("click", () => updateQty(item.id, 1));
        row.querySelector(".remove-item").addEventListener("click", () => removeFromCart(item.id));

        drawerItemsList.appendChild(row);
      });
    }

    // Totals Math
    const subtotal = cart.reduce((sum, c) => sum + (c.price * c.quantity), 0);
    let discount = 0;

    if (appliedCoupon === "BLOOM20") {
      discount = subtotal * 0.20;
      if (summaryDiscountRow) summaryDiscountRow.classList.remove("hidden");
      if (summaryDiscount) summaryDiscount.innerText = `-${formatPrice(discount)}`;
    } else {
      if (summaryDiscountRow) summaryDiscountRow.classList.add("hidden");
    }

    const subtotalLessDiscount = Math.max(0, subtotal - discount);
    const tax = subtotalLessDiscount * 0.08;
    const total = subtotalLessDiscount + tax;

    if (summarySubtotal) summarySubtotal.innerText = formatPrice(subtotal);
    if (summaryTax) summaryTax.innerText = formatPrice(tax);
    if (summaryTotal) summaryTotal.innerText = formatPrice(total);
  }

  // Coupon Application Logic
  const couponInput = document.getElementById("coupon-code-input");
  const applyCouponBtn = document.getElementById("apply-coupon-btn");
  const couponMessage = document.getElementById("coupon-message");
  const promoCodeBadge = document.getElementById("promo-code-badge");

  if (promoCodeBadge) {
    promoCodeBadge.addEventListener("click", () => {
      navigator.clipboard.writeText("BLOOM20").then(() => {
        showToastNotification("Promo code BLOOM20 copied!", "gold");
      });
    });
  }

  if (applyCouponBtn && couponInput) {
    applyCouponBtn.addEventListener("click", () => {
      const code = couponInput.value.toUpperCase().trim();
      if (code === "BLOOM20") {
        appliedCoupon = "BLOOM20";
        localStorage.setItem('bloombliss_coupon', JSON.stringify(appliedCoupon));
        couponMessage.innerText = "Gift code BLOOM20 applied (20% OFF)!";
        couponMessage.className = "text-[10px] font-semibold text-green-600 mt-1";
        updateCartUI();
      } else if (code === "") {
        couponMessage.innerText = "Please enter a gift code.";
        couponMessage.className = "text-[10px] font-semibold text-amber-600 mt-1";
      } else {
        couponMessage.innerText = "Invalid code. Try BLOOM20.";
        couponMessage.className = "text-[10px] font-semibold text-rose-500 mt-1";
      }
    });
  }

  if (appliedCoupon === "BLOOM20" && couponInput && couponMessage) {
    couponInput.value = "BLOOM20";
    couponMessage.innerText = "BLOOM20 gift code active (20% OFF).";
    couponMessage.className = "text-[10px] font-semibold text-green-600 mt-1";
  }

  // Cart Drawer Checkout Action Simulation
  const cartCheckoutBtn = document.getElementById("cart-checkout-btn");
  const orderSuccessModal = document.getElementById("order-success-modal-overlay");
  const orderSuccessClose = document.getElementById("order-success-close");
  const receiptCloseBtn = document.getElementById("receipt-close-btn");

  if (cartCheckoutBtn) {
    cartCheckoutBtn.addEventListener("click", () => {
      const recipient = document.getElementById("checkout-recipient").value.trim();
      const date = document.getElementById("checkout-date").value;
      const timeSlot = document.getElementById("checkout-time").value;
      const note = document.getElementById("checkout-note").value.trim();

      if (!recipient) {
        showToastNotification("Please enter Recipient Name", "rose");
        document.getElementById("checkout-recipient").focus();
        return;
      }
      if (!date) {
        showToastNotification("Please select Delivery Date", "rose");
        document.getElementById("checkout-date").focus();
        return;
      }

      cartCheckoutBtn.disabled = true;
      cartCheckoutBtn.innerText = "Scheduling fresh delivery...";

      setTimeout(() => {
        // Generate random Order ID
        const orderId = "#BB-" + Math.floor(10000 + Math.random() * 90000);
        
        // Calculate Total (with +250 slot fee if morning/evening)
        const subtotal = cart.reduce((sum, c) => sum + (c.price * c.quantity), 0);
        const discount = appliedCoupon === "BLOOM20" ? subtotal * 0.20 : 0;
        const subtotalLessDiscount = Math.max(0, subtotal - discount);
        const tax = subtotalLessDiscount * 0.08;
        let timeSlotFee = (timeSlot === "morning" || timeSlot === "evening") ? 250 : 0;
        const total = subtotalLessDiscount + tax + timeSlotFee;

        // Set receipt values
        document.getElementById("receipt-order-id").innerText = orderId;
        document.getElementById("receipt-recipient").innerText = recipient;
        
        // Format date beautifully (e.g. 5 July 2026)
        const dateObj = new Date(date);
        const formattedDate = dateObj.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
        document.getElementById("receipt-date").innerText = formattedDate + ` (${timeSlot.toUpperCase()})`;
        
        document.getElementById("receipt-total").innerText = formatPrice(total);
        document.getElementById("receipt-message").innerText = note ? `"${note}"` : "No message provided.";

        // Close cart and open success modal
        closeCart();
        
        if (orderSuccessModal) {
          orderSuccessModal.classList.remove("hidden");
          setTimeout(() => orderSuccessModal.classList.add("opacity-100"), 50);
        }

        // Reset cart states
        cart = [];
        appliedCoupon = null;
        localStorage.removeItem('bloombliss_coupon');
        if (couponInput) couponInput.value = "";
        if (couponMessage) couponMessage.innerText = "";
        
        // Reset form inputs
        document.getElementById("checkout-recipient").value = "";
        document.getElementById("checkout-date").value = "";
        document.getElementById("checkout-time").value = "standard";
        document.getElementById("checkout-note").value = "";

        saveCart();
        updateCartUI();
        
        cartCheckoutBtn.disabled = false;
        cartCheckoutBtn.innerText = "Complete Checkout";
      }, 1500);
    });
  }

  function closeSuccessModal() {
    if (!orderSuccessModal) return;
    orderSuccessModal.classList.remove("opacity-100");
    setTimeout(() => orderSuccessModal.classList.add("hidden"), 300);
  }

  if (orderSuccessClose) orderSuccessClose.addEventListener("click", closeSuccessModal);
  if (receiptCloseBtn) receiptCloseBtn.addEventListener("click", closeSuccessModal);
  if (orderSuccessModal) {
    orderSuccessModal.addEventListener("click", (e) => {
      if (e.target === orderSuccessModal) closeSuccessModal();
    });
  }

  // --- WISHLIST PANEL LOGIC ---
  function openWishlist() {
    if (!wishlistDrawerOverlay || !wishlistDrawer) return;
    wishlistDrawerOverlay.classList.remove("hidden");
    setTimeout(() => {
      wishlistDrawerOverlay.classList.add("opacity-100");
      wishlistDrawer.classList.remove("translate-x-full");
    }, 50);
    renderWishlistDrawer();
  }

  function closeWishlist() {
    if (!wishlistDrawerOverlay || !wishlistDrawer) return;
    wishlistDrawerOverlay.classList.remove("opacity-100");
    wishlistDrawer.classList.add("translate-x-full");
    setTimeout(() => {
      wishlistDrawerOverlay.classList.add("hidden");
    }, 300);
  }

  if (wishlistIconBtn) wishlistIconBtn.addEventListener("click", openWishlist);
  if (wishlistCloseBtn) wishlistCloseBtn.addEventListener("click", closeWishlist);
  if (wishlistContinueBtn) wishlistContinueBtn.addEventListener("click", closeWishlist);
  if (wishlistDrawerOverlay) {
    wishlistDrawerOverlay.addEventListener("click", (e) => {
      if (e.target === wishlistDrawerOverlay) closeWishlist();
    });
  }

  function updateWishlistUI() {
    if (!wishlistBadge) return;
    const count = wishlist.size;
    
    if (count > 0) {
      wishlistBadge.innerText = count;
      wishlistBadge.classList.remove("scale-0");
      wishlistBadge.classList.add("scale-100");
    } else {
      wishlistBadge.classList.add("scale-0");
      wishlistBadge.classList.remove("scale-100");
    }
  }

  // Render items inside Wishlist Drawer
  function renderWishlistDrawer() {
    if (!wishlistItemsList) return;
    
    // Clear old list items
    const oldItems = wishlistItemsList.querySelectorAll(".wishlist-item-card");
    oldItems.forEach(i => i.remove());

    const count = wishlist.size;
    if (wishlistDrawerCount) wishlistDrawerCount.innerText = count;

    if (count > 0) {
      if (emptyWishlistScreen) emptyWishlistScreen.classList.add("hidden");
      
      wishlist.forEach(id => {
        const item = bouquets.find(b => b.id === id);
        if (!item) return;

        const row = document.createElement("div");
        row.className = "wishlist-item-card flex items-center gap-4 bg-slate-50 border border-slate-100/50 p-3 rounded-2xl";
        row.innerHTML = `
          <div class="w-16 h-16 bg-white rounded-xl flex items-center justify-center border border-slate-100/80 shrink-0">
            <img src="${item.image}" alt="${item.name}" class="max-h-[90%] max-w-[90%] object-contain" />
          </div>
          <div class="flex-grow text-left">
            <h4 class="text-xs font-bold text-slate-800 line-clamp-1">${item.name}</h4>
            <p class="text-[9px] text-bloom-lavender font-semibold uppercase tracking-wider mb-2">${item.category}</p>
            <div class="flex items-center justify-between">
              <span class="font-mono text-xs font-extrabold text-slate-900">$${item.price.toFixed(2)}</span>
              <button class="btn-wishlist-add px-3.5 py-1.5 rounded-full bg-bloom-lavender hover:bg-bloom-lavender-dark text-white text-[9px] font-bold uppercase tracking-wider cursor-pointer">
                Buy / Add
              </button>
            </div>
          </div>
          <button class="wishlist-remove text-slate-300 hover:text-rose-500 p-1 cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.2" stroke="currentColor" class="w-4 h-4">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        `;

        row.querySelector(".btn-wishlist-add").addEventListener("click", () => {
          addToCart(item.id);
          wishlist.delete(item.id);
          saveWishlist();
          updateWishlistUI();
          renderWishlistDrawer();
          renderBouquets(activeCategory);
        });

        row.querySelector(".wishlist-remove").addEventListener("click", () => {
          wishlist.delete(item.id);
          saveWishlist();
          updateWishlistUI();
          renderWishlistDrawer();
          renderBouquets(activeCategory);
        });

        wishlistItemsList.appendChild(row);
      });
    } else {
      if (emptyWishlistScreen) emptyWishlistScreen.classList.remove("hidden");
    }
  }

  // --- REVIEW MODAL FORM HANDLERS ---
  const writeReviewBtn = document.getElementById("write-review-btn");
  const reviewModalOverlay = document.getElementById("review-modal-overlay");
  const reviewModalClose = document.getElementById("review-modal-close");
  const reviewForm = document.getElementById("review-form");
  const ratingSelector = document.getElementById("rating-selector");
  const reviewsListGrid = document.getElementById("reviews-list-grid");
  let chosenRating = 5;

  if (writeReviewBtn && reviewModalOverlay) {
    writeReviewBtn.addEventListener("click", () => {
      reviewModalOverlay.classList.remove("hidden");
      setTimeout(() => {
        reviewModalOverlay.classList.add("opacity-100");
      }, 50);
    });

    reviewModalClose.addEventListener("click", () => {
      reviewModalOverlay.classList.remove("opacity-100");
      setTimeout(() => {
        reviewModalOverlay.classList.add("hidden");
      }, 300);
    });

    reviewModalOverlay.addEventListener("click", (e) => {
      if (e.target === reviewModalOverlay) {
        reviewModalOverlay.classList.remove("opacity-100");
        setTimeout(() => {
          reviewModalOverlay.classList.add("hidden");
        }, 300);
      }
    });

    if (ratingSelector) {
      const stars = ratingSelector.querySelectorAll(".star");
      stars.forEach(star => {
        star.addEventListener("click", () => {
          chosenRating = parseInt(star.getAttribute("data-score"));
          stars.forEach((s, idx) => {
            if (idx < chosenRating) {
              s.className = "star hover:scale-115 transition-transform text-bloom-gold font-bold";
            } else {
              s.className = "star hover:scale-115 transition-transform text-slate-200";
            }
          });
        });
      });
    }

    if (reviewForm) {
      reviewForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("review-name").value;
        const note = document.getElementById("review-comment").value;

        if (name && note) {
          const initials = name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
          const starsSymbol = "★".repeat(chosenRating) + "☆".repeat(5 - chosenRating);

          const card = document.createElement("div");
          card.className = "glass-panel p-8 rounded-3xl border border-slate-100/50 shadow-xs flex flex-col justify-between hover:shadow-lg transition-all duration-300 animate-fade-in-up";
          card.innerHTML = `
            <div>
              <div class="text-bloom-gold text-sm mb-5">${starsSymbol}</div>
              <p class="text-slate-500 font-light text-sm italic leading-relaxed mb-6">
                "${note}"
              </p>
            </div>
            <div class="flex items-center gap-4.5 pt-4 border-t border-slate-100">
              <div class="w-10 h-10 rounded-full bg-bloom-lavender flex items-center justify-center font-display font-bold text-white text-[11px] shrink-0">
                ${initials}
              </div>
              <div class="text-left">
                <h4 class="text-slate-900 text-xs font-bold">${name}</h4>
                <p class="text-slate-400 text-[10px] font-semibold">Satisfied Customer</p>
              </div>
            </div>
          `;

          if (reviewsListGrid) {
            reviewsListGrid.insertBefore(card, reviewsListGrid.firstChild);
          }

          showToastNotification("Review submitted successfully! Thank you.", "gold");
          reviewModalOverlay.classList.remove("opacity-100");
          setTimeout(() => reviewModalOverlay.classList.add("hidden"), 300);

          reviewForm.reset();
          chosenRating = 5;
          stars.forEach(s => s.className = "star hover:scale-115 transition-transform text-bloom-gold font-bold");
        }
      });
    }
  }

  // Newsletter submission feedback
  const newsletterForm = document.getElementById("newsletter-form");
  const newsletterSuccess = document.getElementById("newsletter-success");

  if (newsletterForm && newsletterSuccess) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("newsletter-email").value;
      if (email) {
        newsletterSuccess.innerText = "Successfully subscribed! Welcome to the Bloom Bliss family.";
        newsletterSuccess.classList.remove("hidden");
        newsletterForm.reset();
        setTimeout(() => {
          newsletterSuccess.classList.add("hidden");
        }, 5000);
      }
    });
  }

  // Toast notifications helper
  function showToastNotification(msg, theme = "gold") {
    const existing = document.querySelectorAll(".bloom-toast");
    existing.forEach(t => t.remove());

    const toast = document.createElement("div");
    toast.className = "bloom-toast fixed bottom-6 right-6 z-55 flex items-center gap-3 px-5 py-3 rounded-full shadow-lg text-xs font-bold uppercase tracking-wider text-white bg-slate-900 border border-slate-800 transition-all duration-300 animate-bounce";
    
    if (theme === "gold") {
      toast.className = "bloom-toast fixed bottom-6 right-6 z-55 flex items-center gap-3 px-5 py-3 rounded-full shadow-lg text-xs font-bold uppercase tracking-wider text-white bg-bloom-lavender border border-bloom-lavender-dark transition-all duration-300 animate-bounce";
    } else if (theme === "rose") {
      toast.className = "bloom-toast fixed bottom-6 right-6 z-55 flex items-center gap-3 px-5 py-3 rounded-full shadow-lg text-xs font-bold uppercase tracking-wider text-white bg-rose-600 border border-rose-700 transition-all duration-300 animate-bounce";
    }

    toast.innerText = msg;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.classList.add("opacity-0", "translate-y-2");
      setTimeout(() => toast.remove(), 300);
    }, 2200);
  }

  // Canvas background animation particle system
  function initPetalsCanvas() {
    const canvas = document.getElementById("petals-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let animationId = null;
    let petals = [];
    const maxPetals = 22;

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    class Petal {
      constructor() {
        this.reset();
        this.y = Math.random() * canvas.height; // scatter at start
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = -20;
        this.size = Math.random() * 8 + 6;
        this.speedY = Math.random() * 0.8 + 0.4;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.angle = Math.random() * 360;
        this.spinSpeed = Math.random() * 0.4 + 0.1;
        this.opacity = Math.random() * 0.5 + 0.35;
        this.swayRange = Math.random() * 0.02 + 0.01;
        this.swayOffset = Math.random() * 100;
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX + Math.sin((this.y + this.swayOffset) * this.swayRange) * 0.5;
        this.angle += this.spinSpeed;

        if (this.y > canvas.height + 20 || this.x < -20 || this.x > canvas.width + 20) {
          this.reset();
        }
      }

      draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle * Math.PI / 180);
        ctx.globalAlpha = this.opacity;

        // Draw curved rose petal
        ctx.beginPath();
        ctx.ellipse(0, 0, this.size, this.size * 0.65, 0, 0, 2 * Math.PI);
        ctx.fillStyle = "#fecdd3"; // soft blush rose pink
        ctx.fill();
        ctx.closePath();

        // Draw soft inner highlights
        ctx.beginPath();
        ctx.ellipse(0, 0, this.size * 0.8, this.size * 0.4, 0, 0, 2 * Math.PI);
        ctx.fillStyle = "#ffe4e6";
        ctx.fill();
        ctx.closePath();

        ctx.restore();
      }
    }

    // Populate particles
    for (let i = 0; i < maxPetals; i++) {
      petals.push(new Petal());
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      petals.forEach(p => {
        p.update();
        p.draw();
      });
      animationId = requestAnimationFrame(animate);
    }
    animate();
  }

});
