<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'

const schedules = [
  {
    id: 1,
    title: 'Kota Pekalongan',
    subtitle: 'Romansa Terbaik @dpte',
    image: '/schedule/Hai, Kota Pekalongan! 💞Waktunya siapin romansa terbaik kalian untuk kita lepas bersama di @dpte.jpg',
    type: 'image',
    date: new Date('2026-04-09')
  },
  {
    id: 2,
    title: 'Special New Year Show',
    subtitle: 'Big B Setlist Terbaik',
    image: '/schedule/1 Januari 2026! Special show @pamunqkas dengan setlist terbaik untuk kalian semua hanya di Big B.mp4',
    type: 'video',
    date: new Date('2026-01-01')
  },
  {
    id: 3,
    title: 'LineUp Formasi',
    subtitle: 'Milenial to Gen Z',
    image: '/schedule/Agak serem liat formasi LineUp nya 😭🥹Semua segment masuk nihh, mulai dari Milenial ke Gen Z, d.jpg',
    type: 'image',
    date: new Date('2026-05-10')
  },
  {
    id: 4,
    title: 'To The Bone Facts',
    subtitle: 'Fakta di balik lagu',
    image: '/schedule/Ternyata di balik “To The Bone” ada fakta yang bikin HAH HEH HOH 😯.jpg',
    type: 'image',
    date: new Date('2026-12-31') // Distant
  }
]

const showFullSchedule = ref(false)
const selectedDateId = ref(10)
const today = new Date('2026-04-10')

// Countdown Logic
const countdown = ref({ days: 0, hours: 0, minutes: 0, seconds: 0 })
let timerInterval = null

const calculateCountdown = () => {
  const active = perfDates.find(d => d.id === selectedDateId.value)
  if (!active || !active.fullDate) return

  const target = new Date(active.fullDate)
  // Assume events start at 16:00 for the countdown
  target.setHours(16, 0, 0)
  
  const now = new Date()
  const diff = target.getTime() - now.getTime()

  if (diff <= 0) {
    countdown.value = { days: 0, hours: 0, minutes: 0, seconds: 0 }
    return
  }

  countdown.value = {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60)
  }
}

const startTimer = () => {
  if (timerInterval) clearInterval(timerInterval)
  calculateCountdown()
  timerInterval = setInterval(calculateCountdown, 1000)
}

onMounted(() => {
  startTimer()
})

onUnmounted(() => {
  if (timerInterval) clearInterval(timerInterval)
})

watch(selectedDateId, () => {
  calculateCountdown()
})

const perfDates = [
  { id: 3, day: 'JUM', date: '3', status: 'available', location: 'Jakarta, Indonesia', fullDate: new Date('2026-04-03'), time: '18:00 - 22:00 WIB', organizer: 'PAMUNGKAS MGMT' },
  { id: 4, day: 'SAB', date: '4', status: 'available', location: 'Bandung, Indonesia', fullDate: new Date('2026-04-04'), time: '17:00 - 23:00 WIB', organizer: 'Kolektix Ent.' },
  { id: 5, day: 'MIN', date: '5', status: 'available', location: 'Surabaya, Indonesia', fullDate: new Date('2026-04-05'), time: '19:00 - 23:00 WIB', organizer: 'Jatim Promo' },
  { id: 6, day: 'SEN', date: '6', status: 'available', location: 'Malang, Indonesia', fullDate: new Date('2026-04-06'), time: '16:00 - 21:00 WIB', organizer: 'Arema Gigs' },
  { id: 7, day: 'SEL', date: '7', status: 'available', location: 'Yogyakarta, Indonesia', fullDate: new Date('2026-04-07'), time: '18:00 - 22:00 WIB', organizer: 'Jogja Fest' },
  { id: 8, day: 'RAB', date: '8', status: 'available', location: 'Semarang, Indonesia', fullDate: new Date('2026-04-08'), time: '17:00 - 22:00 WIB', organizer: 'Semarang Pride' },
  { id: 9, day: 'KAM', date: '9', status: 'available', location: 'Pekalongan, Indonesia', fullDate: new Date('2026-04-09'), time: '16:00 - 22:00 WIB', organizer: 'DPTE Terrace' },
  { id: 10, day: 'JUM', date: '10', status: 'selected', location: 'Solo, Indonesia', fullDate: new Date('2026-04-10'), time: '18:00 - 23:00 WIB', organizer: 'De Tjolomadoe' },
  { id: 11, day: 'SAB', date: '11', status: 'available', location: 'Bali, Indonesia', fullDate: new Date('2026-04-11'), time: '19:00 - 01:00 WIB', organizer: 'Bali Records' },
  { id: 12, day: 'MIN', date: '12', status: 'available', location: 'Jakarta, Indonesia', fullDate: new Date('2026-04-12'), time: '19:00 - 22:00 WIB', organizer: 'Kolektix Ent.' },
  { id: 13, day: 'SEN', date: '13', status: 'available', location: 'Jakarta, Indonesia', fullDate: new Date('2026-04-13'), time: '19:00 - 22:00 WIB', organizer: 'Kolektix Ent.' },
  { id: 14, day: 'SEL', date: '14', status: 'available', location: 'Jakarta, Indonesia', fullDate: new Date('2026-04-14'), time: '19:00 - 22:00 WIB', organizer: 'Kolektix Ent.' }
]

