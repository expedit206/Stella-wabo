<script setup>
import { ShoppingBag, Trash2, Plus, Minus, ArrowLeft, ArrowRight } from 'lucide-vue-next'
import { useEcommerceStore } from '../stores/ecommerce'

const ecommerceStore = useEcommerceStore()

const shipping = 2500
</script>

<template>
  <div class="min-h-screen bg-gray-50 pb-12 sm:pb-16 md:pb-24 pt-6 sm:pt-8 md:pt-10">
    <div class="container mx-auto px-4 sm:px-5 md:px-6">
      <h1 class="text-2xl sm:text-3xl md:text-4xl font-serif font-bold mb-6 sm:mb-8 md:mb-10">Mon Panier</h1>

      <div v-if="ecommerceStore.cart.length > 0" class="flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-12">
        <!-- Products List -->
        <div class="lg:w-2/3 space-y-4 sm:space-y-6">
          <div 
            v-for="item in ecommerceStore.cart" 
            :key="item.id"
            class="bg-white p-4 sm:p-5 md:p-6 shadow-sm border border-gray-100 rounded-xl sm:rounded-lg"
          >
            <div class="flex gap-3 sm:gap-4 md:gap-6">
              <!-- Image -->
              <div class="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 shrink-0 bg-gray-50 rounded-lg overflow-hidden">
                <img :src="item.image" :alt="item.name" class="w-full h-full object-cover" />
              </div>
              
              <!-- Info -->
              <div class="flex-grow min-w-0">
                <p class="text-[9px] sm:text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-0.5 sm:mb-1">{{ item.category }}</p>
                <h3 class="text-sm sm:text-base md:text-xl font-bold mb-1 sm:mb-2 truncate">{{ item.name }}</h3>
                <p class="text-accent-gold font-bold text-sm sm:text-base">{{ item.price.toLocaleString() }} FCFA</p>
                
                <!-- Mobile: Quantity & Actions Row -->
                <div class="flex items-center justify-between mt-3 sm:hidden">
                  <div class="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                    <button 
                      @click="ecommerceStore.updateQuantity(item.id, item.quantity - 1)"
                      class="p-2 hover:bg-gray-100 transition-colors active:bg-gray-200"
                    >
                      <Minus :size="14" />
                    </button>
                    <span class="w-8 text-center font-bold text-sm">{{ item.quantity }}</span>
                    <button 
                      @click="ecommerceStore.updateQuantity(item.id, item.quantity + 1)"
                      class="p-2 hover:bg-gray-100 transition-colors active:bg-gray-200"
                    >
                      <Plus :size="14" />
                    </button>
                  </div>
                  <button 
                    @click="ecommerceStore.removeFromCart(item.id)"
                    class="text-gray-400 hover:text-red-500 transition-colors p-2"
                  >
                    <Trash2 :size="18" />
                  </button>
                </div>
              </div>

              <!-- Desktop: Controls -->
              <div class="hidden sm:flex items-center space-x-4">
                <div class="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                  <button 
                    @click="ecommerceStore.updateQuantity(item.id, item.quantity - 1)"
                    class="p-2 hover:bg-gray-100 transition-colors"
                  >
                    <Minus :size="16" />
                  </button>
                  <span class="w-10 text-center font-bold">{{ item.quantity }}</span>
                  <button 
                    @click="ecommerceStore.updateQuantity(item.id, item.quantity + 1)"
                    class="p-2 hover:bg-gray-100 transition-colors"
                  >
                    <Plus :size="16" />
                  </button>
                </div>
                <button 
                  @click="ecommerceStore.removeFromCart(item.id)"
                  class="text-gray-400 hover:text-red-500 transition-colors p-2"
                >
                  <Trash2 :size="20" />
                </button>
              </div>

              <!-- Desktop: Total -->
              <div class="hidden md:flex items-center w-32 justify-end">
                <span class="font-serif font-bold text-lg">
                  {{ (item.price * item.quantity).toLocaleString() }} <span class="text-xs font-sans">FCFA</span>
                </span>
              </div>
            </div>

            <!-- Mobile: Item Total -->
            <div class="flex justify-end mt-3 pt-3 border-t border-gray-100 sm:hidden">
              <span class="font-serif font-bold text-base">
                Total: {{ (item.price * item.quantity).toLocaleString() }} <span class="text-[10px] font-sans">FCFA</span>
              </span>
            </div>
          </div>

          <router-link to="/products" class="inline-flex items-center space-x-2 text-gray-500 hover:text-accent-gold transition-colors font-bold uppercase tracking-widest text-[10px] sm:text-xs mt-4">
            <ArrowLeft :size="14" class="sm:hidden" />
            <ArrowLeft :size="16" class="hidden sm:block" />
            <span>Continuer mes achats</span>
          </router-link>
        </div>

        <!-- Summary -->
        <div class="lg:w-1/3">
          <div class="bg-luxury-black text-white p-5 sm:p-6 md:p-8 sticky top-20 sm:top-24 md:top-32 rounded-xl sm:rounded-lg">
            <h3 class="text-lg sm:text-xl font-serif font-bold mb-5 sm:mb-6 md:mb-8 pb-3 sm:pb-4 border-b border-white/10">Récapitulatif</h3>
            
            <div class="space-y-3 sm:space-y-4 mb-5 sm:mb-6 md:mb-8 text-sm sm:text-base">
              <div class="flex justify-between text-gray-400">
                <span>Sous-total</span>
                <span>{{ ecommerceStore.cartTotal.toLocaleString() }} FCFA</span>
              </div>
              <div class="flex justify-between text-gray-400">
                <span>Livraison</span>
                <span>{{ shipping.toLocaleString() }} FCFA</span>
              </div>
              <div class="flex justify-between text-gray-400 italic text-xs sm:text-sm">
                <span>Taxes</span>
                <span>Incluses</span>
              </div>
            </div>

            <div class="flex justify-between text-lg sm:text-xl font-bold mb-6 sm:mb-8 md:mb-10 pt-3 sm:pt-4 border-t border-white/10">
              <span class="gold-text">TOTAL</span>
              <span class="text-accent-gold">{{ (ecommerceStore.cartTotal + shipping).toLocaleString() }} FCFA</span>
            </div>

            <button class="w-full py-3 sm:py-4 bg-accent-gold text-white text-sm sm:text-base font-bold uppercase tracking-widest hover:bg-luxury-gold transition-all flex items-center justify-center space-x-2 group rounded-lg sm:rounded-none">
              <span>Commander</span>
              <ArrowRight :size="18" class="group-hover:translate-x-1 transition-transform" />
            </button>

            <div class="mt-5 sm:mt-6 md:mt-8 flex items-center justify-center space-x-3 sm:space-x-4 opacity-50 grayscale">
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" class="h-3 sm:h-4" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" class="h-4 sm:h-6" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" class="h-3 sm:h-4" />
            </div>
          </div>
        </div>
      </div>

      <!-- Empty Cart -->
      <div v-else class="bg-white py-12 sm:py-16 md:py-24 text-center border border-gray-100 shadow-sm rounded-xl sm:rounded-lg">
        <div class="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full bg-gray-50 text-gray-200 mb-5 sm:mb-6 md:mb-8">
          <ShoppingBag :size="32" class="sm:hidden" />
          <ShoppingBag :size="40" class="hidden sm:block md:hidden" />
          <ShoppingBag :size="48" class="hidden md:block" />
        </div>
        <h2 class="text-xl sm:text-2xl md:text-3xl font-serif font-bold mb-2 sm:mb-3 md:mb-4">Votre panier est vide</h2>
        <p class="text-gray-500 mb-6 sm:mb-8 md:mb-10 max-w-sm mx-auto text-sm sm:text-base px-4">Il semble que vous n'ayez pas encore trouvé votre coup de cœur. Explorez notre collection pour y remédier !</p>
        <router-link 
          to="/products" 
          class="inline-block px-6 sm:px-8 md:px-10 py-3 sm:py-4 bg-accent-gold text-white text-sm sm:text-base font-bold uppercase tracking-widest hover:bg-luxury-gold transition-all rounded-lg sm:rounded-none"
        >
          Découvrir nos produits
        </router-link>
      </div>
    </div>
  </div>
</template>
