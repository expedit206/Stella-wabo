<script setup>
import { ref, computed, onMounted } from 'vue'
import { Filter, Search, ShoppingBag, Star, Heart } from 'lucide-vue-next'
import { useEcommerceStore } from '../stores/ecommerce'

const ecommerceStore = useEcommerceStore()

onMounted(() => {
  ecommerceStore.fetchProducts()
  ecommerceStore.fetchCategories()
})

const selectedCategory = ref('Tous')
const searchQuery = ref('')
const sortBy = ref('featured')
const filteredProducts = computed(() => {
  return ecommerceStore.products.filter(product => {
    const matchesCategory = selectedCategory.value === 'Tous' || product.category === selectedCategory.value
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.value.toLowerCase())
    return matchesCategory && matchesSearch
  })
})

const categories = computed(() => ecommerceStore.categories.map(c => c.name || c))

const resetFilters = () => {
  selectedCategory.value = 'Tous'
  searchQuery.value = ''
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 pb-12 sm:pb-16 md:pb-20">
    <!-- Header Page -->
    <div class="bg-luxury-black text-white py-12 sm:py-16 md:py-20">
      <div class="container mx-auto px-5 md:px-6 text-center">
        <h1 class="text-3xl sm:text-4xl md:text-5xl font-serif font-bold mb-3 sm:mb-4">Notre Boutique</h1>
        <div class="flex items-center justify-center space-x-2 text-xs sm:text-sm text-gray-400">
          <router-link to="/" class="hover:text-accent-gold transition-colors">Accueil</router-link>
          <span>/</span>
          <span class="text-accent-gold font-bold">Boutique</span>
        </div>
      </div>
    </div>

    <!-- Toolbar -->
    <div class="sticky  top-[0px] z-30 bg-white border-b border-gray-200 py-3 sm:py-4 shadow-sm">
      <div class="container mx-auto px-4 sm:px-5 md:px-6">
        <!-- Categories - Horizontal Scroll on Mobile -->
        <div class="flex items-center space-x-2 overflow-x-auto no-scrollbar pb-3 mb-3 border-b border-gray-100 md:border-b-0 md:pb-0 md:mb-0">
          <button 
            v-for="cat in categories" 
            :key="cat"
            @click="selectedCategory = cat"
            :class="[
              'px-4 sm:px-5 md:px-6 py-2 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap shrink-0',
              selectedCategory === cat ? 'bg-accent-gold text-white shadow-lg gold-glow' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
            ]"
          >
            {{ cat }}
          </button>
        </div>

        <!-- Search & Sort -->
        <div class="flex items-center gap-3 md:hidden">
          <div class="relative flex-grow">
            <Search :size="14" class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              v-model="searchQuery"
              type="text" 
              placeholder="Rechercher..." 
              class="w-full pl-9 pr-3 py-2.5 bg-gray-100 border-none rounded-full text-sm outline-none focus:ring-2 focus:ring-accent-gold/20 transition-all"
            />
          </div>
          <select 
            v-model="sortBy"
            class="bg-gray-100 border-none rounded-full px-3 py-2.5 text-[10px] font-bold uppercase tracking-wide outline-none cursor-pointer shrink-0"
          >
            <option value="featured">Vedette</option>
            <option value="price-asc">Prix ↑</option>
            <option value="price-desc">Prix ↓</option>
          </select>
        </div>

        <!-- Desktop Search & Sort -->
        <div class="hidden md:flex items-center justify-end space-x-4 mt-4">
          <div class="relative w-64">
            <Search :size="16" class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              v-model="searchQuery"
              type="text" 
              placeholder="Rechercher..." 
              class="w-full pl-12 pr-4 py-2 bg-gray-100 border-none rounded-full text-sm outline-none focus:ring-2 focus:ring-accent-gold/20 transition-all"
            />
          </div>
          <select 
            v-model="sortBy"
            class="bg-gray-100 border-none rounded-full px-4 py-2 text-xs font-bold uppercase tracking-widest outline-none cursor-pointer"
          >
            <option value="featured">En Vedette</option>
            <option value="price-asc">Prix Croissant</option>
            <option value="price-desc">Prix Décroissant</option>
            <option value="rating">Mieux Notés</option>
          </select>
        </div>
      </div>
    </div>
    <!-- Products Grid -->
    <div class="container mx-auto px-4 sm:px-5 md:px-6 py-6 sm:py-8 md:py-12">
      <div v-if="filteredProducts.length > 0" class="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6 lg:gap-8">
        <div 
          v-for="product in filteredProducts" 
          :key="product.id"
          class="bg-white group rounded-xl sm:rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
        >
          <div class="relative aspect-square overflow-hidden bg-gray-50">
            <img 
              :src="product.image" 
              :alt="product.name"
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <!-- Mobile Overlay with Quick Add -->
            <div class="absolute bottom-0 left-0 right-0 p-2 sm:hidden">
              <button 
                @click="ecommerceStore.addToCart(product)"
                class="w-full bg-white/90 backdrop-blur-sm text-black py-2 text-[10px] font-bold uppercase tracking-wide flex items-center justify-center space-x-1.5 rounded-lg active:bg-accent-gold active:text-white transition-colors"
              >
                <ShoppingBag :size="12" />
                <span>Ajouter</span>
              </button>
            </div>
            <!-- Desktop Overlay -->
            <div class="hidden sm:flex absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 items-center justify-center space-x-2">
              <button 
                @click="ecommerceStore.addToCart(product)"
                class="bg-white text-black px-4 md:px-6 py-2 text-[10px] md:text-xs font-bold uppercase tracking-widest hover:bg-accent-gold hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0"
              >
                Ajouter au panier
              </button>
            </div>
            <!-- Wishlist Button -->
            <button class="absolute top-2 right-2 sm:top-3 sm:right-3 bg-white/80 backdrop-blur-sm p-1.5 sm:p-2 rounded-full shadow-md text-gray-400 hover:text-red-500 transition-colors sm:opacity-0 sm:group-hover:opacity-100">
              <Heart :size="14" class="sm:hidden" />
              <Heart :size="16" class="hidden sm:block" />
            </button>
          </div>
          <div class="p-3 sm:p-4 md:p-5 space-y-1.5 sm:space-y-2">
            <div class="flex justify-between items-center">
              <p class="text-[9px] sm:text-[10px] text-gray-400 uppercase tracking-widest font-bold">{{ product.category }}</p>
              <div class="flex items-center text-accent-gold">
                <Star :size="10" class="sm:hidden" fill="currentColor" />
                <Star :size="12" class="hidden sm:block" fill="currentColor" />
                <span class="text-[10px] sm:text-xs ml-0.5 font-bold">{{ product.rating }}</span>
              </div>
            </div>
            <h3 class="text-sm sm:text-base font-bold text-gray-900 group-hover:text-accent-gold transition-colors line-clamp-1">{{ product.name }}</h3>
            <p class="text-base sm:text-lg md:text-xl font-serif font-bold text-luxury-black">
              {{ product.price.toLocaleString() }} <span class="text-[9px] sm:text-xs font-sans">FCFA</span>
            </p>
            <div class="pt-2 sm:pt-3 border-t border-gray-100 flex items-center justify-between">
              <span class="text-[9px] sm:text-[10px] text-gray-400 uppercase tracking-tighter">En Stock: {{ product.stock }}</span>
              <router-link 
                :to="{ name: 'ProductDetail', params: { id: product.id }}"
                class="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest hover:text-accent-gold transition-colors"
              >
                Détails
              </router-link>
            </div>
          </div>
        </div>
      </div>

      <!-- No Results -->
      <div v-else class="py-12 sm:py-16 md:py-20 text-center">
        <div class="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gray-100 text-gray-300 mb-4 sm:mb-6">
          <Search :size="28" class="sm:hidden" />
          <Search :size="32" class="hidden sm:block" />
        </div>
        <h2 class="text-xl sm:text-2xl font-serif font-bold mb-2">Aucun résultat trouvé</h2>
        <p class="text-gray-500 mb-6 sm:mb-8 text-sm sm:text-base px-4">Nous n'avons trouvé aucun produit correspondant à vos critères.</p>
        <button 
          @click="resetFilters" 
          class="px-6 sm:px-8 py-2.5 sm:py-3 bg-accent-gold text-white text-sm font-bold uppercase tracking-widest hover:bg-luxury-gold transition-all"
        >
          Réinitialiser
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