const getSelectedEvent = computed(() => {
  return perfDates.find(d => d.id === selectedDateId.value) || perfDates[0]
})

const showDetailModal = ref(false)

const selectDate = (id) => {
  selectedDateId.value = id
  showDetailModal.value = true
}

const toggleFullSchedule = () => {
  showFullSchedule.value = !showFullSchedule.value
}

const getActiveLocation = () => {
  const active = perfDates.find(d => d.id === selectedDateId.value)
  return active ? active.location : 'Pilih tanggal untuk melihat jadwal manggung.'
}

const nearestEvent = computed(() => {
  const futureEvents = schedules.filter(s => s.date >= today)
  if (futureEvents.length > 0) {
    return futureEvents.sort((a,b) => a.date - b.date)[0]
  }
  return schedules[0]
})

const fullScheduleData = [
  { location: 'Philippines', title: 'Round Festival', date: '18 APR' },
  { location: 'Makassar', title: 'Jangan Tunggu Aku', date: '08 MAY' },
  { location: 'Jember', title: 'Aksi Mesin', date: '23 MAY' },
  { location: 'Manado', title: 'North Live Festival', date: '30 MAY' },
  { location: 'Yogyakarta', title: 'Live Fest', date: '02 AUG' },
  { location: 'Jakarta', title: 'The Sounds Project', date: '07 AUG' },
  { location: 'Singapore', title: 'Star Theatre', date: '15 SEP' },
  { location: 'Kuala Lumpur', title: 'Zepp KL', date: '28 SEP' }
]

// Full Calendar Logic
const showCalendarModal = ref(false)
const calendarDays = computed(() => {
  const days = []
  // April 2026
  const totalDays = 30
  const startDay = 3 // Wed is 3 (Sun=0, Mon=1, Tue=2, Wed=3)
  
  // Padding for start
  for (let i = 0; i < startDay; i++) {
    days.push({ day: null, hasEvent: false })
  }
  
  for (let i = 1; i <= totalDays; i++) {
    const fullDateStr = `2026-04-${i.toString().padStart(2, '0')}`
    const event = perfDates.find(d => {
      const dStr = d.fullDate.toISOString().split('T')[0]
      return dStr === fullDateStr
    })
    days.push({ 
      day: i, 
      date: i,
      month: 'APRIL',
      fullDateStr,
      hasEvent: !!event,
      eventId: event ? event.id : null
    })
  }
  return days
})

const calendarMessage = ref('')
const handleCalendarDayClick = (day) => {
  if (!day.day) return
  if (day.hasEvent) {
    selectedDateId.value = day.eventId
    showCalendarModal.value = false
    calendarMessage.value = ''
  } else {
    calendarMessage.value = `Sesi ini belum memiliki agenda manggung terjadwal untuk tanggal ${day.day} April.`
    setTimeout(() => { calendarMessage.value = '' }, 3000)
  }
}
</script>

