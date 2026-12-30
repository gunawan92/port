<template>
  <div>
    <index-navbar />
    <section id="home" class="header hero-section relative pt-16 items-center flex h-screen max-h-860-px">
      <div class="hero-background" aria-hidden="true">
        <div data-stela-hero-background class="hero-background-mount"></div>
      </div>
      <div class="container hero-container mx-auto items-center flex flex-wrap">
        <div class="hero-copy w-full md:w-8/12 lg:w-6/12 xl:w-6/12 px-4">
          <div class="pt-32 sm:pt-0">
            <div class="hero-content max-w-3xl mx-auto text-left py-20 px-6">
              <span class="inline-flex items-center rounded-full bg-emerald-50 px-4 py-2 text-xs font-bold tracking-[0.18em] text-emerald-700">
                CREATIVE TECHNOLOGIST · DKV · UI/UX · FRONTEND
              </span>
              <h1 class="mt-6 text-4xl md:text-6xl font-bold leading-tight tracking-tight text-gray-900">
                Ide berani. Visual kuat. Produk digital yang bekerja.
              </h1>
              <p class="mt-6 max-w-2xl text-lg leading-relaxed text-gray-600">
                Saya menggabungkan latar belakang Desain Komunikasi Visual dengan UI/UX dan frontend untuk mengubah ide yang tidak biasa menjadi produk digital yang mudah dipahami dan digunakan.
              </p>
              <div class="mt-8 flex flex-wrap gap-3">
                <a href="#portfolio"
                  class="inline-flex items-center rounded-full bg-emerald-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:-translate-y-0.5 hover:bg-emerald-700">
                  Lihat karya utama <span class="ml-2">↗</span>
                </a>
                <a href="#contact"
                  class="inline-flex items-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-700 transition hover:-translate-y-0.5 hover:border-emerald-500 hover:text-emerald-700">
                  Diskusikan proyek
                </a>
              </div>
              <div class="hero-stats mt-10 max-w-xl border-t border-slate-200 pt-6">
                <div>
                  <div class="text-2xl font-bold text-slate-900">5+</div>
                  <div class="mt-1 text-xs text-slate-500">tahun pengalaman</div>
                </div>
                <div>
                  <div class="text-2xl font-bold text-slate-900">S.Ds.</div>
                  <div class="mt-1 text-xs text-slate-500">Desain Komunikasi Visual</div>
                </div>
                <div>
                  <div class="text-2xl font-bold text-slate-900">Ide → Build</div>
                  <div class="mt-1 text-xs text-slate-500">visual sampai teknologi</div>
                </div>
              </div>
            </div>


          </div>
        </div>
      </div>

    </section>



    <main id="about" class="scroll-mt-24 space-black-band">
      <section class="space-black-panel relative block h-600-px">
        <div class="absolute top-2 w-full h-full">
          <span id="blackOverlay" class="w-full h-full absolute opacity-80 bg-black"></span>
        </div>

        <img v-parallax="{ speed: .45, axis: 'y', from: -40, to: 40, opacity: [0.85, 1], blur: [2, 0] }"
          class="relative -top-4 max-h-420-px" :src="stelarAR" alt="..." />
      </section>
      <section class="space-black-panel space-profile-panel relative py-10 bg-cover" :style="{ backgroundImage: `url(${backGun})` }">
        <div class="container mx-auto px-4 py-0">
          <div class="relative flex flex-col min-w-0 break-words bg-white w-full mb-6 shadow-xl rounded-lg -mt-64">
            <div class="px-6">
              <div class="flex flex-wrap justify-center">
                <div class="w-full lg:w-4/12 px-2 lg:order-2 flex justify-center">
                  <div class="relative">
                    <img alt="..." :src="gun2wp"
                      class="shadow-xl rounded-full h-auto align-middle border-none absolute -m-16 -ml-20 lg:-ml-16 max-w-150-px" />
                  </div>
                </div>
                <div class="lg:w-4/12 lg:order-4 flex justify-center">
                  
                    
                </div>

                <div class="w-full lg:w-4/12 px-4 lg:order-3 lg:text-right lg:self-center">
                  <div class="py-6 px-3 mt-2 sm:mt-0">
                    <!-- <button
                        class="bg-emerald-500 active:bg-emerald-600 uppercase text-white font-bold hover:shadow-md shadow text-xs px-4 py-2 rounded outline-none focus:outline-none sm:mr-2 mb-1 ease-linear transition-all duration-150"
                        type="button">
                        Connect
                      </button> -->
                  </div>
                </div>
              
              </div>
              <div class="text-center mt-20">
                <h3 class="text-4xl font-semibold leading-normal mb-2 text-blueGray-700 mb-2">
                  Gunawan Wiratma Putra S.Ds.
                </h3>
                <div class="text-sm leading-normal mt-0 mb-2 text-blueGray-400 font-bold uppercase">
                  <i class="fas fa-map-marker-alt mr-2 text-lg text-blueGray-400"></i>
                  Jakarta, Indonesia
                </div>
              </div>
              <div class="mt-2 py-10 border-t border-blueGray-200 text-center">
                <div class="flex flex-wrap justify-center">
                  <div class="w-full lg:w-9/12 px-4">
                    <p class="mb-4 text-lg leading-relaxed text-blueGray-700">
                      Saya Gunawan Wiratma Putra, S.Ds., berlatar belakang Desain Komunikasi Visual. Saya memulai dari dunia visual, branding, dan komunikasi, lalu berkembang ke UI/UX, frontend, dan produk digital.
                    </p>
                    <p class="mb-0 text-lg leading-relaxed text-blueGray-700">
                      Kekuatan saya ada pada ide yang berani, visual thinking, dan kemampuan menerjemahkan konsep menjadi teknologi yang bisa digunakan.
                    </p>

                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="text-center">
          <!-- Experience highlights -->
          <span class="timeline-section-kicker">SELECTED CONTRIBUTIONS</span>
          <h2 v-parallax="{ speed: .45, axis: 'y', from: -40, to: 40, opacity: [0.85, 1], blur: [2, 0] }"
            class="timeline-heading text-white mb-3">
            Ideas that ship.
          </h2>
          <p class="timeline-intro mx-auto mb-10 max-w-2xl px-4 text-center">
            Beberapa peran dan produk yang membentuk cara saya berpikir tentang pengguna, bisnis, dan teknologi.
          </p>

        </div>
        <div class="container-timeline">
          <div v-parallax="{ speed: .45, axis: 'y', from: -40, to: 40, opacity: [0.85, 1], blur: [2, 0] }"
            class="timeline-block timeline-block-left">
            <div class="marker"></div>
            <article class="timeline-content">
              <div class="timeline-card-head">
                <div>
                  <span class="timeline-kicker">CURRENT · 2022—NOW</span>
                  <h3>STELA Indonesia</h3>
                </div>
                <span class="timeline-role">UIX Programmer · Lead Frontend</span>
              </div>
              <p class="timeline-summary">Menyederhanakan pengalaman digital sekolah melalui produk, aplikasi, dan sistem operasional yang saling terhubung.</p>
              <ul class="timeline-points">
                <li>Merancang alur aplikasi dari riset pengguna sampai implementasi frontend.</li>
                <li>Mengembangkan pengalaman Kantin Digital dan School Pick-up.</li>
                <li>Mendukung absensi, pembayaran, dan operasional sekolah yang lebih terstruktur.</li>
              </ul>
              <div class="timeline-tags"><span>Product Design</span><span>Mobile App</span><span>Frontend</span></div>
              <div class="timeline-actions">
                <button @click="openPortfolio4" class="timeline-button" type="button">Lihat studi kasus</button>
                <button @click="openProject" class="timeline-button timeline-button-secondary" type="button">Proyek terbaru</button>
              </div>
            </article>
          </div>

          <div v-parallax="{ speed: .45, axis: 'y', from: -40, to: 40, opacity: [0.85, 1], blur: [2, 0] }"
            class="timeline-block timeline-block-right">
            <div class="marker"></div>
            <article class="timeline-content">
              <div class="timeline-card-head">
                <div>
                  <span class="timeline-kicker">2019—2020</span>
                  <h3>MAGNA Indonesia</h3>
                </div>
                <span class="timeline-role">Motion & Digital Branding</span>
              </div>
              <p class="timeline-summary">Menggabungkan branding, video, motion, dan WordPress untuk memperkuat komunikasi digital.</p>
              <ul class="timeline-points">
                <li>Menerjemahkan identitas brand menjadi visual yang konsisten.</li>
                <li>Membuat video dan motion graphic untuk menyampaikan pesan secara lebih hidup.</li>
                <li>Membangun website WordPress yang selaras dengan karakter brand.</li>
              </ul>
              <div class="timeline-tags"><span>Branding</span><span>Motion</span><span>WordPress</span></div>
              <div class="timeline-actions">
                <button @click="openPortfolio3" class="timeline-button" type="button">Lihat studi kasus</button>
              </div>
            </article>
          </div>

          <div v-parallax="{ speed: .45, axis: 'y', from: -40, to: 40, opacity: [0.85, 1], blur: [2, 0] }"
            class="timeline-block timeline-block-left">
            <div class="marker"></div>
            <article class="timeline-content">
              <div class="timeline-card-head">
                <div>
                  <span class="timeline-kicker">2018—2019</span>
                  <h3>MarkPlus Inc.</h3>
                </div>
                <span class="timeline-role">UIX Programmer</span>
              </div>
              <p class="timeline-summary">Membuat alur digital untuk membantu pengguna memilih, memahami, dan menyelesaikan transaksi.</p>
              <ul class="timeline-points">
                <li>Mendesain flow dan prototype untuk ticketing serta class package.</li>
                <li>Menggunakan user research dan A/B testing untuk memperbaiki journey.</li>
                <li>Bekerja bersama developer agar desain siap diimplementasikan.</li>
              </ul>
              <div class="timeline-tags"><span>UX Research</span><span>UI Design</span><span>Prototype</span></div>
              <div class="timeline-actions">
                <button @click="openPortfolio2" class="timeline-button" type="button">Lihat studi kasus</button>
              </div>
            </article>
          </div>

          <div v-parallax="{ speed: .45, axis: 'y', from: -40, to: 40, opacity: [0.85, 1], blur: [2, 0] }"
            class="timeline-block timeline-block-right">
            <div class="marker"></div>
            <article class="timeline-content">
              <div class="timeline-card-head">
                <div>
                  <span class="timeline-kicker">2017—2018</span>
                  <h3>Garuda Visi Nusantara</h3>
                </div>
                <span class="timeline-role">Website Designer</span>
              </div>
              <p class="timeline-summary">Menerjemahkan data dan proses layanan publik menjadi web app yang mudah dinavigasi.</p>
              <ul class="timeline-points">
                <li>Merancang PTSP WebApp untuk kebutuhan pemetaan Jakarta.</li>
                <li>Menyusun user flow dan wireframe berdasarkan kebutuhan pengguna.</li>
                <li>Membangun interface responsif dengan CI dan Bootstrap.</li>
              </ul>
              <div class="timeline-tags"><span>Web App</span><span>Information Design</span><span>Bootstrap</span></div>
              <div class="timeline-actions">
                <button @click="openPortfolio" class="timeline-button" type="button">Lihat studi kasus</button>
              </div>
            </article>
          </div>
        </div>        </div>
      </section>
    </main>

    <section id="skill" class="space-white-band md:mt-2 pb-2 relative">
      <div class="container mx-auto px-4 pb-2 pt-4">
          <skillGun />
