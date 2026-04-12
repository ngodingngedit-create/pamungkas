<script setup>
import { ref, computed } from 'vue'

const selectedAlbum = ref(null)

const albums = [
  {
    id: '1Rey8BJT0RtzfDfxGjnp23',
    title: 'Hardcore Romance',
    year: '2024',
    type: 'ALBUM',
    image: '/Discography/Hardcore_Romance_Album.jpg',
    theme: '#8b1d1d',
    tracks: [
      { id: 1, title: 'One Bad Day', duration: '03:54' },
      { id: 2, title: 'Wanna Be Yours', duration: '03:09' },
      { id: 3, title: 'New Feeling', duration: '04:17' },
      { id: 4, title: 'Putus', duration: '03:33' },
      { id: 5, title: 'I Love About You', duration: '03:45' },
      { id: 6, title: 'Fight Some More', duration: '04:10' },
      { id: 7, title: 'Let Me Cry', duration: '03:55' },
      { id: 8, title: 'Riddle of The Night', duration: '03:20' },
      { id: 9, title: 'Outro II', duration: '02:45' }
    ]
  },
  {
    id: '6QbD7E9xoYfoWdw4pID4TG',
    title: 'Live at Birdy South East Asia Tour',
    year: '2023',
    type: 'ALBUM',
    image: '/Discography/live_birdy_south_east_asia_tour.jpg',
    theme: '#1d2d8b',
    tracks: [
      { id: 1, title: 'Intro (Live)', duration: '02:10' },
      { id: 2, title: 'Birdy (Live)', duration: '04:20' },
      { id: 3, title: 'Deeper (Live)', duration: '03:55' },
      { id: 4, title: 'A Day That Feels Better (Live)', duration: '04:05' },
      { id: 5, title: 'Modern Love (Live)', duration: '04:15' },
      { id: 6, title: 'Flying Solo (Live)', duration: '03:50' },
      { id: 7, title: 'To the Bone (Live)', duration: '05:40' },
      { id: 8, title: 'One Only (Live)', duration: '04:30' },
      { id: 9, title: 'Monolog (Live)', duration: '03:45' },
      { id: 10, title: 'Jealousy (Live)', duration: '04:00' },
      { id: 11, title: 'Closure (Live)', duration: '04:10' },
      { id: 12, title: 'Still Can\'t Call Your Name (Live)', duration: '04:05' },
      { id: 13, title: 'Be Okay Again Today (Live)', duration: '03:55' },
      { id: 14, title: 'Kenangan Manis (Live)', duration: '04:20' },
      { id: 15, title: 'Sorry (Live)', duration: '03:40' },
      { id: 16, title: 'I Love You but I\'m Letting Go (Live)', duration: '04:15' },
      { id: 17, title: 'The Retirement of U (Live)', duration: '03:50' },
      { id: 18, title: 'Break It (Live)', duration: '03:30' },
      { id: 19, title: 'Wait a Minute (Live)', duration: '03:45' },
      { id: 20, title: 'Bottle Me Your Tears (Live)', duration: '04:00' },
      { id: 21, title: 'Bambina (Live)', duration: '03:35' },
      { id: 22, title: 'Slow Down (Live)', duration: '03:50' },
      { id: 23, title: 'Boy (Live)', duration: '03:25' },
      { id: 24, title: 'We\'ll Carry On (Live)', duration: '03:40' },
      { id: 25, title: 'Purple Sigh (Live)', duration: '04:05' },
      { id: 26, title: 'Trust Me With This (Live)', duration: '03:55' },
      { id: 27, title: 'Happy Birthday to You (Live)', duration: '04:10' },
      { id: 28, title: 'Please Baby Please (Live)', duration: '03:45' },
      { id: 29, title: 'Birdy (Outro) (Live)', duration: '02:50' },
      { id: 30, title: 'To the Bone (Encore)', duration: '06:10' }
    ]
  },
  {
    id: '7kN3KT4Oz7Mk4pbq3Iyjes',
    title: 'Kemarin EP',
    year: '2022',
    type: 'EP',
    image: '/Discography/Kemarin_EP.jpg',
    theme: '#4a4a4a',
    tracks: [
      { id: 1, title: 'Kemarin', duration: '04:05' },
      { id: 2, title: 'Siapa', duration: '03:50' },
      { id: 3, title: 'Hanya Sekedar', duration: '04:10' },
      { id: 4, title: 'Kemarin (Acoustic)', duration: '04:15' },
      { id: 5, title: 'Siapa (Instrumental)', duration: '03:50' },
      { id: 6, title: 'Kemarin (Piano)', duration: '04:00' }
    ]
  },
  {
    id: '2HYOVJPNLbSIeDDcNfC1wn',
    title: 'Birdy',
    year: '2022',
    type: 'ALBUM',
    image: '/Discography/birdy.jpg',
    theme: '#2a3a2a',
    tracks: [
      { id: 1, title: 'A Day That Feels Better', duration: '03:55' },
      { id: 2, title: '(Beep)', duration: '01:10' },
      { id: 3, title: 'Trust Me with This (Mama)', duration: '04:15' },
      { id: 4, title: 'Purple Sigh', duration: '04:05' },
      { id: 5, title: 'Happy Birthday to You', duration: '04:20' },
      { id: 6, title: 'Please Baby Please', duration: '03:45' },
      { id: 7, title: 'Jealousy', duration: '03:55' },
      { id: 8, title: 'I Got to Get You', duration: '04:05' },
      { id: 9, title: 'Intro VI', duration: '02:15' },
      { id: 10, title: 'Birdy', duration: '03:40' }
    ]
  },
  {
    id: '5lR0Xp2wBooYN0kyX2OmSM',
    title: 'Solipsism 0.2',
    year: '2021',
    type: 'ALBUM',
    image: '/Discography/solipsism_0.2.jpg',
    theme: '#1a1a1a',
    tracks: [
      { id: 1, title: 'Queen of the Hearts (0.2)', duration: '04:05' },
      { id: 2, title: 'Intentions (0.2)', duration: '03:55' },
      { id: 3, title: 'Be My Friend (0.2)', duration: '03:45' },
      { id: 4, title: 'Live Forever (0.2)', duration: '04:10' },
      { id: 5, title: 'Deeper (0.2)', duration: '03:35' },
      { id: 6, title: 'Be Okay Again Today (0.2)', duration: '04:15' },
      { id: 7, title: 'Higher Than Ever (0.2)', duration: '04:00' },
      { id: 8, title: 'Riding the Wave (0.2)', duration: '03:50' },
      { id: 9, title: 'Still Can\'t Call Your Name (0.2)', duration: '04:05' },
      { id: 10, title: 'I Don\'t Wanna Be Alone (0.2)', duration: '03:55' },
      { id: 11, title: 'Closure (0.2)', duration: '04:20' },
      { id: 12, title: 'Hello', duration: '03:45' }
    ]
  },
  {
    id: '2Ga3Rz0EzKlrLu9O0fssat',
    title: 'Solipsism',
    year: '2020',
    type: 'ALBUM',
    image: '/Discography/Solipsism_Album.jpg',
    theme: '#1d4d8b',
    tracks: [
      { id: 1, title: 'Queen of the Hearts', duration: '03:58' },
      { id: 2, title: 'Intentions', duration: '03:45' },
      { id: 3, title: 'Be My Friend', duration: '03:40' },
      { id: 4, title: 'Live Forever', duration: '04:05' },
      { id: 5, title: 'Deeper', duration: '03:30' },
      { id: 6, title: 'Be Okay Again Today', duration: '04:12' },
      { id: 7, title: 'Higher Than Ever', duration: '03:55' },
      { id: 8, title: 'Riding the Wave', duration: '03:45' },
      { id: 9, title: 'Still Can\'t Call Your Name', duration: '04:01' },
      { id: 10, title: 'I Don\'t Wanna Be Alone', duration: '03:50' },
      { id: 11, title: 'Closure', duration: '04:15' }
    ]
  },
  {
    id: '1znZ2qpOhUgg3Czvn8RsbE',
    title: 'The End of Flying Solo Era',
    year: '2020',
    type: 'LIVE ALBUM',
    image: '/Discography/the_end_of_flying_solo.jpg',
    theme: '#8b6d1d',
    tracks: [
      { id: 1, title: 'Modern Love (Live)', duration: '04:10' },
      { id: 2, title: 'Flying Solo (Live)', duration: '04:30' },
      { id: 3, title: 'The Retirement of U (Live)', duration: '03:55' },
      { id: 4, title: 'Break It (Live)', duration: '03:40' },
      { id: 5, title: 'To the Bone (Live)', duration: '05:50' },
      { id: 6, title: 'Lover Stay (Live)', duration: '04:20' },
      { id: 7, title: 'One Only (Live)', duration: '04:40' },
      { id: 8, title: 'Kenangan Manis (Live)', duration: '04:15' },
      { id: 9, title: 'Sorry (Live)', duration: '03:45' },
      { id: 10, title: 'Monolog (Live)', duration: '03:50' }
    ]
  },
  {
    id: '3t9eDgCGMPyUHXiXV3751c',
    title: 'Walk the Talk (Remix)',
    year: '2019',
    type: 'REMIX ALBUM',
    image: '/Discography/Walk_the_Talk_(Remix)_Album.jpg',
    theme: '#4d1d8b',
    tracks: [
      { id: 1, title: 'Walk The Talk (Remix)', duration: '03:30' },
      { id: 2, title: 'Sorry (Remix)', duration: '03:45' },
      { id: 3, title: 'One Only (Remix)', duration: '04:10' },
      { id: 4, title: 'Wait a Minute (Remix)', duration: '03:55' },
      { id: 5, title: 'Kenangan Manis (Remix)', duration: '04:00' },
      { id: 6, title: 'Monolog (Remix)', duration: '03:50' }
    ]
  },
  {
    id: '3gQluhXKeHIlIjYbMSBXyr',
    title: 'Flying Solo',
    year: '2019',
    type: 'ALBUM',
    image: '/Discography/Flying_solo.jpg',
    theme: '#2d6d8b',
    tracks: [
      { id: 1, title: 'Intro III', duration: '02:05' },
      { id: 2, title: 'Modern Love', duration: '04:05' },
      { id: 3, title: 'Flying Solo', duration: '03:55' },
      { id: 4, title: 'The Retirement of U', duration: '04:00' },
      { id: 5, title: 'Break It', duration: '03:45' },
      { id: 6, title: 'Intro IV', duration: '01:50' },
      { id: 7, title: 'To the Bone', duration: '05:44' },
      { id: 8, title: 'Nice Day', duration: '03:35' },
      { id: 9, title: 'Lover Stay', duration: '04:15' },
      { id: 10, title: 'Untitled', duration: '03:20' }
    ]
  },
  {
    id: '6CYiVTU1drHMvGHgMHmLQZ',
    title: 'Walk the Talk',
    year: '2018',
    type: 'ALBUM',
    image: '/Discography/walk_the_talk.jpg',
    theme: '#1a1a1a',
    tracks: [
      { id: 1, title: 'Intro I', duration: '01:55' },
      { id: 2, title: 'Walk The Talk', duration: '03:40' },
      { id: 3, title: 'We\'ll Carry On', duration: '04:10' },
      { id: 4, title: 'Boy', duration: '03:30' },
      { id: 5, title: 'Sorry', duration: '03:45' },
      { id: 6, title: 'One Only', duration: '04:18' },
      { id: 7, title: 'Wait a Minute', duration: '04:05' },
      { id: 8, title: 'Kenangan Manis', duration: '04:25' },
      { id: 9, title: 'Jejak', duration: '03:55' },
      { id: 10, title: 'Bottle Me Your Tears', duration: '04:12' },
      { id: 11, title: 'Slow Down', duration: '03:45' },
      { id: 12, title: 'Bambina', duration: '03:20' },
      { id: 13, title: 'Intro II', duration: '01:40' },
      { id: 14, title: 'I Love You but I\'m Letting Go', duration: '04:08' },
      { id: 15, title: 'Once', duration: '03:50' },
      { id: 16, title: 'Monolog', duration: '03:45' }
    ]
  }
]

