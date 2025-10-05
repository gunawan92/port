<template>
  <div>
    <index-navbar />
    <section id="home" class="header relative pt-16 items-center flex h-screen max-h-860-px">
      <div class="container mx-auto items-center flex flex-wrap">
        <div class="w-full md:w-8/12 lg:w-6/12 xl:w-6/12 px-4">
          <div class="pt-32 sm:pt-0">
            <section class="max-w-3xl mx-auto text-left py-20 px-6">
              <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Crafting Seamless & Meaningful Digital Experiences
              </h1>
              <p class="text-lg text-gray-600 leading-relaxed">
                I started my journey building simple websites and evolved into designing holistic, user-focused
                interfaces that merge creativity and functionality. With over 5 years of experience in UX Design, I
                bring ideas to life through clean visuals and thoughtful interaction.
              </p>
            </section>

            <a href="#" target="_blank"
              class="get-started text-white font-bold mx-4 px-12 py-4 rounded outline-none focus:outline-none mr-1 mb-1 bg-emerald-500 active:bg-emerald-600 uppercase text-sm shadow hover:shadow-lg ease-linear transition-all duration-150">
              Whatsapp
            </a>

          </div>
        </div>
      </div>

      <img class="absolute top-0 b-auto right-0 pt-16 sm:w-6/12 -mt-48 sm:mt-0 w-10/12 max-h-860-px" :src="patternVue"
        alt="..." />
    </section>



    <main id="about" class="scroll-mt-24 bg-slate-50">
      <section class="relative block h-500-px">
        <div class="absolute top-2 w-full h-full">
          <span id="blackOverlay" class="w-full h-full absolute opacity-100 bg-black"></span>
        </div>

        <img v-parallax="{ speed: .45, axis: 'y', from: -40, to: 40, opacity: [0.85, 1], blur: [2, 0] }" class="relative -top-4 max-h-420-px" :src="stelarAR" alt="..." />
      </section>
      <section class="relative py-10 bg-cover" :style="{ backgroundImage: `url(${backGun})` }">
        <div class="container mx-auto px-4 py-0">
          <div class="relative flex flex-col min-w-0 break-words bg-white w-full mb-6 shadow-xl rounded-lg -mt-64">
            <div class="px-6">
              <div class="flex flex-wrap justify-center">
                <div class="w-full lg:w-3/12 px-4 lg:order-2 flex justify-center">
                  <div class="relative">
                    <img alt="..." :src="gun2wp"
                      class="shadow-xl rounded-full h-auto align-middle border-none absolute -m-16 -ml-20 lg:-ml-16 max-w-150-px" />
                  </div>
                </div>

                <div class="w-full lg:w-4/12 px-4 lg:order-3 lg:text-right lg:self-center">
                  <div class="py-6 px-3 mt-32 sm:mt-0">
                    <!-- <button
                        class="bg-emerald-500 active:bg-emerald-600 uppercase text-white font-bold hover:shadow-md shadow text-xs px-4 py-2 rounded outline-none focus:outline-none sm:mr-2 mb-1 ease-linear transition-all duration-150"
                        type="button">
                        Connect
                      </button> -->
                  </div>
                </div>
                <div class="w-full lg:w-4/12 px-4 lg:order-1">
                  <div class="flex justify-center py-4 lg:pt-4 pt-8">
                    <!-- <div class="mr-4 p-3 text-center">
                        <span class="text-xl font-bold block uppercase tracking-wide text-blueGray-600">
                          -
                        </span>
                        <span class="text-sm text-blueGray-400">Friends</span>
                      </div>
                      <div class="mr-4 p-3 text-center">
                        <span class="text-xl font-bold block uppercase tracking-wide text-blueGray-600">
                          -
                        </span>
                        <span class="text-sm text-blueGray-400">Photos</span>
                      </div>
                      <div class="lg:mr-4 p-3 text-center">
                        <span class="text-xl font-bold block uppercase tracking-wide text-blueGray-600">
                          -
                        </span>
                        <span class="text-sm text-blueGray-400">Comments</span>
                      </div> -->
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
                      Starting with basic websites several years ago I
                      found myself working as Web Designer for
                      complex projects with a holistic approach soon.
                      Visually appealing designs, subtle details and
                      brand guidelines combined to innovative interfaces
                      across various touch points became my daily
                      companion. More than 5 years Experience UX
                      Design
                    </p>

                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="text-center">
          <!-- Contoh pakai di heading & paragraf hero -->
          <h1 v-parallax="{ speed: .45, axis: 'y', from: -40, to: 40, opacity: [0.85, 1], blur: [2, 0] }"
            class="text-4xl md:text-5xl font-bold text-white mb-6">
            My Journey
          </h1>
          <h4 v-parallax="{ speed: .45, axis: 'y', from: -40, to: 40, opacity: [0.85, 1], blur: [2, 0] }" class="font-bold tracking-tight text-white">
            2017 GRADUATED from Interstudi as DKV
          </h4>
        
        </div>
        <div class="container-timeline">

          <div v-parallax="{ speed: .45, axis: 'y', from: -40, to: 40, opacity: [0.85, 1], blur: [2, 0] }" class="timeline-block timeline-block-left">
            <div class="marker"></div>
            <div class="timeline-content">
              <h3>STELA INDONESIA</h3>
              <p><i>February2022 - <b>currently working</b></i></p>
              <span>UIX Programmer - Lead Frontend Division</span>

              <p>Everaged Google Analytics to conduct in-depth data analysis and
                identify user behavior patterns for STELA's website and app.<br /><br />
                Spearheaded the development of Kantin Digital, a comprehensive
                mobile app for ordering and managing school canteen meals.<br /><br />
                Employed a user-centered design approach, conducting extensive
                user research and field evaluations to ensure Kantin Digital's usability
                and effectiveness.<br /><br />
                Extended the app's functionality to include Almarjan School Pick-up, a
                feature that streamlines transportation for parents and guardians. <br /><br />
                Introduced a gamified feature with rewards, increasing app
                engagement and driving a 20% boost in app performance.</p>
              <button
               @click="openPortfolio4"
                class="bg-emerald-500 active:bg-emerald-600  text-white font-bold hover:shadow-md shadow text-md w-full px-4 py-2 my-4 rounded outline-none focus:outline-none sm:mr-2 mb-1 ease-linear transition-all duration-150"
                type="button">
                The Portfolio
              </button>

              <button
               @click="openProject"
                class="bg-emerald-500 active:bg-emerald-600  text-white font-bold hover:shadow-md shadow text-md w-full px-4 py-2 my-4 rounded outline-none focus:outline-none sm:mr-2 mb-1 ease-linear transition-all duration-150"
                type="button">
                lastest projects
              </button>
            </div>
          </div>

          <div v-parallax="{ speed: .45, axis: 'y', from: -40, to: 40, opacity: [0.85, 1], blur: [2, 0] }" class="timeline-block timeline-block-right">
            <div class="marker"></div>
            <div class="timeline-content">
              <h3>MAGNA INDONESIA</h3>
              <p><i>April 2019 - June 2020</i></p>
              <span>MOTION GRAPHIC</span>

              <p>Developed and executed a comprehensive personal branding strategy,
                encompassing videography (journalistic style), motion graphics, and
                WordPress website development.<br /> <br />
                Created engaging and informative video content that captured
                audience attention and effectively conveyed brand messages.<br /> <br />
                Designed and developed user-friendly WordPress websites that
                aligned with brand identity and enhanced online presence.<br /> <br />
                Successfully implemented social media strategies on Instagram,
                driving increased brand awareness and engagement</p>

              <button
               @click="openPortfolio3"
                class="bg-emerald-500 active:bg-emerald-600  text-white font-bold hover:shadow-md shadow text-md w-full px-4 py-2 my-4 rounded outline-none focus:outline-none sm:mr-2 mb-1 ease-linear transition-all duration-150"
                type="button">
                The Portfolio
              </button>
            </div>
          </div>

          <div v-parallax="{ speed: .45, axis: 'y', from: -40, to: 40, opacity: [0.85, 1], blur: [2, 0] }" class="timeline-block timeline-block-left">
            <div class="marker"></div>
            <div class="timeline-content">
              <h3>MARKPLUS INC</h3>
              <p><i>September 2018 - March 2019</i></p>
              <span>UIX Programmer</span>
              <p>Created high-fidelity mockups and interactive prototypes in Adobe XD
                to showcase the functionality and user interface for the ticketing and
                class package web applications. Collaborated with developers to
                ensure successful implementation. <br /><br />
                Developed and implemented responsive email blasts using HTML and
                CSS to promote the ticketing and class packages.<br /><br />
                Leveraged user research (user interviews, A/B testing) to understand
                user needs and pain points for the ticketing and class package web
                applications. Designed user flows and wireframes to optimize the user
                journey</p>


              <button
               @click="openPortfolio2"
                class="bg-emerald-500 active:bg-emerald-600  text-white font-bold hover:shadow-md shadow text-md w-full px-4 py-2 my-4 rounded outline-none focus:outline-none sm:mr-2 mb-1 ease-linear transition-all duration-150"
                type="button">
                The Portfolio
              </button>
            </div>
          </div>

          <div v-parallax="{ speed: .45, axis: 'y', from: -40, to: 40, opacity: [0.85, 1], blur: [2, 0] }" class="timeline-block timeline-block-right">
            <div class="marker"></div>
            <div class="timeline-content">
              <h3>GARUDA VISI NUSANTARA</h3>
              <p><i>September 2017 - June 2018</i></p>
              <span>WEBSITE DESIGNER</span>
              <p>Led the design and development of the PTSP WebApp, a
                comprehensive web application for Jakarta mapping utilizing the CI
                and Bootstrap framework. <br /> <br />
                Conducted user research to understand user needs and pain points
                regarding Jakarta mapping functionalities. <br /> <br />
                Designed user flows and wireframes to optimize the user experience
                for navigating and interacting with Jakarta map data. <br /> <br />
                Developed a responsive and user-friendly interface leveraging the CI
                and Bootstrap framework, ensuring accessibility across various
                devices.
              </p>

              <button
               @click="openPortfolio"
                class="bg-emerald-500 active:bg-emerald-600  text-white font-bold hover:shadow-md shadow text-md w-full px-4 py-2 my-4 rounded outline-none focus:outline-none sm:mr-2 mb-1 ease-linear transition-all duration-150"
                type="button">
                The Portfolio
              </button>
            </div>
          </div>





        </div>
      </section>
    </main>

    <section id="skill" class=" md:mt-10 pb-10 relative">
      <div class="container mx-auto px-4 pb-32 pt-48">
        <div class="items-center flex flex-wrap">
          <div class="w-full md:w-5/12 ml-auto px-12 md:px-4">
            <div class="md:pr-12">
        
          
              <!-- <p class="mt-4 text-lg leading-relaxed text-blueGray-500">
                This extension comes a lot of fully coded examples that help you
                get started faster. You can adjust the colors and also the
                programming language. You can change the text and images and
                you're good to go.
              </p> -->
              <!-- <ul class="list-none mt-6">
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
              </ul> -->
            </div>
          </div>

          <div class="w-full md:w-6/12 mr-auto px-4 pt-24 md:pt-0">
            <img alt="..." class="max-w-full rounded-lg shadow-xl" style="
                transform: scale(1) perspective(1040px) rotateY(-11deg)
                  rotateX(2deg) rotate(2deg);
              " :src="documentation" />
          </div>
        </div>
      </div>
    </section>


    <parallaxBg :src="backGun" :speed="0.55" heightClass="h-[500px] md:h-[600px]" overlay="bg-black/40" id="portfolio"
      class=" bg-blueGray-600 overflow-hidden">
      <div class="container mx-auto ">
        <portCard />
      </div>



    </parallaxBg>



    <footer-component />
  </div>
