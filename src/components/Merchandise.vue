<script setup>
import { ref } from 'vue'
import { store } from '../store.js'

const merchandiseMCL = [
  { id: 101, name: 'MCL Signature Hoodie', subtitle: 'Heavyweight Cotton - Black', price: 'Rp 450.000', priceVal: 450000, category: 'CLOTHING', image: '/merch/mcl/hoodie.jpeg', tag: 'COLLECTION' },
  { id: 102, name: 'MCL Logo T-Shirt', subtitle: 'Premium Jersey - White', price: 'Rp 250.000', priceVal: 250000, category: 'CLOTHING', image: '/merch/mcl/t shirt.jpeg', tag: 'BEST SELLER' },
  { id: 103, name: 'MCL Limited Vinyl', subtitle: 'Exclusive 12" Press', price: 'Rp 850.000', priceVal: 850000, category: 'VINYL', image: '/merch/mcl/vynil.jpeg', tag: 'COLLECTOR' },
  { id: 104, name: 'MCL Goodybag', subtitle: 'Eco-Canvas Bag', price: 'Rp 150.000', priceVal: 150000, category: 'ACCESSORIES', image: '/merch/mcl/goodybag.jpeg' },
  { id: 105, name: 'MCL Cupping Set', subtitle: 'Ceramic Collection', price: 'Rp 120.000', priceVal: 120000, category: 'ACCESSORIES', image: '/merch/mcl/cupping.jpeg' },
  { id: 106, name: 'MCL Long Sleeve', subtitle: 'Streetwear Edition', price: 'Rp 350.000', priceVal: 350000, category: 'CLOTHING', image: '/merch/mcl/longsleve.jpeg' },
  { id: 107, name: 'MCL Playing Card', subtitle: 'Night Edition Deck', price: 'Rp 85.000', priceVal: 85000, category: 'ACCESSORIES', image: '/merch/mcl/playing carfd.jpeg' }
]

const merchandisePrince = [
  { id: 201, name: 'Prince Husein Hoodie', subtitle: 'Cozy Oversize - Grey', price: 'Rp 450.000', priceVal: 450000, category: 'CLOTHING', image: '/merch/prince_husein/hoodie.jpeg', tag: 'COLLAB' },
  { id: 202, name: 'Prince Husein Tee', subtitle: 'Graphic Print - Black', price: 'Rp 250.000', priceVal: 250000, category: 'CLOTHING', image: '/merch/prince_husein/t shirt.jpeg', tag: 'ARTIST' },
  { id: 203, name: 'Prince Husein Vinyl', subtitle: 'Solar Edition LP', price: 'Rp 850.000', priceVal: 850000, category: 'VINYL', image: '/merch/prince_husein/vynil.jpeg' },
  { id: 204, name: 'Prince Husein Bag', subtitle: 'Tour Edition Tote', price: 'Rp 150.000', priceVal: 150000, category: 'ACCESSORIES', image: '/merch/prince_husein/goodybag.jpeg' },
  { id: 205, name: 'Prince Husein Cup', subtitle: 'Studio Collection Cup', price: 'Rp 120.000', priceVal: 120000, category: 'ACCESSORIES', image: '/merch/prince_husein/cupping.jpeg' }
]

const selectedMerch = ref(null)
const quantity = ref(0)
const selectedCategory = ref('ALL')
const categories = ['ALL', 'CLOTHING', 'ACCESSORIES', 'VINYL']

const openDetail = (item) => {
  selectedMerch.value = item
  quantity.value = 0
  document.body.style.overflow = 'hidden'
}

const closeModal = () => {
  selectedMerch.value = null
  document.body.style.overflow = 'auto'
}

const adjustQty = (val) => {
  quantity.value = Math.max(0, quantity.value + val)
}

const addToCartFromModal = () => {
  if (quantity.value > 0) {
    store.addToCart({
      id: selectedMerch.value.id,
      subtitle: selectedMerch.value.name,
      price: selectedMerch.value.priceVal,
      image: selectedMerch.value.image
    }, quantity.value)
    closeModal()
  }
}

const directAddToCart = (item) => {
  store.addToCart({
    id: item.id,
    subtitle: item.name,
    price: item.priceVal,
    image: item.image
  }, 1)
}