const openAlbum = (album) => {
  selectedAlbum.value = album
  document.body.style.overflow = 'hidden'
}

const closeModal = () => {
  selectedAlbum.value = null
  document.body.style.overflow = 'auto'
}

const openExternal = (platform, albumId) => {
  if (platform === 'spotify') {
    window.open(`https://open.spotify.com/album/${albumId}`, '_blank')
  } else if (platform === 'apple') {
    window.open(`https://music.apple.com/id/artist/pamungkas/1344463404`, '_blank')
  }
}

const currentTrack = ref(null)

const playTrack = (track) => {
  currentTrack.value = track
}
</script>

<template>
  <section id="discography" class="discography">
    <div class="container relative">
      <div class="discography-header">
        <h2>DISCOGRAPHY</h2>
        <p class="section-subtitle">Official Albums and Releases</p>
      </div>
      
      <div class="album-grid">
        <div 
          v-for="album in albums" 
          :key="album.id" 
          class="album-card"
          @click="openAlbum(album)"
        >
          <div class="card-cover-container">
            <img :src="album.image" :alt="album.title" class="card-image">
            <div class="hover-wash">
              <div class="play-indicator">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                  <path d="M8 5v14l11-7z"></path>
                </svg>
              </div>
            </div>
          </div>
          <div class="card-body">
            <div class="album-meta-tag">{{ album.type }} • {{ album.year }}</div>
            <h3 class="album-name">{{ album.title }}</h3>
            <p class="artist-slug">Pamungkas</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Redesigned detail Modal (Elevated Version) -->
    <Transition name="modal-scale">
      <div v-if="selectedAlbum" class="modal-root" @click.self="closeModal">
        <button class="modal-dismiss" @click="closeModal">
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>

        <div class="modal-immersive-shell">
          <!-- Dynamic Atmospheric Backdrop -->
          <div class="atmospheric-bg" :style="{ backgroundImage: `url(${selectedAlbum.image})` }"></div>
          
          <div class="modal-content-flex">
            <!-- Left Side: Immersive Art & Controls -->
            <div class="album-hero-section">
              <div class="floating-art-wrapper">
                <img :src="selectedAlbum.image" :alt="selectedAlbum.title" class="hero-art">
              </div>
              <div class="hero-text">
                <div class="badge-row">
                  <span class="type-badge">{{ selectedAlbum.type }}</span>
                  <span class="year-badge">{{ selectedAlbum.year }}</span>
                </div>
                <h2>{{ selectedAlbum.title }}</h2>
                <p class="performer-name">Pamungkas</p>
              </div>
              
              <div class="hero-player-controls">
                <button class="primary-play-btn" @click="openExternal('spotify', selectedAlbum.id)">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M8 5v14l11-7z"></path></svg>
                  <span>PLAY ON SPOTIFY</span>
                </button>
                <div class="control-row">
                  <button class="secondary-ctrl"><svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"></path></svg></button>
                  <button class="secondary-ctrl"><svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M6 18l8.5-6L6 6zM16 6h2v12h-2z"></path></svg></button>
                  <button class="secondary-ctrl"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"></path></svg></button>
                </div>
              </div>
            </div>

            <!-- Right Side: Tracklist & Platforms -->
            <div class="album-detail-section">
              <div class="section-block">
                <h4 class="block-title">TRACKLIST</h4>
                <div class="modern-track-list">
                  <div 
                    v-for="track in selectedAlbum.tracks" 
                    :key="track.id" 
                    class="track-item" 
                    :class="{ 'track-playing': currentTrack && currentTrack.id === track.id }"
                    @click="playTrack(track)"
                  >
                    <div class="track-index">
                      <span v-if="currentTrack && currentTrack.id === track.id" class="playing-bars">
                        <span></span><span></span><span></span>
                      </span>
                      <span v-else>{{ track.id.toString().padStart(2, '0') }}</span>
                    </div>
                    <div class="track-main">
                      <div class="name">{{ track.title }}</div>
                      <div class="sub">Pamungkas</div>
                    </div>
                    <div class="track-duration">{{ track.duration }}</div>
                  </div>
                </div>
              </div>

              <!-- Socials & Streaming Section -->
              <div class="section-block socials-streaming">
                <div class="platforms-container">
                  <div class="platforms-group">
                    <h4 class="block-title">LISTEN ON</h4>
                    <div class="platform-badges-grid">
                      <button class="minimal-platform-btn spotify" @click="openExternal('spotify', selectedAlbum.id)">
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.49 17.306c-.215.353-.674.464-1.026.25-2.812-1.722-6.353-2.112-10.518-1.157-.404.093-.81-.157-.903-.56-.093-.404.157-.81.56-.903 4.56-1.042 8.468-.593 11.637 1.35.352.214.463.673.25 1.02zm.93-3.26c-.27.44-.848.58-1.288.31-3.218-1.977-8.125-2.55-11.93-1.396-.5.15-1.03-.13-1.18-.63-.15-.5.13-1.03.63-1.18 4.34-1.317 9.77-.66 13.46 1.61.44.27.58.84.31 1.28zm.083-3.376C12.915 8.423 7.14 8.23 3.8 9.245c-.516.156-1.066-.14-1.222-.656-.156-.516.14-1.066.656-1.222 3.844-1.167 10.218-.946 14.343 1.503.464.276.615.877.34 1.34-.275.464-.876.615-1.34.34z"/>
                        </svg>
                        <span>Spotify</span>
                      </button>
                      <button class="minimal-platform-btn apple" @click="openExternal('apple', selectedAlbum.id)">
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.1 2.48-1.34.03-1.77-.79-3.29-.79-1.53 0-2.01.77-3.27.82-1.31.05-2.31-1.32-3.13-2.53C4.21 17.01 2.92 12.18 4.59 9.28c.83-1.44 2.32-2.36 3.95-2.38 1.24-.02 2.41.83 3.17.83.76 0 2.18-.99 3.65-.84 1.23.05 2.35.49 3.14 1.15-1.35.81-2.22 2.22-2.21 3.93.01 2.05 1.68 3.03 3.42 3.23-.42 1.51-1.29 3-2.21 4.5zM15.42 6.51c.01-1.5.83-2.92 1.83-3.86.33-.29.62-.51.98-.79-.04 1.62-.83 3.16-1.81 4.33-.31.32-.6.55-.98.81l-.02-.49z"/>
                        </svg>
                        <span>Apple</span>
                      </button>
                    </div>
                  </div>

                  <div class="platforms-group">
                    <h4 class="block-title">STAY CONNECTED</h4>
                    <div class="social-pills">
                      <a href="https://www.instagram.com/pamunqkas/" target="_blank" class="social-pill">
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
                          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                        </svg>
                      </a>
                      <a href="https://x.com/pamungkas" target="_blank" class="social-pill">
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
                        </svg>
                      </a>
                      <a href="https://www.youtube.com/@Pamungkas" target="_blank" class="social-pill">
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </section>
</template>

