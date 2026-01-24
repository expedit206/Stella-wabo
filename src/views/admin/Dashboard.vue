<script setup>
import { 
  TrendingUp, 
  Users, 
  ShoppingBag, 
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
  ArrowRight,
  Clock,
  Package
} from 'lucide-vue-next'
import { useAdminStore } from '../../stores/admin'

const adminStore = useAdminStore()

const stats = [
  { name: 'Ventes Totales', value: '4,250,000', unit: 'FCFA', icon: Wallet, change: '+12.5%', isUp: true },
  { name: 'Commandes', value: '156', unit: '', icon: ShoppingBag, change: '+5.2%', isUp: true },
  { name: 'Clients Actifs', value: '1,204', unit: '', icon: Users, change: '+18.7%', isUp: true },
  { name: 'Conversion', value: '3.4', unit: '%', icon: TrendingUp, change: '-0.4%', isUp: false },
]
</script>

<template>
  <div class="space-y-4 sm:space-y-6 md:space-y-8">
    <div class="flex flex-col gap-2 sm:gap-3 md:gap-4">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
        <div>
          <h2 class="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-gray-900">Bienvenue, Stella</h2>
          <p class="text-gray-500 text-xs sm:text-sm md:text-base">Voici un aperçu de l'activité de votre entreprise.</p>
        </div>
        <div class="flex items-center space-x-2 sm:space-x-3">
          <span class="text-[10px] sm:text-xs font-bold text-gray-400 uppercase tracking-widest">Mise à jour:</span>
          <span class="text-[10px] sm:text-xs font-bold flex items-center">
            <Clock :size="12" class="mr-1 sm:hidden" />
            <Clock :size="14" class="mr-1 hidden sm:block" /> 14:35
          </span>
        </div>
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
      <div v-for="stat in stats" :key="stat.name" class="bg-white p-3 sm:p-4 md:p-6 rounded-xl sm:rounded-2xl shadow-sm border border-gray-100">
        <div class="flex items-center justify-between mb-2 sm:mb-3 md:mb-4">
          <div class="p-2 sm:p-3 bg-gray-50 rounded-lg sm:rounded-xl text-accent-gold">
            <component :is="stat.icon" :size="18" class="sm:hidden" />
            <component :is="stat.icon" :size="24" class="hidden sm:block" />
          </div>
          <div 
            :class="[
              'flex items-center text-[10px] sm:text-xs font-bold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full',
              stat.isUp ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
            ]"
          >
            <component :is="stat.isUp ? ArrowUpRight : ArrowDownRight" :size="12" class="sm:hidden mr-0.5" />
            <component :is="stat.isUp ? ArrowUpRight : ArrowDownRight" :size="14" class="hidden sm:block mr-1" />
            {{ stat.change }}
          </div>
        </div>
        <p class="text-gray-500 text-[10px] sm:text-xs md:text-sm font-medium truncate">{{ stat.name }}</p>
        <p class="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mt-0.5 sm:mt-1">
          {{ stat.value }}<span class="text-xs sm:text-sm font-normal text-gray-400 ml-1">{{ stat.unit }}</span>
        </p>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
      <!-- Recent Transactions -->
      <div class="lg:col-span-2 bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div class="p-4 sm:p-5 md:p-6 border-b border-gray-50 flex items-center justify-between">
          <h3 class="font-bold text-gray-900 text-sm sm:text-base">Transactions Récentes</h3>
          <button class="text-[10px] sm:text-xs text-accent-gold font-bold hover:underline">Voir tout</button>
        </div>
        
        <!-- Mobile Cards View -->
        <div class="sm:hidden divide-y divide-gray-50">
          <div v-for="t in adminStore.transactions" :key="t.id" class="p-4 flex items-center justify-between">
            <div class="flex items-center space-x-3">
              <div class="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-[10px] font-bold">
                {{ t.customer.split(' ')[0][0] }}{{ t.customer.split(' ')[1] ? t.customer.split(' ')[1][0] : '' }}
              </div>
              <div>
                <p class="text-sm font-bold">{{ t.customer }}</p>
                <p class="text-[10px] text-gray-400">{{ t.date }}</p>
              </div>
            </div>
            <div class="text-right">
              <p class="text-sm font-bold">{{ t.amount.toLocaleString() }}</p>
              <span 
                class="text-[9px] uppercase font-bold px-1.5 py-0.5 rounded"
                :class="{
                  'bg-green-100 text-green-700': t.status === 'Complété',
                  'bg-yellow-100 text-yellow-700': t.status === 'En attente',
                  'bg-red-100 text-red-700': t.status === 'Remboursé'
                }"
              >
                {{ t.status }}
              </span>
            </div>
          </div>
        </div>

        <!-- Desktop Table View -->
        <div class="hidden sm:block overflow-x-auto">
          <table class="w-full text-left">
            <thead>
              <tr class="text-[10px] text-gray-400 uppercase tracking-widest border-b border-gray-50">
                <th class="px-4 md:px-6 py-3 md:py-4">Client</th>
                <th class="px-4 md:px-6 py-3 md:py-4">Date</th>
                <th class="px-4 md:px-6 py-3 md:py-4">Montant</th>
                <th class="px-4 md:px-6 py-3 md:py-4">Statut</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-50">
              <tr v-for="t in adminStore.transactions" :key="t.id" class="hover:bg-gray-50 transition-colors">
                <td class="px-4 md:px-6 py-3 md:py-4">
                  <div class="flex items-center space-x-2 sm:space-x-3">
                    <div class="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gray-100 flex items-center justify-center text-[10px] sm:text-xs font-bold">
                      {{ t.customer.split(' ')[0][0] }}{{ t.customer.split(' ')[1] ? t.customer.split(' ')[1][0] : '' }}
                    </div>
                    <span class="text-xs sm:text-sm font-bold">{{ t.customer }}</span>
                  </div>
                </td>
                <td class="px-4 md:px-6 py-3 md:py-4 text-xs sm:text-sm text-gray-500">{{ t.date }}</td>
                <td class="px-4 md:px-6 py-3 md:py-4 text-xs sm:text-sm font-bold">{{ t.amount.toLocaleString() }} FCFA</td>
                <td class="px-4 md:px-6 py-3 md:py-4">
                  <span 
                    class="text-[9px] sm:text-[10px] uppercase font-bold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded"
                    :class="{
                      'bg-green-100 text-green-700': t.status === 'Complété',
                      'bg-yellow-100 text-yellow-700': t.status === 'En attente',
                      'bg-red-100 text-red-700': t.status === 'Remboursé'
                    }"
                  >
                    {{ t.status }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      

      <!-- Inventory Alert -->
      <div class="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-5 md:p-6 flex flex-col">
        <h3 class="font-bold text-gray-900 mb-4 sm:mb-5 md:mb-6 text-sm sm:text-base">Alertes Stock</h3>
        <div class="space-y-4 sm:space-y-5 md:space-y-6 flex-grow">
          <div class="flex items-center justify-between p-3 sm:p-4 bg-red-50 rounded-lg sm:rounded-xl border border-red-100">
            <div class="flex items-center space-x-2 sm:space-x-3">
              <div class="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center">
                <Package :size="16" class="sm:hidden" />
                <Package :size="20" class="hidden sm:block" />
              </div>
              <div>
                <p class="text-xs sm:text-sm font-bold text-red-900">Rupture imminente</p>
                <p class="text-[10px] sm:text-xs text-red-600">3 produits en stock bas</p>
              </div>
            </div>
            <router-link to="/admin/inventory" class="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-red-600 hover:bg-red-600 hover:text-white transition-all">
              <ArrowRight :size="14" class="sm:hidden" />
              <ArrowRight :size="16" class="hidden sm:block" />
            </router-link>
          </div>

          <div class="space-y-3 sm:space-y-4">
            <div v-for="p in [1, 2, 3]" :key="p" class="flex items-center justify-between text-xs sm:text-sm">
              <div class="flex items-center space-x-2 sm:space-x-3">
                <div class="w-8 h-8 sm:w-10 sm:h-10 bg-gray-50 rounded"></div>
                <div>
                  <p class="font-medium text-xs sm:text-sm">Bague Saphir Bleu</p>
                  <p class="text-[10px] sm:text-xs text-gray-400">SKU: SW-R-001</p>
                </div>
              </div>
              <span class="text-red-500 font-bold text-xs sm:text-sm">2 restants</span>
            </div>
          </div>
        </div>
        <router-link 
          to="/admin/inventory" 
          class="mt-4 sm:mt-6 md:mt-8 w-full py-2.5 sm:py-3 bg-luxury-black text-white text-xs sm:text-sm font-bold uppercase tracking-widest hover:bg-black transition-all text-center rounded-lg sm:rounded-none"
        >
          Gérer le stock
        </router-link>
      </div>
    </div>
  </div>
</template>