<!-- 

          <div class="w-full md:w-5/12 ml-auto px-12 md:px-4">
            <div class="md:pr-12">

                <li class="py-2">
                  <div class="flex items-center">
                    <div>
                      <span
                        class="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blueGray-500 bg-blueGray-50 mr-3">
                        <i class="fas fa-fingerprint"></i>
                      </span>
                    </div>
                    <div>
                      <h4 class="text-blueGray-500">
                        Built by Developers for Developers
                      </h4>
                    </div>
                  </div>
                </li>
                <li class="py-2">
                  <div class="flex items-center">
                    <div>
                      <span
                        class="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blueGray-500 bg-blueGray-50 mr-3">
                        <i class="fab fa-html5"></i>
                      </span>
                    </div>
                    <div>
                      <h4 class="text-blueGray-500">
                        Carefully crafted code for Components
                      </h4>
                    </div>
                  </div>
                </li>
                <li class="py-2">
                  <div class="flex items-center">
                    <div>
                      <span
                        class="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blueGray-500 bg-blueGray-50 mr-3">
                        <i class="far fa-paper-plane"></i>
                      </span>
                    </div>
                    <div>
                      <h4 class="text-blueGray-500">
                        Dynamic Javascript Components
                      </h4>
                    </div>
                  </div>
                </li>
              
            </div>
          </div>

          <div class="w-full md:w-6/12 mr-auto px-4 pt-24 md:pt-0">
            <img alt="..." class="max-w-full rounded-lg shadow-xl" style="
                transform: scale(1) perspective(1040px) rotateY(-11deg)
                  rotateX(2deg) rotate(2deg);
              " :src="documentation" />
          </div> -->


     </div>
    </section>