const filteredList = (list, cat) => {
  if (cat === 'ALL') return list
  return list.filter(m => m.category === cat)
}

const filteredMerch = (cat) => {
  if (cat === 'ALL') return merchandise
  return merchandise.filter(m => m.category === cat)
}
</script>

<template>
  <section id="merchandise" class="merchandise">
    <div class="container">
      <div class="merch-header-align">
        <h2>MERCHANDISE</h2>
        <div class="category-tabs">
          <button 
            v-for="cat in categories" 
            :key="cat"
            @click="selectedCategory = cat"
            :class="['tab-btn', { active: selectedCategory === cat }]"
          >
            {{ cat }}
          </button>
        </div>
      </div>

      </div> <!-- End header container -->

      <div class="merch-collections">
        <!-- MCL Section -->
        <div class="collection-block">
          <div class="container-full-width">
            <h3 class="collection-title">MCL MERCHANDISE</h3>
          </div>
          <div class="horizontal-scroll-mask">
            <div class="merch-scroll-wrapper">
              <div v-for="item in filteredList(merchandiseMCL, selectedCategory)" 
                   :key="item.id" 
                   class="merch-card landscape"
                   @click="openDetail(item)">
                <div class="merch-image-wrapper">
                  <img :src="item.image" :alt="item.name" class="merch-img">
                </div>
                <div class="merch-info">
                  <div class="info-top">
                    <h3>{{ item.name }}</h3>
                    <p class="merch-subtitle">{{ item.subtitle }}</p>
                  </div>
                  <div class="info-bottom">
                    <p class="merch-price">{{ item.price }}</p>
                    <button class="card-cart-btn-icon" @click.stop="directAddToCart(item)">
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5">
                        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <path d="M16 10a4 4 0 0 1-8 0"></path>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Prince Husein Section -->
        <div class="collection-block">
          <div class="container-full-width">
            <h3 class="collection-title">PRINCE HUSEIN MERCHANDISE</h3>
          </div>
          <div class="horizontal-scroll-mask">
            <div class="merch-scroll-wrapper">
              <div v-for="item in filteredList(merchandisePrince, selectedCategory)" 
                   :key="item.id" 
                   class="merch-card landscape"
                   @click="openDetail(item)">
                <div class="merch-image-wrapper">
                  <img :src="item.image" :alt="item.name" class="merch-img">
                </div>
                <div class="merch-info">
                  <div class="info-top">
                    <h3>{{ item.name }}</h3>
                    <p class="merch-subtitle">{{ item.subtitle }}</p>
                  </div>
                  <div class="info-bottom">
                    <p class="merch-price">{{ item.price }}</p>
                    <button class="card-cart-btn-icon" @click.stop="directAddToCart(item)">
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5">
                        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <path d="M16 10a4 4 0 0 1-8 0"></path>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    <!-- Merch Detail Modal -->
    <Transition name="modal-scale">
      <div v-if="selectedMerch" class="modal-root" @click.self="closeModal">
        <button class="modal-dismiss" @click="closeModal">
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>

        <div class="modal-immersive-shell">
          <div class="atmospheric-bg" :style="{ backgroundImage: `url(${selectedMerch.image})` }"></div>
          
          <div class="modal-content-flex">
            <div class="merch-side-visual">
              <div class="visual-container">
                <img :src="selectedMerch.image" :alt="selectedMerch.name" class="main-merch-img">
              </div>
            </div>
            
            <div class="merch-side-details">
              <span class="detail-cat-badge">{{ selectedMerch.category }}</span>
              <h2 class="detail-name">{{ selectedMerch.name }}</h2>
              <p class="detail-subtitle">{{ selectedMerch.subtitle }}</p>
              
              <div class="detail-description">
                Official Pamungkas Merchandise. High-quality materials and premium printing for maximum comfort and durability. This item is part of the exclusive tour collection.
              </div>

              <div class="detail-price-lg">{{ selectedMerch.price }}</div>
              
              <div class="action-section">
                <div class="qty-selector">
                  <button class="qty-btn" @click="adjustQty(-1)">-</button>
                  <span class="qty-val">{{ quantity }}</span>
                  <button class="qty-btn" @click="adjustQty(1)">+</button>
                </div>
                
                <button 
                  class="add-final-btn" 
                  @click="addToCartFromModal"
                >
                  ADD TO CART
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </section>
</template>

