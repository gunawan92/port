<template>
  <section id="skills" class="bg-slate-50 py-24">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="max-w-3xl">
        <span class="text-xs font-bold tracking-[0.2em] text-emerald-600">CAPABILITIES</span>
        <h2 class="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">Cara saya membantu produk bergerak maju.</h2>
        <p class="mt-4 text-lg leading-relaxed text-slate-600">
          Bukan hanya membuat layar yang terlihat bagus. Saya menghubungkan kebutuhan pengguna, tujuan bisnis,
          dan implementasi teknis menjadi keputusan produk yang bisa dikerjakan.
        </p>
      </div>

      <div class="mt-12 grid gap-5 md:grid-cols-2">
        <article v-for="item in capabilities" :key="item.title"
          class="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-xl">
          <div class="flex items-start justify-between gap-4">
            <div class="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-lg font-bold text-emerald-700">
              {{ item.number }}
            </div>
            <span class="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">{{ item.focus }}</span>
          </div>
          <h3 class="mt-6 text-xl font-bold text-slate-900">{{ item.title }}</h3>
          <p class="mt-2 leading-relaxed text-slate-600">{{ item.description }}</p>
          <div class="mt-5 flex flex-wrap gap-2">
            <span v-for="tool in item.tools" :key="tool"
              class="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-500">{{ tool }}</span>
          </div>
          <div class="mt-6 border-t border-slate-100 pt-4 text-sm font-semibold text-emerald-700">
            {{ item.output }}
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'SkillGun',
  data() {
    return {
      capabilities: [
        {
          number: '01',
          focus: 'Understand',
          title: 'UX Research & Product Thinking',
          description: 'Memetakan perilaku, pain point, dan prioritas pengguna sebelum keputusan visual dibuat.',
          tools: ['Interview', 'Usability Test', 'Analytics'],
          output: 'Output: insight, user flow, dan prioritas fitur',
        },
        {
          number: '02',
          focus: 'Design',
          title: 'UI Design & Design System',
          description: 'Menerjemahkan kebutuhan produk menjadi interface yang konsisten, jelas, dan siap dipakai lintas perangkat.',
          tools: ['Figma', 'Design System', 'Auto Layout'],
          output: 'Output: wireframe, high-fidelity UI, dan prototype',
        },
        {
          number: '03',
          focus: 'Validate',
          title: 'Prototype & Interaction',
          description: 'Menguji alur penting melalui prototype interaktif sebelum biaya implementasi menjadi besar.',
          tools: ['Figma Prototype', 'Micro-interaction', 'Lottie'],
          output: 'Output: prototype dan skenario validasi',
        },
        {
          number: '04',
          focus: 'Ship',
          title: 'Frontend Collaboration',
          description: 'Menjaga agar keputusan desain tetap hidup ketika masuk ke kode dan bisa dipahami oleh developer.',
          tools: ['Vue.js', 'HTML/CSS', 'Tailwind'],
          output: 'Output: handoff yang jelas dan implementasi responsif',
        },
      ],
    }
  },
}
</script>
