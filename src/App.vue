<script setup>
import Navbar from './components/Navbar.vue'
import Hero from './components/Hero.vue'
import Merchandise from './components/Merchandise.vue'
import Schedule from './components/Schedule.vue'
import Discography from './components/Discography.vue'
import Footer from './components/Footer.vue'
</script>

<template>
  <div class="app">
    <Navbar />
    <main>
      <Hero id="home" />
      <Merchandise id="merchandise" />
      <Schedule id="schedule" />
      <Discography id="discography" />
    </main>
    <Footer />
  </div>
</template>

<style>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
}
</style>