<parallaxBg
  :src="backGun"
  :speed="0.55"
  heightClass="h-[800px] md:h-[1200px]"
  overlay="bg-black/10"
  id="portfolio"
  class="space-black-band relative bg-cover bg-center bg-no-repeat overflow-hidden"
>
  <portCard />
</parallaxBg>


<div id="contact">
      <footer-component />
</div>

  </div>
</template>
<script>
import IndexNavbar from "@/components/Navbars/IndexNavbar.vue";
import portCard from "../components/port/portCard.vue";
import FooterComponent from "@/components/Footers/Footer.vue";
import stelarBG from "@/assets/img/BG-2.jpg"
import backGun from "@/assets/img/BgGun.jpg"
import stelarAR from "@/assets/img/Port.png";
import vParallax from "@/composabel/parallaxTitle.js"
import "@/assets/bg.css"
import componentBtn from "@/assets/img/component-btn.png";
import componentProfileCard from "@/assets/img/component-profile-card.png";
import componentInfoCard from "@/assets/img/component-info-card.png";
import componentInfo2 from "@/assets/img/component-info-2.png";
import componentMenu from "@/assets/img/component-menu.png";
import componentBtnPink from "@/assets/img/component-btn-pink.png";
import documentation from "@/assets/img/documentation.png";
import login from "@/assets/img/login.jpg";
import profile from "@/assets/img/profile.jpg";
import landing from "@/assets/img/landing.jpg";
import gun2wp from "@/assets/img/gun.jpg"
import parallaxBg from '../components/port/parallaxBg.vue'
import skillGun from "../components/port/skillGun.vue";


