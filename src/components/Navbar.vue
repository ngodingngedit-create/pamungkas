<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { store } from '../store.js'

const isScrolled = ref(false)
const isMenuOpen = ref(false)
const activeSection = ref('home')

const navItems = [
  { name: 'Home', href: '#home', id: 'home', icon: 'M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' },
  { name: 'Merchandise', href: '#merchandise', id: 'merchandise', icon: 'M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4ZM3 6h18M16 10a4 4 0 0 1-8 0' },
  { name: 'Schedule', href: '#schedule', id: 'schedule', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z' },
  { name: 'Discography', href: '#discography', id: 'discography', icon: 'M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0 M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0' }
]

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
  
  // Active section detection
  const sections = navItems.map(item => document.getElementById(item.id))
  const scrollPosition = window.scrollY + window.innerHeight / 3
  
  sections.forEach(section => {
    if (section) {
      const top = section.offsetTop
      const height = section.offsetHeight
      if (scrollPosition >= top && scrollPosition < top + height) {
        activeSection.value = section.id
      }
    }
  })
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
  store.setCartOpen(false)
}

const toggleCart = () => {
  store.toggleCart()
  isMenuOpen.value = false
}

const closeSidebars = () => {
  isMenuOpen.value = false
  store.setCartOpen(false)
}

const formatPrice = (price) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(price)
}
</script>

<template>
  <div class="navigation-wrapper">
    <!-- Top Fixed Header -->
    <nav class="navbar" :class="{ 'navbar--scrolled': isScrolled }">
      <!-- Menu Button (Left Corner) -->
      <button class="nav-btn-corner left" @click="toggleMenu" aria-label="Menu">
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2.5" fill="none">
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      </button>

      <div class="nav-pill-center">
        <div class="pill-glow"></div>
        <div class="pill-content">
          <!-- Desktop Links (Left) -->
          <ul class="nav-links-desktop">
            <li v-for="item in navItems.slice(0, 2)" :key="item.name">
              <a :href="item.href" class="nav-item-link" :class="{ 'active': activeSection === item.id }">{{ item.name }}</a>
            </li>
          </ul>

          <!-- Logo -->
          <div class="nav-logo">
            <a href="#home">PAMUNGKAS</a>
          </div>

          <!-- Desktop Links (Right) -->
          <ul class="nav-links-desktop">
            <li v-for="item in navItems.slice(2)" :key="item.name">
              <a :href="item.href" class="nav-item-link" :class="{ 'active': activeSection === item.id }">{{ item.name }}</a>
            </li>
          </ul>
        </div>
      </div>

      <!-- Cart Button (Right Corner) -->
      <button class="nav-btn-corner right" @click="toggleCart" aria-label="Cart">
        <div class="cart-wrapper">
          <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2.5" fill="none">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
          <span v-if="store.totalItems > 0" class="badge">{{ store.totalItems }}</span>
        </div>
      </button>

    </nav>

    <!-- Sidebar Backdrop -->
    <div 
      class="sidebar-backdrop" 
      v-if="isMenuOpen || store.isCartOpen" 
      @click="closeSidebars"
    ></div>

    <!-- Sidebars -->
    <aside class="sidebar sidebar-left" :class="{ 'open': isMenuOpen }">
      <div class="sidebar-header">
        <h3>Menu</h3>
        <button @click="closeSidebars" class="close-icon">
          <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2.5" fill="none">
            <path d="M18 6L6 18M6 6l12 12"></path>
          </svg>
        </button>
      </div>
      <ul class="sidebar-list">
        <li v-for="item in navItems" :key="item.name">
          <a :href="item.href" @click="closeSidebars">{{ item.name }}</a>
        </li>
      </ul>
    </aside>

    <aside class="sidebar sidebar-right" :class="{ 'open': store.isCartOpen }">
      <div class="sidebar-header">
        <h3>Your Cart</h3>
        <button @click="closeSidebars" class="close-icon">
          <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2.5" fill="none">
            <path d="M18 6L6 18M6 6l12 12"></path>
          </svg>
        </button>
      </div>
      <div class="sidebar-content">
        <div v-if="store.cartItems.length > 0" class="cart-items-list">
          <div v-for="item in store.cartItems" :key="item.id" class="cart-product">
            <div class="prod-img">
              <img :src="item.image" :alt="item.subtitle">
            </div>
            <div class="prod-desc">
              <h4>{{ item.subtitle }}</h4>
              <div class="prod-meta">
                <span class="prod-price">{{ formatPrice(item.price) }}</span>
                <div class="cart-qty-selector">
                  <button class="cart-qty-btn" @click="store.updateQuantity(item.id, item.quantity - 1)">−</button>
                  <span class="cart-qty-val">{{ item.quantity }}</span>
                  <button class="cart-qty-btn" @click="store.updateQuantity(item.id, item.quantity + 1)">+</button>
                </div>
              </div>
            </div>
            <button @click="store.removeFromCart(item.id)" class="remove-btn" aria-label="Remove item">
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none">
                <path d="M18 6L6 18M6 6l12 12"></path>
              </svg>
            </button>
          </div>
        </div>
        <div v-else class="empty-cart-message">
          <p>Your cart is empty.</p>
          <button @click="closeSidebars" class="continue-shopping">Browse Merch</button>
        </div>
      </div>
      <div v-if="store.cartItems.length > 0" class="sidebar-footer">
        <div class="cart-total">
          <span>Subtotal</span>
          <span>{{ formatPrice(store.subtotal) }}</span>
        </div>
        <button class="pay-btn">Proceed to Checkout</button>
      </div>
    </aside>

    <!-- Mobile Bottom Tab Bar - MOVED OUTSIDE NAV -->
    <div class="mobile-bottom-nav">
      <div class="bottom-nav-container">
        <a v-for="item in navItems" :key="item.id" 
           :href="item.href" 
           class="bottom-nav-tab" 
           :class="{ 'tab-active': activeSection === item.id }">
          <div class="tab-pill">
            <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2" fill="none">
              <path v-if="item.id === 'merchandise'" d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
              <line v-if="item.id === 'merchandise'" x1="3" y1="6" x2="21" y2="6"></line>
              <path v-if="item.id === 'merchandise'" d="M16 10a4 4 0 0 1-8 0"></path>
              <path v-else :d="item.icon"></path>
            </svg>
            <span class="tab-label">{{ item.name }}</span>
          </div>
        </a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.navigation-wrapper {
  position: relative;
}