</template>
<script>
import IndexNavbar from "@/components/Navbars/IndexNavbar.vue";
import portCard from "../components/port/portCard.vue";
import FooterComponent from "@/components/Footers/Footer.vue";
import stelarBG from "@/assets/img/BG-2.jpg"
import backGun from "@/assets/img/BgGun.jpg"
import patternVue from "@/assets/img/pattern_vue.png";
import stelarAR from "@/assets/img/Port.png";
import vParallax from "@/composabel/parallaxTitle.js"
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


export default {
  directives: { parallax: vParallax },
  data() {
    return {
      portfolioGavin: 'https://bit.ly/3VF6C8R',
      portfolioMarkplus : 'https://bit.ly/4cAtv45',
      portfolioMagna : 'https://bit.ly/3VXBEdi',
      portfolioStela : 'https://bit.ly/3KWcQfs',
      portfolioKoni :'https://app.konitangsel.or.id',
      backGun,
      stelarBG,
      stelarAR,
      gun2wp,
      patternVue,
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
html {
  scroll-behavior: smooth;
}

/* ==== TIMELINE (rapi & responsif) ==== */

/* container pegang posisi agar ::before menempel */
.container-timeline {
  position: relative;
  max-width: 980px;
  /* biar rapi di desktop */
  margin: 3rem auto 0;
  /* pusatkan */
  padding: 0 1rem;
}

/* garis tengah */
.container-timeline::before {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  /* full height tanpa hardcode */
  left: 50%;
  width: 3px;
  transform: translateX(-50%);
  background: linear-gradient(180deg, #c7e6ff, #e5e7eb, #c7e6ff);
  border-radius: 9999px;
  z-index: 1;
}

/* 1 item timeline */
.timeline-block {
  position: relative;
  padding-bottom: 2.5rem;
  /* jarak antar item */
}

/* default: konten di kanan garis */
.timeline-block.timeline-block-right {
  padding-left: 55%;
  /* ruang di kiri = area tahun/marker/garis */
  padding-right: 0;
}

/* variasi: konten di kiri garis */
.timeline-block.timeline-block-left {
  padding-right: 55%;
  padding-left: 0;
}

/* marker bulat di garis tengah */
.marker {
  position: absolute;
  left: 50%;
  top: 12px;
  transform: translate(-50%, 0);
  height: 18px;
  width: 18px;
  border-radius: 9999px;
  background: #4fc1e9;
  /* biru lembut */
  border: 2px solid #f5f7fa;
  /* ring putih */
  box-shadow: 0 0 0 4px rgba(79, 193, 233, 0.15);
  z-index: 2;
  /* di atas garis */
}

/* kartu konten (rounded, shadow, lembut) */
.timeline-content {
  position: relative;
  z-index: 2;
  /* di atas garis */
  width: 100%;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 16px;
  padding: 16px 18px;
  box-shadow:
    0 1px 2px rgba(0, 0, 0, 0.04),
    0 8px 20px -12px rgba(15, 23, 42, 0.25);
  color: #334155;
  /* slate-700 */
}

/* tipografi */
.timeline-content h3 {
  margin: 0 0 6px 0;
  font-size: 20px;
  font-weight: 700;
  color: #0f172a;
  /* slate-900 */
}

.timeline-content span {
  display: block;
  font-size: 14px;
  color: #64748b;
  /* slate-500 */
  margin-bottom: 6px;
}

.timeline-content p {
  font-size: 14px;
  line-height: 1.6;
  color: #475569;
  /* slate-600 */
  margin: 0;
}

/* ====== Responsif (≤768px): jadi satu kolom, garis pindah ke kiri) ====== */
@media (max-width: 768px) {
  .container-timeline {
    padding-left: 1.25rem;
    /* ruang untuk garis + marker */
  }

  /* perbaiki selector yang salah sebelumnya (.container:before) */
  .container-timeline::before {
    left: 0.75rem;
    /* geser ke kiri */
    transform: none;
  }

  .timeline-block {
    padding-left: 0;
    padding-right: 0;
    padding-bottom: 1.75rem;
  }

  .timeline-block.timeline-block-right,
  .timeline-block.timeline-block-left {
    padding-left: 0;
    padding-right: 0;
  }

  .marker {
    left: -1rem;
    /* sejajarkan dengan garis */
    transform: translate(0, 0);
  }

  .timeline-content {
    margin-left: 0.2rem;
    /* offset dari garis */
  }
}
</style>