<style scoped>
.discography {
  padding: 80px 0;
  background: var(--bg-color);
}

.discography-header {
  text-align: center;
  margin-bottom: 60px;
}

.discography-header h2 {
  font-family: var(--font-display);
  font-size: 1.8rem;
  font-weight: 300;
  text-transform: uppercase;
  letter-spacing: 0.3em;
  color: #fff;
}

.section-subtitle {
  color: #888;
  font-weight: 700;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  margin-top: 8px;
}

.album-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 20px;
}

.album-card {
  cursor: pointer;
  transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
}

.album-card:hover {
  transform: translateY(-15px);
}

.card-cover-container {
  position: relative;
  aspect-ratio: 1/1;
  border-radius: 4px; /* Harder edge for minimalist feel */
  overflow: hidden;
  margin-bottom: 20px;
  background: #111;
  box-shadow: 0 10px 30px rgba(0,0,0,0.5);
}

.card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.8s cubic-bezier(0.23, 1, 0.32, 1);
}

.album-card:hover .card-image {
  transform: scale(1.1);
}

.hover-wash {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.4s ease;
}

.album-card:hover .hover-wash {
  opacity: 1;
}

.play-indicator {
  width: 50px;
  height: 50px;
  background: #fff;
  color: #000;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transform: scale(0.6);
  transition: transform 0.4s cubic-bezier(0.23, 1, 0.32, 1);
}

