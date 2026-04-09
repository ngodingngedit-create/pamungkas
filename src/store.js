import { reactive, computed } from 'vue'

export const store = reactive({
  cartItems: [],
  isCartOpen: false,

  // Actions
  toggleCart() {
    this.isCartOpen = !this.isCartOpen
    if (this.isCartOpen) {
      // Potentially close other menus if needed
    }
  },

  setCartOpen(value) {
    this.isCartOpen = value
  },

  addToCart(product, quantity = 1) {
    const existingItem = this.cartItems.find(item => item.id === product.id)
    
    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      this.cartItems.push({
        ...product,
        quantity: quantity
      })
    }
    
    // Smoothly open cart to show feedback
    this.isCartOpen = true
  },

  removeFromCart(productId) {
    this.cartItems = this.cartItems.filter(item => item.id !== productId)
  },

  updateQuantity(productId, quantity) {
    const item = this.cartItems.find(item => item.id === productId)
    if (item) {
      item.quantity = Math.max(1, quantity)
    }
  },

  // Computed-like properties
  get totalItems() {
    return this.cartItems.reduce((total, item) => total + item.quantity, 0)
  },

  get subtotal() {
    return this.cartItems.reduce((total, item) => total + (item.price * item.quantity), 0)
  }
})
