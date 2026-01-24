<script setup>
import { ref } from 'vue'
import { 
  LayoutDashboard, 
  Package, 
  BarChart3, 
  Settings, 
  LogOut, 
  User,
  Bell,
  Menu,
  X,
  ChevronRight
} from 'lucide-vue-next'

const isSidebarOpen = ref(false)

const menuItems = [
  { name: 'Vue d\'ensemble', icon: LayoutDashboard, path: '/admin' },
  { name: 'Gestion de Stock', icon: Package, path: '/admin/inventory' },
  { name: 'Comptabilité', icon: BarChart3, path: '/admin/accounting' },
  { name: 'Paramètres', icon: Settings, path: '/admin/settings' },
]

const closeSidebar = () => {
  isSidebarOpen.value = false
}
</script>

<template>
  <div class="flex min-h-screen bg-gray-50 -mt-20">
    <!-- Mobile Overlay -->
    <transition
      enter-active-class="transition-opacity duration-300"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-200"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div 
        v-if="isSidebarOpen" 
        class="fixed inset-0 bg-black/50 z-40 lg:hidden"
        @click="closeSidebar"
      ></div>
    </transition>

    <!-- Admin Sidebar -->
    <aside 
      :class="[
        'fixed lg:static inset-y-0 left-0 w-64 bg-luxury-black text-white z-50 flex flex-col transform transition-transform duration-300 ease-out lg:transform-none',
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      ]"
    >
      <div class="p-6 sm:p-8 pb-8 sm:pb-12 flex items-center justify-between">
        <h2 class="text-lg sm:text-xl font-serif font-bold tracking-tighter">
          STELLA <span class="gold-text">ADMIN</span>
        </h2>
        <button 
          @click="closeSidebar"
          class="lg:hidden text-gray-400 hover:text-white p-1"
        >
          <X :size="20" />
        </button>
      </div>

      <nav class="flex-grow px-3 sm:px-4 overflow-y-auto">
        <ul class="space-y-1 sm:space-y-2">
          <li v-for="item in menuItems" :key="item.path">
            <router-link 
              :to="item.path"
              @click="closeSidebar"
              class="flex items-center space-x-3 px-3 sm:px-4 py-3 rounded-lg transition-all text-sm sm:text-base"
              active-class="bg-accent-gold text-white font-bold"
              :class="item.path === '/admin/settings' ? 'text-gray-500 hover:text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'"
            >
              <component :is="item.icon" :size="18" class="sm:hidden" />
              <component :is="item.icon" :size="20" class="hidden sm:block" />
              <span>{{ item.name }}</span>
              <ChevronRight :size="16" class="ml-auto opacity-0 group-hover:opacity-100" />
            </router-link>
          </li>
        </ul>
      </nav>

      <div class="p-4 sm:p-6 border-t border-white/5">
        <router-link 
          to="/" 
          @click="closeSidebar"
          class="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors px-3 sm:px-4 py-2 text-sm sm:text-base"
        >
          <LogOut :size="18" class="sm:hidden" />
          <LogOut :size="20" class="hidden sm:block" />
          <span>Quitter l'Admin</span>
        </router-link>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-grow flex flex-col pt-20 w-full lg:w-auto">
      <!-- Top Header -->
      <header class="h-14 sm:h-16 md:h-20 bg-white border-b border-gray-100 flex items-center justify-between px-4 sm:px-6 md:px-8 shrink-0">
        <div class="flex items-center space-x-3 sm:space-x-4">
          <button 
            @click="isSidebarOpen = true"
            class="lg:hidden text-gray-600 hover:text-accent-gold p-1.5"
          >
            <Menu :size="22" />
          </button>
          <h1 class="text-sm sm:text-base md:text-lg font-bold text-gray-800 truncate">
            <span class="hidden sm:inline">Panneau de Contrôle </span>Stella Wabo
          </h1>
        </div>
        
        <div class="flex items-center space-x-3 sm:space-x-4 md:space-x-6">
          <button class="text-gray-400 hover:text-accent-gold transition-colors relative p-1.5">
            <Bell :size="18" class="sm:hidden" />
            <Bell :size="20" class="hidden sm:block" />
            <span class="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <div class="h-8 sm:h-10 w-px bg-gray-100 hidden sm:block"></div>
          <div class="flex items-center space-x-2 sm:space-x-3">
            <div class="text-right hidden md:block">
              <p class="text-xs font-bold">Admin Stella</p>
              <p class="text-[10px] text-gray-400">Directrice Générale</p>
            </div>
            <div class="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-accent-gold/20 flex items-center justify-center text-accent-gold">
              <User :size="16" class="sm:hidden" />
              <User :size="20" class="hidden sm:block" />
            </div>
          </div>
        </div>
      </header>

      <!-- Page Content -->
      <div class="p-4 sm:p-6 md:p-8 overflow-y-auto flex-grow">
        <router-view />
      </div>
    </main>
  </div>
</template>
