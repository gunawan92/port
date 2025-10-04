<template>
    <section id="team" class="relative py-24 bg-[#f5f5f5] overflow-hidden">
      <h1 class="about-title">My Portfolio</h1>
  
      <div class="carousel-container" ref="container">
        <button class="nav-arrow left" @click="prev">‹</button>
  
        <div class="carousel-track" :style="{ transform }">
          <div
            v-for="(m, i) in teamMembers"
            :key="i"
            class="card"
            :class="cardClass(i)"
            :data-index="i"
            @click="go(i)"
          >
            <img :src="m.img" :alt="`Team Member ${i + 1}`" />
          </div>
        </div>
  
        <button class="nav-arrow right" @click="next">›</button>
      </div>
  
      <div class="member-info">
        <h2 class="member-name" :style="{ opacity: infoOpacity }">{{ activeMember.name }}</h2>
        <p class="member-role" :style="{ opacity: infoOpacity }">{{ activeMember.role }}</p>
      </div>
  
      <div class="dots">
        <div
          v-for="(m, i) in teamMembers"
          :key="`dot-${i}`"
          class="dot"
          :class="{ active: i === currentIndex }"
          :data-index="i"
          @click="go(i)"
        />
      </div>
    </section>
  </template>
  
  <script>
  export default {
    name: 'TeamCarousel',
    data() {
      return {
        currentIndex: 0,
        isAnimating: false,
        infoOpacity: 1,
        touchStartX: 2,
        touchEndX: 0,
        // Ganti img dengan aset lokal kalau mau (import di parent & oper via props, atau langsung URL /assets)
        teamMembers: [
          {
            name: 'Emily Kim',
            role: 'Founder',
            img: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=1200&auto=format&fit=crop',
          },
          {
            name: 'Michael Steward',
            role: 'Creative Director',
            img: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=1200&auto=format&fit=crop',
          },
          {
            name: 'Emma Rodriguez',
            role: 'Lead Developer',
            img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1200&auto=format&fit=crop&q=60',
          },
          {
            name: 'Julia Gimmel',
            role: 'UX Designer',
            img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=1200&auto=format&fit=crop&q=60',
          },
          {
            name: 'Lisa Anderson',
            role: 'Marketing Manager',
            img: 'https://images.unsplash.com/photo-1655249481446-25d575f1c054?w=1200&auto=format&fit=crop&q=60',
          },
          {
            name: 'James Wilson',
            role: 'Product Manager',
            img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1200&auto=format&fit=crop',
          },
        ],
      }
    },
    computed: {
      total() {
        return this.teamMembers.length
      },
      activeMember() {
        return this.teamMembers[this.currentIndex] || { name: '', role: '' }
      },
      // Tidak wajib, tapi kamu bisa mainkan parallax kecil di track
      transform() {
        return 'translateZ(0)'
      },
    },
    methods: {
      mod(n, m) {
        return ((n % m) + m) % m
      },
      cardClass(i) {
        const n = this.total
        const offset = this.mod(i - this.currentIndex, n)
  
        if (offset === 0) return 'center'
        if (offset === 1) return 'right-1'
        if (offset === 2) return 'right-2'
        if (offset === n - 1) return 'left-1'
        if (offset === n - 2) return 'left-2'
        return 'hidden'
      },
      go(index) {
        if (this.isAnimating || index === this.currentIndex) return
        this.isAnimating = true
        this.infoOpacity = 0
  
        // ganti index (wrap)
        this.currentIndex = this.mod(index, this.total)
  
        // fade-in info nama/role
        setTimeout(() => {
          this.infoOpacity = 1
        }, 300)
  
        // kunci animasi 800ms sesuai CSS transition
        setTimeout(() => {
          this.isAnimating = false
        }, 800)
      },
      next() {
        this.go(this.currentIndex + 1)
      },
      prev() {
        this.go(this.currentIndex - 1)
      },
      onKeydown(e) {
        if (e.key === 'ArrowLeft') this.prev()
        if (e.key === 'ArrowRight') this.next()
      },
      onTouchStart(e) {
        this.touchStartX = e.changedTouches[0].screenX
      },
      onTouchEnd(e) {
        this.touchEndX = e.changedTouches[0].screenX
        const diff = this.touchStartX - this.touchEndX
        const threshold = 50
        if (Math.abs(diff) > threshold) {
          diff > 0 ? this.next() : this.prev()
        }
      },
    },
    mounted() {
      window.addEventListener('keydown', this.onKeydown)
      const el = this.$refs.container
      el?.addEventListener('touchstart', this.onTouchStart, { passive: true })
      el?.addEventListener('touchend', this.onTouchEnd, { passive: true })
    },
    beforeUnmount() {
      window.removeEventListener('keydown', this.onKeydown)
      const el = this.$refs.container
      el?.removeEventListener('touchstart', this.onTouchStart)
      el?.removeEventListener('touchend', this.onTouchEnd)
    },
  }
  </script>
  
  <style scoped>
  /* Reset kecil agar konsisten */
  * { box-sizing: border-box; }
  
  /* ===== Title besar transparan (gradien) ===== */
  .about-title{
    font-size: clamp(2.75rem, 9vw, 7.5rem);
    font-weight: 900;
    text-transform: uppercase;
    letter-spacing: -0.02em;
    position: absolute;
    top: -35px; left: 50%; transform: translateX(-50%);
    pointer-events: none; white-space: nowrap;
    background: linear-gradient(to bottom, rgba(8,42,123,.35) 30%, rgba(255,255,255,0) 76%);
    -webkit-background-clip: text; background-clip: text; color: transparent;
  }
  
  /* ===== Container utama ===== */
  .carousel-container{
    width: 100%; max-width: 1200px; height: 450px;
    position: relative; perspective: 1000px; margin: 80px auto 0;
  }
  .carousel-track{
    width: 100%; height: 100%;
    display: flex; justify-content: center; align-items: center;
    position: relative; transform-style: preserve-3d;
    transition: transform .8s cubic-bezier(.25,.46,.45,.94);
  }
  
  /* ===== Card ===== */
  .card{
    position: absolute;
    width: 280px; height: 380px;
    background: #fff; border-radius: 20px; overflow: hidden;
    box-shadow: 0 20px 40px rgba(0,0,0,.15);
    transition: all .8s cubic-bezier(.25,.46,.45,.94);
    cursor: pointer;
  }
  .card img{
    width: 100%; height: 100%; object-fit: cover;
    transition: all .8s cubic-bezier(.25,.46,.45,.94);
  }
  
  /* Posisi */
  .card.center{ z-index:10; transform: scale(1.1) translateZ(0); }
  .card.center img{ filter:none; }
  
  .card.left-2{ z-index:1; transform: translateX(-400px) scale(.8) translateZ(-300px); opacity:.7; }
  .card.left-2 img{ filter: grayscale(100%); }
  
  .card.left-1{ z-index:5; transform: translateX(-200px) scale(.9) translateZ(-100px); opacity:.9; }
  .card.left-1 img{ filter: grayscale(100%); }
  
  .card.right-1{ z-index:5; transform: translateX(200px) scale(.9) translateZ(-100px); opacity:.9; }
  .card.right-1 img{ filter: grayscale(100%); }
  
  .card.right-2{ z-index:1; transform: translateX(400px) scale(.8) translateZ(-300px); opacity:.7; }
  .card.right-2 img{ filter: grayscale(100%); }
  
  .card.hidden{ opacity:0; pointer-events:none; }
  
  /* ===== Info member ===== */
  .member-info{
    text-align:center; margin-top: 40px; transition: all .5s ease-out;
  }
  .member-name{
    color: rgb(8,42,123); font-size: clamp(1.75rem, 5vw, 2.5rem);
    font-weight:700; margin: 0 0 10px; position: relative; display:inline-block;
  }
  .member-name::before,.member-name::after{
    content:""; position:absolute; top:100%; width:100px; height:2px; background: rgb(8,42,123);
  }
  .member-name::before{ left:-120px; } .member-name::after{ right:-120px; }
  
  .member-role{
    color:#848696; font-size: clamp(1rem, 3.5vw, 1.5rem);
    font-weight:500; opacity:.8; text-transform:uppercase; letter-spacing:.1em;
    padding:10px 0; margin-top:-15px; position: relative;
  }
  
  /* ===== Dots ===== */
  .dots{
    display:flex; justify-content:center; gap:10px; margin-top:60px;
  }
  .dot{
    width: 12px; height: 12px; border-radius:50%; background: rgba(8,42,123,.2);
    cursor:pointer; transition: all .3s ease;
  }
  .dot.active{ background: rgb(8,42,123); transform: scale(1.2); }
  
  /* ===== Nav arrows ===== */
  .nav-arrow{
    position:absolute; top:50%; transform: translateY(-50%);
    background: rgba(8,42,123,.6); color:#fff; width:40px; height:40px;
    border-radius:50%; display:flex; align-items:center; justify-content:center;
    cursor:pointer; z-index:20; transition: all .3s ease; font-size:1.5rem;
    border:none; outline:none; padding-bottom:4px;
  }
  .nav-arrow:hover{ background: rgba(0,0,0,.8); transform: translateY(-50%) scale(1.1); }
  .nav-arrow.left{ left:20px; padding-right:3px; }
  .nav-arrow.right{ right:20px; padding-left:3px; }
  
  /* ===== Responsive ===== */
  @media (max-width: 768px){
    .card{ width:200px; height:280px; }
    .card.left-2{ transform: translateX(-250px) scale(.8) translateZ(-300px); }
    .card.left-1{ transform: translateX(-120px) scale(.9) translateZ(-100px); }
    .card.right-1{ transform: translateX(120px) scale(.9) translateZ(-100px); }
    .card.right-2{ transform: translateX(250px) scale(.8) translateZ(-300px); }
  
    .member-name::before,.member-name::after{ width:50px; }
    .member-name::before{ left:-70px; }
    .member-name::after{ right:-70px; }
  }
  </style>
  