<template>
  <section id="schedule" class="schedule">
    <div class="container relative">
      <div class="schedule-section-header">
        <h2>Schedule</h2>
        <div class="header-meta">
          <div class="month-badge">APRIL 2026</div>
          <div class="schedule-legend">
            <!-- <span class="legend-item"><i class="dot available"></i> TERSEDIA</span>
            <span class="legend-item"><i class="dot limited"></i> TERBATAS</span>
            <span class="legend-item"><i class="dot selected"></i> PILIHANMU</span> -->
          </div>
        </div>
      </div>

      <div class="calendar-wrapper">
        <div class="calendar-flex-header">
          <div class="calendar-scroll">
            <div v-for="item in perfDates" :key="item.id" 
                 class="date-card" 
                 :class="[item.status, { 'active': selectedDateId === item.id, 'is-past': item.fullDate < today }]"
                 @click="selectedDateId = item.id">
              <span class="day-label">{{ item.day }}</span>
              <span class="date-number">{{ item.date }}</span>
            </div>
          </div>
          
          <button class="calendar-trigger-btn" @click="showCalendarModal = true">
            <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2" fill="none">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
          </button>
        </div>
        <p class="calendar-instruction">{{ getActiveLocation() }}</p>
      </div>

      <!-- Restored Event Detail Section (Inline) -->
      <div class="home-event-detail">
        <div class="event-header-row">
          <div class="event-title-meta">
            <span class="category-hint">MUSIK</span>
            <h2 class="event-main-title">{{ getSelectedEvent.location.split(',')[0] }} SHOW</h2>
          </div>
          
          <div class="event-countdown-side">
            <span class="countdown-title">EVENT DIMULAI DALAM</span>
            <div class="countdown-boxes-grid">
              <div class="timer-unit-box">
                <span class="num">{{ countdown.days }}</span>
                <span class="lab">Hari</span>
              </div>
              <div class="timer-unit-box">
                <span class="num">{{ countdown.hours }}</span>
                <span class="lab">Jam</span>
              </div>
              <div class="timer-unit-box">
                <span class="num">{{ countdown.minutes }}</span>
                <span class="lab">Menit</span>
              </div>
              <div class="timer-unit-box">
                <span class="num">{{ countdown.seconds }}</span>
                <span class="lab">Detik</span>
              </div>
            </div>
          </div>
        </div>

        <div class="event-body-grid">
          <!-- Left: Big Poster Area -->
          <div class="event-poster-column">
            <div class="poster-frame">
              <img :src="schedules[2].image" alt="Event Lineup" class="poster-image">
            </div>
            
            <!-- Added Instagram Info and Share Button below poster -->
            <div class="poster-footer-row">
              <div class="instagram-handle">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
                <span>@pamungkas</span>
              </div>
              
              <button class="btn-share-event">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5">
                  <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path>
                  <polyline points="16 6 12 2 8 6"></polyline>
                  <line x1="12" y1="2" x2="12" y2="15"></line>
                </svg>
              </button>
            </div>
          </div>

          <!-- Right: Details Area -->
          <div class="event-info-column">
            <div class="details-card-white">
              <div class="info-item">
                <div class="icon-wrap dark">
                  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2.5" fill="none">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="16" y1="2" x2="16" y2="6"></line>
                    <line x1="8" y1="2" x2="8" y2="6"></line>
                    <line x1="3" y1="10" x2="21" y2="10"></line>
                  </svg>
                </div>
                <span class="info-text-dark">{{ getSelectedEvent.date }} April 2026</span>
              </div>

              <div class="info-item">
                <div class="icon-wrap dark">
                  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2.5" fill="none">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                </div>
                <span class="info-text-dark">{{ getSelectedEvent.time }}</span>
              </div>

              <div class="info-item">
                <div class="icon-wrap dark">
                  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2.5" fill="none">
                    <circle cx="12" cy="10" r="3"></circle>
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  </svg>
                </div>
                <span class="info-text-dark">{{ getSelectedEvent.location }}</span>
              </div>

              <div class="org-box">
                <span class="label">Diselenggarakan Oleh</span>
                <span class="organizer-text-dark">{{ getSelectedEvent.organizer }}</span>
              </div>
            </div>

            <div class="action-footer">
              <button class="btn-buy-ticket-pill">Beli Tiket</button>
            </div>
          </div>
        </div>
      </div>

      <div class="btn-center">
        <button class="see-all-btn" @click="showFullSchedule = true">Lihat Semua Schedule</button>
      </div>
    </div>

    <!-- Full Schedule Overlay (Restored to List View) -->
    <div v-if="showFullSchedule" class="full-schedule-overlay">
      <div class="card-texture"></div> 
      <div class="overlay-header">
        <button class="close-overlay" @click="showFullSchedule = false">
          <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2.5" fill="none">
            <path d="M18 6L6 18M6 6l12 12"></path>
          </svg>
          BACK
        </button>
        <h2>Pamungkas Schedule</h2>
      </div>

      <div class="full-schedule-content">
        <div class="schedule-list">
          <div v-for="(item, index) in fullScheduleData" :key="index" class="wide-schedule-card">
            <div class="card-main">
              <div class="card-info">
                <span class="loc">{{ item.location }}</span>
                <span class="sep">//</span>
                <span class="tit">{{ item.title }}</span>
              </div>
              <div class="card-date">
                <span class="dt">{{ item.date }}</span>
                <div class="more-dots">
                  <span></span><span></span><span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Full Calendar Grid Modal -->
    <div v-if="showCalendarModal" class="calendar-modal-overlay" @click.self="showCalendarModal = false">
      <div class="calendar-modal-content">
        <div class="calendar-modal-header">
          <h3>APRIL 2026</h3>
          <button class="modal-close-btn" @click="showCalendarModal = false">&times;</button>
        </div>
        
        <div class="calendar-grid">
          <div v-for="day in ['S', 'M', 'T', 'W', 'T', 'F', 'S']" :key="day" class="grid-day-name">{{ day }}</div>
          <div v-for="(item, idx) in calendarDays" :key="idx" 
               class="grid-date-item" 
               :class="{ 'has-event': item.hasEvent, 'empty': !item.day, 'selected': item.eventId === selectedDateId }"
               @click="handleCalendarDayClick(item)">
            <span v-if="item.day">{{ item.day }}</span>
            <div v-if="item.hasEvent" class="event-dot"></div>
          </div>
        </div>

        <Transition name="fade">
          <div v-if="calendarMessage" class="no-event-toast">
            {{ calendarMessage }}
          </div>
        </Transition>
      </div>
    </div>
  </section>