export default {
  directives: { parallax: vParallax },
  data() {
    return {
      portfolioGavin: 'https://bit.ly/3VF6C8R',
      portfolioMarkplus: 'https://bit.ly/4cAtv45',
      portfolioMagna: 'https://bit.ly/3VXBEdi',
      portfolioStela: 'https://bit.ly/3KWcQfs',
      portfolioKoni: 'https://app.konitangsel.or.id',
      backGun,
      stelarBG,
      stelarAR,
      gun2wp,
      componentBtn,
      componentProfileCard,
      componentInfoCard,
      componentInfo2,
      componentMenu,
      componentBtnPink,
      documentation,
      login,
      profile,
      landing,
    }
  },
  components: {
    IndexNavbar,
    FooterComponent,
    portCard,
    parallaxBg,
    skillGun,
  },
  mounted() {
    if (document.querySelector('script[data-hero-background]')) return

    const script = document.createElement('script')
    script.src = `${process.env.BASE_URL || '/'}bg.js`
    script.async = true
    script.dataset.heroBackground = 'true'
    document.body.appendChild(script)
  },
  methods: {
    openPortfolio() {
      window.open(this.portfolioGavin, '_blank', 'noopener')
    },
    openPortfolio2() {
      window.open(this.portfolioMarkplus, '_blank', 'noopener')
    },
    openPortfolio3() {
      window.open(this.portfolioMagna, '_blank', 'noopener')
    },
    openPortfolio4() {
      window.open(this.portfolioStela, '_blank', 'noopener')
    },
    openProject() {
      window.open(this.portfolioKoni, '_blank', 'noopener')
    },
  },
};
</script>
<style> 
/* Portfolio layout fallbacks: the checked-in Tailwind bundle may lag behind source utilities. */
.hero-section {
  min-height: 720px;
  overflow: hidden;
}

