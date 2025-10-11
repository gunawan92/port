<template>
    <form @submit.prevent="submit" class="space-y-4 max-w-xl">
      <input v-model="name" type="text" placeholder="Your name" class="w-full border rounded px-3 py-2" required />
      <input v-model="email" type="email" placeholder="Your email" class="w-full border rounded px-3 py-2" required />
      <textarea v-model="message" rows="5" placeholder="Your message" class="w-full border rounded px-3 py-2" required />
      <button
        :disabled="loading"
        class="bg-emerald-600 text-white px-4 py-2 rounded font-semibold disabled:opacity-60"
      >
        {{ loading ? 'Sending...' : 'Send Message' }}
      </button>
  
      <p v-if="ok" class="text-emerald-600">Terima kasih! Pesan terkirim.</p>
      <p v-if="error" class="text-red-600">Gagal mengirim. Coba lagi.</p>
    </form>
  </template>
  
  <script>
  export default {
    data() {
      return { name: '', email: '', message: '', loading: false, ok: false, error: false }
    },
    methods: {
      async submit() {
        this.loading = true
        this.ok = false
        this.error = false
        try {
          const res = await fetch('/api/apiMail', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: this.name, email: this.email, message: this.message }),
          })
          const data = await res.json()
          if (data.ok) {
            this.ok = true
            this.name = ''; this.email = ''; this.message = ''
          } else {
            this.error = true
          }
        } catch (e) {
          this.error = true
        } finally {
          this.loading = false
        }
      },
    },
  }
  </script>
  