.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 25px 40px;
  transition: all 0.4s ease;
  background: transparent;
}

.navbar--scrolled {
  padding: 15px 40px;
  background: rgba(0,0,0,0.4);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
}

.nav-btn-corner {
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(15px);
  -webkit-backdrop-filter: blur(15px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  width: 48px;
  height: 48px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  cursor: pointer;
  transition: all 0.3s ease;
  z-index: 10;
}

.nav-btn-corner:hover {
  background: #fff;
  color: #000;
  transform: scale(1.05);
}

.nav-pill-center {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  z-index: 5;
}

.pill-glow {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 110%;
  height: 110%;
  background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
  pointer-events: none;
}

.pill-content {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 100px;
  padding: 6px 20px;
  display: flex;
  align-items: center;
  gap: 25px;
  box-shadow: 0 15px 35px rgba(0,0,0,0.2);
}

.nav-links-desktop {
  display: flex;
  gap: 15px;
  list-style: none;
  padding: 0;
  margin: 0;
}

.nav-item-link {
  color: #444;
  font-weight: 700;
  font-size: 0.7rem;
  padding: 8px 12px;
  border-radius: 50px;
  transition: all 0.3s ease;
  white-space: nowrap;
}

.nav-item-link:hover {
  background: rgba(0,0,0,0.05);
  color: #000;
}

.nav-item-link.active {
  background: #000;
  color: #fff;
}

.nav-logo {
  font-family: var(--font-display);
  font-weight: 900;
  font-style: italic;
  font-size: 1.4rem;
  color: #000;
  margin: 0 20px;
}

.cart-wrapper {
  position: relative;
}

.badge {
  position: absolute;
  top: -8px;
  right: -8px;
  background: #ff3b30;
  color: #fff;
  font-size: 0.65rem;
  font-weight: 900;
  padding: 2px 6px;
  border-radius: 10px;
  border: 2px solid #000;
}

/* Mobile Bottom Nav */
.mobile-bottom-nav {
  display: none;
  position: fixed;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  width: calc(100% - 24px); /* Increased width to prevent clipping */
  max-width: 420px;
  background: #0f1115;
  backdrop-filter: blur(25px);
  -webkit-backdrop-filter: blur(25px);
  border-radius: 30px;
  padding: 8px 12px;
  z-index: 2000;
  box-shadow: 0 15px 40px rgba(0,0,0,0.4);
  border: 1px solid rgba(255,255,255,0.15);
  overflow: hidden; /* Prevent pill "offside" overflow */
}

.bottom-nav-container {
  display: flex;
  justify-content: space-evenly; /* Better spacing for all tabs */
  align-items: center;
  width: 100%;
}

.bottom-nav-tab {
  display: flex;
  justify-content: center;
  align-items: center;
  color: #a0a0a0;
  text-decoration: none;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.tab-pill {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px;
  border-radius: 50px;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  background: transparent;
}

.tab-label {
  display: none;
  font-size: 0.78rem; /* Scaled down for mobile fit */
  font-weight: 700;
  letter-spacing: -0.01em;
}

.tab-active {
  flex: 1.5;
}

.tab-active .tab-pill {
  background: #e2e8f0;
  color: #000;
  padding: 12px 20px; /* Balanced padding */
  width: 100%;
}

.tab-active .tab-label {
  display: block;
}

/* Sidebar Styling */
.sidebar-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.6);
  backdrop-filter: blur(10px);
  z-index: 1001;
}