.hero-container,
.hero-content {
  position: relative;
  z-index: 2;
}

.hero-stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.75rem;
}

.timeline-intro {
  color: #cbd5e1;
}

@media (max-width: 768px) {
  .hero-section {
    height: auto;
    min-height: 760px;
    padding-bottom: 2rem;
    align-items: flex-start;
  }

  .hero-container {
    padding-top: 1.5rem;
  }

  .hero-copy {
    position: relative;
    z-index: 2;
  }

  .hero-content {
    padding: 4.5rem 1.25rem 2rem;
  }

  .hero-content h1 {
    font-size: clamp(2.1rem, 9vw, 3rem);
    line-height: 1.08;
  }

  .hero-content p {
    font-size: 1rem;
  }

  .hero-stats {
    gap: 0.5rem;
  }

  .hero-stats > div {
    min-width: 0;
  }

  .hero-stats > div > div:first-child {
    font-size: 1.25rem;
  }

  .hero-stats > div > div:last-child {
    font-size: 0.68rem;
    line-height: 1.25;
  }
}

html {
  scroll-behavior: smooth;
}

.parallax-bg {
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

@media (max-width: 768px) {
  .parallax-bg {
    background-size: cover !important;
    background-position: center top !important;
    min-height: 100vh; /* agar full tinggi layar */
  }
}

/* ==== TIMELINE: case-study cards ==== */

.timeline-section-kicker,
.timeline-kicker {
  display: block;
  color: #6ee7b7;
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.18em;
  line-height: 1.3;
  text-transform: uppercase;
}

.timeline-heading {
  font-size: clamp(2.7rem, 7vw, 5.2rem);
  font-weight: 800;
  letter-spacing: -0.06em;
  line-height: 0.95;
}

.container-timeline {
  position: relative;
  max-width: 1080px;
  margin: 2rem auto 0;
  padding: 0 1rem;
}

.container-timeline::before {
  content: "";
  position: absolute;
  top: 1.75rem;
  bottom: 2rem;
  left: 50%;
  width: 2px;
  transform: translateX(-50%);
  background: linear-gradient(180deg, rgba(110, 231, 183, 0.7), rgba(148, 163, 184, 0.38), rgba(110, 231, 183, 0.7));
  border-radius: 9999px;
  z-index: 0;
}

.timeline-block {
  position: relative;
  padding-bottom: 3.5rem;
}

.timeline-block.timeline-block-right {
  padding-left: 53%;
}

.timeline-block.timeline-block-left {
  padding-right: 53%;
}

.marker {
  position: absolute;
  left: 50%;
  top: 1.5rem;
  width: 16px;
  height: 16px;
  transform: translateX(-50%);
  border: 3px solid #03060a;
  border-radius: 9999px;
  background: #6ee7b7;
  box-shadow: 0 0 0 5px rgba(110, 231, 183, 0.16), 0 0 22px rgba(110, 231, 183, 0.55);
  z-index: 2;
}

.timeline-content {
  position: relative;
  z-index: 2;
  width: 100%;
  padding: 1.5rem;
  border: 1px solid rgba(226, 232, 240, 0.9);
  border-radius: 1.35rem;
  background: rgba(255, 255, 255, 0.98);
  box-shadow: 0 18px 45px rgba(2, 6, 23, 0.18);
  color: #334155;
}

.timeline-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
}

