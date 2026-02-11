<script setup>
import { ref, computed, onMounted, watch } from "vue";
import { useRoute } from "vue-router";
import {
  Filter,
  Search,
  ShoppingBag,
  Star,
  Heart,
  X,
  SlidersHorizontal,
  Loader2,
} from "lucide-vue-next";
import { useEcommerceStore } from "../stores/ecommerce";

const ecommerceStore = useEcommerceStore();
const route = useRoute();

// ===== FILTERS & SEARCH STATE =====
const searchQuery = ref("");
const selectedCategoryId = ref(null);
const minPrice = ref("");
const maxPrice = ref("");
const inStockOnly = ref(false);
const sortBy = ref("created_at");
const sortOrder = ref("desc");
const showFilters = ref(false);

// Debounce timer
let searchTimeout = null;

// ===== COMPUTED =====
const categories = computed(() => ecommerceStore.categories);
const products = computed(() => ecommerceStore.products);
const isLoading = computed(() => ecommerceStore.loading);

// Active filters count for UI badge
const activeFiltersCount = computed(() => {
  let count = 0;
  if (selectedCategoryId.value) count++;
  if (minPrice.value) count++;
  if (maxPrice.value) count++;
  if (inStockOnly.value) count++;
  return count;
});

// ===== METHODS =====
const fetchProductsWithFilters = () => {
  const params = {
    search: searchQuery.value,
    category_id: selectedCategoryId.value,
    min_price: minPrice.value,
    max_price: maxPrice.value,
    in_stock: inStockOnly.value,
    sort_by: sortBy.value,
    sort_order: sortOrder.value,
  };
  ecommerceStore.fetchProducts(params);
};

// Debounced search
const onSearchInput = () => {
  if (searchTimeout) clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => {
    fetchProductsWithFilters();
  }, 500); // 500ms debounce
};

const onCategoryChange = (categoryId) => {
  selectedCategoryId.value = categoryId;
  fetchProductsWithFilters();
};

const onSortChange = () => {
  // Parse the combined sort value (e.g., "price-asc" -> sortBy: "price", sortOrder: "asc")
  const sortValue = sortBy.value;
  if (sortValue.includes("-")) {
    const [field, order] = sortValue.split("-");
    sortBy.value = field;
    sortOrder.value = order;
  }
  fetchProductsWithFilters();
};

const resetFilters = () => {
  searchQuery.value = "";
  selectedCategoryId.value = null;
  minPrice.value = "";
  maxPrice.value = "";
  inStockOnly.value = false;
  sortBy.value = "created_at";
  sortOrder.value = "desc";
  fetchProductsWithFilters();
};

const applyPriceFilter = () => {
  fetchProductsWithFilters();
  showFilters.value = false;
};

// ===== LIFECYCLE =====
onMounted(() => {
  ecommerceStore.fetchCategories();

  // Initialize search from URL param if present
  if (route.query.search) {
    searchQuery.value = route.query.search;
  }

  fetchProductsWithFilters();
});

// Watch for URL search param changes (e.g. from navbar search)
watch(
  () => route.query.search,
  (newSearch) => {
    searchQuery.value = newSearch || "";
    fetchProductsWithFilters();
  },
);
</script>