.sidebar {
  position: fixed;
  top: 0;
  bottom: 0;
  width: min(400px, 100%);
  background: rgba(10, 10, 10, 0.85); /* Premium Dark Glass */
  backdrop-filter: blur(40px);
  -webkit-backdrop-filter: blur(40px);
  z-index: 3000;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 0 80px rgba(0,0,0,0.5);
  display: flex;
  flex-direction: column;
  border-left: 1px solid rgba(255,255,255,0.08);
}

.sidebar-left {
  left: 0;
  transform: translateX(-100%);
  border-left: none;
  border-right: 1px solid rgba(255,255,255,0.08);
}

.sidebar-right {
  right: 0;
  transform: translateX(100%);
}

.sidebar.open {
  transform: translateX(0);
}

.sidebar-header {
  padding: 35px 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid rgba(255,255,255,0.1);
}

.sidebar-header h3 {
  font-family: var(--font-display);
  font-weight: 900;
  font-size: 1.5rem;
  letter-spacing: -0.02em;
  color: #fff;
}

.close-icon {
  background: rgba(255,255,255,0.1);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  transition: all 0.3s ease;
}

.close-icon:hover {
  background: #fff;
  color: #000;
  transform: rotate(90deg);
}

.sidebar-list {
  list-style: none;
  padding: 40px 30px;
}

.sidebar-list li {
  margin-bottom: 20px;
}

.sidebar-list a {
  font-size: 1.5rem;
  font-weight: 900;
  color: #fff;
  text-transform: uppercase;
  letter-spacing: -0.05em;
  transition: all 0.3s ease;
  line-height: 1;
}

.sidebar-list a:hover {
  padding-left: 15px;
  opacity: 0.7;
}

.sidebar-content {
  flex: 1;
  overflow-y: auto;
  padding: 30px;
}

.cart-product {
  display: flex;
  align-items: center;
  gap: 20px;
  background: rgba(255,255,255,0.03);
  padding: 15px;
  border-radius: 18px;
  margin-bottom: 15px;
  border: 1px solid rgba(255,255,255,0.05);
  position: relative;
}

.prod-img {
  width: 70px;
  height: 70px;
  border-radius: 12px;
  overflow: hidden;
  background: #1a1a1a;
}

.prod-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.prod-desc h4 {
  color: #fff;
  font-size: 1rem;
  margin-bottom: 5px;
}

.prod-meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.prod-price {
  color: #fff;
  font-weight: 700;
  font-size: 0.9rem;
}

.cart-qty-selector {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 8px;
  background: rgba(255, 255, 255, 0.05);
  padding: 4px;
  border-radius: 10px;
  width: fit-content;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.cart-qty-btn {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 1rem;
  border-radius: 6px;
  transition: all 0.2s;
  background: rgba(255, 255, 255, 0.05);
}

.cart-qty-btn:hover {
  background: #fff;
  color: #000;
}

.cart-qty-val {
  font-size: 0.85rem;
  font-weight: 700;
  color: #fff;
  min-width: 20px;
  text-align: center;
}

.remove-btn {
  position: absolute;
  top: 15px;
  right: 15px;
  color: rgba(255,255,255,0.3);
  transition: color 0.3s;
}

.remove-btn:hover {
  color: #ff3b30;
}

.empty-cart-message {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: rgba(255,255,255,0.5);
}

.continue-shopping {
  margin-top: 20px;
  background: #fff;
  color: #000;
  padding: 12px 25px;
  border-radius: 50px;
  font-weight: 700;
  transition: transform 0.3s;
}

.continue-shopping:hover {
  transform: scale(1.05);
}

.sidebar-footer {
  padding: 30px;
  background: rgba(255,255,255,0.02);
  border-top: 1px solid rgba(255,255,255,0.1);
}

.cart-total {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
  color: #fff;
  font-size: 1.2rem;
  font-weight: 900;
}

.pay-btn {
  width: 100%;
  background: #fff;
  color: #000;
  padding: 14px;
  border-radius: 12px;
  font-size: 0.95rem;
  font-weight: 950;
  cursor: pointer;
  transition: all 0.3s;
}

.pay-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 30px rgba(0,0,0,0.3);
}

@media (max-width: 768px) {
  .navbar, .navbar--scrolled {
    padding: 25px 20px;
    background: rgba(0,0,0,0.8); 
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
  }
  
  .nav-btn-corner {
    width: 38px;
    height: 38px;
    padding: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
  }
  
  .nav-links-desktop {
    display: none;
  }
  
  .nav-pill-center {
    display: flex; 
  }
  
  .pill-content {
    background: #fff; 
    padding: 4px 12px;
    gap: 0;
  }
  
  .nav-logo {
    margin: 0;
    font-size: 1.15rem;
  }

  .tab-pill {
    padding: 8px 12px;
    gap: 8px;
  }

  .tab-active .tab-pill {
    padding: 10px 14px; /* Tighter padding for mobile */
    background: #e2e8f0;
    color: #000;
  }
  
  .mobile-bottom-nav {
    display: block;
  }
  
  .sidebar {
    width: 100%;
  }
}
</style>
