<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { Loader2, AlertCircle } from 'lucide-vue-next'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const error = ref('')

const handleLogin = async () => {
  error.value = ''
  if (!email.value || !password.value) {
    error.value = 'Veuillez remplir tous les champs'
    return
  }

  try {
    await authStore.login({
      email: email.value,
      password: password.value
    })
    router.push('/')
  } catch (e) {
    error.value = 'Email ou mot de passe incorrect'
  }
}
</script>

<template>
  <div class="min-h-screen pt-20 flex items-center justify-center bg-gray-50 px-4">
    <div class="glass w-full max-w-md p-8 sm:p-10 rounded-2xl shadow-xl animate-fade-in">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-serif font-bold mb-2">Bon retour</h1>
        <p class="text-gray-500">Connectez-vous à votre compte Stella Wabo</p>
      </div>

      <form @submit.prevent="handleLogin" class="space-y-6">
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
          <span>{{ authStore.loading ? 'Connexion en cours...' : 'Se connecter' }}</span>
        </button>
      </form>

      <div class="mt-8 text-center text-sm text-gray-500">
        Pas encore de compte ? 
        <router-link to="/register" class="text-accent-gold font-bold hover:underline">
          Créer un compte
        </router-link>
      </div>
    </div>
  </div>
</template>