</template>

<style scoped>
.schedule {
  position: relative;
  min-height: 500px;
  overflow: hidden;
  padding: 40px 0;
  background: var(--bg-color); /* Uniform background */
}

.relative {
  position: relative;
  z-index: 2;
}

.schedule-section-header {
  text-align: center;
  margin-bottom: 30px;
}

.schedule-section-header h2 {
  font-family: var(--font-display);
  font-size: 1.8rem;
  font-weight: 300;
  text-transform: uppercase;
  letter-spacing: 0.3em;
  margin-bottom: 15px;
  color: #fff;
  opacity: 0.9;
}

.month-badge {
  background: rgba(255, 255, 255, 0.05);
  padding: 8px 20px;
  border-radius: 4px;
  font-weight: 600;
  font-size: 0.75rem;
  color: #fff;
  border: 1px solid rgba(255,255,255,0.08);
  letter-spacing: 0.1em;
}
.header-meta {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 30px;
  flex-wrap: wrap;
}

.schedule-legend {
  display: flex;
  gap: 15px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  font-weight: 800;
  letter-spacing: 0.05em;
  color: #fff;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.dot.available { background: #fff; border: 1px solid rgba(0,0,0,0.2); }
.dot.limited { background: #ff2d55; }
.dot.selected { background: #fff; }

.calendar-wrapper {
  margin: 0 auto 20px;
  width: 100%;
  padding: 10px 0;
  border-radius: 0;
  border: none;
}

.calendar-flex-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.calendar-scroll {
  flex: 1;
  display: flex;
  gap: 12px;
  overflow-x: auto;
  padding: 5px 0 15px;
  scrollbar-width: none;
  border-right: 1px solid rgba(255, 255, 255, 0.1);
}

.calendar-trigger-btn {
  width: 60px;
  height: 100px; /* Aligned with date-card height */
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.05);
  border-radius: 16px;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  flex-shrink: 0;
}

.calendar-trigger-btn:hover {
  background: rgba(255,255,255,0.1);
  border-color: rgba(255,255,255,0.2);
  transform: translateY(-2px);
}

.date-card {
  min-width: 70px;
  height: 85px;
  background: #fff;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  color: #222;
}

.date-card.is-past {
  background: #e0e0e0;
  opacity: 0.5;
  filter: grayscale(1);
  pointer-events: none;
}

.date-card.active {
  background: #fff;
  color: #000;
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(255, 255, 255, 0.15);
}

.day-label {
  font-size: 0.7rem;
  font-weight: 700;
  opacity: 0.7;
  margin-bottom: 2px;
}

.date-number {
  font-size: 1.3rem;
  font-weight: 950;
}

.calendar-icon-card {
  min-width: 80px;
  height: 100px;
  background: rgba(255,255,255,0.03);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  border: 1px solid rgba(255,255,255,0.05);
}

.calendar-instruction {
  margin-top: 15px;
  font-size: 0.95rem;
  font-weight: 700;
  color: #fff;
  text-align: center;
}

.nearest-event-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 40px;
}

.section-hint {
  font-size: 0.8rem;
  font-weight: 800;
  color: #999;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: 15px;
}

.nearest-card {
  width: 280px !important;
  margin: 0 auto;
}

.schedule-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  max-width: 1300px;
  margin: 0 auto;
}

