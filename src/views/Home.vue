import { onMounted, computed } from 'vue'
import { ArrowRight, Star, ShieldCheck, Truck, Sparkles, ShoppingBag } from 'lucide-vue-next'
import { useEcommerceStore } from '../stores/ecommerce'

const ecommerceStore = useEcommerceStore()

onMounted(() => {
  ecommerceStore.fetchProducts()
})

const featuredProducts = computed(() => ecommerceStore.products.slice(0, 4))

<template>
  <div class="overflow-scrll ">
    
    <!-- Hero Section -->
    <section class="relative min-h-screen flex items-center py-20">
      <div class="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1549439602-43ebca2327af?q=80&w=2070&auto=format&fit=crop" 
          alt="Luxury Jewelry Hero" 
          class="w-full h-full object-cover"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20"></div>
      </div>

      <div class="container mx-auto px-5 md:px-6 relative z-10">
        <div class="max-w-2xl animate-slide-up">
          <span class="inline-block glass-dark text-accent-gold px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-4 sm:mb-6">
            Collection Exclusive 2026
          </span>
          <h1 class="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-[1.1] mb-5 sm:mb-8">
            L'Élégance <br/> <span class="gold-text">Redéfinie</span>
          </h1>
          <p class="text-base sm:text-lg md:text-xl text-gray-200 mb-8 sm:mb-10 max-w-lg leading-relaxed">
            Découvrez notre sélection de bijoux artisanaux et d'accessoires de luxe conçus pour sublimer votre éclat naturel.
          </p>
          <div class="flex flex-col space-y-3 sm:flex-row sm:space-y-0 sm:space-x-4">
            <router-link 
              to="/products"
              class="px-6 sm:px-8 py-3.5 sm:py-4 bg-accent-gold text-white text-sm sm:text-base font-bold hover:bg-luxury-gold transition-all duration-300 flex items-center justify-center space-x-2 group rounded-full "
            >
              <span>Acheter Maintenant</span>
              <ArrowRight :size="18" class="group-hover:translate-x-1 transition-transform" />
            </router-link>
            <router-link 
              to="/collections"
              class="px-6 sm:px-8 py-3.5 sm:py-4 glass text-gray-800 bg-luxury-gold text-sm sm:text-base font-bold hover:bg-white hover:text-black transition-all duration-300 flex rounded-full items-center justify-center"
            >
              Voir la Collection
            </router-link>
          </div>
        </div>
      </div>

      <!-- Scroll Indicator -->
      <div class="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <div class="w-px h-16 bg-gradient-to-b from-transparent via-accent-gold to-transparent"></div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-12 sm:py-16 md:py-20 bg-luxury-cream/20">
      <div class="container mx-auto px-5 md:px-6">
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-10">
          <div class="flex flex-col items-center text-center space-y-3 p-6 sm:p-8 glass bg-white/50 border-none rounded-2xl hover:shadow-xl transition-all duration-500">
            <div class="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-accent-gold/10 flex items-center justify-center text-accent-gold mb-1">
              <Sparkles :size="28" class="sm:hidden" />
              <Sparkles :size="32" class="hidden sm:block" />
            </div>
            <h3 class="text-lg sm:text-xl font-bold">Qualité Premium</h3>
            <p class="text-gray-500 text-sm leading-relaxed">Des matériaux nobles sélectionnés avec le plus grand soin pour une durabilité exceptionnelle.</p>
          </div>
          <div class="flex flex-col items-center text-center space-y-3 p-6 sm:p-8 glass bg-white/50 border-none rounded-2xl hover:shadow-xl transition-all duration-500">
            <div class="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-accent-gold/10 flex items-center justify-center text-accent-gold mb-1">
              <ShieldCheck :size="28" class="sm:hidden" />
              <ShieldCheck :size="32" class="hidden sm:block" />
            </div>
            <h3 class="text-lg sm:text-xl font-bold">Authenticité Garantie</h3>
            <p class="text-gray-500 text-sm leading-relaxed">Chaque pièce est accompagnée d'un certificat d'authenticité Stella Wabo Group.</p>
          </div>
          <div class="flex flex-col items-center text-center space-y-3 p-6 sm:p-8 glass bg-white/50 border-none rounded-2xl hover:shadow-xl transition-all duration-500 sm:col-span-2 md:col-span-1">
            <div class="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-accent-gold/10 flex items-center justify-center text-accent-gold mb-1">
              <Truck :size="28" class="sm:hidden" />
              <Truck :size="32" class="hidden sm:block" />
            </div>
            <h3 class="text-lg sm:text-xl font-bold">Livraison Locale</h3>
            <p class="text-gray-500 text-sm leading-relaxed">Service de livraison rapide et sécurisé dans tout le Cameroun et à l'international.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Popular Products -->
    <section class="py-12 sm:py-16 md:py-24">
      <div class="container mx-auto px-5 md:px-6">
        <div class="flex flex-col justify-center items-center text-center mb-10 sm:mb-12 md:mb-16">
          <div class="space-y-3 sm:space-y-4 mb-6">
            <h2 class="text-3xl sm:text-4xl md:text-5xl font-serif font-bold leading-tight">Nos Pièces <span class="gold-text">Emblématiques</span></h2>
            <p class="text-gray-500 max-w-xl text-sm sm:text-base">Une sélection de nos meilleures ventes, plébiscitées par nos clientes pour leur finesse et leur éclat unique.</p>
          </div>
          <router-link to="/products" class="text-accent-gold font-bold flex items-center space-x-2 border-b-2 border-accent-gold/0 hover:border-accent-gold transition-all pb-1">
            <span>Tout Voir</span>
            <ArrowRight :size="18" />
          </router-link>
        </div>

        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          <div 
            v-for="product in featuredProducts" 
            :key="product.id"
            class="group"
          >
            <div class="relative aspect-[3/4] overflow-hidden bg-gray-100 mb-3 sm:mb-4 md:mb-6 rounded-lg sm:rounded-none">
              <img 
                :src="product.image" 
                :alt="product.name"
                class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div class="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <button 
                  @click="ecommerceStore.addToCart(product)"
                  class="bg-white text-black p-2.5 sm:p-3 hover:bg-accent-gold hover:text-white transition-colors rounded-full"
                >
                  <ShoppingBag :size="18" class="sm:hidden" />
                  <ShoppingBag :size="20" class="hidden sm:block" />
                </button>
              </div>
              <div v-if="product.stock < 5" class="absolute top-2 left-2 sm:top-4 sm:left-4 bg-red-500 text-white text-[8px] sm:text-[10px] uppercase font-bold px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-sm">
                Stock Limité
              </div>
            </div>
            <div class="space-y-1 sm:space-y-2">
              <div class="flex justify-between items-center">
                <span class="text-[9px] sm:text-xs text-gray-400 uppercase tracking-widest">{{ product.category }}</span>
                <div class="flex items-center text-accent-gold">
                  <Star :size="10" class="sm:hidden" fill="currentColor" />
                  <Star :size="12" class="hidden sm:block" fill="currentColor" />
                  <span class="text-[10px] sm:text-xs ml-0.5 sm:ml-1 font-bold">{{ product.rating }}</span>
                </div>
              </div>
              <h3 class="text-sm sm:text-base md:text-lg font-bold group-hover:text-accent-gold transition-colors line-clamp-1">{{ product.name }}</h3>
              <p class="text-sm sm:text-base md:text-lg font-serif font-semibold">{{ product.price.toLocaleString() }} <span class="text-[10px] sm:text-xs">FCFA</span></p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Banner Promotion -->
    <section class="container mx-auto px-5 md:px-6 mb-12 sm:mb-16 md:mb-24">
      <div class="relative min-h-[400px] sm:min-h-[450px] md:h-[500px] overflow-hidden rounded-2xl sm:rounded-3xl premium-gradient flex items-center">
        <div class="absolute right-0 top-0 w-full sm:w-2/3 md:w-1/2 h-full opacity-20 sm:opacity-40 md:opacity-100">
          <img 
            src="https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=1974&auto=format&fit=crop" 
            alt="Promotion" 
            class="w-full h-full object-cover grayscale"
          />
        </div>
        <div class="relative z-10 p-6 sm:p-10 md:p-16 lg:p-20 max-w-xl text-white">
          <h2 class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-4 sm:mb-6 leading-tight">Rejoignez le <br/> <span class="gold-text">Inner Circle</span></h2>
          <p class="text-gray-300 mb-6 sm:mb-8 leading-relaxed text-sm sm:text-base">
            Inscrivez-vous à notre newsletter pour recevoir des invitations exclusives à nos ventes privées et découvrir nos nouvelles collections avant tout le monde.
          </p>
          <div class="flex flex-col sm:flex-row gap-3 sm:gap-0">
            <input 
              type="email" 
              placeholder="Votre email" 
              class="bg-white/10 border border-white/20 px-4 sm:px-6 py-3 sm:py-4 flex-grow outline-none focus:bg-white/20 transition-all rounded-lg sm:rounded-none sm:rounded-l-lg text-sm sm:text-base"
            />
            <button class="bg-accent-gold text-white px-6 sm:px-8 py-3 sm:py-4 font-bold hover:bg-luxury-gold transition-all rounded-lg sm:rounded-none sm:rounded-r-lg text-sm sm:text-base">
              S'inscrire
            </button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
