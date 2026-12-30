<template>
  <nav
    :class="[
      'fixed top-0 left-0 z-50 w-full transition-all duration-300',
      scrolled ? 'bg-white/95 shadow-sm backdrop-blur' : 'bg-white/80 backdrop-blur'
    ]"
  >
    <div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
      <a href="#home" class="flex items-center gap-3" aria-label="Gunawan Portfolio">
        <img :src="LogoOrca" alt="Gunawan Portfolio" class="site-logo" />
        <span class="hidden text-xs font-bold tracking-[0.18em] text-slate-500 sm:inline">GUNWP</span>
      </a>

      <button
        class="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:border-emerald-500 hover:text-emerald-700 lg:hidden"
        type="button"
        aria-label="Buka menu"
        @click="setNavbarOpen"
      >
        <i v-if="!navbarOpen" class="fas fa-bars"></i>
        <i v-else class="fas fa-times"></i>
      </button>

      <div class="hidden items-center gap-8 lg:flex">
        <ul class="flex items-center gap-7 text-sm font-medium text-slate-600">
          <li v-for="item in navItems" :key="item.href">
            <a :href="item.href" class="transition-colors hover:text-emerald-600" @click="closeIfMobile">
              {{ item.label }}
            </a>
          </li>
        </ul>
        <a href="#contact"
          class="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-emerald-600">
          Start a project
        </a>
      </div>
    </div>

    <div v-if="navbarOpen" class="border-t border-slate-100 bg-white shadow-lg lg:hidden">
      <ul class="space-y-1 px-5 py-4 text-sm font-medium text-slate-700">
        <li v-for="item in navItems" :key="item.href">
          <a :href="item.href" class="block rounded-lg px-3 py-3 hover:bg-emerald-50 hover:text-emerald-700" @click="closeIfMobile">
            {{ item.label }}
          </a>
        </li>
        <li class="pt-2">
          <a href="#contact" class="block rounded-lg bg-slate-900 px-3 py-3 text-center font-bold text-white" @click="closeIfMobile">
            Start a project
          </a>
        </li>
      </ul>
    </div>
  </nav>
</template>

<script>
import LogoOrca from "@/assets/img/LOrca.png";

export default {
  data() {
    return {
      navbarOpen: false,
      LogoOrca,
      navItems: [
        { href: '#home', label: 'Home' },
        { href: '#about', label: 'Experience' },
        { href: '#portfolio', label: 'Work' },
        { href: '#skill', label: 'Capabilities' },
        { href: '#contact', label: 'Contact' },
      ],
      scrolled: false,
    };
  },
  methods: {
    setNavbarOpen() {
      this.navbarOpen = !this.navbarOpen;
    },
    closeIfMobile() {
      this.navbarOpen = false;
    },
    handleScroll() {
      this.scrolled = window.scrollY > 10;
    },
  },
  mounted() {
    window.addEventListener("scroll", this.handleScroll, { passive: true });
  },
  beforeUnmount() {
    window.removeEventListener("scroll", this.handleScroll);
  },
};
</script>

<style>
html {
  scroll-behavior: smooth;
}
.site-logo {
  display: block;
  width: auto;
  height: 36px;
  max-width: 145px;
  object-fit: contain;
}

@media (min-width: 768px) {
  .site-logo {
    height: 44px;
    max-width: 180px;
  }
}
</style>