.schedule-card {
  width: 100%;
  transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.schedule-card:hover {
  transform: scale(1.05) translateY(-10px);
}

.poster-wrapper {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  aspect-ratio: 1 / 1.4;
  box-shadow: 0 20px 40px rgba(0,0,0,0.5);
}

.poster-media {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.poster-hover {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 20px;
  background: linear-gradient(to top, rgba(0,0,0,0.9), transparent);
  color: white;
  opacity: 0;
  transition: opacity 0.3s;
}

.poster-wrapper:hover .poster-hover {
  opacity: 1;
}

.btn-center {
  display: flex;
  justify-content: center;
  margin-top: 60px;
}

.see-all-btn {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  border: 1px solid rgba(255,255,255,0.2);
  padding: 15px 40px;
  border-radius: 50px;
  font-weight: 800;
  font-size: 1rem;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
}

.see-all-btn:hover {
  background: #fff;
  color: #000;
  transform: translateY(-3px);
  box-shadow: 0 10px 30px rgba(255,255,255,0.1);
}

.mobile-info {
  display: none;
  margin-top: 15px;
  text-align: center;
}

.mobile-info h3 {
  font-size: 1rem;
  margin-bottom: 5px;
}

.mobile-info p {
  font-size: 0.8rem;
  color: var(--text-secondary);
}

@media (max-width: 1024px) {
  .schedule-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .schedule-header-row {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .schedule-legend {
    margin-left: 0;
    margin-top: 10px;
  }
  
  .schedule-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  
  .poster-hover {
    display: none;
  }
  
  .mobile-info {
    display: block;
  }
}

@media (max-width: 768px) {
  .schedule-section-header {
    text-align: center;
  }
  
  .header-meta {
    flex-direction: column;
    gap: 15px;
  }
}

/* Header UI */
.schedule-section-header {
  text-align: center;
  margin-bottom: 30px;
}

.schedule-section-header h2 {
  font-size: 2.2rem;
  margin-bottom: 15px;
}

.home-event-detail {
  margin-top: 40px;
  background: transparent;
  border: none;
  border-radius: 0;
  padding: 0;
  backdrop-filter: none;
}

.event-header-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 25px;
  padding-bottom: 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.category-hint {
  font-size: 0.75rem;
  font-weight: 800;
  color: #666;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  display: block;
}

.event-main-title {
  font-family: var(--font-display);
  font-size: 3.2rem;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: -0.04em;
  line-height: 0.9;
  color: #fff;
  margin-top: 5px;
}

.event-countdown-side {
  text-align: right;
}

.countdown-title {
  font-size: 0.65rem;
  font-weight: 900;
  color: #555;
  letter-spacing: 0.1em;
  display: block;
  margin-bottom: 8px;
}

.countdown-boxes-grid {
  display: flex;
  gap: 8px;
}

.timer-unit-box {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 6px;
  width: 54px;
  height: 54px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.timer-unit-box .num {
  font-size: 1.3rem;
  font-weight: 950;
  color: #fff;
  line-height: 1;
}

.timer-unit-box .lab {
  font-size: 0.5rem;
  font-weight: 700;
  color: #444;
  text-transform: uppercase;
}

.event-body-grid {
  display: grid;
  grid-template-columns: 2.8fr 1.2fr;
  gap: 25px;
  align-items: stretch;
}

.poster-frame {
  width: 100%;
  aspect-ratio: 21 / 9;
  border-radius: 24px;
  overflow: hidden;
  background: #111;
}

.poster-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.poster-footer-row {
  margin-top: 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 5px;
}

.instagram-handle {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #fff;
  font-weight: 800;
  font-size: 0.9rem;
  opacity: 0.8;
}

.btn-share-event {
  background: transparent;
  border: none;
  color: #fff;
  opacity: 0.6;
  cursor: pointer;
  transition: opacity 0.3s;
  padding: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-share-event:hover {
  opacity: 1;
}

.event-info-column {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.details-card-white {
  background: #fff;
  border-radius: 24px;
  padding: 30px;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
}

.icon-wrap.dark {
  width: 24px;
  height: 24px;
  color: #0044cc; /* Blue icons like in image 2 */
  display: flex;
  align-items: center;
  justify-content: center;
}

.info-text-dark {
  font-size: 1.1rem;
  font-weight: 700;
  color: #000;
}

.org-box {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
}

.org-box .label {
  font-size: 0.65rem;
  color: #888;
  font-weight: 700;
  text-transform: uppercase;
  margin-bottom: 8px;
  display: block;
}

.organizer-text-dark {
  font-weight: 800;
  color: #000;
  font-size: 1.1rem;
}

.action-footer {
  margin-top: 15px;
}

.btn-buy-ticket-pill {
  width: 100%;
  background: #000;
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 50px;
  padding: 18px;
  font-size: 1.1rem;
  font-weight: 900;
  cursor: pointer;
  transition: all 0.3s ease;
  text-transform: capitalize;
  letter-spacing: 0.02em;
}

.btn-buy-ticket-pill:hover {
  background: #222;
  transform: translateY(-2px);
}

@media (max-width: 1100px) {
  .event-body-grid { 
    grid-template-columns: 1fr;
    gap: 30px;
  }
  .poster-frame { aspect-ratio: 16 / 9; }
}

@media (max-width: 768px) {
  .event-main-title { font-size: 2.22rem; }
  .event-header-row { flex-direction: column; align-items: flex-start; gap: 20px; }
  .event-countdown-side { text-align: left; }
}


/* Modal Transitions */
.modal-enter-active, .modal-leave-active { transition: opacity 0.4s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
.modal-enter-from, .modal-leave-to { opacity: 0; transform: scale(0.95); }

@media (max-width: 768px) {
  .schedule {
    padding: 20px 0; /* Removed extra space */
  }
}



/* Full Schedule Overlay (List View Restored) */
.full-schedule-overlay {
  position: fixed;
  inset: 0;
  background: #0a0a0a;
  z-index: 5000;
  overflow-y: auto;
  padding: 100px 40px;
}

.overlay-header {
  max-width: 1000px;
  margin: 0 auto 50px;
  text-align: center;
  position: relative;
}

.overlay-header h2 {
  font-family: var(--font-display);
  font-size: 2.5rem;
  color: #fff;
}

.close-overlay {
  position: absolute;
  top: 50%;
  left: 0;
  transform: translateY(-50%);
  background: rgba(255,255,255,0.1);
  border: 1px solid rgba(255,255,255,0.1);
  color: #fff;
  padding: 8px 20px;
  border-radius: 50px;
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 900;
  cursor: pointer;
}

.full-schedule-content {
  max-width: 1000px;
  margin: 0 auto;
}

.schedule-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.wide-schedule-card {
  position: relative;
  background: #15171a;
  border-radius: 12px;
  height: 80px;
  border: 1px solid rgba(255,255,255,0.05);
  transition: transform 0.3s ease;
}

.wide-schedule-card:hover { transform: translateX(10px); }

.card-main {
  height: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 40px;
}

.card-info {
  display: flex;
  align-items: center;
  gap: 20px;
  font-family: var(--font-display);
  font-style: italic;
  font-weight: 800;
  color: #fff;
  font-size: 1.2rem;
  text-transform: uppercase;
}

.sep { opacity: 0.3; }
.loc { color: #999; }
.card-date { display: flex; align-items: center; gap: 30px; }
.dt { font-weight: 950; font-size: 1.2rem; color: #fff; }

.more-dots { display: flex; flex-direction: column; gap: 3px; opacity: 0.3; }
.more-dots span { width: 3px; height: 3px; background: #fff; border-radius: 50%; }

/* Full Calendar Modal Styles */
.calendar-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.9);
  backdrop-filter: blur(20px);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.calendar-modal-content {
  background: #111;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 24px;
  width: 100%;
  max-width: 450px;
  padding: 40px;
  position: relative;
}

.calendar-modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.calendar-modal-header h3 {
  font-family: var(--font-display);
  font-size: 1.2rem;
  letter-spacing: 0.2em;
  font-weight: 600;
}

.modal-close-btn {
  font-size: 2rem;
  line-height: 1;
  color: #666;
  background: none;
  border: none;
  cursor: pointer;
  transition: color 0.3s;
}

.modal-close-btn:hover { color: #fff; }

.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 1px;
  padding: 1px;
  background: rgba(255,255,255,0.08); /* Grid line color */
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 4px;
}

.grid-date-item {
  background: #0a0a0a; /* Match Section BG */
  aspect-ratio: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.2s ease;
}

.grid-day-name {
  text-align: center;
  font-size: 0.7rem;
  font-weight: 800;
  color: #444;
  margin-bottom: 15px;
}

.grid-date-item {
  aspect-ratio: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  transition: all 0.3s ease;
  position: relative;
}

.grid-date-item:not(.empty):hover {
  background: rgba(255, 255, 255, 0.05);
}

.grid-date-item.has-event {
  color: #fff;
}

.grid-date-item.selected {
  background: #fff;
  color: #000;
}

.event-dot {
  width: 4px;
  height: 4px;
  background: #fff;
  border-radius: 50%;
  position: absolute;
  bottom: 8px;
}

.grid-date-item.selected .event-dot {
  background: #fff;
}

.no-event-toast {
  position: absolute;
  bottom: -60px;
  left: 0;
  right: 0;
  background: #fff;
  color: #000;
  padding: 12px 20px;
  border-radius: 12px;
  font-size: 0.85rem;
  font-weight: 700;
  text-align: center;
  box-shadow: 0 10px 30px rgba(0,0,0,0.5);
}

.fade-enter-active, .fade-leave-active { transition: all 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; transform: translateY(-10px); }

@media (max-width: 1024px) {
  .detail-main-grid { grid-template-columns: 1fr; }
  .header-main-flex { flex-direction: column; align-items: flex-start; }
  .countdown-section { text-align: left; }
  .detail-title { font-size: 2.22rem; }
  .home-detail-view { padding: 30px; }
}

@media (max-width: 768px) {
  .full-schedule-overlay { padding: 60px 20px; }
  .close-overlay { position: static; transform: none; margin: 0 auto 20px; width: fit-content; }
  .overlay-header h2 { font-size: 1.8rem; }
  .card-main { padding: 0 15px; }
  .card-info { font-size: 0.85rem; gap: 10px; }
  .dt { font-size: 0.9rem; }
  .sep { display: none; } /* Hide separator on mobile to save space */
}
</style>