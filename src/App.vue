<script setup>
import { onMounted } from "vue";
import Header from "./components/layout/Header.vue";
import Footer from "./components/layout/Footer.vue";
import { useAuthStore } from "./stores/auth";

const authStore = useAuthStore();

onMounted(() => {
  if (authStore.token) {
    authStore.fetchUser();
  }
});
</script>

<template>
  <div class="flex flex-col font-sans">
    <Header />

    <main class="flex-grow pt-20 min-h-screen">
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
      <Footer />
    </main>
  </div>
</template>

<style>
.container {
  max-width: 1400px;
}
</style>
