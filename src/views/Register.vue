<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { Loader2, AlertCircle } from 'lucide-vue-next'

const router = useRouter()
const authStore = useAuthStore()

const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const error = ref('')

const handleRegister = async () => {
  error.value = ''
  if (!name.value || !email.value || !password.value || !confirmPassword.value) {
    error.value = 'Veuillez remplir tous les champs'
    return
  }

  if (password.value !== confirmPassword.value) {
    error.value = 'Les mots de passe ne correspondent pas'
    return
  }

  try {
    await authStore.register({
      name: name.value,
      email: email.value,
      password: password.value,
      password_confirmation: confirmPassword.value
    })
    router.push('/')
  } catch (e) {
    error.value = e.response?.data?.message || 'Une erreur est survenue lors de l\'inscription'
  }
}
</script>

<template>
  <div class="min-h-screen pt-20 flex items-center justify-center bg-gray-50 px-4">
    <div class="glass w-full max-w-md p-8 sm:p-10 rounded-2xl shadow-xl animate-fade-in">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-serif font-bold mb-2">Créer un compte</h1>
        <p class="text-gray-500">Rejoignez l'univers Stella Wabo</p>
      </div>

      <form @submit.prevent="handleRegister" class="space-y-5">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Nom complet</label>
          <input 
            v-model="name"
            type="text" 
            class="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent-gold focus:ring-1 focus:ring-accent-gold outline-none transition-all"
            placeholder="Stella Wabo"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
          <input 
            v-model="email"
            type="email" 
            class="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent-gold focus:ring-1 focus:ring-accent-gold outline-none transition-all"
            placeholder="votre@email.com"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Mot de passe</label>
          <input 
            v-model="password"
            type="password" 
            class="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent-gold focus:ring-1 focus:ring-accent-gold outline-none transition-all"
            placeholder="••••••••"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Confirmer le mot de passe</label>
          <input 
            v-model="confirmPassword"
            type="password" 
            class="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-accent-gold focus:ring-1 focus:ring-accent-gold outline-none transition-all"
            placeholder="••••••••"
          />
        </div>

        <div v-if="error" class="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm flex items-center space-x-2">
          <AlertCircle :size="18" />
          <span>{{ error }}</span>
        </div>

        <button 
          type="submit" 
          :disabled="authStore.loading"
          class="w-full bg-accent-gold text-white py-3.5 rounded-lg font-bold hover:bg-luxury-gold transition-all duration-300 flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
        >
          <Loader2 v-if="authStore.loading" class="animate-spin mr-2" :size="20" />
          <span>{{ authStore.loading ? 'Création en cours...' : 'S\'inscrire' }}</span>
        </button>
      </form>

      <div class="mt-8 text-center text-sm text-gray-500">
        Déjà un compte ? 
        <router-link to="/login" class="text-accent-gold font-bold hover:underline">
          Se connecter
        </router-link>
      </div>
    </div>
  </div>
</template>
