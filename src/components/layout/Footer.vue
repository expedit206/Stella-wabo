<script setup>
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-vue-next'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="bg-luxury-black text-white pt-12 sm:pt-16 md:pt-20 pb-6 sm:pb-8 md:pb-10">
    <div class="container mx-auto px-5 md:px-6">
      <div class="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 md:gap-12 mb-10 sm:mb-12 md:mb-16">
        <!-- Brand Info -->
        <div class="col-span-2 md:col-span-1 space-y-4 sm:space-y-6">
          <h2 class="text-xl sm:text-2xl font-serif font-bold tracking-tighter">
            STELLA <span class="gold-text">WABO</span>
          </h2>
          <p class="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-xs">
            L'excellence et l'élégance à travers une sélection exclusive de bijoux et d'accessoires de mode pour la femme moderne.
          </p>
          <div class="flex space-x-3">
            <a href="#" class="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-accent-gold hover:border-accent-gold transition-all duration-300">
              <Instagram :size="16" class="sm:hidden" />
              <Instagram :size="18" class="hidden sm:block" />
            </a>
            <a href="#" class="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-accent-gold hover:border-accent-gold transition-all duration-300">
              <Facebook :size="16" class="sm:hidden" />
              <Facebook :size="18" class="hidden sm:block" />
            </a>
            <a href="#" class="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-accent-gold hover:border-accent-gold transition-all duration-300">
              <Twitter :size="16" class="sm:hidden" />
              <Twitter :size="18" class="hidden sm:block" />
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="text-sm sm:text-base font-bold mb-4 sm:mb-6 uppercase tracking-widest text-accent-gold">Navigation</h3>
          <ul class="space-y-2.5 sm:space-y-4 text-xs sm:text-sm text-gray-400">
            <li><router-link to="/" class="hover:text-white transition-colors">Accueil</router-link></li>
            <li><router-link to="/products" class="hover:text-white transition-colors">Boutique</router-link></li>
            <li><router-link to="/about" class="hover:text-white transition-colors">À Propos</router-link></li>
            <li><router-link to="/collections" class="hover:text-white transition-colors">Collections</router-link></li>
            <li><router-link to="/contact" class="hover:text-white transition-colors">Contact</router-link></li>
          </ul>
        </div>

        <!-- Help -->
        <div>
          <h3 class="text-sm sm:text-base font-bold mb-4 sm:mb-6 uppercase tracking-widest text-accent-gold">Aide</h3>
          <ul class="space-y-2.5 sm:space-y-4 text-xs sm:text-sm text-gray-400">
            <li><a href="#" class="hover:text-white transition-colors">Livraison & Retours</a></li>
            <li><a href="#" class="hover:text-white transition-colors">Guide des tailles</a></li>
            <li><a href="#" class="hover:text-white transition-colors">FAQ</a></li>
            <li><a href="#" class="hover:text-white transition-colors">Conditions Générales</a></li>
            <li><a href="#" class="hover:text-white transition-colors">Confidentialité</a></li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div class="col-span-2 md:col-span-1">
          <h3 class="text-sm sm:text-base font-bold mb-4 sm:mb-6 uppercase tracking-widest text-accent-gold">Contact</h3>
          <ul class="space-y-3 sm:space-y-4 text-xs sm:text-sm text-gray-400">
            <li class="flex items-start space-x-3">
              <MapPin :size="16" class="text-accent-gold shrink-0 mt-0.5 sm:hidden" />
              <MapPin :size="18" class="text-accent-gold shrink-0 mt-0.5 hidden sm:block" />
              <span>Douala, Cameroun<br/>Quartier Akwa, Rue Toyota</span>
            </li>
            <li class="flex items-center space-x-3">
              <Phone :size="16" class="text-accent-gold shrink-0 sm:hidden" />
              <Phone :size="18" class="text-accent-gold shrink-0 hidden sm:block" />
              <span>+237 600 000 000</span>
            </li>
            <li class="flex items-center space-x-3">
              <Mail :size="16" class="text-accent-gold shrink-0 sm:hidden" />
              <Mail :size="18" class="text-accent-gold shrink-0 hidden sm:block" />
              <span class="break-all">contact@stellawabo.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="pt-6 sm:pt-8 border-t border-gray-800 flex flex-col space-y-4 sm:flex-row sm:space-y-0 justify-between items-center">
        <p class="text-[10px] sm:text-xs text-gray-500 text-center sm:text-left">
          © {{ currentYear }} Stella Wabo Group Sarl. Tous droits réservés.
        </p>
        <div class="flex items-center space-x-4 sm:space-x-6">
          <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" class="h-3 sm:h-4 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" class="h-4 sm:h-6 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" class="h-3 sm:h-4 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer" />
        </div>
      </div>
    </div>
  </footer>
</template>
