<script setup>
</script>

<template>
  <section class="hero">
    <video autoplay muted loop playsinline class="bg-video">
      <source src="/mp4/pamungkas.mp4" type="video/mp4" />
    </video>
    <div class="hero-overlay"></div>
    <div class="hero-bottom-fade"></div>
    <div class="hero-content">
      <h1 class="hero-title">Pamungkas</h1>
    </div>
  </section>
</template>

<style scoped>
.hero {
  height: 100vh;
  width: 100%;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  padding: 0; /* Clear global section padding */
}

.bg-video {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) scale(1.5); /* Scaled even further to crop baked-in letterboxing */
  width: 100%;
  height: 100%;
  min-width: 100vw;
  min-height: 100vh;
  object-fit: cover;
  z-index: 0;
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.4);
  z-index: 1;
}

.hero-bottom-fade {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 50vh; /* Deep overlap for ultra-smooth transition */
  background: linear-gradient(to bottom, transparent, #151515 80%, #151515 100%);
  z-index: 2;
  pointer-events: none;
}

.hero-content {
  position: relative;
  z-index: 10;
  text-align: center;
  margin-top: -40px;
  padding: 0 20px;
}

.hero-title {
  font-family: var(--font-display);
  font-size: 10vw;
  font-weight: 900;
  font-style: italic;
  color: #fff;
  text-transform: uppercase;
  letter-spacing: -0.05em;
  line-height: 0.8;
  opacity: 0.9;
  text-shadow: 0 20px 50px rgba(0,0,0,0.5);
  animation: fadeIn 1.5s ease-out forwards;
}

@media (max-width: 768px) {
  .hero {
    height: 100dvh;
  }

  .bg-video {
    transform: translate(-50%, -50%) scale(2.5); /* Massive scale for mobile to ensure portrait crop */
    height: 100dvh;
  }

  .hero-content {
    margin-top: 60px; /* Moved down to avoid navbar clash */
  }
  
  .hero-title {
    font-size: 14vw;
    letter-spacing: -0.02em;
  }
}
</style>