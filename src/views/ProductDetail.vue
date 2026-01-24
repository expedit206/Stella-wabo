<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { 
  Star, 
  ShoppingBag, 
  ChevronLeft, 
  ShieldCheck, 
  Truck, 
  RefreshCcw,
  Plus,
  Minus,
  Heart,
  Share2
} from 'lucide-vue-next'
import { useEcommerceStore } from '../stores/ecommerce'

const route = useRoute()
const router = useRouter()
const ecommerceStore = useEcommerceStore()

const quantity = ref(1)

const product = computed(() => {
  return ecommerceStore.products.find(p => p.id === parseInt(route.params.id))
})

if (!product.value) {
  router.push('/products')
}

const addToCart = () => {
  for (let i = 0; i < quantity.value; i++) {
    ecommerceStore.addToCart(product.value)
  }
}

const increaseQty = () => {
  if (quantity.value < product.value.stock) {
    quantity.value++
  }
}

const decreaseQty = () => {
  if (quantity.value > 1) {
    quantity.value--
  }
}
</script>

<template>
  <div v-if="product" class="min-h-screen bg-white pb-24 sm:pb-16 md:pb-24">
    <div class="container mx-auto px-4 sm:px-5 md:px-6 pt-4 sm:pt-6 md:pt-10">
      <!-- Back button -->
      <button 
        @click="router.back()" 
        class="flex items-center space-x-1.5 sm:space-x-2 text-gray-500 hover:text-accent-gold transition-colors mb-4 sm:mb-6 md:mb-10 group py-2"
      >
        <ChevronLeft :size="18" class="sm:hidden group-hover:-translate-x-1 transition-transform" />
        <ChevronLeft :size="20" class="hidden sm:block group-hover:-translate-x-1 transition-transform" />
        <span class="font-bold uppercase tracking-widest text-[10px] sm:text-xs">Retour</span>
      </button>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12 lg:gap-16">
        <!-- Image Gallery -->
        <div class="space-y-3 sm:space-y-4 md:space-y-6">
          <div class="aspect-square sm:aspect-[4/5] bg-gray-50 overflow-hidden relative group rounded-xl sm:rounded-lg md:rounded-none">
            <img 
              :src="product.image" 
              :alt="product.name" 
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            />
            <div class="absolute top-3 left-3 sm:top-4 sm:left-4 md:top-6 md:left-6">
              <span class="bg-luxury-black text-white text-[8px] sm:text-[9px] md:text-[10px] font-bold px-2 py-1 sm:px-3 uppercase tracking-widest rounded-sm">
                Exclusivité Stella Wabo
              </span>
            </div>
            <!-- Mobile Actions -->
            <div class="absolute top-3 right-3 sm:top-4 sm:right-4 flex flex-col space-y-2">
              <button class="w-9 h-9 sm:w-10 sm:h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-500 hover:text-red-500 transition-colors shadow-md">
                <Heart :size="18" />
              </button>
              <button class="w-9 h-9 sm:w-10 sm:h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-500 hover:text-accent-gold transition-colors shadow-md">
                <Share2 :size="18" />
              </button>
            </div>
          </div>
          <!-- Thumbnails -->
          <div class="grid grid-cols-4 gap-2 sm:gap-3 md:gap-4">
            <div v-for="i in 4" :key="i" class="aspect-square bg-gray-50 border border-gray-100 cursor-pointer overflow-hidden rounded-lg sm:rounded-md md:rounded-none">
              <img :src="product.image" class="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity" />
            </div>
          </div>
        </div>

        <!-- Product Info -->
        <div class="flex flex-col">
          <div class="mb-4 sm:mb-6 md:mb-8">
            <p class="text-[10px] sm:text-xs text-accent-gold font-bold uppercase tracking-[0.2em] sm:tracking-[0.3em] mb-2 sm:mb-3">{{ product.category }}</p>
            <h1 class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-luxury-black mb-3 sm:mb-4 leading-tight">{{ product.name }}</h1>
            <div class="flex flex-wrap items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
              <div class="flex items-center text-accent-gold">
                <Star v-for="i in 5" :key="i" :size="14" class="sm:hidden" :fill="i <= Math.floor(product.rating) ? 'currentColor' : 'none'" />
                <Star v-for="i in 5" :key="'lg-'+i" :size="16" class="hidden sm:inline" :fill="i <= Math.floor(product.rating) ? 'currentColor' : 'none'" />
                <span class="ml-1.5 sm:ml-2 text-xs sm:text-sm font-bold text-gray-900">{{ product.rating }}</span>
              </div>
              <span class="text-gray-200 hidden sm:inline">|</span>
              <span class="text-[10px] sm:text-xs text-gray-400 font-bold uppercase">{{ product.stock }} en stock</span>
            </div>
            <p class="text-2xl sm:text-3xl font-serif font-bold text-accent-gold">{{ product.price.toLocaleString() }} <span class="text-base sm:text-lg">FCFA</span></p>
          </div>

          <div class="text-gray-500 mb-6 sm:mb-8 md:mb-10 leading-relaxed text-sm sm:text-base">
            <p>{{ product.description }}</p>
          </div>

          <!-- Actions -->
          <div class="space-y-3 sm:space-y-4 md:space-y-6 mb-6 sm:mb-8 md:mb-12">
            <div class="flex items-center gap-3 sm:gap-4">
              <div class="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                <button @click="decreaseQty" class="p-3 sm:p-4 hover:bg-gray-50 transition-colors active:bg-gray-100">
                  <Minus :size="16" class="sm:hidden" />
                  <Minus :size="18" class="hidden sm:block" />
                </button>
                <span class="w-10 sm:w-12 text-center font-bold text-sm sm:text-base">{{ quantity }}</span>
                <button @click="increaseQty" class="p-3 sm:p-4 hover:bg-gray-50 transition-colors active:bg-gray-100">
                  <Plus :size="16" class="sm:hidden" />
                  <Plus :size="18" class="hidden sm:block" />
                </button>
              </div>
              <button 
                @click="addToCart"
                class="flex-grow bg-luxury-black text-white py-3 sm:py-4 text-sm sm:text-base font-bold uppercase tracking-widest hover:bg-accent-gold transition-all duration-300 flex items-center justify-center space-x-2 sm:space-x-3 rounded-lg sm:rounded-none"
              >
                <ShoppingBag :size="18" class="sm:hidden" />
                <ShoppingBag :size="20" class="hidden sm:block" />
                <span>Ajouter au Panier</span>
              </button>
            </div>
            <button class="w-full py-3 sm:py-4 border-2 border-luxury-black text-sm sm:text-base font-bold uppercase tracking-widest hover:bg-luxury-black hover:text-white transition-all duration-300 rounded-lg sm:rounded-none">
              Acheter Maintenant
            </button>
          </div>

          <!-- Features -->
          <div class="grid grid-cols-3 gap-4 sm:gap-6 pt-6 sm:pt-8 md:pt-10 border-t border-gray-100">
            <div class="flex flex-col items-center text-center space-y-1 sm:space-y-2">
              <div class="text-accent-gold mb-1">
                <Truck :size="20" class="sm:hidden" />
                <Truck :size="24" class="hidden sm:block" />
              </div>
              <p class="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest leading-tight">Livraison<br/>Express</p>
            </div>
            <div class="flex flex-col items-center text-center space-y-1 sm:space-y-2">
              <div class="text-accent-gold mb-1">
                <ShieldCheck :size="20" class="sm:hidden" />
                <ShieldCheck :size="24" class="hidden sm:block" />
              </div>
              <p class="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest leading-tight">Paiement<br/>Sécurisé</p>
            </div>
            <div class="flex flex-col items-center text-center space-y-1 sm:space-y-2">
              <div class="text-accent-gold mb-1">
                <RefreshCcw :size="20" class="sm:hidden" />
                <RefreshCcw :size="24" class="hidden sm:block" />
              </div>
              <p class="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest leading-tight">Retour<br/>30 jours</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
