<script setup>
import { onMounted, computed } from "vue";
import {
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  Download,
  Calendar,
  Wallet,
  PieChart,
  Loader2,
} from "lucide-vue-next";
import { useAdminStore } from "../../stores/admin";

const adminStore = useAdminStore();

onMounted(() => {
  adminStore.fetchDashboardData();
});

const revenueData = computed(() => adminStore.revenueData);
const salesByCategory = computed(() => adminStore.salesByCategory);
const totalRevenue = computed(() => adminStore.totalRevenue);
const totalExpenses = computed(() => adminStore.totalExpenses);
const netProfit = computed(() => adminStore.netProfit);

// Calculer le pourcentage de la catégorie Bijoux pour le graphique circulaire
const bijouxPercentage = computed(() => {
  const total =
    salesByCategory.value["Bijoux"] + salesByCategory.value["Accessoires"];
  return Math.round((salesByCategory.value["Bijoux"] / total) * 100);
});
</script>

<template>
  <div class="space-y-4 sm:space-y-6 md:space-y-8">
    <div
      class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4"
    >
      <div>
        <h2
          class="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-gray-900"
        >
          Comptabilité
        </h2>
        <p class="text-gray-500 text-xs sm:text-sm md:text-base">
          Suivez vos revenus et la rentabilité.
        </p>
      </div>
      <div class="flex items-center gap-2 sm:gap-3">
        <button
          class="flex items-center space-x-1.5 sm:space-x-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-white border border-gray-200 text-gray-600 rounded-lg sm:rounded-xl hover:bg-gray-50 transition-all font-bold text-xs sm:text-sm"
        >
          <Calendar :size="14" class="sm:hidden" />
          <Calendar :size="18" class="hidden sm:block" />
          <span>Ce Mois</span>
        </button>
        <button
          class="flex items-center space-x-1.5 sm:space-x-2 px-3 sm:px-6 py-2 sm:py-3 bg-luxury-black text-white font-bold rounded-lg sm:rounded-xl hover:bg-black transition-all shadow-lg text-xs sm:text-sm"
        >
          <Download :size="14" class="sm:hidden" />
          <Download :size="20" class="hidden sm:block" />
          <span class="hidden xs:inline">Rapport</span>
          <span class="xs:hidden">PDF</span>
        </button>
      </div>
    </div>

    <!-- Financial Overview -->
    <div
      class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 md:gap-6 lg:gap-8"
    >
      <div
        class="bg-luxury-black p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl text-white relative overflow-hidden group"
      >
        <div
          class="absolute right-[-20px] top-[-20px] opacity-10 group-hover:scale-110 transition-transform duration-700"
        >
          <Wallet :size="100" class="sm:hidden" />
          <Wallet :size="150" class="hidden sm:block" />
        </div>
        <p class="text-gray-400 text-xs sm:text-sm font-medium mb-1 sm:mb-2">
          Revenu Total (MTD)
        </p>
        <div
          v-if="adminStore.loading"
          class="animate-pulse h-8 w-32 bg-gray-700/50 rounded mb-4"
        ></div>
        <h3
          v-else
          class="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 md:mb-6"
        >
          {{ totalRevenue.toLocaleString() }}
          <span class="text-sm sm:text-base font-normal text-gray-400"
            >FCFA</span
          >
        </h3>
        <div
          class="flex items-center text-green-400 text-xs sm:text-sm font-bold"
        >
          <ArrowUpRight :size="14" class="sm:hidden mr-1" />
          <ArrowUpRight :size="18" class="hidden sm:block mr-1" />
          <span>+24.8% vs mois dernier</span>
        </div>
      </div>

      <div
        class="bg-white p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl border border-gray-100 shadow-sm"
      >
        <p class="text-gray-500 text-xs sm:text-sm font-medium mb-1 sm:mb-2">
          Dépenses Opérationnelles
        </p>
        <div
          v-if="adminStore.loading"
          class="animate-pulse h-8 w-32 bg-gray-200 rounded mb-4"
        ></div>
        <h3
          v-else
          class="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 md:mb-6 text-gray-900"
        >
          {{ totalExpenses.toLocaleString() }}
          <span class="text-sm sm:text-base font-normal text-gray-400"
            >FCFA</span
          >
        </h3>
        <div
          class="flex items-center text-red-500 text-xs sm:text-sm font-bold"
        >
          <ArrowDownRight :size="14" class="sm:hidden mr-1" />
          <ArrowDownRight :size="18" class="hidden sm:block mr-1" />
          <span>+5.2% vs mois dernier</span>
        </div>
      </div>

      <div
        class="bg-white p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl border border-gray-100 shadow-sm sm:col-span-2 md:col-span-1"
      >
        <p class="text-gray-500 text-xs sm:text-sm font-medium mb-1 sm:mb-2">
          Bénéfice Net
        </p>
        <div
          v-if="adminStore.loading"
          class="animate-pulse h-8 w-32 bg-gray-200 rounded mb-4"
        ></div>
        <h3
          v-else
          class="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 md:mb-6 text-accent-gold"
        >
          {{ netProfit.toLocaleString() }}
          <span class="text-sm sm:text-base font-normal text-gray-400"
            >FCFA</span
          >
        </h3>
        <div
          class="flex items-center text-green-500 text-xs sm:text-sm font-bold"
        >
          <ArrowUpRight :size="14" class="sm:hidden mr-1" />
          <ArrowUpRight :size="18" class="hidden sm:block mr-1" />
          <span>+32.1% vs mois dernier</span>
        </div>
      </div>
    </div>

    <!-- Charts -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
      <!-- Revenue Chart -->
      <div
        class="bg-white p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl border border-gray-100 shadow-sm"
      >
        <div class="flex items-center justify-between mb-6 sm:mb-8 md:mb-10">
          <h3
            class="font-bold text-gray-900 flex items-center text-sm sm:text-base"
          >
            <BarChart3 :size="16" class="sm:hidden mr-2 text-accent-gold" />
            <BarChart3
              :size="18"
              class="hidden sm:block mr-2 text-accent-gold"
            />
            Courbe des Revenus
          </h3>
          <span
            class="text-[9px] sm:text-xs text-gray-400 font-bold uppercase tracking-widest"
            >Jan - Mai 2026</span
          >
        </div>

        <div
          class="h-40 sm:h-52 md:h-64 flex items-end justify-around px-2 sm:px-4"
        >
          <div
            v-for="d in revenueData"
            :key="d.month"
            class="flex flex-col items-center space-y-2 sm:space-y-4 group flex-1 max-w-16"
          >
            <div
              class="text-[9px] sm:text-[10px] font-bold text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              {{ (d.revenue / 1000000).toFixed(1) }}M
            </div>
            <div
              class="w-6 sm:w-8 md:w-12 bg-accent-gold/10 group-hover:bg-accent-gold transition-colors duration-300 rounded-t-lg relative"
              :style="{ height: (d.revenue / 4000000) * 150 + 'px' }"
            >
              <div
                v-if="
                  d.revenue === Math.max(...revenueData.map((r) => r.revenue))
                "
                class="absolute -top-8 sm:-top-10 left-1/2 -translate-x-1/2 bg-luxury-black text-white text-[8px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 sm:py-1 rounded whitespace-nowrap"
              >
                Pic
              </div>
            </div>
            <span class="text-[10px] sm:text-xs font-bold text-gray-500">{{
              d.month
            }}</span>
          </div>
        </div>
      </div>

      <!-- Pie Chart -->
      <div
        class="bg-white p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl border border-gray-100 shadow-sm"
      >
        <div class="flex items-center justify-between mb-6 sm:mb-8 md:mb-10">
          <h3
            class="font-bold text-gray-900 flex items-center text-sm sm:text-base"
          >
            <PieChart :size="16" class="sm:hidden mr-2 text-accent-gold" />
            <PieChart
              :size="18"
              class="hidden sm:block mr-2 text-accent-gold"
            />
            Répartition des Ventes
          </h3>
          <button
            class="text-[9px] sm:text-xs text-gray-400 hover:text-accent-gold transition-colors font-bold uppercase tracking-widest"
          >
            Détails
          </button>
        </div>

        <div
          class="flex flex-col sm:flex-row items-center justify-around gap-6 sm:gap-4"
        >
          <!-- Circular Chart -->
          <div class="relative w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48">
            <svg class="w-full h-full" viewBox="0 0 36 36">
              <path
                class="text-gray-100"
                stroke-width="3"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                class="text-accent-gold"
                stroke-width="3"
                stroke-dasharray="70, 100"
                stroke-linecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                class="text-luxury-black"
                stroke-width="3"
                stroke-dasharray="30, 100"
                stroke-dashoffset="-70"
                stroke-linecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div
              v-if="!adminStore.loading"
              class="absolute inset-0 flex flex-col items-center justify-center text-center"
            >
              <span class="text-xl sm:text-2xl font-bold"
                >{{ bijouxPercentage }}%</span
              >
              <span
                class="text-[9px] sm:text-[10px] text-gray-400 uppercase font-bold"
                >Bijoux</span
              >
            </div>
          </div>

          <div class="space-y-3 sm:space-y-4 w-full sm:w-auto">
            <div
              class="flex items-center justify-between sm:justify-start gap-4 sm:gap-8"
            >
              <div class="flex items-center space-x-2">
                <div
                  class="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-accent-gold rounded-full"
                ></div>
                <span class="text-xs sm:text-sm font-medium text-gray-600"
                  >Bijoux</span
                >
              </div>
              <span
                v-if="!adminStore.loading"
                class="font-bold text-xs sm:text-base"
                >{{ salesByCategory.Bijoux.toLocaleString() }}
                <span class="text-[9px] sm:text-xs font-normal text-gray-400"
                  >FCFA</span
                ></span
              >
            </div>
            <div
              class="flex items-center justify-between sm:justify-start gap-4 sm:gap-8"
            >
              <div class="flex items-center space-x-2">
                <div
                  class="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-luxury-black rounded-full"
                ></div>
                <span class="text-xs sm:text-sm font-medium text-gray-600"
                  >Accessoires</span
                >
              </div>
              <span
                v-if="!adminStore.loading"
                class="font-bold text-xs sm:text-base"
                >{{ salesByCategory.Accessoires.toLocaleString() }}
                <span class="text-[9px] sm:text-xs font-normal text-gray-400"
                  >FCFA</span
                ></span
              >
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
