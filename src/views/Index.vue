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

    <!-- <section id="about" class="mt-48 md:mt-40 pb-40 pt-24 relative bg-blueGray-100">
      <div class="mt-20 top-0 bottom-auto left-0 right-0 w-full absolute h-20" style="transform: translateZ(0);">
        <svg class="absolute bottom-0 overflow-hidden" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none"
          version="1.1" viewBox="0 0 2560 100" x="0" y="0">
          <polygon class="text-blueGray-100 fill-current" points="2560 0 2560 100 0 100"></polygon>
        </svg>
      </div>
      <div class="container mx-auto">
        <div class="flex flex-wrap items-center">

          <div class="w-full md:w-6/12 px-4">
            <div class="flex flex-wrap">
              <div class="w-full md:w-6/12 px-4">
                <div class="relative flex flex-col mt-4">
                  <div class="px-4 py-5 flex-auto">
                    <div
                      class="text-blueGray-500 p-3 text-center inline-flex items-center justify-center w-12 h-12 mb-5 shadow-lg rounded-full bg-white">
                      <i class="fas fa-sitemap"></i>
                    </div>
                    <h6 class="text-xl mb-1 font-semibold">
                      CSS Components
                    </h6>
                    <p class="mb-4 text-blueGray-500">
                      Vue Notus comes with a huge number of Fully Coded CSS
                      components.
                    </p>
                  </div>
                </div>
                <div class="relative flex flex-col min-w-0">
                  <div class="px-4 py-5 flex-auto">
                    <div
                      class="text-blueGray-500 p-3 text-center inline-flex items-center justify-center w-12 h-12 mb-5 shadow-lg rounded-full bg-white">
                      <i class="fas fa-drafting-compass"></i>
                    </div>
                    <h6 class="text-xl mb-1 font-semibold">
                      JavaScript Components
                    </h6>
                    <p class="mb-4 text-blueGray-500">
                      We also feature many dynamic components for React, NextJS,
                      Vue and Angular.
                    </p>
                  </div>
                </div>
              </div>
              <div class="w-full md:w-6/12 px-4">
                <div class="relative flex flex-col min-w-0 mt-4">
                  <div class="px-4 py-5 flex-auto">
                    <div
                      class="text-blueGray-500 p-3 text-center inline-flex items-center justify-center w-12 h-12 mb-5 shadow-lg rounded-full bg-white">
                      <i class="fas fa-newspaper"></i>
                    </div>
                    <h6 class="text-xl mb-1 font-semibold">Pages</h6>
                    <p class="mb-4 text-blueGray-500">
                      This extension also comes with 3 sample pages. They are
                      fully coded so you can start working instantly.
                    </p>
                  </div>
                </div>
                <div class="relative flex flex-col min-w-0">
                  <div class="px-4 py-5 flex-auto">
                    <div
                      class="text-blueGray-500 p-3 text-center inline-flex items-center justify-center w-12 h-12 mb-5 shadow-lg rounded-full bg-white">
                      <i class="fas fa-file-alt"></i>
                    </div>
                    <h6 class="text-xl mb-1 font-semibold">
                      Documentation
                    </h6>
                    <p class="mb-4 text-blueGray-500">
                      Built by developers for developers. You will love how easy
                      is to to work with Vue Notus.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="container mx-auto overflow-hidden pb-20">
        <div class="flex flex-wrap items-center">
          <div class="w-full md:w-4/12 px-12 md:px-4 ml-auto mr-auto mt-48">
            <div
              class="text-blueGray-500 p-3 text-center inline-flex items-center justify-center w-16 h-16 mb-6 shadow-lg rounded-full bg-white">
              <i class="fas fa-sitemap text-xl"></i>
            </div>
            <h3 class="text-3xl mb-2 font-semibold leading-normal">
              CSS Components
            </h3>
            <p class="text-lg font-light leading-relaxed mt-4 mb-4 text-blueGray-600">
              Every element that you need in a product comes built in as a
              component. All components fit perfectly with each other and can
              have different colours.
            </p>
            <div class="block pb-6">
              <span
                class="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blueGray-500 bg-white uppercase last:mr-0 mr-2 mt-2">
                Buttons
              </span>
              <span
                class="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blueGray-500 bg-white uppercase last:mr-0 mr-2 mt-2">
                Inputs
              </span>
              <span
                class="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blueGray-500 bg-white uppercase last:mr-0 mr-2 mt-2">
                Labels
              </span>
              <span
                class="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blueGray-500 bg-white uppercase last:mr-0 mr-2 mt-2">
                Menus
              </span>
              <span
                class="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blueGray-500 bg-white uppercase last:mr-0 mr-2 mt-2">
                Navbars
              </span>
              <span
                class="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blueGray-500 bg-white uppercase last:mr-0 mr-2 mt-2">
                Pagination
              </span>
              <span
                class="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blueGray-500 bg-white uppercase last:mr-0 mr-2 mt-2">
                Progressbars
              </span>
              <span
                class="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blueGray-500 bg-white uppercase last:mr-0 mr-2 mt-2">
                Typography
              </span>
            </div>
            <a href="https://www.creative-tim.com/learning-lab/tailwind/vue/alerts/notus?ref=vn-index" target="_blank"
              class="font-bold text-blueGray-700 hover:text-blueGray-500 ease-linear transition-all duration-150">
              View All
              <i class="fa fa-angle-double-right ml-1 leading-relaxed"></i>
            </a>
          </div>

          <div class="w-full md:w-5/12 px-4 mr-auto ml-auto mt-32">
            <div class="relative flex flex-col min-w-0 w-full mb-6 mt-48 md:mt-0">
              <img alt="..." :src="componentBtn"
                class="w-full align-middle rounded absolute shadow-lg max-w-100-px left-145-px -top-29-px z-3" />
              <img alt="..." :src="componentProfileCard"
                class="w-full align-middle rounded-lg absolute shadow-lg max-w-210-px left-260-px -top-160-px" />
              <img alt="..." :src="componentInfoCard"
                class="w-full align-middle rounded-lg absolute shadow-lg max-w-180-px left-40-px -top-225-px z-2" />
              <img alt="..." :src="componentInfo2"
                class="w-full align-middle rounded-lg absolute shadow-2xl max-w-200-px -left-50-px top-25-px" />
              <img alt="..." :src="componentMenu"
                class="w-full align-middle rounded absolute shadow-lg max-w-580-px -left-20-px top-210-px" />
              <img alt="..." :src="componentBtnPink"
                class="w-full align-middle rounded absolute shadow-xl max-w-120-px left-195-px top-95-px" />
            </div>
          </div>
        </div>

        <div class="flex flex-wrap items-center pt-32">
          <div class="w-full md:w-6/12 px-4 mr-auto ml-auto mt-32">
            <div class="justify-center flex flex-wrap relative">
              <div class="my-4 w-full lg:w-6/12 px-4">
                <a href="https://www.creative-tim.com/learning-lab/tailwind/svelte/alerts/notus?ref=vn-index"
                  target="_blank">
                  <div class="bg-red-600 shadow-lg rounded-lg text-center p-8">
                    <img alt="..." class="shadow-md rounded-full max-w-full w-16 mx-auto p-2 bg-white"
                      src="https://raw.githubusercontent.com/creativetimofficial/public-assets/master/logos/svelte.jpg" />
                    <p class="text-lg text-white mt-4 font-semibold">
                      Svelte
                    </p>
                  </div>
                </a>
                <a href="https://www.creative-tim.com/learning-lab/tailwind/react/alerts/notus?ref=vn-index"
                  target="_blank">
                  <div class="bg-lightBlue-500 shadow-lg rounded-lg text-center p-8 mt-8">
                    <img alt="..." class="shadow-md rounded-full max-w-full w-16 mx-auto p-2 bg-white"
                      src="https://raw.githubusercontent.com/creativetimofficial/public-assets/master/logos/react.jpg" />
                    <p class="text-lg text-white mt-4 font-semibold">
                      ReactJS
                    </p>
                  </div>
                </a>
                <a href="https://www.creative-tim.com/learning-lab/tailwind/nextjs/alerts/notus?ref=vn-index"
                  target="_blank">
                  <div class="bg-blueGray-700 shadow-lg rounded-lg text-center p-8 mt-8">
                    <img alt="..." class="shadow-md rounded-full max-w-full w-16 mx-auto p-2 bg-white"
                      src="https://raw.githubusercontent.com/creativetimofficial/public-assets/master/logos/nextjs.jpg" />
                    <p class="text-lg text-white mt-4 font-semibold">
                      NextJS
                    </p>
                  </div>
                </a>
              </div>
              <div class="my-4 w-full lg:w-6/12 px-4 lg:mt-16">
                <a href="https://www.creative-tim.com/learning-lab/tailwind/js/alerts/notus?ref=vn-index"
                  target="_blank">
                  <div class="bg-yellow-500 shadow-lg rounded-lg text-center p-8">
                    <img alt="..." class="shadow-md rounded-full max-w-full w-16 mx-auto p-2 bg-white"
                      src="https://raw.githubusercontent.com/creativetimofficial/public-assets/master/logos/js.png" />
                    <p class="text-lg text-white mt-4 font-semibold">
                      JavaScript
                    </p>
                  </div>
                </a>
                <a href="https://www.creative-tim.com/learning-lab/tailwind/angular/alerts/notus?ref=vn-index"
                  target="_blank">
                  <div class="bg-red-700 shadow-lg rounded-lg text-center p-8 mt-8">
                    <img alt="..." class="shadow-md rounded-full max-w-full w-16 mx-auto p-2 bg-white"
                      src="https://raw.githubusercontent.com/creativetimofficial/public-assets/master/logos/angular.jpg" />
                    <p class="text-lg text-white mt-4 font-semibold">
                      Angular
                    </p>
                  </div>
                </a>
                <a href="https://www.creative-tim.com/learning-lab/tailwind/vue/alerts/notus?ref=vn-index"
                  target="_blank">
                  <div class="bg-emerald-500 shadow-lg rounded-lg text-center p-8 mt-8">
                    <img alt="..." class="shadow-md rounded-full max-w-full w-16 mx-auto p-2 bg-white"
                      src="https://raw.githubusercontent.com/creativetimofficial/public-assets/master/logos/vue.jpg" />
                    <p class="text-lg text-white mt-4 font-semibold">
                      Vue.js
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          <div class="w-full md:w-4/12 px-12 md:px-4 ml-auto mr-auto mt-48">
            <div
              class="text-blueGray-500 p-3 text-center inline-flex items-center justify-center w-16 h-16 mb-6 shadow-lg rounded-full bg-white">
              <i class="fas fa-drafting-compass text-xl"></i>
            </div>
            <h3 class="text-3xl mb-2 font-semibold leading-normal">
              Javascript Components
            </h3>
            <p class="text-lg font-light leading-relaxed mt-4 mb-4 text-blueGray-600">
              In order to create a great User Experience some components require
              JavaScript. In this way you can manipulate the elements on the
              page and give more options to your users.
            </p>
            <p class="text-lg font-light leading-relaxed mt-4 mb-4 text-blueGray-600">
              We created a set of Components that are dynamic and come to help
              you.
            </p>
            <div class="block pb-6">
              <span
                class="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blueGray-500 bg-white uppercase last:mr-0 mr-2 mt-2">
                Alerts
              </span>
              <span
                class="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blueGray-500 bg-white uppercase last:mr-0 mr-2 mt-2">
                Dropdowns
              </span>
              <span
                class="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blueGray-500 bg-white uppercase last:mr-0 mr-2 mt-2">
                Menus
              </span>
              <span
                class="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blueGray-500 bg-white uppercase last:mr-0 mr-2 mt-2">
                Modals
              </span>
              <span
                class="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blueGray-500 bg-white uppercase last:mr-0 mr-2 mt-2">
                Navbars
              </span>
              <span
                class="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blueGray-500 bg-white uppercase last:mr-0 mr-2 mt-2">
                Popovers
              </span>
              <span
                class="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blueGray-500 bg-white uppercase last:mr-0 mr-2 mt-2">
                Tabs
              </span>
              <span
                class="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blueGray-500 bg-white uppercase last:mr-0 mr-2 mt-2">
                Tooltips
              </span>
            </div>
            <a href="https://www.creative-tim.com/learning-lab/tailwind/vue/alerts/notus?ref=vn-index" target="_blank"
              class="font-bold text-blueGray-700 hover:text-blueGray-500 ease-linear transition-all duration-150">
              View all
              <i class="fa fa-angle-double-right ml-1 leading-relaxed"></i>
            </a>
          </div>
        </div>
      </div>

      <div class="container mx-auto px-4 pb-32 pt-48">
        <div class="items-center flex flex-wrap">
          <div class="w-full md:w-5/12 ml-auto px-12 md:px-4">
            <div class="md:pr-12">
              <div
                class="text-blueGray-500 p-3 text-center inline-flex items-center justify-center w-16 h-16 mb-6 shadow-lg rounded-full bg-white">
                <i class="fas fa-file-alt text-xl"></i>
              </div>
              <h3 class="text-3xl font-semibold">
                Complex Documentation
              </h3>
              <p class="mt-4 text-lg leading-relaxed text-blueGray-500">
                This extension comes a lot of fully coded examples that help you
                get started faster. You can adjust the colors and also the
                programming language. You can change the text and images and
                you're good to go.
              </p>
              <ul class="list-none mt-6">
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
              </ul>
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

      <div class="justify-center text-center flex flex-wrap mt-24">
        <div class="w-full md:w-6/12 px-12 md:px-4">
          <h2 class="font-semibold text-4xl">Beautiful Example Pages</h2>
          <p class="text-lg leading-relaxed mt-4 mb-4 text-blueGray-500">
            Vue Notus is a completly new product built using our past experience
            in web templates. Take the examples we made for you and start
            playing with them.
          </p>
        </div>
      </div>
    </section> -->

    <section id="about" class="scroll-mt-24 bg-slate-50">
      <main class="profile-page">
        <section class="relative block h-500-px">
          <div class="absolute top-0 w-full h-full" :style="{ backgroundImage: `url(${stelarBG})` }">
            <span id="blackOverlay" class="w-full h-full absolute opacity-50 bg-black"></span>
          </div>
          <div class="top-auto bottom-0 left-0 right-0 w-full absolute pointer-events-none overflow-hidden h-70-px"
            style="transform: translateZ(0);">
            <svg class="absolute bottom-0 overflow-hidden" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none"
              version="1.1" viewBox="0 0 2560 100" x="0" y="0">
              <polygon class="text-blueGray-200 fill-current" points="2560 0 2560 100 0 100"></polygon>
            </svg>
          </div>
          <img class="relative top-0 max-h-860-px" :src="stelarAR" alt="..." />
        </section>
        <section class="relative py-16 bg-blueGray-200">
          <div class="container mx-auto px-4">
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
                      <button
                        class="bg-emerald-500 active:bg-emerald-600 uppercase text-white font-bold hover:shadow-md shadow text-xs px-4 py-2 rounded outline-none focus:outline-none sm:mr-2 mb-1 ease-linear transition-all duration-150"
                        type="button">
                        Connect
                      </button>
                    </div>
                  </div>
                  <div class="w-full lg:w-4/12 px-4 lg:order-1">
                    <div class="flex justify-center py-4 lg:pt-4 pt-8">
                      <div class="mr-4 p-3 text-center">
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
                      </div>
                    </div>
                  </div>
                </div>
                <div class="text-center mt-12">
                  <h3 class="text-4xl font-semibold leading-normal mb-2 text-blueGray-700 mb-2">
                    Gunawan Wiratma Putra S.Ds.
                  </h3>
                  <div class="text-sm leading-normal mt-0 mb-2 text-blueGray-400 font-bold uppercase">
                    <i class="fas fa-map-marker-alt mr-2 text-lg text-blueGray-400"></i>
                    Jakarta, Indonesia
                  </div>
                  <div class="mb-2 text-blueGray-600 mt-10">
                    <i class="fas fa-briefcase mr-2 text-lg text-blueGray-400"></i>
                    UIX - Creative Team
                  </div>
                  <div class="mb-2 text-blueGray-600">
                    <i class="fas fa-university mr-2 text-lg text-blueGray-400"></i>
                    Interstudi
                  </div>
                </div>
                <div class="mt-10 py-10 border-t border-blueGray-200 text-center">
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
          <div class="container-timeline">
            <h2 class="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 p-5">
              My Journey

            </h2>
            <p class="px-6">2017 GRADUATED from Interstudi as DKV</p>
            <div class="timeline-block timeline-block-right">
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
                  class="bg-emerald-500 active:bg-emerald-600  text-white font-bold hover:shadow-md shadow text-md w-full px-4 py-2 my-4 rounded outline-none focus:outline-none sm:mr-2 mb-1 ease-linear transition-all duration-150"
                  type="button">
                  The Portfolio
                </button>
              </div>
            </div>

            <div class="timeline-block timeline-block-left">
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
                  class="bg-emerald-500 active:bg-emerald-600  text-white font-bold hover:shadow-md shadow text-md w-full px-4 py-2 my-4 rounded outline-none focus:outline-none sm:mr-2 mb-1 ease-linear transition-all duration-150"
                  type="button">
                  The Portfolio
                </button>
              </div>
            </div>

            <div class="timeline-block timeline-block-right">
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
                  class="bg-emerald-500 active:bg-emerald-600  text-white font-bold hover:shadow-md shadow text-md w-full px-4 py-2 my-4 rounded outline-none focus:outline-none sm:mr-2 mb-1 ease-linear transition-all duration-150"
                  type="button">
                  The Portfolio
                </button>
              </div>
            </div>

            <div class="timeline-block timeline-block-left">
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
              </div>
            </div>

            <div class="timeline-block timeline-block-right">
              <div class="marker"></div>
              <button
                  class="bg-emerald-500 active:bg-emerald-600  text-white font-bold hover:shadow-md shadow text-md w-full px-4 py-2 my-4 rounded outline-none focus:outline-none sm:mr-2 mb-1 ease-linear transition-all duration-150"
                  type="button">
                  lastest projects
                </button>
              </div>


          </div>

        </section>
      </main>

    </section>


  
    <section id="portfolio" class=" bg-blueGray-600 overflow-hidden">
      <div class="container mx-auto ">
          <portCard />
        </div>
    </section>


    <footer-component />
  </div>
</template>
<script>
import IndexNavbar from "@/components/Navbars/IndexNavbar.vue";
import portCard from "../components/port/portCard.vue";
import FooterComponent from "@/components/Footers/Footer.vue";
import stelarBG from "@/assets/img/BG-2.jpg"
import patternVue from "@/assets/img/pattern_vue.png";
import stelarAR from "@/assets/img/Port.png";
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

export default {
  data() {
    return {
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