<template>
  <div class="min-h-screen bg-gray-50 pb-12 sm:pb-16 md:pb-20">
    <!-- Header Page -->
    <div class="bg-luxury-black text-white py-12 sm:py-16 md:py-20">
      <div class="container mx-auto px-5 md:px-6 text-center">
        <h1
          class="text-3xl sm:text-4xl md:text-5xl font-serif font-bold mb-3 sm:mb-4"
        >
          Notre Boutique
        </h1>
        <div
          class="flex items-center justify-center space-x-2 text-xs sm:text-sm text-gray-400"
        >
          <router-link to="/" class="hover:text-accent-gold transition-colors"
            >Accueil</router-link
          >
          <span>/</span>
          <span class="text-accent-gold font-bold">Boutique</span>
        </div>
      </div>
    </div>

    <!-- Toolbar -->
    <div
      class="sticky top-[0px] z-30 bg-white border-b border-gray-200 py-3 sm:py-4 shadow-sm"
    >
      <div class="container mx-auto px-4 sm:px-5 md:px-6">
        <!-- Categories - Horizontal Scroll on Mobile -->
        <div
          class="flex items-center space-x-2 overflow-x-auto no-scrollbar pb-3 mb-3 border-b border-gray-100 md:border-b-0 md:pb-0 md:mb-0"
        >
          <button
            @click="onCategoryChange(null)"
            :class="[
              'px-4 sm:px-5 md:px-6 py-2 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap shrink-0',
              selectedCategoryId === null
                ? 'bg-accent-gold text-white shadow-lg gold-glow'
                : 'bg-gray-100 text-gray-500 hover:bg-gray-200',
            ]"
          >
            Tous
          </button>
          <button
            v-for="cat in categories"
            :key="cat.id"
            @click="onCategoryChange(cat.id)"
            :class="[
              'px-4 sm:px-5 md:px-6 py-2 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap shrink-0',
              selectedCategoryId === cat.id
                ? 'bg-accent-gold text-white shadow-lg gold-glow'
                : 'bg-gray-100 text-gray-500 hover:bg-gray-200',
            ]"
          >
            {{ cat.name }}
          </button>
        </div>

        <!-- Search & Sort -->
        <div class="flex items-center gap-3 md:hidden">
          <div class="relative flex-grow">
            <Search
              :size="14"
              class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              v-model="searchQuery"
              @input="onSearchInput"
              type="text"
              placeholder="Rechercher..."
              class="w-full pl-9 pr-3 py-2.5 bg-gray-100 border-none rounded-full text-sm outline-none focus:ring-2 focus:ring-accent-gold/20 transition-all"
            />
          </div>

          <!-- Mobile Filter Button -->
          <button
            @click="showFilters = !showFilters"
            class="relative bg-gray-100 p-2.5 rounded-full shrink-0"
          >
            <SlidersHorizontal :size="16" />
            <span
              v-if="activeFiltersCount > 0"
              class="absolute -top-1 -right-1 bg-accent-gold text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center"
            >
              {{ activeFiltersCount }}
            </span>
          </button>
        </div>

        <!-- Desktop Search & Sort -->
        <div class="hidden md:flex items-center justify-between mt-4">
          <div class="flex items-center space-x-4 flex-1">
            <div class="relative w-80">
              <Search
                :size="16"
                class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                v-model="searchQuery"
                @input="onSearchInput"
                type="text"
                placeholder="Rechercher par nom, description, SKU..."
                class="w-full pl-12 pr-4 py-2 bg-gray-100 border-none rounded-full text-sm outline-none focus:ring-2 focus:ring-accent-gold/20 transition-all"
              />
            </div>

            <!-- Advanced Filters Desktop -->
            <div class="flex items-center space-x-3">
              <!-- Price Range -->
              <div class="flex items-center space-x-2">
                <input
                  v-model="minPrice"
                  @change="applyPriceFilter"
                  type="number"
                  placeholder="Prix min"
                  class="w-24 px-3 py-2 bg-gray-100 border-none rounded-full text-xs outline-none focus:ring-2 focus:ring-accent-gold/20"
                />
                <span class="text-gray-400">-</span>
                <input
                  v-model="maxPrice"
                  @change="applyPriceFilter"
                  type="number"
                  placeholder="Prix max"
                  class="w-24 px-3 py-2 bg-gray-100 border-none rounded-full text-xs outline-none focus:ring-2 focus:ring-accent-gold/20"
                />
              </div>

              <!-- In Stock Filter -->
              <label
                class="flex items-center space-x-2 bg-gray-100 px-4 py-2 rounded-full cursor-pointer"
              >
                <input
                  v-model="inStockOnly"
                  @change="fetchProductsWithFilters"
                  type="checkbox"
                  class="rounded text-accent-gold focus:ring-accent-gold"
                />
                <span class="text-xs font-bold uppercase tracking-widest"
                  >En stock</span
                >
              </label>
            </div>
          </div>

          <!-- Sort Dropdown -->
          <select
            v-model="sortBy"
            @change="onSortChange"
            class="bg-gray-100 border-none rounded-full px-4 py-2 text-xs font-bold uppercase tracking-widest outline-none cursor-pointer"
          >
            <option value="created_at-desc">Plus Récents</option>
            <option value="price-asc">Prix Croissant</option>
            <option value="price-desc">Prix Décroissant</option>
            <option value="name-asc">Nom A-Z</option>
            <option value="name-desc">Nom Z-A</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Mobile Filters Panel -->
    <Transition name="slide">
      <div
        v-if="showFilters"
        class="md:hidden fixed inset-0 bg-black/50 z-40"
        @click="showFilters = false"
      >
        <div
          class="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl p-6 space-y-4"
          @click.stop
        >
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-bold">Filtres</h3>
            <button @click="showFilters = false" class="p-2">
              <X :size="20" />
            </button>
          </div>

          <!-- Price Range Mobile -->
          <div>
            <label class="text-sm font-bold text-gray-700 mb-2 block"
              >Fourchette de Prix</label
            >
            <div class="flex items-center space-x-2">
              <input
                v-model="minPrice"
                type="number"
                placeholder="Min"
                class="flex-1 px-3 py-2 bg-gray-100 border-none rounded-lg text-sm outline-none focus:ring-2 focus:ring-accent-gold/20"
              />
              <span class="text-gray-400">-</span>
              <input
                v-model="maxPrice"
                type="number"
                placeholder="Max"
                class="flex-1 px-3 py-2 bg-gray-100 border-none rounded-lg text-sm outline-none focus:ring-2 focus:ring-accent-gold/20"
              />
            </div>
          </div>

          <!-- In Stock Mobile -->
          <label class="flex items-center justify-between cursor-pointer">
            <span class="text-sm font-bold text-gray-700"
              >Seulement en stock</span
            >
            <input
              v-model="inStockOnly"
              type="checkbox"
              class="rounded text-accent-gold focus:ring-accent-gold"
            />
          </label>

          <!-- Sort Mobile -->
          <div>
            <label class="text-sm font-bold text-gray-700 mb-2 block"
              >Trier par</label
            >
            <select
              v-model="sortBy"
              class="w-full px-3 py-2 bg-gray-100 border-none rounded-lg text-sm outline-none focus:ring-2 focus:ring-accent-gold/20"
            >
              <option value="created_at-desc">Plus Récents</option>
              <option value="price-asc">Prix Croissant</option>
              <option value="price-desc">Prix Décroissant</option>
              <option value="name-asc">Nom A-Z</option>
              <option value="name-desc">Nom Z-A</option>
            </select>
          </div>

          <!-- Actions -->
          <div class="flex space-x-3 pt-4">
            <button
              @click="resetFilters"
              class="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-lg font-bold text-sm"
            >
              Réinitialiser
            </button>
            <button
              @click="applyPriceFilter"
              class="flex-1 px-4 py-3 bg-accent-gold text-white rounded-lg font-bold text-sm"
            >
              Appliquer
            </button>
          </div>
        </div>
      </div>
    </Transition>

    <!-- Products Grid -->
    <div class="container mx-auto px-1 sm:px-2 md:px-3 py-6 sm:py-8 md:py-12">
      <!-- Loading State -->
      <div v-if="isLoading" class="flex justify-center items-center py-20">
        <Loader2 :size="48" class="text-accent-gold animate-spin" />
      </div>

      <!-- Products Grid -->
      <div
        v-else-if="products.length > 0"
        class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 md:gap-6 lg:gap-8"
      >
        <div
          v-for="product in products"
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
            <div
              class="hidden sm:flex absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 items-center justify-center space-x-2"
            >
              <button
                @click="ecommerceStore.addToCart(product)"
                class="bg-white text-black px-4 md:px-6 py-2 text-[10px] md:text-xs font-bold uppercase tracking-widest hover:bg-accent-gold hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0"
              >
                Ajouter au panier
              </button>
            </div>
            <!-- Wishlist Button -->
            <button
              class="absolute top-2 right-2 sm:top-3 sm:right-3 bg-white/80 backdrop-blur-sm p-1.5 sm:p-2 rounded-full shadow-md text-gray-400 hover:text-red-500 transition-colors sm:opacity-0 sm:group-hover:opacity-100"
            >
              <Heart :size="14" class="sm:hidden" />
              <Heart :size="16" class="hidden sm:block" />
            </button>
          </div>
          <div class="p-2 sm:p-3 md:p-4 space-y-1 sm:space-y-1">
            <div class="flex justify-between items-center">
              <p
                class="text-[.3rempx] sm:text-[.4rem] text-gray-400 uppercase tracking-widest font-bold"
              >
                {{ product.category }}
              </p>
              <div class="flex items-center text-accent-gold">
                <Star :size="10" class="sm:hidden" fill="currentColor" />
                <Star :size="12" class="hidden sm:block" fill="currentColor" />
                <span class="text-[10px] sm:text-xs ml-0.5 font-bold">{{
                  product.rating
                }}</span>
              </div>
            </div>
            <h3
              class="text-[.5rem] sm:text-[.6rem]  text-gray-900 group-hover:text-accent-gold transition-colors line-clamp-1"
            >
              {{ product.name }}
            </h3>
            <p
              class="text-[.8rem] sm:text-[.9rem] font-serif font-bold text-luxury-black"
            >
              {{ product.price.toLocaleString() }}
              <span class="text-[9px] sm:text-xs font-sans">FCFA</span>
            </p>
            <div
              class="pt-2 sm:pt-3 border-t border-gray-100 flex items-center justify-between"
            >
              <span
                class="text-[9px] sm:text-[10px] text-gray-400 uppercase tracking-tighter"
                >En Stock: {{ product.stock }}</span
              >
              <router-link
                :to="{ name: 'ProductDetail', params: { id: product.id } }"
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
        <div
          class="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gray-100 text-gray-300 mb-4 sm:mb-6"
        >
          <Search :size="28" class="sm:hidden" />
          <Search :size="32" class="hidden sm:block" />
        </div>
        <h2 class="text-xl sm:text-2xl font-serif font-bold mb-2">
          Aucun résultat trouvé
        </h2>
        <p class="text-gray-500 mb-6 sm:mb-8 text-sm sm:text-base px-4">
          Nous n'avons trouvé aucun produit correspondant à vos critères.
        </p>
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
/* Scrollbar Hiding */
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

/* Line Clamp Utility */
.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-clamp: 1; /* Standard property */
}

/* Slide Transition for Mobile Filter Panel */
.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  opacity: 0;
}

.slide-enter-from .absolute,
.slide-leave-to .absolute {
  transform: translateY(100%);
}

.slide-enter-to .absolute,
.slide-leave-from .absolute {
  transform: translateY(0);
}
</style>
