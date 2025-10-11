<template>
    <section id="skills" class="bg-slate-50 py-20">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <!-- Header -->
            <div class="flex items-end justify-between flex-wrap gap-4">
                <div>
                    <h2 class="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">Skills</h2>
                    <p class="mt-2 text-slate-600">Ringkasan kemampuan desain & pemrograman.</p>
                </div>
                <!-- Toggle View -->
                <div class="inline-flex btn-secondary overflow-hidden">
                    <button class="px-4 py-2 text-sm font-semibold  bg-green-700 hover:bg-green-900 transition"
                        :class="view === 'progress' ? 'text-white' : 'text-slate-700'"
                        @click="view = 'progress'">
                        Progress
                    </button>
                    <button class="px-4 py-2 text-sm font-semibold transition-all  bg-green-700 hover:bg-green-900"
                        :class="view === 'rating' ? 'text-white' : 'text-slate-700'"
                        @click="view = 'rating'">
                        Rating
                    </button>
                </div>
            </div>

            <!-- Tabs -->
            <div class="mt-8">
                <div class="inline-flex rounded-xl ring-1 ring-slate-200 bg-white overflow-hidden">
                    <button v-for="tab in tabs" :key="tab.key"
                        class="px-4 py-2 text-sm font-semibold transition hover:bg-slate-50"
                        :class="currentTab === tab.key ? 'text-white bg-emerald-600 hover:bg-emerald-600' : 'text-slate-700'"
                        @click="currentTab = tab.key">
                        {{ tab.label }}
                    </button>
                </div>
            </div>

            <!-- Grid Skills -->
            <div class="mt-10 grid md:grid-cols-2 gap-6">
                <div v-for="(item, idx) in activeSkills" :key="idx"
                    class="rounded-2xl bg-white ring-1 ring-slate-200 p-5 hover:shadow-md transition">
                    <div class="flex items-start justify-between gap-4">
                        <div>
                            <h3 class="text-base md:text-lg font-semibold text-slate-900">{{ item.name }}</h3>
                            <p v-if="item.desc" class="text-sm text-slate-500 mt-0.5">{{ item.desc }}</p>
                        </div>
                        <span v-if="view === 'progress'" class="text-sm font-semibold text-slate-700">{{ item.value
                            }}%</span>
                        <span v-else class="text-sm font-semibold text-slate-700">{{ item.rating }}/5</span>
                    </div>

                    <!-- PROGRESS VIEW -->
                    <div v-if="view === 'progress'" class="mt-3">
                        <div class="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                            <div class="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 transition-[width] duration-700 ease-out"
                                :style="{ width: item.value + '%' }" />
                            <div class="flex items-center">
                                <div class="relative w-full">
                                    <div class="overflow-hidden h-2 text-xs flex rounded bg-emerald-200">
                                        <div :style="{ width: item.value + '%' }"
                                            class="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-emerald-500">
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- badges tools -->
                        <div v-if="item.tools?.length" class="mt-3 flex flex-wrap gap-2">
                            <span v-for="tool in item.tools" :key="tool"
                                class="inline-flex items-center rounded-full bg-white px-2.5 py-1 text-xs font-medium ring-1 ring-slate-200 text-slate-600">
                                {{ tool }}
                            </span>
                        </div>
                    </div>

                    <!-- RATING VIEW -->
                    <div v-else class="mt-3">
                        <div class="flex items-center gap-2">
                            <div class="flex items-center gap-1.5">
                                <span v-for="i in 5" :key="i" class="inline-block h-2.5 w-6 rounded-full transition"
                                    :class="i <= item.rating ? 'bg-emerald-500' : 'bg-slate-200'" />
                            </div>
                            <span class="text-xs text-slate-500">({{ ratingLabel(item.rating) }})</span>
                        </div>
                        <div v-if="item.tools?.length" class="mt-3 flex flex-wrap gap-2">
                            <span v-for="tool in item.tools" :key="tool"
                                class="inline-flex items-center rounded-full bg-white px-2.5 py-1 text-xs font-medium ring-1 ring-slate-200 text-slate-600">
                                {{ tool }}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- CTA / note -->
            <div class="mt-8 text-xs text-slate-500">
                *Nilai bersifat indikatif untuk gambaran kemampuan dan fokus kerja.
            </div>
        </div>
    </section>
</template>

<script>

export default {
    name: 'SkillGun',
    data() {
        return {
            view: 'progress', // 'progress' | 'rating'
            currentTab: 'design',
            tabs: [
                { key: 'design', label: 'Design' },
                { key: 'code', label: 'Code' },
            ],
            skills: {
                design: [
                    { name: 'UX Research', value: 85, rating: 4, tools: ['Interview', 'Usability Test', 'GA'], desc: 'Riset, analisis perilaku, validasi' },
                    { name: 'UI Design', value: 90, rating: 5, tools: ['Figma', 'Design System', 'Auto Layout'], desc: 'High-fidelity, DS, prototyping' },
                    { name: 'Prototyping', value: 88, rating: 5, tools: ['Figma Prototype', 'Lottie'], desc: 'Interactive flow & micro-interactions' },
                    { name: 'Branding', value: 75, rating: 4, tools: ['Illustrator', 'Photoshop'], desc: 'Aplikasi identitas visual' },
                    { name: 'Motion / Video', value: 70, rating: 3, tools: ['After Effects', 'Premiere'], desc: 'Motion asset, edit video' },
                ],
                code: [
                    { name: 'HTML / CSS', value: 90, rating: 5, tools: ['Tailwind', 'Bootstrap 5'], desc: 'Semantik & utility-first' },
                    { name: 'Vue.js', value: 80, rating: 4, tools: ['Vue 3', 'Pinia/Vuex (basic)'], desc: 'SPA, komponen, state mgmt (basic)' },
                    { name: 'JavaScript', value: 75, rating: 4, tools: ['ES6+', 'Fetch API'], desc: 'Interaksi, modularitas dasar' },
                    { name: 'Node.js', value: 55, rating: 3, tools: ['Express (newbie)'], desc: 'API dasar & tooling' },
                    { name: 'PHP', value: 60, rating: 3, tools: ['WordPress'], desc: 'Theme & integrasi dasar' },
                ],
            },
        }
    },
    computed: {
        activeSkills() {
            return this.skills[this.currentTab] || []
        },
    },
    methods: {
        ratingLabel(n) {
            return ({
                1: 'Basic',
                2: 'Junior',
                3: 'Intermediate',
                4: 'Advanced',
                5: 'Expert',
            }[n] || 'Level')
        },
    },
}
</script>

<style scoped>
/* Subtle enter animation */
:where(#skills) .rounded-2xl {
    animation: cardIn .5s ease both;
}

@keyframes cardIn {
    from {
        transform: translateY(8px);
        opacity: 0;
    }

    to {
        transform: translateY(0);
        opacity: 1;
    }
}
</style>