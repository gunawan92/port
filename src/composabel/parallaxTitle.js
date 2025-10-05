// src/directives/parallax.js
export default {
    mounted(el, binding) {
      const opt = {
        speed: 0.3,         // dampak gerak
        axis: 'y',          // 'y' | 'x' | 'xy'
        from: -60,          // px max ke atas/kiri
        to: 60,             // px max ke bawah/kanan
        opacity: [1, 1],    // [min,max] saat masuk viewport
        blur: [0, 0],       // [min,max] px
        disableBelow: 640,  // matikan di mobile
        ...binding.value,
      }
  
      let inview = true, ticking = false
      const on = () => window.innerWidth >= opt.disableBelow
  
      const io = new IntersectionObserver(([entry]) => {
        inview = entry.isIntersecting
        if (inview) update()
      }, { threshold: 0 })
      io.observe(el)
  
      const lerp = (a, b, t) => a + (b - a) * t
      const clamp01 = v => Math.max(0, Math.min(1, v))
  
      function update() {
        if (!on()) { reset(); return }
        const r = el.getBoundingClientRect()
        const vh = window.innerHeight || 800
        // progress 0..1 saat elemen berada dalam viewport
        const t = clamp01(1 - (r.top / vh))  // makin turun makin besar
        // gerak di sekitar tengah viewport:
        const centerDelta = (r.top + r.height / 2) - (vh / 2)
        const delta = Math.max(-1, Math.min(1, centerDelta / (vh / 2))) // -1..1
        const px = lerp(opt.from, opt.to, (delta + 1) / 2) * opt.speed
  
        const tx = (opt.axis === 'x' || opt.axis === 'xy') ? px : 0
        const ty = (opt.axis === 'y' || opt.axis === 'xy') ? px : 0
        const op = lerp(opt.opacity[0], opt.opacity[1], t)
        const bl = lerp(opt.blur[0], opt.blur[1], t)
  
        el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`
        el.style.opacity = op.toFixed(3)
        el.style.filter = bl ? `blur(${bl.toFixed(2)}px)` : 'none'
        el.style.willChange = 'transform, opacity, filter'
      }
  
      function reset() {
        el.style.transform = 'translate3d(0,0,0)'
        el.style.opacity = 1
        el.style.filter = 'none'
      }
  
      function onScroll() {
        if (!inview || !on()) return
        if (ticking) return
        ticking = true
        requestAnimationFrame(() => { update(); ticking = false })
      }
  
      window.addEventListener('scroll', onScroll, { passive: true })
      window.addEventListener('resize', () => update(true), { passive: true })
      update(true)
  
      el.__parallax_cleanup__ = () => {
        io.disconnect()
        window.removeEventListener('scroll', onScroll)
      }
    },
    unmounted(el) {
      el.__parallax_cleanup__ && el.__parallax_cleanup__()
    },
  }
  