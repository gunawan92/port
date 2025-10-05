<template>
  <nav
    :class="[
      'fixed top-0 left-0 w-full z-50 transition-all duration-300',
      scrolled ? 'bg-white shadow backdrop-blur' : 'bg-white/90'
    ]"
  >
    <div class="max-w-7xl mx-auto flex items-center justify-between px-2 h-16">
      <!-- Logo -->
      <a href="#home" class="flex items-center space-x-2">
        <img :src="LogoOrca" alt="Orca" class="h-10 md:h-12 w-auto" />
      </a>

      <!-- Hamburger -->
      <button
        class="lg:hidden p-2 border rounded-md text-gray-600"
        @click="setNavbarOpen"
      >
        <i v-if="!navbarOpen" class="fas fa-bars"></i>
        <i v-else class="fas fa-times"></i>
      </button>

      <!-- Menu -->
      <ul
        class="hidden lg:flex gap-6 text-gray-700 font-medium"
      >
        <li v-for="item in navItems" :key="item.href">
          <a
            :href="item.href"
            class="hover:text-blue-600 transition-colors"
            @click="closeIfMobile"
          >
            {{ item.label }}
          </a>
        </li>
      </ul>
    </div>

    <!-- Mobile menu -->
    <div
      v-if="navbarOpen"
      class="lg:hidden bg-white shadow border-t transition-all duration-300"
    >
      <ul class="flex flex-col space-y-2 p-4 text-gray-700 font-medium">
        <li v-for="item in navItems" :key="item.href">
          <a
            :href="item.href"
            class="block px-3 py-2 hover:bg-gray-100 rounded-lg"
            @click="closeIfMobile"
          >
            {{ item.label }}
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
        { href: '#about', label: 'About' },
        { href: '#services', label: 'Services' },
        { href: '#portfolio', label: 'Portfolio' },
        { href: '#pricing', label: 'Pricing' },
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
    window.addEventListener("scroll", this.handleScroll);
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
</style>
