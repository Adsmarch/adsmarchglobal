<template>
  <footer 
    class="footer-container relative w-full pt-16 md:pt-16 overflow-hidden text-[#111218]"
  >
    <div class="max-w-site mx-auto px-[15px] md:px-[32px] lg:px-[64px] relative z-10 w-full">
      
      <div 
        class="grid grid-cols-1 md:grid-cols-12 gap-8 items-start lg:h-[320px] md:h-[280px] sm:h-[440px] md:mb-12 lg:mb-16"
        v-motion
        :initial="{ opacity: 0, y: 30 }"
        :visibleOnce="{ opacity: 1, y: 0, transition: { duration: 600, ease: 'easeOut' } }"
      >
        
        <div class="md:col-span-5 lg:col-span-8 flex flex-col items-start text-center sm:text-left">
          <div class="mb-6 mx-auto sm:mx-0">
            <img src="/footer-icon.png" alt="AdsMarch Logo" class="w-[88px] md:w-[103px]" />
          </div>

          <div class="text-[14px] md:text-[16px] text-[#627293] space-y-2 leading-[1.5] mx-auto sm:mx-0">
            <p>
              <a href="mailto:business@adsmarchglobal.com" class="hover:text-[#1763F5] transition-colors">
                business@adsmarchglobal.com
              </a>
            </p>
            <p>
              <a href="tel:010-62956881" class="hover:text-[#1763F5] transition-colors">
                010-6295 6881
              </a>
            </p>
            <p class="text-[#627293]">
              <span class="block sm:inline-block">Beijing (Headquarters), Shanghai,</span> Xi'an, Jinan, Nantong
            </p>
             <p class="text-[#627293]">
              <span class="block sm:inline-block">北京麦炽科技有限公司</span>
            </p>
             <p class="text-[#627293]">
              <span class="block sm:inline-block">北京市海淀区中关村东路8号东升大厦AB座九层906A单元</span>
            </p>
          </div>
        </div>

        <div class="md:col-span-6 lg:col-span-4 flex flex-col sm:flex-row sm:justify-start sm:gap-16 justify-between gap-6 lg:gap-8">
          
          <div>
            <div 
              class="flex items-center justify-between font-bold text-[16px] cursor-pointer sm:cursor-default transition-colors duration-200"
              :class="openMenus.capabilities ? 'text-[#1763F5]' : 'text-[#111218]'"
              @click="toggleMenu('capabilities')"
            >
              <span>Capabilities</span>
              <span class="sm:hidden flex items-center">
                <svg v-if="openMenus.capabilities" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17 9V10.3H3V9H17Z" :fill="openMenus.capabilities ? '#1763F5' : '#627293'"/>
                </svg>
                <svg v-else width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17 9V10.3H3V9H17Z" :fill="openMenus.capabilities ? '#1763F5' : '#627293'"/>
                  <path d="M9.35 3V17H10.65V3H9.35Z" :fill="openMenus.capabilities ? '#1763F5' : '#627293'"/>
                </svg>
              </span>
            </div>
            <ul class="space-y-4 text-[14px] text-[#627293] mt-6" :class="{ 'hidden sm:block': !openMenus.capabilities }">
              <li><nuxt-link to="/services/app-growth-acquisition" class="hover:text-[#1763F5] transition-colors">App Growth & User Acquisition</nuxt-link></li>
              <li><nuxt-link to="/services/ecommerce-management-growth" class="hover:text-[#1763F5] transition-colors">E-Commerce Management & Growth</nuxt-link></li>
              <li><nuxt-link to="/services/creative-strategy-production" class="hover:text-[#1763F5] transition-colors">Creative Strategy & Production</nuxt-link></li>
              <li><nuxt-link to="/services/influencer-creator-marketing" class="hover:text-[#1763F5] transition-colors">Influencer & Creator Marketing</nuxt-link></li>
              <li><nuxt-link to="/services/seo-geo" class="hover:text-[#1763F5] transition-colors">SEO / GEO</nuxt-link></li>
              <li><nuxt-link to="/services/shopify-development" class="hover:text-[#1763F5] transition-colors">Shopify Development</nuxt-link></li>

            </ul>
          </div>

          <!-- <div>
            <div 
              class="flex items-center justify-between font-bold text-[16px] cursor-pointer sm:cursor-default transition-colors duration-200"
              :class="openMenus.solutions ? 'text-[#1763F5]' : 'text-[#111218]'"
              @click="toggleMenu('solutions')"
            >
              <span>Solutions</span>
              <span class="sm:hidden flex items-center">
                <svg v-if="openMenus.solutions" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17 9V10.3H3V9H17Z" :fill="openMenus.solutions ? '#1763F5' : '#627293'"/>
                </svg>
                <svg v-else width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17 9V10.3H3V9H17Z" :fill="openMenus.solutions ? '#1763F5' : '#627293'"/>
                  <path d="M9.35 3V17H10.65V3H9.35Z" :fill="openMenus.solutions ? '#1763F5' : '#627293'"/>
                </svg>
              </span>
            </div>
            <ul class="space-y-4 text-[14px] text-[#627293] mt-6" :class="{ 'hidden sm:block': !openMenus.solutions }">
              <li><nuxt-link to="/services/app-growth-acquisition" class="hover:text-[#1763F5] transition-colors">APP Growth</nuxt-link></li>
              <li><nuxt-link to="/services/ecommerce-management-growth" class="hover:text-[#1763F5] transition-colors">E-Commerce Growth</nuxt-link></li>
            </ul>
          </div> -->

          <div class="pb-12 sm:text-right">
            <div 
              class="flex items-center justify-between sm:justify-end font-bold text-[16px] cursor-pointer sm:cursor-default transition-colors duration-200"
              :class="openMenus.company ? 'text-[#1763F5]' : 'text-[#111218]'"
              @click="toggleMenu('company')"
            >
              <span class="sm:order-2">Company</span>
              <span class="sm:hidden flex items-center">
                <svg v-if="openMenus.company" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17 9V10.3H3V9H17Z" :fill="openMenus.company ? '#1763F5' : '#627293'"/>
                </svg>
                <svg v-else width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17 9V10.3H3V9H17Z" :fill="openMenus.company ? '#1763F5' : '#627293'"/>
                  <path d="M9.35 3V17H10.65V3H9.35Z" :fill="openMenus.company ? '#1763F5' : '#627293'"/>
                </svg>
              </span>
            </div>
            <ul class="space-y-4 text-[14px] text-[#627293] mt-6 text-left" :class="{ 'hidden sm:block': !openMenus.company }">
              <li><nuxt-link to="/case" class="hover:text-[#1763F5] transition-colors">Case</nuxt-link></li>
              <li><nuxt-link to="/article" class="hover:text-[#1763F5] transition-colors">Resource</nuxt-link></li>
              <li><nuxt-link to="/about-us" class="hover:text-[#1763F5] transition-colors">About Us</nuxt-link></li>
            </ul>
          </div>

        </div>

      </div>

      <div 
        class="lg:mb-16 md:pt-8 pt-6 border-t border-[#A9B3C6] md:border-[#9BC2FF] flex flex-col md:flex-row items-center justify-between gap-6"
        v-motion
        :initial="{ opacity: 0, y: 20 }"
        :visibleOnce="{ opacity: 1, y: 0, transition: { duration: 600, delay: 200, ease: 'easeOut' } }"
      >
        
        <div class="flex flex-wrap items-center justify-center md:justify-start md:gap-6 gap-3 md:text-[14px] text-[#627293] text-[12px]">
          <span class="w-full text-center md:w-auto">@ AdsMarch Global, {{ currentYear }}</span>
          <nuxt-link to="/privacy-policy" class="hover:text-[#1763F5] transition-colors">Privacy Policy</nuxt-link>
          <nuxt-link to="/terms-of-use" class="hover:text-[#1763F5] transition-colors">Terms of Use</nuxt-link>
          <nuxt-link to="/cookie" class="hover:text-[#1763F5] transition-colors">Cookie</nuxt-link>
        </div>

        <div v-if="socialLinks.length > 0" class="flex items-center gap-5 text-[#627293]">
          <a
            v-for="item in socialLinks"
            :key="item.id"
            :href="item.url"
            :aria-label="item.title || 'Social Media'"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center hover:text-[#1763F5] transition-colors [&>svg]:w-8 [&>svg]:h-8"
            v-html="item.svg"
          />
        </div>

      </div>

      <div 
        class="mt-8 sm:mt-16"
        v-motion
        :initial="{ opacity: 0, scale: 0.95 }"
        :visibleOnce="{ opacity: 1, scale: 1, transition: { duration: 800, delay: 300, ease: 'easeOut' } }"
      >
        <svg width="1320" viewBox="0 0 1320 188" fill="none" class="w-full h-auto">
        <foreignObject x="-21" y="-22" width="1360" height="228"><div xmlns="http://www.w3.org/1999/xhtml" style="backdrop-filter:blur(12px);clip-path:url(#bgblur_0_181_1809_clip_path);height:100%;width:100%"></div></foreignObject><g filter="url(#filter0_d_181_1809)" data-figma-bg-blur-radius="24">
        <path d="M341.262 178.326H310.149V168.621C308.172 170.118 306.078 171.519 303.869 172.817C293.449 178.939 280.546 182 265.161 182C250.652 182 237.993 178.939 227.184 172.817C216.375 166.695 208 158.367 202.06 147.837C196.12 137.306 193.15 125.429 193.15 112.205C193.15 98.8175 196.12 86.8988 202.06 76.4499C208.097 65.9193 216.618 57.6323 227.622 51.5915C238.626 45.4691 251.577 42.4085 266.476 42.4085C281.472 42.4085 294.034 45.469 304.161 51.5915C304.704 51.912 305.239 52.2414 305.767 52.5745V2H341.262V178.326ZM271.734 68.8571C262.289 68.8571 254.498 70.816 248.363 74.7344C242.228 78.5711 237.7 83.7961 234.779 90.4082C231.858 96.9388 230.397 104.205 230.397 112.205C230.397 120.286 231.809 127.633 234.633 134.244C237.554 140.775 241.985 145.959 247.925 149.796C253.865 153.633 261.412 155.551 270.566 155.551C280.011 155.551 287.607 153.756 293.352 150.164C299.194 146.491 303.431 141.389 306.06 134.858C308.787 128.328 310.149 120.776 310.149 112.205C310.149 103.552 308.787 96.0009 306.06 89.5521C303.431 83.0216 299.292 77.96 293.644 74.3682C287.997 70.6947 280.693 68.8571 271.734 68.8571Z" fill-rule="evenodd" clip-rule="evenodd" fill="white" fill-opacity="0.12" shape-rendering="crispEdges"/>
        <path d="M428.957 42.4085C441.227 42.4085 452.084 44.0003 461.53 47.1839C471.073 50.3676 478.766 54.8985 484.609 60.776C490.451 66.6534 494.054 73.5513 495.417 81.4694L459.484 86.8584C458.608 81.2257 455.541 76.7757 450.283 73.5104C445.122 70.2452 438.208 68.4092 429.541 68.001C421.264 67.5928 414.594 68.654 409.53 71.1846C404.466 73.6335 401.934 77.1033 401.934 81.5931C401.934 84.1235 402.957 86.2866 405.002 88.0824C407.047 89.8783 411.137 91.6738 417.272 93.4697C423.504 95.2656 432.755 97.4705 445.024 100.083C457.586 102.777 467.616 105.878 475.114 109.388C482.709 112.816 488.163 116.94 491.474 121.756C494.882 126.572 496.586 132.409 496.586 139.266C496.586 152.572 490.792 163.021 479.204 170.613C467.714 178.205 451.792 182 431.44 182C411.965 182 396.14 178.326 383.968 170.979C371.796 163.633 364.395 153.307 361.766 140.001L397.699 135.348C399.549 141.878 403.639 147.021 409.969 150.776C416.298 154.531 424.283 156.409 433.924 156.409C442.395 156.409 448.92 155.021 453.496 152.246C458.17 149.389 460.508 145.511 460.508 140.613C460.508 137.593 459.631 135.184 457.878 133.388C456.223 131.511 452.522 129.715 446.777 128.001C441.032 126.287 432.219 124.122 420.339 121.51C407.096 118.571 396.579 115.43 388.789 112.083C380.999 108.655 375.399 104.613 371.991 99.9606C368.583 95.3076 366.879 89.6734 366.879 83.0612C366.879 74.8166 369.459 67.634 374.62 61.5117C379.781 55.3893 386.987 50.695 396.238 47.4297C405.489 44.0828 416.395 42.4085 428.957 42.4085Z" fill="white" fill-opacity="0.12" shape-rendering="crispEdges"/>
        <path d="M818.659 42.4085C832.681 42.4085 845 44.327 855.614 48.1637C866.326 52.0005 874.262 58.2865 879.423 67.0212C882.247 71.6741 883.951 76.4494 884.536 81.3473C885.12 86.1636 885.412 91.4291 885.412 97.1432V178.326H854.592V160.527C848.69 166.978 842.069 171.934 834.726 175.389C825.28 179.797 813.449 182 799.232 182C787.839 182 778.199 180.204 770.311 176.613C762.424 172.939 756.434 168.081 752.344 162.041C748.352 156 746.356 149.348 746.356 142.083C746.356 135.716 747.622 130.001 750.154 124.939C752.686 119.797 756.581 115.389 761.839 111.715C767.097 107.96 773.914 104.898 782.288 102.531C788.618 100.816 796.019 99.2666 804.49 97.8789C813.06 96.4911 822.311 95.2246 832.244 94.0817C838.309 93.3413 844.534 92.5674 850.919 91.7673C850.293 84.8304 847.916 79.5608 843.783 75.96C838.817 71.6334 830.442 69.4707 818.659 69.4707C811.55 69.4707 804.685 70.8586 798.064 73.6341C791.442 76.4096 786.816 81.1848 784.187 87.9603L752.053 79.5114C755.948 68.3278 763.348 59.3484 774.255 52.5729C785.258 45.7975 800.06 42.4086 818.659 42.4085ZM850.429 115.968C844.333 116.781 838.856 117.525 833.997 118.204C826.401 119.266 819.877 120.286 814.424 121.266C808.97 122.164 804.15 123.185 799.962 124.327C795.873 125.552 792.415 126.98 789.591 128.613C786.768 130.246 784.577 132.124 783.019 134.246C781.558 136.368 780.827 138.858 780.827 141.715C780.827 144.98 781.802 147.878 783.749 150.408C785.697 152.857 788.52 154.818 792.221 156.287C796.018 157.756 800.693 158.491 806.243 158.491C814.228 158.491 821.045 157.307 826.693 154.939C832.34 152.572 836.82 149.673 840.131 146.245C843.539 142.816 845.827 139.592 846.996 136.572C848.846 132.817 849.869 128.532 850.064 123.715C850.238 120.801 850.358 118.218 850.429 115.968Z" fill-rule="evenodd" clip-rule="evenodd" fill="white" fill-opacity="0.12" shape-rendering="crispEdges"/>
        <path d="M1082.84 42.4085C1100.76 42.4085 1115.9 46.2051 1128.27 53.7969C1140.73 61.3069 1148.86 71.5922 1152.66 84.653L1117.61 92.6136C1114.88 85.5116 1110.35 80.0004 1104.02 76.082C1097.69 72.0822 1090.49 70.0827 1082.4 70.0827C1073.25 70.0827 1065.7 71.9187 1059.76 75.5921C1053.82 79.184 1049.44 84.1646 1046.62 90.5319C1043.79 96.8991 1042.38 104.124 1042.38 112.205C1042.38 124.776 1045.74 134.94 1052.46 142.695C1059.18 150.45 1069.16 154.327 1082.4 154.327C1091.75 154.327 1099.1 152.532 1104.46 148.94C1109.91 145.348 1114 140.164 1116.73 133.388L1152.66 140.123C1147.79 153.593 1139.27 163.96 1127.1 171.225C1114.93 178.409 1100.03 182 1082.4 182C1066.14 182 1052.27 178.98 1040.78 172.939C1029.28 166.817 1020.47 158.491 1014.34 147.96C1008.3 137.43 1005.23 125.511 1005.14 112.205C1005.23 98.6541 1008.4 86.6531 1014.63 76.2041C1020.96 65.6736 1029.92 57.4285 1041.51 51.4694C1053.09 45.4288 1066.87 42.4086 1082.84 42.4085Z" fill="white" fill-opacity="0.12" shape-rendering="crispEdges"/>
        <path d="M187.19 178.326H150.966L136.432 140.122H53.5809L39.2247 178.326H3L69.3145 2H120.876L187.19 178.326ZM63.9341 112.571H125.953L94.7535 30.5531L63.9341 112.571Z" fill-rule="evenodd" clip-rule="evenodd" fill="white" fill-opacity="0.12" shape-rendering="crispEdges"/>
        <path d="M621.332 126.897L694.074 2H725.771V178.326H692.905V65.3057L628.343 178.326H614.321L549.906 65.3057V178.326H516.894V2H548.591L621.332 126.897Z" fill="white" fill-opacity="0.12" shape-rendering="crispEdges"/>
        <path d="M986.103 45.5921C991.069 45.2656 995.889 45.429 1000.56 46.082V73.6325C995.889 72.4896 990.485 72.1225 984.35 72.5306C978.313 72.9388 972.859 74.3671 967.99 76.8161C963.122 79.0201 959.129 81.8366 956.013 85.265C952.995 88.6935 950.755 92.613 949.294 97.0212C947.833 101.347 947.103 106.041 947.103 111.102V178.326H911.755V46.082H942.867V67.2051C944.054 65.4289 945.369 63.7339 946.811 62.1221C950.121 58.4486 954.066 55.4285 958.643 53.0612C962.538 50.8572 966.822 49.1424 971.496 47.918C976.268 46.6118 981.137 45.837 986.103 45.5921Z" fill="white" fill-opacity="0.12" shape-rendering="crispEdges"/>
        <path d="M1201.36 60.7549C1205.39 56.7955 1210.11 53.3732 1215.53 50.4896C1225.66 45.0204 1238.12 42.2865 1252.92 42.2865C1264.61 42.2865 1274.25 43.9186 1281.84 47.1839C1289.44 50.4492 1295.48 54.613 1299.96 59.6742C1304.43 64.7351 1307.75 70.1223 1309.89 75.8363C1312.03 81.5503 1313.39 86.9794 1313.98 92.1221C1314.66 97.1833 1315 101.307 1315 104.49V178.326H1279.36V114.653C1279.36 110.49 1279.02 105.878 1278.34 100.817C1277.66 95.7555 1276.05 90.8978 1273.52 86.2448C1271.08 81.5102 1267.38 77.6326 1262.42 74.6123C1257.55 71.5921 1250.92 70.0827 1242.55 70.0827C1238.07 70.0827 1233.64 70.6941 1229.26 71.9186C1224.88 73.1431 1220.88 75.2656 1217.28 78.2858C1213.78 81.2245 1210.95 85.306 1208.81 90.5303C1206.67 95.6731 1205.6 102.286 1205.6 110.368V178.326H1169.96V2H1201.36V60.7549Z" fill="white" fill-opacity="0.12" shape-rendering="crispEdges"/>
        </g>
        <defs>
        <filter id="filter0_d_181_1809" x="-21" y="-22" width="1360" height="228" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
        <feFlood flood-opacity="0" result="BackgroundImageFix"/>
        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
        <feOffset dx="1" dy="2"/>
        <feGaussianBlur stdDeviation="2"/>
        <feComposite in2="hardAlpha" operator="out"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0.113725 0 0 0 0 0.372549 0 0 0 0 0.878431 0 0 0 0.12 0"/>
        <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_181_1809"/>
        <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_181_1809" result="shape"/>
        </filter>
        <clipPath id="bgblur_0_181_1809_clip_path" transform="translate(21 22)"><path fill-rule="evenodd" clip-rule="evenodd" d="M341.262 178.326H310.149V168.621C308.172 170.118 306.078 171.519 303.869 172.817C293.449 178.939 280.546 182 265.161 182C250.652 182 237.993 178.939 227.184 172.817C216.375 166.695 208 158.367 202.06 147.837C196.12 137.306 193.15 125.429 193.15 112.205C193.15 98.8175 196.12 86.8988 202.06 76.4499C208.097 65.9193 216.618 57.6323 227.622 51.5915C238.626 45.4691 251.577 42.4085 266.476 42.4085C281.472 42.4085 294.034 45.469 304.161 51.5915C304.704 51.912 305.239 52.2414 305.767 52.5745V2H341.262V178.326ZM271.734 68.8571C262.289 68.8571 254.498 70.816 248.363 74.7344C242.228 78.5711 237.7 83.7961 234.779 90.4082C231.858 96.9388 230.397 104.205 230.397 112.205C230.397 120.286 231.809 127.633 234.633 134.244C237.554 140.775 241.985 145.959 247.925 149.796C253.865 153.633 261.412 155.551 270.566 155.551C280.011 155.551 287.607 153.756 293.352 150.164C299.194 146.491 303.431 141.389 306.06 134.858C308.787 128.328 310.149 120.776 310.149 112.205C310.149 103.552 308.787 96.0009 306.06 89.5521C303.431 83.0216 299.292 77.96 293.644 74.3682C287.997 70.6947 280.693 68.8571 271.734 68.8571Z"/>
        <path d="M428.957 42.4085C441.227 42.4085 452.084 44.0003 461.53 47.1839C471.073 50.3676 478.766 54.8985 484.609 60.776C490.451 66.6534 494.054 73.5513 495.417 81.4694L459.484 86.8584C458.608 81.2257 455.541 76.7757 450.283 73.5104C445.122 70.2452 438.208 68.4092 429.541 68.001C421.264 67.5928 414.594 68.654 409.53 71.1846C404.466 73.6335 401.934 77.1033 401.934 81.5931C401.934 84.1235 402.957 86.2866 405.002 88.0824C407.047 89.8783 411.137 91.6738 417.272 93.4697C423.504 95.2656 432.755 97.4705 445.024 100.083C457.586 102.777 467.616 105.878 475.114 109.388C482.709 112.816 488.163 116.94 491.474 121.756C494.882 126.572 496.586 132.409 496.586 139.266C496.586 152.572 490.792 163.021 479.204 170.613C467.714 178.205 451.792 182 431.44 182C411.965 182 396.14 178.326 383.968 170.979C371.796 163.633 364.395 153.307 361.766 140.001L397.699 135.348C399.549 141.878 403.639 147.021 409.969 150.776C416.298 154.531 424.283 156.409 433.924 156.409C442.395 156.409 448.92 155.021 453.496 152.246C458.17 149.389 460.508 145.511 460.508 140.613C460.508 137.593 459.631 135.184 457.878 133.388C456.223 131.511 452.522 129.715 446.777 128.001C441.032 126.287 432.219 124.122 420.339 121.51C407.096 118.571 396.579 115.43 388.789 112.083C380.999 108.655 375.399 104.613 371.991 99.9606C368.583 95.3076 366.879 89.6734 366.879 83.0612C366.879 74.8166 369.459 67.634 374.62 61.5117C379.781 55.3893 386.987 50.695 396.238 47.4297C405.489 44.0828 416.395 42.4085 428.957 42.4085Z"/>
        <path fill-rule="evenodd" clip-rule="evenodd" d="M818.659 42.4085C832.681 42.4085 845 44.327 855.614 48.1637C866.326 52.0005 874.262 58.2865 879.423 67.0212C882.247 71.6741 883.951 76.4494 884.536 81.3473C885.12 86.1636 885.412 91.4291 885.412 97.1432V178.326H854.592V160.527C848.69 166.978 842.069 171.934 834.726 175.389C825.28 179.797 813.449 182 799.232 182C787.839 182 778.199 180.204 770.311 176.613C762.424 172.939 756.434 168.081 752.344 162.041C748.352 156 746.356 149.348 746.356 142.083C746.356 135.716 747.622 130.001 750.154 124.939C752.686 119.797 756.581 115.389 761.839 111.715C767.097 107.96 773.914 104.898 782.288 102.531C788.618 100.816 796.019 99.2666 804.49 97.8789C813.06 96.4911 822.311 95.2246 832.244 94.0817C838.309 93.3413 844.534 92.5674 850.919 91.7673C850.293 84.8304 847.916 79.5608 843.783 75.96C838.817 71.6334 830.442 69.4707 818.659 69.4707C811.55 69.4707 804.685 70.8586 798.064 73.6341C791.442 76.4096 786.816 81.1848 784.187 87.9603L752.053 79.5114C755.948 68.3278 763.348 59.3484 774.255 52.5729C785.258 45.7975 800.06 42.4086 818.659 42.4085ZM850.429 115.968C844.333 116.781 838.856 117.525 833.997 118.204C826.401 119.266 819.877 120.286 814.424 121.266C808.97 122.164 804.15 123.185 799.962 124.327C795.873 125.552 792.415 126.98 789.591 128.613C786.768 130.246 784.577 132.124 783.019 134.246C781.558 136.368 780.827 138.858 780.827 141.715C780.827 144.98 781.802 147.878 783.749 150.408C785.697 152.857 788.52 154.818 792.221 156.287C796.018 157.756 800.693 158.491 806.243 158.491C814.228 158.491 821.045 157.307 826.693 154.939C832.34 152.572 836.82 149.673 840.131 146.245C843.539 142.816 845.827 139.592 846.996 136.572C848.846 132.817 849.869 128.532 850.064 123.715C850.238 120.801 850.358 118.218 850.429 115.968Z"/>
        <path d="M1082.84 42.4085C1100.76 42.4085 1115.9 46.2051 1128.27 53.7969C1140.73 61.3069 1148.86 71.5922 1152.66 84.653L1117.61 92.6136C1114.88 85.5116 1110.35 80.0004 1104.02 76.082C1097.69 72.0822 1090.49 70.0827 1082.4 70.0827C1073.25 70.0827 1065.7 71.9187 1059.76 75.5921C1053.82 79.184 1049.44 84.1646 1046.62 90.5319C1043.79 96.8991 1042.38 104.124 1042.38 112.205C1042.38 124.776 1045.74 134.94 1052.46 142.695C1059.18 150.45 1069.16 154.327 1082.4 154.327C1091.75 154.327 1099.1 152.532 1104.46 148.94C1109.91 145.348 1114 140.164 1116.73 133.388L1152.66 140.123C1147.79 153.593 1139.27 163.96 1127.1 171.225C1114.93 178.409 1100.03 182 1082.4 182C1066.14 182 1052.27 178.98 1040.78 172.939C1029.28 166.817 1020.47 158.491 1014.34 147.96C1008.3 137.43 1005.23 125.511 1005.14 112.205C1005.23 98.6541 1008.4 86.6531 1014.63 76.2041C1020.96 65.6736 1029.92 57.4285 1041.51 51.4694C1053.09 45.4288 1066.87 42.4086 1082.84 42.4085Z"/>
        <path fill-rule="evenodd" clip-rule="evenodd" d="M187.19 178.326H150.966L136.432 140.122H53.5809L39.2247 178.326H3L69.3145 2H120.876L187.19 178.326ZM63.9341 112.571H125.953L94.7535 30.5531L63.9341 112.571Z"/>
        <path d="M621.332 126.897L694.074 2H725.771V178.326H692.905V65.3057L628.343 178.326H614.321L549.906 65.3057V178.326H516.894V2H548.591L621.332 126.897Z"/>
        <path d="M986.103 45.5921C991.069 45.2656 995.889 45.429 1000.56 46.082V73.6325C995.889 72.4896 990.485 72.1225 984.35 72.5306C978.313 72.9388 972.859 74.3671 967.99 76.8161C963.122 79.0201 959.129 81.8366 956.013 85.265C952.995 88.6935 950.755 92.613 949.294 97.0212C947.833 101.347 947.103 106.041 947.103 111.102V178.326H911.755V46.082H942.867V67.2051C944.054 65.4289 945.369 63.7339 946.811 62.1221C950.121 58.4486 954.066 55.4285 958.643 53.0612C962.538 50.8572 966.822 49.1424 971.496 47.918C976.268 46.6118 981.137 45.837 986.103 45.5921Z"/>
        <path d="M1201.36 60.7549C1205.39 56.7955 1210.11 53.3732 1215.53 50.4896C1225.66 45.0204 1238.12 42.2865 1252.92 42.2865C1264.61 42.2865 1274.25 43.9186 1281.84 47.1839C1289.44 50.4492 1295.48 54.613 1299.96 59.6742C1304.43 64.7351 1307.75 70.1223 1309.89 75.8363C1312.03 81.5503 1313.39 86.9794 1313.98 92.1221C1314.66 97.1833 1315 101.307 1315 104.49V178.326H1279.36V114.653C1279.36 110.49 1279.02 105.878 1278.34 100.817C1277.66 95.7555 1276.05 90.8978 1273.52 86.2448C1271.08 81.5102 1267.38 77.6326 1262.42 74.6123C1257.55 71.5921 1250.92 70.0827 1242.55 70.0827C1238.07 70.0827 1233.64 70.6941 1229.26 71.9186C1224.88 73.1431 1220.88 75.2656 1217.28 78.2858C1213.78 81.2245 1210.95 85.306 1208.81 90.5303C1206.67 95.6731 1205.6 102.286 1205.6 110.368V178.326H1169.96V2H1201.36V60.7549Z"/>
        </clipPath></defs>
        </svg>

      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'

const { $pb } = useNuxtApp()
const currentYear = new Date().getFullYear()

const openMenus = reactive({
  capabilities: false,
  solutions: false,
  company: false
})

const toggleMenu = (key) => {
  if (typeof window !== 'undefined' && window.innerWidth < 640) {
    openMenus[key] = !openMenus[key]
  }
}
const socialLinks = ref([])

const fetchSocialMedia = async () => {
  try {
    const records = await $pb.collection('social_media').getFullList({
      sort: 'created',
      requestKey: null
    })

    socialLinks.value = (records || [])
      .map((item) => ({
        id: item.id,
        title: String(item.title || '').trim(),
        url: String(item.url || '').trim(),
        svg: String(item.svg || '').trim()
      }))
      .filter((item) => item.url !== '' && item.svg !== '')
  } catch (err) {
    console.warn('获取 social_media 失败:', err?.message || err)
    socialLinks.value = []
  }
}

onMounted(() => {
  fetchSocialMedia()
})
</script>
<style scoped>
.footer-container {
   background: url('../assets/image/footer_bg.png') no-repeat 100% 100%;
    background-size: cover;
}
@media screen and (max-width: 768px) {
  .footer-container {
    background: url('../assets/image/footer_bg_m.png') no-repeat 100% 100%;
    background-size: cover;
  }
}
</style>
