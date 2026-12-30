<template>
    <div class="relative py-2 bg-gradient-to-b from-white to-emerald-50">
        <form @submit.prevent="submit"
            class="bg-white shadow-xl rounded-2xl p-8 mx-auto max-w-2xl space-y-6 border border-gray-100">
            <!-- Input Nama -->
            <div>
                <label class="block text-gray-700 font-medium mb-2 text-left">Nama</label>
                <input v-model="name" type="text" placeholder="Nama lengkap Anda"
                    class="w-full border border-gray-300 focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 rounded-lg px-4 py-3 transition-all duration-200 outline-none"
                    required />
            </div>

            <!-- Input Email -->
            <div>
                <label class="block text-gray-700 font-medium mb-2 text-left">Email</label>
                <input v-model="email" type="email" placeholder="you@example.com"
                    class="w-full border border-gray-300 focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 rounded-lg px-4 py-3 transition-all duration-200 outline-none"
                    required />
            </div>

            <!-- Pesan -->
            <div>
                <label class="block text-gray-700 font-medium mb-2 text-left">Kebutuhan atau pesan</label>
                <textarea v-model="message" rows="5" placeholder="Ceritakan ide, kebutuhan, atau masalah Anda..."
                    class="w-full border border-gray-300 focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 rounded-lg px-4 py-3 transition-all duration-200 outline-none resize-none"
                    required></textarea>
            </div>

            <!-- Tombol Kirim -->
            <div class="text-center w-full">
                <button :disabled="loading"
                    class="bg-emerald-600 w-full hover:bg-emerald-700 active:bg-emerald-800 text-white px-8 py-3 rounded-lg font-semibold text-lg shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-60">
                    {{ loading ? 'Kirim pesaning...' : 'Kirim pesan' }}
                </button>
            </div>

            <!-- Notifikasi -->
            <transition name="fade">
                <p v-if="ok" class="text-center text-emerald-600 font-semibold mt-4 animate-bounce">
                    ✅ Terima kasih! Pesan Anda sudah terkirim.
                </p>
            </transition>

            <transition name="fade">
                <p v-if="error" class="text-center text-red-600 font-semibold mt-4">
                    ❌ Pesan gagal dikirim. Silakan coba lagi.
                </p>
            </transition>
        </form>

        <!-- Tambahkan tampilan error -->
        <p v-if="error" class="text-red-600 text-sm">
            ❌ {{ errMsg || 'Gagal mengirim. Coba lagi.' }}
        </p>

    </div>
</template>

<script>
export default {
    data() {
        return {
            name: "", email: "", message: "",
            loading: false, ok: false, error: false, errMsg: ""
        }
    },
    methods: {
        // Deteksi ada tag HTML: <...>
        hasHtml(str) {
            if (!str) return false
            const tag = /<[^>]*>/g
            return tag.test(str)
        },
        // (opsional) Hapus tag jika mau “dibersihkan” alih-alih diblok
        stripTags(str) {
            return String(str).replace(/<[^>]*>/g, '')
        },
        // Escape karakter penting (jaga2 untuk preview)
        escapeHTML(str) {
            return String(str)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;')
        },

        async submit() {
            this.loading = true; this.ok = false; this.error = false;

            try {
                const res = await fetch('/api/apiMail', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        name: this.name.trim(),
                        email: this.email.trim(),
                        message: this.message.trim(),
                    }),
                });
                const data = await res.json();
                this.ok = !!data.ok;
                this.error = !data.ok;
                if (data.ok) { this.name = ''; this.email = ''; this.message = ''; }
            } catch (e) {
                this.error = true;
            } finally {
                this.loading = false;
            }
        },
    },
}
</script>



<style>
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}
</style>