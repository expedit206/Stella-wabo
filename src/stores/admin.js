import { defineStore } from 'pinia'
import api from '../services/api'

export const useAdminStore = defineStore('admin', {
  state: () => ({
    transactions: [
      { id: 1, date: '2026-01-15', customer: 'Alice M.', amount: 150000, status: 'Complété', type: 'Vente' },
      { id: 2, date: '2026-01-16', customer: 'Jean D.', amount: 85000, status: 'En attente', type: 'Vente' },
      { id: 3, date: '2026-01-17', customer: 'Marie K.', amount: 120000, status: 'Complété', type: 'Vente' },
      { id: 4, date: '2026-01-18', customer: 'Paul B.', amount: 45000, status: 'Remboursé', type: 'Remboursement' },
      { id: 5, date: '2026-01-20', customer: 'Fournisseur A', amount: 500000, status: 'Complété', type: 'Dépense' },
    ],
    revenueData: [
      { month: 'Jan', revenue: 1200000, expenses: 400000 },
      { month: 'Feb', revenue: 1900000, expenses: 600000 },
      { month: 'Mar', revenue: 1500000, expenses: 450000 },
      { month: 'Apr', revenue: 2200000, expenses: 700000 },
      { month: 'May', revenue: 3000000, expenses: 900000 },
    ],
    salesByCategory: {
      'Bijoux': 2975000,
      'Accessoires': 1275000
    },
    loading: false,
    error: null
  }),

  getters: {
    totalRevenue: (state) => state.transactions
      .filter(t => t.type === 'Vente' && t.status === 'Complété')
      .reduce((sum, t) => sum + t.amount, 0),
      
    totalExpenses: (state) => state.transactions
      .filter(t => t.type === 'Dépense' && t.status === 'Complété')
      .reduce((sum, t) => sum + t.amount, 0),

    netProfit: (state) => {
        const revenue = state.transactions
            .filter(t => t.type === 'Vente' && t.status === 'Complété')
            .reduce((sum, t) => sum + t.amount, 0);
        const expenses = state.transactions
            .filter(t => t.type === 'Dépense' && t.status === 'Complété')
            .reduce((sum, t) => sum + t.amount, 0);
        return revenue - expenses;
    },

    recentTransactions: (state) => state.transactions.slice(0, 5).reverse()
  },

  actions: {
    // Simulation d'appel API pour l'instant
    async fetchDashboardData() {
      this.loading = true
      try {
        // Simuler un délai réseau
        await new Promise(resolve => setTimeout(resolve, 800)) 
        // À remplacer par de vrais appels API :
        // const response = await api.get('/admin/dashboard')
        // this.transactions = response.data.transactions
        // etc.
      } catch (err) {
        this.error = err.message
      } finally {
        this.loading = false
      }
    },

    async fetchRevenueStats(period = 'month') {
        // Logique pour filtrer ou récupérer des stats spécifiques
    }
  }
})
