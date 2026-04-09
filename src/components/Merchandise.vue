<script setup>
import { ref } from 'vue'

const categories = ['ALL', 'CLOTHING', 'ACCESSORIES', 'VINYL']
const selectedCategory = ref('ALL')

const merchandise = [
  {
    id: 1,
    name: 'Hardcore Romance Tee',
    price: 'Rp 350.000',
    category: 'CLOTHING',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop',
    tag: 'NEW ARRIVAL'
  },
  {
    id: 2,
    name: 'Birdy Tour Hoodie',
    price: 'Rp 650.000',
    category: 'CLOTHING',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1000&auto=format&fit=crop',
    tag: 'BEST SELLER'
  },
  {
    id: 3,
    name: 'Solipsism Vinyl Edition',
    price: 'Rp 850.000',
    category: 'VINYL',
    image: 'https://images.unsplash.com/photo-1603048588665-791ca8aea617?q=80&w=1000&auto=format&fit=crop',
    tag: 'LIMITED'
  },
  {
    id: 4,
    name: 'Pamungkas Canvas Bag',
    price: 'Rp 150.000',
    category: 'ACCESSORIES',
    image: 'https://images.unsplash.com/photo-1544816153-199d88248314?q=80&w=1000&auto=format&fit=crop',
    tag: ''
  }
]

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

      <div class="merch-grid">
        <div v-for="item in filteredMerch(selectedCategory)" :key="item.id" class="merch-card">
          <div class="merch-image-wrapper">
            <div v-if="item.tag" class="merch-tag">{{ item.tag }}</div>
            <img :src="item.image" :alt="item.name" class="merch-img">
            <div class="merch-overlay">
              <button class="add-to-cart-btn">ADD TO CART</button>
            </div>
          </div>
          <div class="merch-info">
            <h3>{{ item.name }}</h3>
            <p class="merch-price">{{ item.price }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.merchandise {
  padding: 80px 0;
  background: var(--bg-color);
}

.merch-header-align {
  text-align: center;
  margin-bottom: 60px;
}

.merch-header-align h2 {
  font-family: var(--font-display);
  font-size: 3rem;
  font-weight: 300;
  text-transform: uppercase;
  letter-spacing: 0.4em;
  margin-bottom: 30px;
  color: #fff;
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

.merch-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;
}

.merch-card {
  transition: transform 0.5s cubic-bezier(0.165, 0.84, 0.44, 1);
}

.merch-card:hover {
  transform: translateY(-10px);
}

.merch-image-wrapper {
  position: relative;
  aspect-ratio: 1/1.2;
  border-radius: 20px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.02);
  margin-bottom: 20px;
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.merch-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.merch-card:hover .merch-img {
  transform: scale(1.05);
}

.merch-tag {
  position: absolute;
  top: 15px;
  left: 15px;
  background: #fff;
  color: #000;
  padding: 5px 12px;
  font-size: 0.65rem;
  font-weight: 900;
  border-radius: 4px;
  z-index: 5;
}

.merch-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.merch-card:hover .merch-overlay {
  opacity: 1;
}

.add-to-cart-btn {
  background: #fff;
  color: #000;
  padding: 12px 25px;
  border-radius: 8px;
  font-size: 0.8rem;
  font-weight: 800;
  transform: translateY(20px);
  transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
}

.merch-card:hover .add-to-cart-btn {
  transform: translateY(0);
}

.merch-info h3 {
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 5px;
  color: #fff;
}

.merch-price {
  color: #888;
  font-weight: 500;
  font-size: 0.9rem;
}

@media (max-width: 1024px) {
  .merch-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 768px) {
  .merchandise { padding: 60px 0; }
  .merch-header-align h2 { font-size: 2rem; }
  .merch-grid { grid-template-columns: 1fr; gap: 20px; }
}
</style>
