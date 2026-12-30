<template>
  <section id="skills" class="space-white-band py-24">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="max-w-3xl">
        <span class="text-xs font-bold tracking-[0.2em] text-emerald-600">DESIGN · IDEAS · TECHNOLOGY</span>
        <h2 class="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">Dari ide yang berani sampai interface yang bisa digunakan.</h2>
        <p class="mt-4 text-lg leading-relaxed text-slate-600">
          Saya menggabungkan cara berpikir visual dari DKV, product thinking, dan pemahaman frontend untuk menghasilkan produk digital yang jelas, menarik, dan realistis untuk dibangun.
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

      <div class="process-callout mt-16 rounded-3xl p-6 md:p-10">
        <div class="max-w-2xl">
          <span class="text-xs font-bold tracking-[0.2em] text-emerald-300">HOW I WORK</span>
          <h3 class="mt-3 text-2xl font-bold text-white md:text-4xl">Ide tidak berhenti sebagai visual.</h3>
          <p class="mt-4 leading-relaxed text-slate-300">
            Saya membawa gagasan dari eksplorasi konsep menuju alur, prototype, interface, dan implementasi
            yang bisa dipahami pengguna maupun developer.
          </p>
        </div>

        <div class="mt-8 grid gap-4 md:grid-cols-3">
          <div class="process-step">
            <span>01</span>
            <strong>Pahami</strong>
            <p>Temukan konteks, kebutuhan, dan masalah yang sebenarnya.</p>
          </div>
          <div class="process-step">
            <span>02</span>
            <strong>Rancang</strong>
            <p>Ubah insight menjadi konsep, alur, dan sistem visual.</p>
          </div>
          <div class="process-step">
            <span>03</span>
            <strong>Wujudkan</strong>
            <p>Validasi dan bawa desain menjadi produk yang bisa dipakai.</p>
          </div>
        </div>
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
          title: 'Creative Direction & Visual Thinking',
          description: 'Mengolah ide, konsep, storytelling, dan sistem visual agar produk punya karakter yang kuat tanpa kehilangan kejelasan.',
          tools: ['DKV', 'Visual System', 'Storytelling'],
          output: 'Output: konsep visual, moodboard, dan arah kreatif',
        },
        {
          number: '02',
          focus: 'Design',
          title: 'Product UI & Design System',
          description: 'Menerjemahkan konsep dan kebutuhan pengguna menjadi interface yang konsisten, jelas, dan siap dipakai lintas perangkat.',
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
          title: 'Visual Technology & Frontend',
          description: 'Membawa ide visual ke interface yang responsif dan membantu memastikan desain tetap hidup ketika masuk ke kode.',
          tools: ['Vue.js', 'HTML/CSS', 'Tailwind'],
          output: 'Output: handoff yang jelas dan implementasi responsif',
        },
      ],
    }
  },
}
</script>
