<template>
  <footer class="relative bg-slate-900 pt-16 pb-8 text-white">
    <div class="absolute -top-16 left-0 right-0 h-16 overflow-hidden pointer-events-none">
      <svg class="absolute bottom-0 h-full w-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" viewBox="0 0 2560 100">
        <polygon class="fill-current text-slate-900" points="2560 0 2560 100 0 100"></polygon>
      </svg>
    </div>
    <div class="container mx-auto px-4">
      <div class="grid gap-10 lg:grid-cols-2 lg:items-start">
        <div class="px-2">
          <span class="text-xs font-bold tracking-[0.2em] text-emerald-400">IDE → DESIGN → PRODUCT</span>
          <h4 class="mt-4 text-3xl font-bold leading-tight md:text-4xl">
            Punya ide digital yang ingin diwujudkan?
          </h4>
          <p class="mt-4 max-w-xl text-slate-300">
            Ceritakan ide, masalah, atau proses yang ingin diperbaiki. Saya lebih nyaman memulai percakapan lewat WhatsApp dan membantu memetakan langkah berikutnya.
          </p>
          <div class="mt-7 flex flex-wrap gap-3">
            <a href="https://wa.me/628978379998?text=Halo%20Gunawan%2C%20saya%20ingin%20mendiskusikan%20kebutuhan%20produk%20digital."
              target="_blank" rel="noopener"
              class="rounded-full bg-emerald-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-400">
              Chat via WhatsApp
            </a>
            <a href="mailto:gunwp2@gmail.com"
              class="rounded-full border border-slate-600 px-5 py-3 text-sm font-bold text-slate-200 transition hover:border-emerald-400 hover:text-emerald-400">
              Email Gunawan
            </a>
            <a href="https://github.com/gunawan92" target="_blank" rel="noopener"
              class="rounded-full border border-slate-600 px-5 py-3 text-sm font-bold text-slate-200 transition hover:border-emerald-400 hover:text-emerald-400">
              GitHub ↗
            </a>
          </div>
        </div>
        <div class="px-2">
          <mailGun />
        </div>
      </div>
      <hr class="my-10 border-slate-700" />
      <div class="flex flex-col gap-3 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <span>© {{ date }} Gunawan Wiratma Putra</span>
        <span>Product Design · UX/UI · Frontend</span>
      </div>
    </div>
  </footer>
</template>

<script>
import mailGun from '../port/mailGun.vue';

export default {
  data() {
    return {
      date: new Date().getFullYear(),
    }
  },
  components: {
    mailGun,
  },
};
</script>