<style scoped>
.merchandise {
  padding: 80px 0;
  background: var(--bg-color);
}

.merch-header-align {
  text-align: center;
  margin-bottom: 40px;
}

.merch-header-align h2 {
  font-family: var(--font-display);
  font-size: 1.8rem;
  font-weight: 300;
  text-transform: uppercase;
  letter-spacing: 0.3em;
  margin-bottom: 20px;
  color: #fff;
}

.container-full-width {
  padding: 0 20px;
  margin-bottom: 20px;
}

.category-tabs {
  display: flex;
  justify-content: center;
  gap: 15px;
}

.tab-btn {
  background: rgba(255, 255, 255, 0.03);
  padding: 10px 25px;
  border-radius: 100px;
  color: #888;
  font-size: 0.8rem;
  font-weight: 700;
  border: 1px solid rgba(255, 255, 255, 0.05);
  transition: all 0.3s ease;
  letter-spacing: 0.1em;
}

.tab-btn:hover {
  color: #fff;
  border-color: rgba(255, 255, 255, 0.2);
}

.tab-btn.active {
  background: #fff;
  color: #000;
  border-color: #fff;
}

.collection-block {
  margin-bottom: 60px;
}

.collection-title {
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: #fff;
}

.horizontal-scroll-mask {
  width: 100%;
  overflow: hidden;
  position: relative;
}

.merch-scroll-wrapper {
  display: flex;
  gap: 20px;
  overflow-x: auto;
  padding-left: 20px;
  padding-right: 20px; 
  padding-top: 10px;
  padding-bottom: 30px;
  scroll-behavior: smooth;
  -webkit-overflow-scrolling: touch;
}

@media (max-width: 1240px) {
  .merch-scroll-wrapper {
    padding: 10px 20px 30px;
  }
}

.merch-scroll-wrapper::-webkit-scrollbar {
  height: 4px;
}

.merch-scroll-wrapper::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.05);
}

.merch-scroll-wrapper::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 10px;
}

.merch-card.landscape {
  flex: 0 0 280px;
  background: #1e1e1e;
  border-radius: 20px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
  cursor: pointer;
}

.merch-card.landscape:hover {
  transform: translateY(-5px) scale(1.02);
  box-shadow: 0 15px 35px rgba(0,0,0,0.5);
}

.merch-image-wrapper {
  position: relative;
  aspect-ratio: 1/1; /* Square image on top */
  background: #000;
  overflow: hidden;
}

