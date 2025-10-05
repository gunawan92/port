<template>
    <div ref="wrap" class="relative overflow-hidden" :class="heightClass">
      <!-- Image layer -->
      <img
        :src="src"
        alt=""
        ref="img"
        class="absolute inset-0 w-full h-[120%] object-cover will-change-transform select-none pointer-events-none"
        :style="{ transform: `translate3d(0, ${y}px, 0)` }"
        draggable="false"
      />
      <!-- Optional overlay -->
      <div v-if="overlay" class="absolute inset-0" :class="overlay"></div>
  
      <!-- Content slot -->
      <div class="relative z-10">
        <slot />
      </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'ParallaxBg',
    props: {
      src: { type: String, required: true },
      speed: { type: Number, default: 0.35 }, // 0.1 s/d 0.6 enak
      heightClass: { type: String, default: 'h-[500px]' },
      overlay: { type: String, default: '' }, // mis: 'bg-black/40'
      disableBelow: { type: Number, default: 640 }, // px: matikan di layar kecil
      maxTranslate: { type: Number, default: 120 }, // px
    },
    data() {
      return { y: 0, io: null, ticking: false, inview: true, on: false }
    },
    mounted() {
      this.on = window.innerWidth >= this.disableBelow
      this.io = new IntersectionObserver(([entry]) => {
        this.inview = entry.isIntersecting
        if (this.inview) this._update()
      }, { root: null, threshold: 0 })
      this.io.observe(this.$refs.wrap)
      window.addEventListener('scroll', this._onScroll, { passive: true })
      window.addEventListener('resize', this._onResize, { passive: true })
      this._update()
    },
    beforeUnmount() {
      this.io?.disconnect()
      window.removeEventListener('scroll', this._onScroll)
      window.removeEventListener('resize', this._onResize)
    },
    methods: {
      _onResize() {
        this.on = window.innerWidth >= this.disableBelow
        this._update(true)
      },
      _onScroll() {
        if (!this.inview || !this.on) return
        if (this.ticking) return
        this.ticking = true
        requestAnimationFrame(() => { this._update(); this.ticking = false })
      },
      _update(force = false) {
        if (!this.on) { this.y = 0; return }
        const rect = this.$refs.wrap.getBoundingClientRect()
        const vh = window.innerHeight || 800
        // progress: -1 (di atas) .. 0 (mulai) .. 1 (di bawah)
        const centerDelta = (rect.top + rect.height / 2) - (vh / 2)
        let ty = -centerDelta * this.speed * 0.25
        // clamp
        const m = this.maxTranslate
        if (ty > m) ty = m
        if (ty < -m) ty = -m
        if (force || this.y !== ty) this.y = ty
      },
    },
  }
  </script>
  