.album-card:hover .play-indicator {
  transform: scale(1);
}

.card-body {
  text-align: left;
}

.album-meta-tag {
  font-size: 0.65rem;
  font-weight: 800;
  color: #555;
  margin-bottom: 8px;
  letter-spacing: 0.1em;
}

.album-name {
  font-size: 0.95rem;
  font-weight: 900;
  font-family: var(--font-display);
  font-style: italic;
  letter-spacing: -0.01em;
  color: #fff;
  line-height: 1.1;
  margin-bottom: 3px;
}

.artist-slug {
  font-size: 0.75rem;
  color: #666;
  font-weight: 600;
}

/* Modal Root & Shell */
.modal-root {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.95);
  backdrop-filter: blur(10px);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.modal-dismiss {
  position: absolute;
  top: 30px;
  right: 30px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #fff;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10001;
  transition: all 0.3s ease;
}

.modal-dismiss:hover {
  background: #fff;
  color: #000;
  transform: rotate(90deg);
}

.modal-immersive-shell {
  width: 95vw;
  max-width: 1100px;
  height: 85vh;
  background: #000;
  border-radius: 40px;
  overflow: hidden;
  position: relative;
  display: flex;
  box-shadow: 0 50px 100px rgba(0,0,0,0.8);
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.atmospheric-bg {
  position: absolute;
  inset: -20px;
  background-size: cover;
  background-position: center;
  filter: blur(60px) brightness(0.4) saturate(1.5);
  opacity: 0.6;
  z-index: 0;
}

.modal-content-flex {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 420px 1fr;
  width: 100%;
}

/* Left Side: Hero Section */
.album-hero-section {
  padding: 60px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  background: linear-gradient(to right, rgba(0,0,0,0.5), transparent);
}

.floating-art-wrapper {
  width: 280px;
  aspect-ratio: 1/1;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 30px 60px rgba(0,0,0,0.6);
  margin-bottom: 40px;
  transform: perspective(1000px) rotateY(-5deg);
  transition: transform 0.8s ease;
}

.modal-root:hover .floating-art-wrapper {
  transform: perspective(1000px) rotateY(0deg);
}

.hero-art {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.badge-row {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-bottom: 15px;
}

.type-badge, .year-badge {
  background: rgba(255,255,255,0.1);
  padding: 4px 12px;
  border-radius: 100px;
  font-size: 0.7rem;
  font-weight: 800;
  color: #fff;
  letter-spacing: 0.1em;
  border: 1px solid rgba(255,255,255,0.1);
}

.hero-text h2 {
  font-size: 2.2rem;
  font-weight: 900;
  font-family: var(--font-display);
  font-style: italic;
  letter-spacing: -0.04em;
  margin-bottom: 8px;
  line-height: 1.1;
}

.performer-name {
  font-size: 1.1rem;
  font-weight: 600;
  color: #eee;
  opacity: 0.8;
  margin-bottom: 40px;
}

.primary-play-btn {
  background: #fff;
  color: #000;
  padding: 14px 22px; /* Smaller as requested */
  border-radius: 100px;
  font-size: 0.8rem;
  font-weight: 900;
  display: flex;
  align-items: center;
  gap: 10px;
  width: auto;
  min-width: 200px;
  justify-content: center;
  margin-bottom: 20px;
  transition: all 0.3s ease;
}

.primary-play-btn:hover {
  transform: scale(1.05);
  box-shadow: 0 10px 30px rgba(255,255,255,0.3);
}

.control-row {
  display: flex;
  gap: 20px;
  justify-content: center;
}

.secondary-ctrl {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.1);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.secondary-ctrl:hover {
  background: rgba(255,255,255,0.15);
  transform: translateY(-2px);
}

/* Right Side: Details Section */
.album-detail-section {
  padding: 60px;
  background: rgba(0,0,0,0.2);
  display: flex;
  flex-direction: column;
  gap: 40px;
  overflow-y: auto;
}

/* Custom Scrollbar */
.album-detail-section::-webkit-scrollbar { width: 4px; }
.album-detail-section::-webkit-scrollbar-track { background: transparent; }
.album-detail-section::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 10px; }

.block-title {
  font-size: 0.75rem;
  font-weight: 800;
  color: #666;
  letter-spacing: 0.2em;
  margin-bottom: 25px;
}

.modern-track-list {
  display: flex;
  flex-direction: column;
}

.track-item {
  display: flex;
  align-items: center;
  padding: 12px 10px;
  border-bottom: 1px solid rgba(255,255,255,0.03);
  cursor: pointer;
  transition: all 0.2s ease;
  border-radius: 8px;
}

.track-item:hover {
  background: rgba(255,255,255,0.05);
  padding-left: 15px;
}

.track-index {
  width: 40px;
  font-size: 0.8rem;
  font-weight: 800;
  color: #444;
}

.track-main {
  flex: 1;
}

.track-main .name {
  font-size: 0.95rem;
  font-weight: 700;
  color: #eee;
}

.track-main .sub {
  font-size: 0.75rem;
  color: #666;
}

.track-duration {
  font-size: 0.8rem;
  font-weight: 600;
  color: #666;
}

.track-playing {
  background: rgba(255, 255, 255, 0.08) !important;
}

.track-playing .track-main .name {
  color: #fff;
}

.playing-bars {
  display: flex;
  align-items: flex-end;
  gap: 2px;
  height: 12px;
}

.playing-bars span {
  width: 2px;
  background: #fff;
  animation: barBounce 0.8s ease infinite;
  transform-origin: bottom;
}

.playing-bars span:nth-child(2) { animation-delay: 0.2s; }
.playing-bars span:nth-child(3) { animation-delay: 0.4s; }

@keyframes barBounce {
  0%, 100% { transform: scaleY(0.4); }
  50% { transform: scaleY(1); }
}

.socials-streaming {
  margin-top: auto;
  padding-top: 30px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.platforms-container {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.platform-badges-grid {
  display: flex;
  gap: 12px;
}

.minimal-platform-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 12px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  color: #fff;
  font-size: 0.8rem;
  font-weight: 700;
  transition: all 0.3s ease;
}

.minimal-platform-btn:hover {
  background: #fff;
  color: #000;
  transform: translateY(-2px);
}

.social-pills {
  display: flex;
  gap: 12px;
}

.social-pill {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  color: #fff;
  transition: all 0.3s ease;
}

.social-pill:hover {
  background: #fff;
  color: #000;
  transform: scale(1.1);
}

/* Transitions */
.modal-scale-enter-active, .modal-scale-leave-active { transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1); }
.modal-scale-enter-from { opacity: 0; transform: scale(0.95); }
.modal-scale-leave-to { opacity: 0; transform: scale(1.05); }

@media (max-width: 1024px) {
  .album-grid { grid-template-columns: repeat(3, 1fr); }
  .modal-content-flex { grid-template-columns: 1fr; }
  .modal-immersive-shell { height: 90vh; }
  .album-hero-section { padding: 40px; }
}

@media (max-width: 768px) {
  .discography {
    padding: 30px 0; /* Removed extra space */
  }
  
  .discography-header {
    margin-bottom: 30px; /* Reduced gap */
  }

  .album-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
  }
  
  .album-name {
    font-size: 0.85rem;
  }

  .modal-dismiss { top: 15px; right: 15px; width: 40px; height: 40px; }
  .album-hero-section { padding: 30px; }
  .floating-art-wrapper { width: 180px; }
  .hero-text h2 { font-size: 1.8rem; }
  .primary-play-btn { min-width: 180px; }
}
</style>
