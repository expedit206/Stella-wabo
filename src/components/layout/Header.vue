<script setup>
import { ref, onMounted, onUnmounted, computed } from "vue";
import { useRouter } from "vue-router";
import {
  ShoppingBag,
  Menu,
  X,
  User,
  Search,
  LayoutDashboard,
  LogOut,
} from "lucide-vue-next";
import { useEcommerceStore } from "../../stores/ecommerce";
import { useAuthStore } from "../../stores/auth";

const router = useRouter();
const ecommerceStore = useEcommerceStore();
const authStore = useAuthStore();

const isScrolled = ref(false);
const isHidden = ref(false);
const lastScrollY = ref(0);
const isMobileMenuOpen = ref(false);
const isSearchOpen = ref(false);
const searchQuery = ref("");

const navLinks = [
  { name: "Accueil", path: "/" },
  { name: "Boutique", path: "/products" },
  { name: "À Propos", path: "/about" },
];

const adminLink = { name: "Admin", path: "/admin", icon: LayoutDashboard };

const handleScroll = () => {
  const currentScrollY = window.scrollY;

  // Logic for background
  isScrolled.value = currentScrollY > 20;

  // Logic for hiding/showing navbar
  if (currentScrollY > lastScrollY.value && currentScrollY > 100) {
    // Scrolling down & not at top
    isHidden.value = true;
    isMobileMenuOpen.value = false; // Close mobile menu on scroll down
    isSearchOpen.value = false; // Close search on scroll down
  } else {
    // Scrolling up
    isHidden.value = false;
  }

  lastScrollY.value = currentScrollY;
};

const handleLogout = async () => {
  await authStore.logout();
  router.push("/login");
};

const toggleSearch = () => {
  isSearchOpen.value = !isSearchOpen.value;
  if (isSearchOpen.value) {
    // Focus input next tick
    setTimeout(() => {
      document.getElementById("nav-search-input")?.focus();
    }, 100);
  }
};