.merch-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.merch-info {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.info-top {
  width: 100%;
}

.info-bottom {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 12px;
  width: 100%;
}

.merch-info h3 {
  font-size: 1rem;
  font-weight: 800;
  color: #fff;
}

.merch-subtitle {
  font-size: 0.8rem;
  color: #888;
  margin-bottom: 10px;
}

.merch-price {
  font-weight: 800;
  color: #fff;
  font-size: 1rem;
}

.card-cart-btn-icon {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #fff;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.card-cart-btn-icon:hover {
  background: #fff;
  color: #000;
  border-color: #fff;
  transform: scale(1.1);
}

.card-cart-btn {
  color: rgba(255, 255, 255, 0.5);
  transition: all 0.3s ease;
  padding: 5px;
}

.card-cart-btn:hover {
  color: #fff;
  transform: scale(1.1);
}

@media (max-width: 1024px) {
  .merch-grid { grid-template-columns: repeat(2, 1fr); }
}

/* Modal Styling */
.modal-root {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.95);
  backdrop-filter: blur(10px);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.modal-dismiss {
  position: absolute;
  top: 30px;
  right: 30px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #fff;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10001;
  transition: all 0.3s ease;
}

.modal-dismiss:hover {
  background: #fff;
  color: #000;
  transform: rotate(90deg);
}

.modal-immersive-shell {
  width: 95vw;
  max-width: 900px;
  height: 70vh;
  background: #000;
  border-radius: 40px;
  overflow: hidden;
  position: relative;
  display: flex;
  box-shadow: 0 50px 100px rgba(0,0,0,0.8);
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.atmospheric-bg {
  position: absolute;
  inset: -20px;
  background-size: cover;
  background-position: center;
  filter: blur(60px) brightness(0.2) saturate(1.5);
  opacity: 0.4;
  z-index: 0;
}

.modal-content-flex {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  width: 100%;
}

.merch-side-visual {
  padding: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(to right, rgba(0,0,0,0.5), transparent);
}

.visual-container {
  width: 100%;
  max-width: 320px;
  aspect-ratio: 1/1;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 30px 60px rgba(0,0,0,0.5);
}

.main-merch-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.merch-side-details {
  padding: 60px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.detail-cat-badge {
  text-transform: uppercase;
  font-size: 0.7rem;
  letter-spacing: 0.2em;
  color: #666;
  margin-bottom: 10px;
  font-weight: 800;
}

.detail-name {
  font-family: var(--font-display);
  font-size: 2rem;
  color: #fff;
  margin-bottom: 5px;
  font-weight: 800;
}

.detail-subtitle {
  color: #888;
  margin-bottom: 20px;
}

.detail-price-lg {
  font-size: 1.5rem;
  font-weight: 800;
  color: #fff;
  margin-bottom: 30px;
}

.detail-description {
  color: #aaa;
  margin-bottom: 40px;
  line-height: 1.6;
}

.action-section {
  display: flex;
  gap: 20px;
  align-items: center;
}

.qty-selector {
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  padding: 5px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.qty-btn {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 1.2rem;
  transition: all 0.2s;
}

.qty-btn:hover {
  background: rgba(255, 255, 255, 0.1);
}

.qty-val {
  padding: 0 15px;
  font-weight: 700;
  min-width: 40px;
  text-align: center;
}

.add-final-btn {
  flex: 1;
  background: #fff;
  color: #000;
  padding: 16px;
  border-radius: 12px;
  font-weight: 900;
  transition: all 0.3s ease;
}

.add-final-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.add-final-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(255, 255, 255, 0.2);
}

/* Transitions */
.modal-scale-enter-active, .modal-scale-leave-active { transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1); }
.modal-scale-enter-from { opacity: 0; transform: scale(0.95); }
.modal-scale-leave-to { opacity: 0; transform: scale(1.05); }

@media (max-width: 1024px) {
  .modal-content-flex { grid-template-columns: 1fr; }
  .modal-immersive-shell { height: 90vh; }
  .merch-side-visual { padding: 40px; }
}

@media (max-width: 768px) {
  .merchandise { 
    padding: 30px 0; /* Removed extra space */
  }
  
  .merch-header-align {
    margin-bottom: 20px; /* Reduced gap */
  }
  
  .merch-card.landscape { 
    flex: 0 0 180px; /* Further reduced size for better density */
  }

  .collection-title {
    font-size: 1rem; /* Slightly smaller for mobile */
  }

  .merch-img {
    object-fit: contain; /* Better for product photos on white */
    padding: 10px;
    background: #fff; /* Match common product photo backgrounds */
  }

  .merch-info {
    padding: 12px;
    gap: 8px;
  }

  .merch-scroll-wrapper {
    display: flex;
    gap: 20px;
    padding: 0 20px 40px;
    overflow-x: auto;
    flex-wrap: nowrap;
    -webkit-overflow-scrolling: touch;
    scroll-behavior: smooth;
  }

  .merch-card.landscape {
    flex: 0 0 180px; 
    width: auto;
  }

  .horizontal-scroll-mask {
    overflow: hidden;
  }
  
  /* Mobile Modal Redesign */
  .modal-immersive-shell {
    height: auto;
    max-height: 90vh;
    overflow-y: auto;
  }

  .modal-content-flex {
    display: flex;
    flex-direction: column;
  }

  .merch-side-visual {
    padding: 20px;
    background: #000;
  }

  .visual-container {
    max-width: 200px;
  }

  .merch-side-details {
    padding: 30px 20px;
    display: block; /* Switch to block for top-to-bottom flow */
  }

  .detail-name {
    font-size: 1.5rem;
  }

  .detail-description {
    margin-bottom: 30px;
    font-size: 0.9rem;
  }

  .action-section {
    flex-direction: column;
    align-items: flex-end; /* Align to the right as requested */
    gap: 15px;
  }

  .detail-price-lg {
    margin-bottom: 10px;
    text-align: right;
    width: 100%;
  }

  .qty-selector {
    width: fit-content;
  }

  .add-final-btn {
    width: 200px; /* Precise sizing for mobile */
    flex: none;
  }
}
</style>
