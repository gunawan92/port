<template>
  <footer class="relative bg-slate-900 pt-20 pb-8 text-white">
    <div class="absolute -top-16 left-0 right-0 h-16 overflow-hidden pointer-events-none">
      <svg class="absolute bottom-0 h-full w-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" viewBox="0 0 2560 100">
        <polygon class="fill-current text-slate-900" points="2560 0 2560 100 0 100"></polygon>
      </svg>
    </div>

    <div class="container mx-auto px-4">
      <div class="max-w-3xl px-2">
        <span class="text-xs font-bold tracking-[0.22em] text-emerald-400">IDE → DESIGN → PRODUCT</span>
        <h2 class="mt-5 text-4xl font-bold leading-[0.98] tracking-tight md:text-6xl">
          Punya ide digital yang ingin diwujudkan?
        </h2>
        <p class="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
          Ceritakan ide, masalah, atau proses yang ingin diperbaiki. Kita mulai dari percakapan singkat,
          lalu tentukan langkah yang paling masuk akal.
        </p>

        <div class="mt-8 flex flex-wrap gap-3">
          <a href="https://wa.me/628978379998?text=Halo%20Gunawan%2C%20saya%20ingin%20mendiskusikan%20kebutuhan%20produk%20digital."
            target="_blank" rel="noopener"
            class="inline-flex items-center rounded-full bg-emerald-500 px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-emerald-400">
            Chat via WhatsApp <span class="ml-2">↗</span>
          </a>
          <a href="https://github.com/gunawan92" target="_blank" rel="noopener"
            class="inline-flex items-center rounded-full border border-slate-600 px-6 py-3 text-sm font-bold text-slate-200 transition hover:-translate-y-0.5 hover:border-emerald-400 hover:text-emerald-400">
            Lihat GitHub
          </a>
        </div>
      </div>

      <div class="mt-14 grid gap-4 border-t border-slate-700 pt-8 text-sm text-slate-300 sm:grid-cols-3">
        <div>
          <span class="block text-xs font-bold tracking-[0.16em] text-slate-500">MULAI DARI</span>
          <strong class="mt-2 block text-white">Masalah yang nyata</strong>
        </div>
        <div>
          <span class="block text-xs font-bold tracking-[0.16em] text-slate-500">DIBENTUK MENJADI</span>
          <strong class="mt-2 block text-white">Alur dan visual yang jelas</strong>
        </div>
        <div>
          <span class="block text-xs font-bold tracking-[0.16em] text-slate-500">DIWUJUDKAN SEBAGAI</span>
          <strong class="mt-2 block text-white">Produk yang bisa dipakai</strong>
        </div>
      </div>

      <div class="mt-10 flex flex-col gap-3 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <span>© {{ date }} Gunawan Wiratma Putra</span>
        <span>Creative Technologist · DKV · UI/UX · Frontend</span>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  data() {
    return {
      date: new Date().getFullYear(),
    }
  },
};
</script>
