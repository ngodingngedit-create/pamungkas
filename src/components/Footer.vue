<script setup>
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="social-links">
        <a href="#" class="social-icon" aria-label="Instagram">
          <img src="https://cdn-icons-png.flaticon.com/512/1384/1384063.png" alt="IG">
        </a>
        <a href="#" class="social-icon" aria-label="YouTube">
          <img src="https://cdn-icons-png.flaticon.com/512/1384/1384060.png" alt="YT">
        </a>
        <a href="#" class="social-icon" aria-label="Spotify">
          <img src="https://cdn-icons-png.flaticon.com/512/1384/1384061.png" alt="Spotify">
        </a>
        <a href="#" class="social-icon" aria-label="TikTok">
          <img src="https://cdn-icons-png.flaticon.com/512/3046/3046121.png" alt="TikTok">
        </a>
      </div>
      <div class="copyright">
        <p>© 2025 Pamungkas. All Rights Reserved.</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: #D1D5DB;
  padding: 60px 0 40px;
  border-top-left-radius: 60px;
  border-top-right-radius: 60px;
  margin-top: 50px;
}

.social-links {
  display: flex;
  justify-content: center;
  gap: 30px;
  margin-bottom: 40px;
}

.social-icon {
  width: 40px;
  height: 40px;
  background: #333;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.3s ease, background 0.3s ease;
}

.social-icon img {
  width: 20px;
  height: 20px;
  filter: invert(1);
}

.social-icon:hover {
  transform: translateY(-5px);
  background: #000;
}

.copyright {
  text-align: center;
  color: #555;
  font-size: 0.9rem;
  font-weight: 600;
}

@media (max-width: 768px) {
  .footer {
    border-top-left-radius: 40px;
    border-top-right-radius: 40px;
    padding: 40px 0 30px;
  }
}
</style>
