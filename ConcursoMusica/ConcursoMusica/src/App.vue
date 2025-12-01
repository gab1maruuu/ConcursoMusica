<script setup>
import { onMounted } from 'vue'
import Header from '../componentes/header.vue'
import Footer from '../componentes/footer.vue'

onMounted(() => {
  sessionStorage.clear()
  localStorage.clear()
})
</script>

<template>
  <div class="layout">
    <Header />
    <div class="contenido">
      <router-view />
    </div>
    <Footer />
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.contenido {
  flex: 1;
}

html, body {
  height: 100%;
  margin: 0;
  padding: 0;
}
</style>