const submitSearch = () => {
  if (searchQuery.value.trim()) {
    router.push({ path: "/products", query: { search: searchQuery.value } });
    isSearchOpen.value = false;
    searchQuery.value = "";
  }
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<template>
  <header
    :class="[
      'fixed top-0 left-0 w-full z-50 transition-all duration-300',
      isScrolled
        ? 'glass py-2.5 sm:py-3 shadow-md'
        : 'bg-transparent py-4 sm:py-5',
      isHidden ? '-translate-y-full' : 'translate-y-0',
    ]"
  >
    <div
      class="container mx-auto px-4 sm:px-5 md:px-6 flex items-center justify-between"
    >
      <!-- Logo -->
      <router-link to="/" class="flex items-center">
        <span
          class="text-xl sm:text-2xl md:text-3xl font-serif font-bold tracking-tighter"
        >
          STELLA <span class="gold-text">WABO</span>
        </span>
      </router-link>

      <!-- Desktop Nav -->
      <nav class="hidden md:flex items-center space-x-6 lg:space-x-8">
        <router-link
          v-for="link in navLinks"
          :key="link.path"
          :to="link.path"
          class="text-sm font-medium uppercase tracking-widest hover:text-accent-gold transition-colors"
          active-class="text-accent-gold"
        >
          {{ link.name }}
        </router-link>
        <router-link
          v-if="authStore.user?.role === 'admin'"
          :to="adminLink.path"
          class="text-sm font-medium uppercase tracking-widest hover:text-accent-gold transition-colors"
          active-class="text-accent-gold"
        >
          {{ adminLink.name }}
        </router-link>
      </nav>

      <!-- Icons -->
      <div class="flex items-center space-x-3 sm:space-x-4 md:space-x-6">
        <button
          @click="toggleSearch"
          class="hover:text-accent-gold transition-colors p-1.5 focus:outline-none"
          aria-label="Rechercher"
        >
          <Search v-if="!isSearchOpen" :size="18" class="sm:hidden" />
          <Search v-if="!isSearchOpen" :size="20" class="hidden sm:block" />
          <X v-else :size="20" />
        </button>
        <router-link to="/cart" class="relative group p-1.5">
          <ShoppingBag
            :size="18"
            class="sm:hidden group-hover:text-accent-gold transition-colors"
          />
          <ShoppingBag
            :size="20"
            class="hidden sm:block group-hover:text-accent-gold transition-colors"
          />
          <span
            v-if="ecommerceStore.cartCount > 0"
            class="absolute -top-0.5 -right-0.5 sm:-top-1 sm:-right-1 bg-accent-gold text-white text-[9px] sm:text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold"
          >
            {{ ecommerceStore.cartCount }}
          </span>
        </router-link>

        <div v-if="authStore.isAuthenticated" class="relative group">
          <button
            class="hidden md:flex items-center hover:text-accent-gold transition-colors p-1.5"
          >
            <User :size="20" />
            <span class="ml-2 text-sm font-bold truncate max-w-[100px]">{{
              authStore.user?.name
            }}</span>
          </button>
          <!-- Dropdown placeholder / could be implemented -->
          <button
            @click="handleLogout"
            class="hidden md:block ml-4 hover:text-red-500 transition-colors p-1.5"
            title="Déconnexion"
          >
            <LogOut :size="20" />
          </button>
        </div>
        <router-link
          v-else
          to="/login"
          class="hidden md:block hover:text-accent-gold transition-colors p-1.5 font-medium text-sm"
        >
          Connexion
        </router-link>

        <button
          @click="isMobileMenuOpen = !isMobileMenuOpen"
          class="md:hidden hover:text-accent-gold transition-colors p-1.5"
        >
          <Menu v-if="!isMobileMenuOpen" :size="22" />
          <X v-else :size="22" />
        </button>
      </div>
    </div>

    <!-- Search Overlay -->
    <transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <div
        v-if="isSearchOpen"
        class="absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100 py-6 px-4 z-40"
      >
        <div class="container mx-auto max-w-3xl relative">
          <input
            id="nav-search-input"
            v-model="searchQuery"
            @keyup.enter="submitSearch"
            type="text"
            placeholder="Rechercher un produit (collier, bague, etc)..."
            class="w-full pl-6 pr-14 py-3 sm:py-4 bg-gray-50 border-none rounded-full text-base sm:text-lg outline-none focus:ring-2 focus:ring-accent-gold/20 transition-all font-medium text-luxury-black placeholder-gray-400 shadow-inner"
          />
          <button
            @click="submitSearch"
            class="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-accent-gold text-white rounded-full hover:bg-luxury-gold transition-colors shadow-md group"
          >
            <Search
              :size="20"
              class="group-hover:scale-110 transition-transform"
            />
          </button>
        </div>
      </div>
    </transition>

    <!-- Mobile Menu -->
    <transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-10"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-10"
    >
      <div
        v-if="isMobileMenuOpen"
        class="md:hidden absolute top-full left-0 w-full bg-white shadow-2xl border-t border-gray-100"
      >
        <nav class="flex flex-col p-5 space-y-1">
          <router-link
            v-for="link in navLinks"
            :key="link.path"
            :to="link.path"
            @click="isMobileMenuOpen = false"
            class="text-base font-medium tracking-wide hover:text-accent-gold py-3 px-2 border-b border-gray-50 last:border-b-0 flex items-center"
            active-class="text-accent-gold"
          >
            <component
              v-if="link.icon"
              :is="link.icon"
              :size="18"
              class="mr-3 opacity-70"
            />
            {{ link.name }}
          </router-link>
          <router-link
            v-if="authStore.user?.role === 'admin'"
            :to="adminLink.path"
            @click="isMobileMenuOpen = false"
            class="text-base font-medium tracking-wide hover:text-accent-gold py-3 px-2 border-b border-gray-50 last:border-b-0 flex items-center"
            active-class="text-accent-gold"
          >
            <component
              :is="adminLink.icon"
              :size="18"
              class="mr-3 opacity-70"
            />
            {{ adminLink.name }}
          </router-link>
        </nav>

        <!-- Mobile Menu Footer -->
        <div
          class="px-5 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-center space-x-6"
        >
          <router-link
            to="/cart"
            @click="isMobileMenuOpen = false"
            class="flex items-center space-x-2 text-sm font-medium"
          >
            <ShoppingBag :size="18" />
            <span>Panier ({{ ecommerceStore.cartCount }})</span>
          </router-link>
          <span class="text-gray-200">|</span>
          <div
            v-if="authStore.isAuthenticated"
            class="flex items-center space-x-4"
          >
            <span class="text-sm font-bold">{{ authStore.user?.name }}</span>
            <button
              @click="handleLogout"
              class="flex items-center space-x-2 text-sm font-medium text-red-500"
            >
              <LogOut :size="18" />
              <span>Déconnexion</span>
            </button>
          </div>
          <router-link
            v-else
            to="/login"
            @click="isMobileMenuOpen = false"
            class="flex items-center space-x-2 text-sm font-medium"
          >
            <User :size="18" />
            <span>Connexion</span>
          </router-link>
        </div>
      </div>
    </transition>
  </header>
</template>
