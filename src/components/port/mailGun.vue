<template>
    <div class="relative py-2 bg-gradient-to-b from-white to-emerald-50">
        <form @submit.prevent="submit"
            class="bg-white shadow-xl rounded-2xl p-8 mx-auto max-w-2xl space-y-6 border border-gray-100">
            <!-- Input Nama -->
            <div>
                <label class="block text-gray-700 font-medium mb-2">Name</label>
                <input v-model="name" type="text" placeholder="Your full name"
                    class="w-full border border-gray-300 focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 rounded-lg px-4 py-3 transition-all duration-200 outline-none"
                    required />
            </div>

            <!-- Input Email -->
            <div>
                <label class="block text-gray-700 font-medium mb-2">Email</label>
                <input v-model="email" type="email" placeholder="you@example.com"
                    class="w-full border border-gray-300 focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 rounded-lg px-4 py-3 transition-all duration-200 outline-none"
                    required />
            </div>

            <!-- Pesan -->
            <div>
                <label class="block text-gray-700 font-medium mb-2">Message</label>
                <textarea v-model="message" rows="5" placeholder="Write your message..."
                    class="w-full border border-gray-300 focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 rounded-lg px-4 py-3 transition-all duration-200 outline-none resize-none"
                    required></textarea>
            </div>

            <!-- Tombol Kirim -->
            <div class="text-center">
                <button :disabled="loading"
                    class="bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white px-8 py-3 rounded-lg font-semibold text-lg shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-60">
                    {{ loading ? 'Sending...' : 'Send' }}
                </button>
            </div>

            <!-- Notifikasi -->
            <transition name="fade">
                <p v-if="ok" class="text-center text-emerald-600 font-semibold mt-4 animate-bounce">
                    ✅ Thank you! Your message has been sent.
                </p>
            </transition>

            <transition name="fade">
                <p v-if="error" class="text-center text-red-600 font-semibold mt-4">
                    ❌ Failed to send message. Please try again.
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
            this.loading = true
            this.ok = false
            this.error = false
            this.errMsg = ""

            // Validasi dasar
            if (this.hasHtml(this.name) || this.hasHtml(this.email) || this.hasHtml(this.message)) {
                this.loading = false
                this.error = true
                this.errMsg = "Input tidak boleh mengandung tag HTML."
                return
            }
            // Validasi panjang (hindari spam)
            if (this.message.length > 2000) {
                this.loading = false
                this.error = true
                this.errMsg = "Pesan terlalu panjang (maks. 2000 karakter)."
                return
            }

            try {
                const payload = {
                    name: this.name.trim(),
                    email: this.email.trim(),
                    // amankan lagi (opsional): stripTags agar pasti bersih
                    message: this.stripTags(this.message).trim(),
                }

                const res = await fetch('/api/apiMail', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload),
                })
                const data = await res.json()
                if (data.ok) {
                    this.ok = true
                    this.name = this.email = this.message = ''
                } else {
                    this.error = true
                    this.errMsg = data.error || "Gagal mengirim. Coba lagi."
                }
            } catch (e) {
                this.error = true
                this.errMsg = "Terjadi kesalahan jaringan."
            } finally {
                this.loading = false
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