.timeline-content h3 {
  margin: 0.5rem 0 0;
  color: #0f172a;
  font-size: clamp(1.45rem, 3vw, 2rem);
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 1;
}

.timeline-role {
  max-width: 11rem;
  color: #64748b;
  font-size: 0.76rem;
  font-weight: 700;
  line-height: 1.35;
  text-align: right;
}

.timeline-summary {
  margin: 1.25rem 0 0;
  color: #334155;
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.55;
}

.timeline-points {
  display: grid;
  gap: 0.65rem;
  margin: 1rem 0 0;
  padding: 0;
  list-style: none;
}

.timeline-points li {
  position: relative;
  padding-left: 1.1rem;
  color: #64748b;
  font-size: 0.9rem;
  line-height: 1.55;
}

.timeline-points li::before {
  content: "·";
  position: absolute;
  left: 0;
  color: #10b981;
  font-size: 1.4rem;
  font-weight: 800;
  line-height: 1rem;
}

.timeline-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-top: 1.25rem;
}

.timeline-tags span {
  display: inline-flex;
  align-items: center;
  min-height: 1.75rem;
  padding: 0.35rem 0.65rem;
  border: 1px solid #dbe4ea;
  border-radius: 9999px;
  color: #475569;
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.timeline-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-top: 1.35rem;
}

.timeline-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2.5rem;
  padding: 0.7rem 1rem;
  border: 1px solid #10b981;
  border-radius: 9999px;
  background: #10b981;
  color: #ffffff;
  cursor: pointer;
  font-size: 0.78rem;
  font-weight: 800;
  transition: transform 180ms ease, background 180ms ease, box-shadow 180ms ease;
}

.timeline-button:hover {
  background: #059669;
  box-shadow: 0 8px 20px rgba(16, 185, 129, 0.24);
  transform: translateY(-2px);
}

.timeline-button-secondary {
  border-color: #dbe4ea;
  background: #ffffff;
  color: #047857;
}

.timeline-button-secondary:hover {
  border-color: #10b981;
  background: #ecfdf5;
  color: #047857;
}

@media (max-width: 768px) {
  .timeline-heading {
    font-size: clamp(2.7rem, 14vw, 4.2rem);
    line-height: 0.92;
  }

  .container-timeline {
    margin-top: 1.5rem;
    padding-left: 1.25rem;
  }

  .container-timeline::before {
    left: 0.75rem;
    transform: none;
  }

  .timeline-block,
  .timeline-block.timeline-block-right,
  .timeline-block.timeline-block-left {
    padding-right: 0;
    padding-left: 0;
    padding-bottom: 2rem;
  }

  .marker {
    left: -1rem;
    transform: none;
  }

  .timeline-content {
    margin-left: 0.2rem;
    padding: 1.25rem;
    border-radius: 1.1rem;
  }

  .timeline-card-head {
    display: block;
  }

  .timeline-role {
    display: block;
    max-width: none;
    margin-top: 0.6rem;
    text-align: left;
  }

  .timeline-summary {
    font-size: 0.95rem;
  }

  .timeline-actions {
    display: grid;
    grid-template-columns: 1fr;
  }

  .timeline-button {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .timeline-button {
    transition: none;
  }
}
</style>
