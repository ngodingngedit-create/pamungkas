<script setup>
const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Merchandise', href: '#merchandise' },
  { name: 'Schedule', href: '#schedule' },
  { name: 'Discography', href: '#discography' }
]

const socialLinks = [
  { name: 'Instagram', href: 'https://www.instagram.com/pamunqkas/', icon: 'M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z M17.5 6.5h.01' },
  { name: 'YouTube', href: 'https://www.youtube.com/@Pamungkas', icon: 'M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2C1 8.12 1 12 1 12s0 3.88.42 5.58a2.78 2.78 0 0 0 1.94 2c1.72.42 8.6.42 8.6.42s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2C23 15.88 23 12 23 12s0-3.88-.42-5.58z M9.75 15.02V8.98L15.36 12l-5.61 3.02z' },
  { name: 'Apple Music', href: 'https://music.apple.com/id/artist/pamungkas/1344463404', icon: 'M18.71 19.5c-.83 1.24-1.71 2.45-3.1 2.48-1.34.03-1.77-.79-3.29-.79-1.53 0-2.01.77-3.27.82-1.31.05-2.31-1.32-3.13-2.53C4.21 17.01 2.92 12.18 4.59 9.28c.83-1.44 2.32-2.36 3.95-2.38 1.24-.02 2.41.83 3.17.83.76 0 2.18-.99 3.65-.84 1.23.05 2.35.49 3.14 1.15-1.35.81-2.22 2.22-2.21 3.93.01 2.05 1.68 3.03 3.42 3.23-.42 1.51-1.29 3-2.21 4.5zM15.42 6.51c.01-1.5.83-2.92 1.83-3.86.33-.29.62-.51.98-.79-.04 1.62-.83 3.16-1.81 4.33-.31.32-.6.55-.98.81l-.02-.49z' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@pamungkas', icon: 'M9 12a4 4 0 1 0 4 4V4h5a4 4 0 0 0 4 4' }
]

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <footer class="footer">
    <div class="footer-glow"></div>
    <div class="container">
      <div class="footer-top">
        <!-- <h1 class="footer-logo">PAMUNGKAS</h1> -->
      </div>
      
      <div class="footer-grid">
        <div class="footer-col">
          <h4 class="col-title">QUICK LINKS</h4>
          <ul class="footer-links">
            <li v-for="link in navLinks" :key="link.name">
              <a :href="link.href">{{ link.name }}</a>
            </li>
          </ul>
        </div>
        
        <div class="footer-col">
          <h4 class="col-title">CONNECT</h4>
          <div class="social-grid">
            <a v-for="social in socialLinks" 
               :key="social.name" 
               :href="social.href" 
               class="social-link-btn" 
               :aria-label="social.name"
               target="_blank">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" v-if="social.name === 'Instagram'">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path :d="social.icon"></path>
              </svg>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" v-else>
                <path :d="social.icon"></path>
              </svg>
            </a>
          </div>
        </div>
        
        <!-- <div class="footer-col news-col"> -->
          <!-- <h4 class="col-title">NEWSLETTER</h4> -->
          <!-- <p class="newsletter-desc">Subscribe to get the latest tour dates and merchandise drops.</p> -->
          <!-- <div class="newsletter-form">
            <input type="email" placeholder="Email address" class="newsletter-input">
            <button class="newsletter-submit">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </div> -->
        <!-- </div> -->
      </div>
      
      <div class="footer-bottom">
        <p class="copyright">© 2025 Pamungkas. All Rights Reserved. Built for the era.</p>
        <!-- <button class="back-to-top" @click="scrollToTop">
          <span>BACK TO TOP</span>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3">
            <polyline points="18 15 12 9 6 15"></polyline>
          </svg>
        </button> -->
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--bg-color);
  padding: 100px 0 40px;
  position: relative;
  overflow: hidden;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.footer-glow {
  position: absolute;
  top: -150px;
  left: 50%;
  transform: translateX(-50%);
  width: 60%;
  height: 300px;
  background: radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%);
  pointer-events: none;
}

.footer-top {
  text-align: center;
  margin-bottom: 80px;
}

/* .footer-logo {
  font-family: var(--font-display);
  font-size: 8vw;
  font-weight: 900;
  font-style: italic;
  letter-spacing: -0.05em;
  color: rgba(255, 255, 255, 0.05);
  line-height: 0.8;
  user-select: none;
} */

.footer-grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1.5fr;
  gap: 60px;
  margin-bottom: 80px;
}

/* .col-title {
  font-family: var(--font-display);
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.2em;
  color: #555;
  margin-bottom: 25px;
  text-transform: uppercase;
} */

.footer-links li {
  margin-bottom: 12px;
}

.footer-links a {
  font-size: 0.95rem;
  font-weight: 600;
  color: #888;
  transition: all 0.3s ease;
}

.footer-links a:hover {
  color: #fff;
  padding-left: 8px;
}

.social-grid {
  display: flex;
  gap: 15px;
}

.social-link-btn {
  width: 44px;
  height: 44px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #888;
  transition: all 0.3s cubic-bezier(0.23, 1, 0.32, 1);
}

.social-link-btn:hover {
  background: #fff;
  color: #000;
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.3);
}

/* .newsletter-desc {
  color: #888;
  font-size: 0.9rem;
  line-height: 1.6;
  margin-bottom: 20px;
}

.newsletter-form {
  display: flex;
  gap: 10px;
  background: rgba(255, 255, 255, 0.03);
  padding: 6px;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.newsletter-input {
  flex: 1;
  background: transparent;
  border: none;
  padding: 10px 15px;
  color: #fff;
  font-family: inherit;
  font-size: 0.9rem;
  outline: none;
} */

/* .newsletter-input::placeholder {
  color: #444;
}

.newsletter-submit {
  width: 42px;
  height: 42px;
  background: #fff;
  color: #000;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.newsletter-submit:hover {
  transform: scale(1.05);
  box-shadow: 0 0 15px rgba(255,255,255,0.2);
} */

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  padding-top: 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.copyright {
  color: #444;
  font-size: 0.8rem;
  font-weight: 500;
}

.back-to-top {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #666;
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  transition: all 0.3s ease;
}

.back-to-top:hover {
  color: #fff;
  transform: translateY(-3px);
}

@media (max-width: 991px) {
  .footer-grid {
    grid-template-columns: 1fr 1fr;
    gap: 40px;
  }
  .news-col {
    grid-column: span 2;
  }
}

@media (max-width: 768px) {
  .footer {
    padding: 60px 0 30px;
  }
  .footer-logo {
    font-size: 12vw;
  }
  .footer-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  .news-col {
    grid-column: span 1;
  }
  .footer-bottom {
    flex-direction: column;
    gap: 20px;
    text-align: center;
  }
}
</style>
