<template>
  <div>
    <!-- 核心光影层 -->
    <div class="absolute inset-0 z-0 overflow-hidden pointer-events-none fixed">
      <div class="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-gradient-to-br from-cyan-200/40 to-blue-300/20 blur-[100px] animate-slow-pan"></div>
      <div class="absolute top-[30%] -right-[10%] w-[60%] h-[60%] rounded-full bg-gradient-to-bl from-indigo-200/30 to-cyan-100/20 blur-[120px] animate-slow-pan-reverse"></div>
    </div>

    <!-- 毛玻璃导航栏 -->
    <header class="fixed top-0 left-0 right-0 z-50 border-b border-slate-200/50 bg-white/40 backdrop-blur-xl transition-all">
      <div class="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div class="flex items-center gap-2.5 cursor-pointer" @click="scrollToTop">
          <NexusLogo />
          <span class="font-extrabold text-lg tracking-tight text-slate-900">NexusOS</span>
        </div>
              
        <div class="flex items-center gap-4">
          <!-- 语言切换下拉框 -->
          <div class="relative">
            <button 
              @click="langDropdownOpen = !langDropdownOpen"
              @blur="setTimeout(() => langDropdownOpen = false, 200)"
              class="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 transition-all border border-slate-200/60 backdrop-blur-sm"
            >
              <Globe class="w-4 h-4 text-slate-500" />
              <span>{{ currentLangName }}</span>
              <ChevronDown class="w-3 h-3 text-slate-400 transition-transform duration-200" :class="{ 'rotate-180': langDropdownOpen }" />
            </button>

            <transition
              enter-active-class="transition duration-100 ease-out"
              enter-from-class="transform scale-95 opacity-0"
              enter-to-class="transform scale-100 opacity-100"
              leave-active-class="transition duration-75 ease-in"
              leave-from-class="transform scale-100 opacity-100"
              leave-to-class="transform scale-95 opacity-0"
            >
              <div 
                v-if="langDropdownOpen" 
                class="absolute right-0 mt-2 w-32 bg-white/95 backdrop-blur-xl border border-slate-200/80 rounded-2xl shadow-xl py-1.5 z-50 overflow-hidden ring-1 ring-black/5"
              >
                <button
                  v-for="lang in languages"
                  :key="lang.code"
                  @click="setLanguage(lang.code)"
                  class="w-full px-3.5 py-2 text-left text-xs font-medium flex items-center justify-between transition-colors hover:bg-slate-50"
                  :class="currentLang === lang.code ? 'text-indigo-600 font-semibold bg-indigo-50/50' : 'text-slate-600'"
                >
                  <span>{{ lang.name }}</span>
                  <Check class="w-3.5 h-3.5 text-indigo-600" v-if="currentLang === lang.code" />
                </button>
              </div>
            </transition>
          </div>

          <a href="#releases" class="flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-[0_4px_14px_0_rgba(0,0,0,0.1)] hover:bg-slate-800 transition-all hover:-translate-y-0.5">
            {{ $t('nav.getLatest') }}
          </a>
        </div>
      </div>
    </header>

    <!-- 首屏视差区 -->
    <main class="relative z-10 w-full flex flex-col items-center">
      
      <!-- 1. 首屏独立视窗 -->
      <section class="w-full h-screen min-h-[720px] max-h-[1080px] flex flex-col justify-between items-center pt-24 pb-8 px-6 relative overflow-hidden">
        
        <!-- 核心动态景深高光光晕 -->
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[380px] bg-gradient-to-tr from-cyan-400/15 via-indigo-500/10 to-purple-400/10 rounded-full blur-[110px] pointer-events-none -z-10 animate-pulse" style="animation-duration: 8s;"></div>

        <!-- 粒子发射背景层 -->
        <div class="absolute inset-0 z-0 pointer-events-none">
          <div v-for="p in particles" :key="p.id" 
              class="particle-bg"
              :style="p.style">
          </div>
        </div>

        <!-- 顶部留白缓冲占位 -->
        <div class="hidden sm:block h-2"></div>

        <!-- 首屏核心内容排版 -->
        <div class="relative z-10 flex flex-col items-center max-w-5xl w-full text-center my-auto">
          
          <!-- 动态智能微胶囊通知 -->
          <a 
            href="#releases" 
            class="animate-fade-up-1 mb-8 inline-flex items-center gap-2.5 rounded-full border px-5 py-2 text-xs font-semibold tracking-wide shadow-[0_2px_12px_rgba(0,0,0,0.04)] backdrop-blur-xl transition-all duration-300 hover:scale-[1.02] cursor-pointer group"
            :class="hasUpcomingRelease 
              ? 'border-indigo-200/80 bg-indigo-50/90 text-indigo-700 hover:bg-indigo-100/90' 
              : 'border-emerald-200/80 bg-emerald-50/90 text-emerald-800 hover:bg-emerald-100/90 ring-2 ring-emerald-500/20'"
          >
            <span 
              class="flex h-2 w-2 rounded-full shrink-0"
              :class="hasUpcomingRelease ? 'bg-indigo-500 animate-pulse' : 'bg-emerald-500 animate-ping'"
            ></span>
            
            <span v-if="hasUpcomingRelease" class="tracking-normal font-medium">
              {{ $t('hero.upcomingReleaseNotice', { version: latestRelease?.version }) }}
            </span>
            <span v-else class="flex items-center gap-1 tracking-normal font-medium">
              {{ $t('hero.releasedNotice', { version: latestRelease?.version }) }}
            </span>

            <ArrowRight class="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" :class="hasUpcomingRelease ? 'text-indigo-400' : 'text-emerald-500'" />
          </a>

          <!-- 动态区分中英文字体与字号 -->
          <h1 
            class="animate-fade-in tracking-tight mb-8 leading-[1.15] text-slate-900 text-center select-none transition-all duration-300 md:whitespace-nowrap"
            :class="[
              currentLang === 'en-US' 
                ? 'text-3xl sm:text-4xl md:text-5xl lg:text-[3.85rem] font-extrabold font-sans tracking-tight' 
                : 'text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-black font-serif-zh'
            ]"
          >
            {{ $t('hero.title') }}
          </h1>
          
          <!-- 副标题 -->
          <p class="animate-fade-up-2 text-base sm:text-lg md:text-xl text-slate-500/90 max-w-3xl mb-10 leading-relaxed font-normal tracking-wide">
            {{ $t('hero.subtitle') }}
          </p>
          
          <!-- 极简平台切换胶囊 -->
          <div class="animate-fade-up-3 mb-10 p-1.5 bg-slate-200/40 border border-slate-300/60 backdrop-blur-xl rounded-2xl flex items-center gap-1.5 shadow-inner">
            <button 
              v-for="plat in platforms" 
              :key="plat.id"
              @click="selectedPlatform = plat.id"
              :class="[
                'px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-300 flex items-center gap-2 cursor-pointer',
                selectedPlatform === plat.id 
                  ? 'bg-white text-slate-900 shadow-[0_2px_8px_rgba(0,0,0,0.08)] border border-slate-200/60 scale-[1.02]' 
                  : 'text-slate-500 hover:text-slate-800 hover:bg-white/40'
              ]"
            >
              <component :is="plat.icon" class="w-3.5 h-3.5 opacity-80" />
              {{ plat.name }}
            </button>
          </div>

          <!-- 双轨下载与行动按钮组 -->
          <div class="animate-fade-up-3 flex flex-col sm:flex-row items-center justify-center gap-5 w-full sm:w-auto">
            
            <!-- 1. 立即下载 / 预约主按钮 -->
            <div class="relative group w-full sm:w-auto">
              <div class="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-indigo-500 to-blue-600 rounded-full blur-md opacity-25 group-hover:opacity-60 transition duration-500"></div>
              
              <template v-if="latestAvailableRelease && getDownloadUrl(latestAvailableRelease, selectedPlatform)">
                <a 
                  :href="getDownloadUrl(latestAvailableRelease, selectedPlatform)" 
                  @click="recordDownload" 
                  target="_blank" 
                  class="relative w-full sm:w-auto flex items-center justify-center gap-2.5 rounded-full bg-slate-900 px-9 py-4 text-sm font-semibold text-white shadow-[0_8px_25px_rgba(15,23,42,0.25)] hover:bg-slate-800 hover:shadow-[0_12px_30px_rgba(15,23,42,0.35)] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <Download class="w-4 h-4 text-cyan-300" /> {{ $t('hero.downloadNow', { platform: getPlatformName(selectedPlatform) }) }}
                  <span class="text-[11px] opacity-70 font-mono tracking-tight">({{ latestAvailableRelease.version }})</span>
                </a>
              </template>
              <template v-else>
                <button 
                  @click="showToast($t('hero.reservationToast', { platform: getPlatformName(selectedPlatform) }))" 
                  class="relative w-full sm:w-auto flex items-center justify-center gap-2.5 rounded-full bg-slate-900 px-9 py-4 text-sm font-semibold text-white shadow-[0_8px_25px_rgba(15,23,42,0.25)] hover:bg-slate-800 transition-all cursor-pointer"
                >
                  <Download class="w-4 h-4 text-cyan-300" /> {{ $t('hero.reserveNow', { platform: getPlatformName(selectedPlatform) }) }}
                </button>
              </template>
            </div>

            <!-- 2. 特性探索 / 预发版本入口 -->
            <template v-if="hasUpcomingRelease">
              <a 
                href="#releases" 
                class="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full border border-indigo-200/90 bg-white/90 backdrop-blur-xl px-7 py-4 text-sm font-semibold text-indigo-600 shadow-sm hover:bg-indigo-50/80 hover:border-indigo-300 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                <Sparkles class="w-4 h-4 text-indigo-500" />
                {{ $t('hero.viewHighlights', { version: upcomingRelease.version }) }}
              </a>
            </template>
            <template v-else>
              <a 
                href="#features" 
                class="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full border border-slate-200/90 bg-white/90 backdrop-blur-xl px-7 py-4 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 hover:border-slate-300 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                {{ $t('hero.exploreFeatures') }}
              </a>
            </template>

          </div>

        </div>

        <!-- 首屏底部微交互指引 -->
        <div class="relative z-10 flex flex-col items-center gap-1.5 opacity-60 hover:opacity-100 transition-opacity cursor-pointer animate-bounce" @click="scrollToMockup">
          <span class="text-[11px] font-medium tracking-widest text-slate-400 uppercase">Explore Workspace</span>
          <ChevronDown class="w-4 h-4 text-slate-400" />
        </div>
      </section>

      <!-- 2. 交互式 Live Mockup 区域 -->
      <div id="mockup" ref="mockupSection" class="w-full max-w-5xl relative group perspective text-left transition-all duration-1000 ease-out pt-16 pb-24 px-6" :class="mockupVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-24'">
        <div class="absolute -inset-1 bg-gradient-to-r from-cyan-100 to-indigo-100 rounded-[2rem] blur-2xl opacity-50 group-hover:opacity-70 transition duration-1000"></div>
        
        <div class="relative rounded-[1.5rem] border border-slate-200/60 bg-[#FAFAFA] shadow-2xl p-1.5 ring-1 ring-white/50 flex flex-col overflow-hidden">
          <!-- Mac 假边框 -->
          <div class="h-10 bg-white border-b border-slate-200 flex items-center px-4 gap-2 rounded-t-[1.25rem] shrink-0">
            <div class="flex gap-2 w-20">
              <div class="w-3 h-3 rounded-full bg-rose-400/80"></div>
              <div class="w-3 h-3 rounded-full bg-amber-400/80"></div>
              <div class="w-3 h-3 rounded-full bg-emerald-400/80"></div>
            </div>
            <div class="flex-1 text-center text-[11px] font-medium text-slate-400">{{ $t('mockup.title') }}</div>
            <div class="w-20"></div>
          </div>
          
          <div class="flex flex-col md:flex-row h-[650px] md:h-[550px] bg-white rounded-b-[1.25rem] overflow-hidden">
            <!-- 左侧交互导航 -->
            <nav class="w-full md:w-56 shrink-0 bg-slate-50 border-b md:border-b-0 md:border-r border-slate-200 p-3 md:p-4 flex flex-row md:flex-col gap-2 relative z-20 overflow-x-auto items-center md:items-stretch" style="scrollbar-width: none;">
              <p class="hidden md:block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 pl-2">{{ $t('mockup.featureShowcase') }}</p>
              
              <button @click="activeTab = 'reader'" :class="[tabBtnClass('reader'), 'shrink-0 whitespace-nowrap']">
                <BookOpen class="w-4 h-4" /> {{ $t('mockup.tabs.reader') }}
              </button>
              <button @click="activeTab = 'studio'" :class="[tabBtnClass('studio'), 'shrink-0 whitespace-nowrap']">
                <FileText class="w-4 h-4" /> {{ $t('mockup.tabs.studio') }}
              </button>
              <button @click="activeTab = 'graph'" :class="[tabBtnClass('graph'), 'shrink-0 whitespace-nowrap']">
                <Network class="w-4 h-4" /> {{ $t('mockup.tabs.graph') }}
              </button>
              <div class="hidden md:block h-px bg-slate-200 my-1"></div>
              <div class="block md:hidden w-px h-4 bg-slate-200 mx-1 shrink-0"></div>
              <button @click="activeTab = 'agent'" :class="[tabBtnClass('agent'), 'group shrink-0 whitespace-nowrap']">
                <Sparkles class="w-4 h-4 group-hover:text-amber-500 transition-colors" /> {{ $t('mockup.tabs.agent') }}
              </button>
            </nav>

            <!-- 右侧动态内容区 -->
            <div class="flex-1 relative bg-white overflow-hidden">
              <!-- Reader Tab -->
              <div class="absolute inset-0 flex flex-col md:flex-row transition-opacity duration-500 z-10" :style="{ opacity: activeTab === 'reader' ? 1 : 0, pointerEvents: activeTab === 'reader' ? 'auto' : 'none', zIndex: activeTab === 'reader' ? 10 : 0 }">
                <div class="flex-1 p-5 md:p-8 border-b md:border-b-0 md:border-r border-slate-100 overflow-y-auto">
                  <h2 class="text-xl md:text-2xl font-bold text-slate-800 mb-6 font-serif">Adaptive prototype network with geodesic distance...</h2>
                  <div class="space-y-4 text-[13px] text-slate-600 leading-relaxed text-justify">
                    <p>In few-shot fault diagnosis, prototype networks have demonstrated remarkable performance. However, traditional Euclidean distance metrics often fail to capture the true underlying manifold structure of the feature space.</p>
                    <p class="bg-indigo-50/80 text-indigo-900 px-1 py-0.5 rounded relative cursor-text group transition-colors hover:bg-indigo-100/60">
                      To address this limitation, we propose an adaptive generic prototype network (AGPN) that integrates geodesic distance.
                      <span class="absolute top-full left-0 md:left-4 mt-1.5 bg-white shadow-[0_4px_20px_-4px_rgba(0,0,0,0.15)] border border-slate-200/80 rounded-lg p-1 flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-all duration-200 z-20 translate-y-1 group-hover:translate-y-0 pointer-events-none group-hover:pointer-events-auto">
                        <button class="px-2.5 py-1.5 hover:bg-slate-50 rounded-md text-[11px] font-semibold text-slate-700 flex items-center gap-1.5 transition-colors">
                          <Languages class="w-3.5 h-3.5 text-indigo-500" /> {{ $t('mockup.reader.translateBtn') }}
                        </button>
                        <div class="w-px h-3 bg-slate-200 mx-0.5"></div>
                        <button class="px-2.5 py-1.5 hover:bg-slate-50 rounded-md text-[11px] font-semibold text-slate-700 flex items-center gap-1.5 transition-colors">
                          <Sparkles class="w-3.5 h-3.5 text-amber-500" /> {{ $t('mockup.reader.summarizeBtn') }}
                        </button>
                        <div class="w-px h-3 bg-slate-200 mx-0.5"></div>
                        <button class="px-2.5 py-1.5 hover:bg-slate-50 rounded-md text-[11px] font-semibold text-slate-700 flex items-center gap-1.5 transition-colors">
                          <Bot class="w-3.5 h-3.5 text-cyan-500" /> {{ $t('mockup.reader.explainBtn') }}
                        </button>
                      </span>
                    </p>
                    <p>This approach allows the model to learn a more robust representation by considering the intrinsic geometry of the data distribution, thereby improving cross-domain generalization capabilities significantly.</p>
                  </div>
                </div>
                
                <div class="w-full md:w-72 shrink-0 bg-slate-50 p-4 flex flex-col overflow-y-auto max-h-[45%] md:max-h-full border-t md:border-t-0 border-slate-200">
                  <div class="text-xs font-bold text-indigo-600 flex items-center gap-1.5 mb-4 border-b border-slate-200 pb-2 shrink-0">
                    <Bot class="w-4 h-4" /> {{ $t('mockup.reader.sidebarTitle') }}
                  </div>
                  <div class="bg-white border border-slate-200 rounded-xl p-3 shadow-sm mb-3 shrink-0">
                    <span class="text-[10px] text-slate-400 font-bold block mb-1">{{ $t('mockup.reader.deepTranslationTitle') }}</span>
                    <p class="text-xs text-slate-700 leading-relaxed" v-html="$t('mockup.reader.deepTranslationContent')"></p>
                  </div>
                  <div class="bg-white border border-slate-200 rounded-xl p-3 shadow-sm shrink-0">
                    <span class="text-[10px] text-slate-400 font-bold block mb-1">{{ $t('mockup.reader.conceptExtensionTitle') }}</span>
                    <p class="text-[11px] text-slate-600 leading-relaxed">{{ $t('mockup.reader.conceptExtensionContent') }}</p>
                  </div>
                </div>
              </div>

              <!-- Studio Tab -->
              <div class="absolute inset-0 flex flex-col md:flex-row transition-opacity duration-500" :style="{ opacity: activeTab === 'studio' ? 1 : 0, pointerEvents: activeTab === 'studio' ? 'auto' : 'none' }">
                <div class="w-full md:w-1/2 h-1/2 md:h-full bg-[#0b1120] p-4 md:p-6 text-slate-300 font-mono text-[13px] leading-relaxed relative flex flex-col overflow-y-auto border-b md:border-b-0 md:border-r border-slate-800">
                  <div class="text-[10px] text-slate-500 mb-4 flex items-center justify-between shrink-0">
                    <span>main.tex</span>
                    <span class="text-indigo-400 flex items-center gap-1"><Sparkles class="w-3 h-3" /> {{ $t('mockup.studio.aiWriting') }}</span>
                  </div>
                  <div class="flex-1">
                    <span class="text-pink-400">\documentclass</span><span class="text-slate-300">[10pt,twocolumn,letterpaper]</span>{<span class="text-emerald-400">article</span>}<br>
                    <span class="text-pink-400">\usepackage</span>{<span class="text-emerald-400">cvpr</span>}<br>
                    <span class="text-pink-400">\usepackage</span>{<span class="text-emerald-400">graphicx</span>}<br><br>
                    <span class="text-pink-400">\begin</span>{<span class="text-emerald-400">document</span>}<br>
                    <span class="text-pink-400">\title</span>{<span class="text-slate-100">Adaptive Prototype Network</span>}<br><br>
                    <span class="text-indigo-200 typing-cursor" v-html="studioTypedContent"></span>
                  </div>
                </div>
                <div class="w-full md:w-1/2 h-1/2 md:h-full bg-slate-100 p-4 md:p-6 flex flex-col items-center justify-center overflow-y-auto">
                  <div class="w-[85%] aspect-[1/1.4] bg-white shadow-lg border border-slate-200 relative p-6 flex flex-col items-center pt-10 shrink-0">
                     <div class="w-2/3 h-3 bg-slate-800 mb-6"></div>
                     <div class="w-1/2 h-2 bg-slate-300 mb-10"></div>
                     <div class="flex gap-4 w-full">
                       <div class="w-1/2 space-y-2">
                         <div class="w-full h-1.5 bg-slate-200"></div>
                         <div class="w-full h-1.5 bg-slate-200"></div>
                         <div class="w-[80%] h-1.5 bg-slate-200"></div>
                         <div class="w-full aspect-[4/3] bg-indigo-50 border border-indigo-100 mt-4 flex items-center justify-center text-indigo-300 text-xs">Fig 1.</div>
                       </div>
                       <div class="w-1/2 space-y-2">
                         <div class="w-full h-1.5 bg-slate-200"></div>
                         <div class="w-full h-1.5 bg-slate-200"></div>
                         <div class="w-full h-1.5 bg-slate-200"></div>
                         <div class="w-[60%] h-1.5 bg-slate-200"></div>
                       </div>
                     </div>
                     <div class="absolute bottom-4 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-4 py-2 rounded-full text-[10px] font-bold shadow-xl flex items-center gap-2 whitespace-nowrap">
                        <RefreshCw class="w-3 h-3 animate-spin text-emerald-400" /> {{ $t('mockup.studio.renderSuccess') }}
                     </div>
                  </div>
                </div>
              </div>

              <!-- Graph Tab -->
              <div class="absolute inset-0 bg-slate-900 transition-opacity duration-500 overflow-hidden" :style="{ opacity: activeTab === 'graph' ? 1 : 0, pointerEvents: activeTab === 'graph' ? 'auto' : 'none' }">
                <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+CjxwYXRoIGQ9Ik0wIDBMMDAgNDBNNDAgMEwwIDAiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIi8+Cjwvc3ZnPg==')] opacity-50"></div>
                <svg class="absolute inset-0 w-full h-full pointer-events-none z-0">
                  <g stroke="#334155" stroke-width="1" class="opacity-40">
                    <line x1="10%" y1="20%" x2="25%" y2="30%" />
                    <line x1="25%" y1="30%" x2="15%" y2="50%" />
                    <line x1="15%" y1="50%" x2="20%" y2="70%" />
                    <line x1="85%" y1="20%" x2="75%" y2="35%" />
                    <line x1="75%" y1="35%" x2="90%" y2="60%" />
                    <line x1="90%" y1="60%" x2="70%" y2="75%" />
                    <line x1="45%" y1="85%" x2="70%" y2="75%" />
                    <line x1="45%" y1="85%" x2="20%" y2="70%" />
                    <line x1="50%" y1="10%" x2="25%" y2="30%" />
                    <line x1="50%" y1="10%" x2="75%" y2="35%" />
                  </g>
                  <g fill="none" stroke-width="1.5" stroke-dasharray="4 4" class="opacity-30">
                    <path d="M 25% 30% Q 50% 0% 75% 35%" stroke="#0ea5e9" />
                    <path d="M 20% 70% Q 45% 100% 70% 75%" stroke="#f59e0b" />
                    <path d="M 25% 30% Q 10% 50% 20% 70%" stroke="#10b981" />
                    <path d="M 75% 35% Q 95% 55% 70% 75%" stroke="#8b5cf6" />
                  </g>
                  <g stroke-width="2">
                    <line x1="45%" y1="55%" x2="25%" y2="30%" stroke="#06b6d4" class="opacity-60" stroke-dasharray="6 3" />
                    <line x1="45%" y1="55%" x2="75%" y2="35%" stroke="#6366f1" class="opacity-70" />
                    <line x1="45%" y1="55%" x2="70%" y2="75%" stroke="#f59e0b" class="opacity-60" stroke-dasharray="3 3" />
                    <line x1="45%" y1="55%" x2="20%" y2="70%" stroke="#10b981" class="opacity-50" />
                    <line x1="25%" y1="30%" x2="75%" y2="35%" stroke="#475569" stroke-width="1.5" class="opacity-50" />
                    <line x1="75%" y1="35%" x2="70%" y2="75%" stroke="#6366f1" stroke-width="1.5" class="opacity-40" />
                    <line x1="25%" y1="30%" x2="20%" y2="70%" stroke="#06b6d4" stroke-width="1.5" class="opacity-40" />
                  </g>
                  <circle cx="10%" cy="20%" r="3" fill="#475569" />
                  <circle cx="15%" cy="50%" r="4" fill="#64748b" />
                  <circle cx="50%" cy="10%" r="3" fill="#475569" />
                  <circle cx="85%" cy="20%" r="2" fill="#64748b" />
                  <circle cx="90%" cy="60%" r="4" fill="#475569" />
                  <circle cx="45%" cy="85%" r="3" fill="#64748b" />
                  <circle cx="35%" cy="40%" r="5" fill="#3b82f6" class="opacity-40" />
                  <circle cx="60%" cy="60%" r="6" fill="#8b5cf6" class="opacity-30" />
                </svg>

                <div class="absolute left-[45%] top-[55%] -translate-x-1/2 -translate-y-1/2 bg-indigo-600 text-white px-3 py-2 rounded-xl text-xs font-bold shadow-[0_0_30px_rgba(79,70,229,0.7)] z-20 hover:scale-110 transition-transform cursor-pointer whitespace-nowrap border border-indigo-400">
                  <span class="block text-[9px] text-indigo-200 font-normal mb-0.5 uppercase tracking-widest">{{ $t('mockup.graph.targetPaper') }}</span>
                  {{ $t('mockup.graph.agpnPaper') }}
                </div>
                <div class="absolute left-[75%] top-[35%] -translate-x-1/2 -translate-y-1/2 bg-cyan-900/90 border-2 border-cyan-500 text-cyan-100 px-3 py-1.5 rounded-lg text-[11px] font-bold shadow-[0_0_20px_rgba(6,182,212,0.4)] z-20 hover:scale-110 transition-transform cursor-pointer whitespace-nowrap">
                  {{ $t('mockup.graph.manifoldTopology') }}
                </div>
                <div class="absolute left-[25%] top-[30%] -translate-x-1/2 -translate-y-1/2 bg-emerald-900/90 border-2 border-emerald-500 text-emerald-100 px-3 py-1.5 rounded-lg text-[11px] font-bold shadow-[0_0_20px_rgba(16,185,129,0.4)] z-20 hover:scale-110 transition-transform cursor-pointer whitespace-nowrap">
                  {{ $t('mockup.graph.fewShot') }}
                </div>
                <div class="absolute left-[70%] top-[75%] -translate-x-1/2 -translate-y-1/2 bg-amber-900/90 border-2 border-amber-500 text-amber-100 px-3 py-1.5 rounded-lg text-[11px] font-bold shadow-[0_0_20px_rgba(245,158,11,0.4)] z-20 hover:scale-110 transition-transform cursor-pointer whitespace-nowrap">
                  {{ $t('mockup.graph.metaLearning') }}
                </div>
                <div class="absolute left-[20%] top-[70%] -translate-x-1/2 -translate-y-1/2 bg-slate-800 border-2 border-slate-500 text-slate-200 px-3 py-1.5 rounded-lg text-[11px] font-bold shadow-[0_0_20px_rgba(100,116,139,0.4)] z-20 hover:scale-110 transition-transform cursor-pointer whitespace-nowrap">
                  {{ $t('mockup.graph.contrastiveLoss') }}
                </div>

                <div class="absolute left-[60%] top-[45%] -translate-x-1/2 -translate-y-1/2 bg-slate-800/90 border border-slate-600 text-slate-300 px-2.5 py-1 rounded-md text-[10px] z-10 hover:border-indigo-400 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap group">
                  <div class="w-2 h-2 rounded-full bg-indigo-400 group-hover:animate-ping"></div> {{ $t('mockup.graph.citedFrom') }}
                </div>
                <div class="absolute left-[35%] top-[65%] -translate-x-1/2 -translate-y-1/2 bg-slate-800/90 border border-slate-600 text-slate-300 px-2.5 py-1 rounded-md text-[10px] z-10 hover:border-emerald-400 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap group">
                  <div class="w-2 h-2 rounded-full bg-emerald-400"></div> {{ $t('mockup.graph.expBaseline') }}
                </div>
                <div class="absolute left-[85%] top-[50%] -translate-x-1/2 -translate-y-1/2 bg-slate-800/90 border border-slate-600 text-slate-300 px-2.5 py-1 rounded-md text-[10px] z-10 hover:border-cyan-400 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap">
                  <div class="w-2 h-2 rounded-full bg-cyan-400"></div> {{ $t('mockup.graph.dataset') }}
                </div>
                <div class="absolute left-[30%] top-[45%] -translate-x-1/2 -translate-y-1/2 bg-indigo-900/50 border border-indigo-500/50 text-indigo-300 px-2.5 py-1 rounded-md text-[10px] z-10 hover:bg-indigo-800 transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap">
                  <FileText class="w-3 h-3" /> {{ $t('mockup.graph.annotation') }}
                </div>

                <div class="absolute left-[58%] top-[35%] text-[8px] text-cyan-400/80 font-mono rotate-[-15deg]">similarity: 0.94</div>
                <div class="absolute left-[32%] top-[40%] text-[8px] text-emerald-400/80 font-mono rotate-[25deg]">cites: 1,402</div>
                <div class="absolute left-[56%] top-[65%] text-[8px] text-amber-400/80 font-mono rotate-[10deg]">extends</div>
                <div class="absolute left-[15%] top-[40%] bg-slate-900/80 text-slate-500 text-[8px] px-1.5 py-0.5 rounded border border-slate-800">Cluster_A</div>
                <div class="absolute left-[80%] top-[25%] bg-slate-900/80 text-slate-500 text-[8px] px-1.5 py-0.5 rounded border border-slate-800">Cluster_B</div>

                <div class="absolute top-4 right-4 bg-slate-800/80 backdrop-blur-md border border-slate-700 rounded-lg p-3 flex flex-col gap-2 z-30 shadow-xl">
                  <div class="text-[9px] text-slate-400 font-bold uppercase tracking-wider mb-1">{{ $t('mockup.graph.graphDensity') }}</div>
                  <div class="flex items-center gap-3 text-xs text-slate-200">
                     <span class="flex items-center gap-1"><div class="w-2 h-2 rounded-full bg-indigo-500"></div> {{ $t('mockup.graph.nodes', { count: 142 }) }}</span>
                     <span class="flex items-center gap-1"><div class="w-2 h-2 rounded-full bg-emerald-500"></div> {{ $t('mockup.graph.edges', { count: 358 }) }}</span>
                  </div>
                </div>

                <div class="absolute bottom-4 left-4 bg-slate-800/90 backdrop-blur-md border border-slate-700 rounded-lg p-2 flex gap-2 z-30 shadow-lg">
                  <div class="w-7 h-7 rounded-md bg-slate-700 hover:bg-slate-600 cursor-pointer flex items-center justify-center text-slate-300 transition-colors"><ZoomIn class="w-4 h-4" /></div>
                  <div class="w-7 h-7 rounded-md bg-slate-700 hover:bg-slate-600 cursor-pointer flex items-center justify-center text-slate-300 transition-colors"><ZoomOut class="w-4 h-4" /></div>
                  <div class="w-px h-7 bg-slate-600 mx-1"></div>
                  <div class="w-7 h-7 rounded-md bg-indigo-600/30 text-indigo-400 border border-indigo-500/50 cursor-pointer flex items-center justify-center transition-colors shadow-inner" :title="$t('mockup.graph.autoLayoutCluster')"><Network class="w-4 h-4" /></div>
                </div>
              </div>

              <!-- Agent Tab -->
              <div class="absolute inset-0 flex flex-col md:flex-row transition-opacity duration-500 bg-white" :style="{ opacity: activeTab === 'agent' ? 1 : 0, pointerEvents: activeTab === 'agent' ? 'auto' : 'none' }">
                <div class="w-full md:w-1/2 h-1/2 md:h-full flex flex-col border-b md:border-b-0 md:border-r border-slate-200 relative bg-slate-50/50">
                   <div class="p-4 md:p-6 flex-1 overflow-y-auto space-y-6 md:space-y-8">
                      <div class="flex flex-col items-end gap-2.5">
                         <div class="bg-indigo-50 border border-indigo-100 text-indigo-900 text-[13px] p-4 rounded-2xl rounded-tr-sm shadow-sm max-w-[95%] md:max-w-[90%] leading-relaxed">
                           {{ $t('mockup.agent.userPrompt') }}
                         </div>
                         <div class="flex flex-wrap justify-end gap-2">
                           <span class="px-2.5 py-1 bg-white border border-slate-200 text-slate-500 rounded-md text-[10px] flex items-center gap-1.5 shadow-sm"><Paperclip class="w-3 h-3 text-emerald-500" /> Baseline_Paper.pdf</span>
                           <span class="px-2.5 py-1 bg-white border border-slate-200 text-slate-500 rounded-md text-[10px] flex items-center gap-1.5 shadow-sm"><Paperclip class="w-3 h-3 text-emerald-500" /> CVPR_Template.tex</span>
                         </div>
                      </div>
                      
                      <div class="flex flex-col gap-4 transition-opacity duration-500" :style="{ opacity: agentThinkingOpacity }">
                         <div class="flex items-center gap-3">
                           <div class="w-7 h-7 shrink-0 rounded-lg bg-indigo-600 text-white flex items-center justify-center shadow-md"><Bot class="w-4 h-4" /></div>
                           <span class="text-xs font-bold text-slate-700">{{ $t('mockup.agent.agentStatus') }}</span>
                         </div>
                         
                         <div class="ml-10 p-4 md:p-5 bg-white border border-slate-200 rounded-xl shadow-sm space-y-4 relative">
                           <div class="absolute left-[13px] top-6 bottom-6 w-px bg-slate-100 z-0"></div>
                           <div class="flex items-center gap-3 text-[11px] md:text-[12px] text-slate-400 font-medium relative z-10" v-html="agentStep1"></div>
                           <div class="flex items-center gap-3 text-[11px] md:text-[12px] text-slate-400 font-medium relative z-10" :class="{ 'opacity-50': agentStep < 2 }" v-html="agentStep2"></div>
                           <div class="flex items-center gap-3 text-[11px] md:text-[12px] text-slate-400 font-medium relative z-10" :class="{ 'opacity-50': agentStep < 3 }" v-html="agentStep3"></div>
                         </div>
                      </div>
                   </div>
                </div>
                
                <div class="w-full md:w-1/2 h-1/2 md:h-full bg-[#0b1120] text-slate-300 font-mono text-[12px] leading-relaxed relative flex flex-col overflow-hidden">
                   <div class="h-10 md:h-12 bg-slate-900 border-b border-slate-800 flex items-center px-4 md:px-5 justify-between shrink-0">
                     <div class="flex items-center gap-3">
                       <span class="text-slate-400 font-bold">output.tex</span>
                       <span class="text-emerald-400 px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded uppercase text-[9px] font-bold tracking-widest hidden sm:inline-block">{{ $t('mockup.agent.autoPilot') }}</span>
                     </div>
                     <span class="text-emerald-400 flex items-center gap-1.5 transition-opacity font-sans text-xs font-bold bg-emerald-900/30 px-3 py-1 rounded-full whitespace-nowrap" :style="{ opacity: agentCompileOpacity }"><CheckCircle2 class="w-3.5 h-3.5" /> {{ $t('mockup.agent.compileSuccess') }}</span>
                   </div>
                   <div class="p-4 md:p-6 overflow-y-auto flex-1">
                     <span class="text-indigo-200 typing-cursor" v-html="agentTypedContent"></span>
                   </div>
                   
                   <div class="absolute bottom-4 right-4 md:bottom-6 md:right-6 w-36 md:w-48 aspect-[1/1.4] bg-white rounded-xl shadow-2xl border border-slate-200 p-3 md:p-4 transform transition-all duration-700 flex flex-col z-20" :class="agentPreviewClass">
                      <div class="text-[8px] md:text-[9px] text-center font-bold mb-3 text-slate-800 uppercase tracking-wide">{{ $t('mockup.agent.preview') }}</div>
                      <div class="w-full h-1 md:h-1.5 bg-slate-800 mb-1.5"></div>
                      <div class="w-5/6 h-1 md:h-1.5 bg-slate-800 mb-4 md:mb-6 mx-auto"></div>
                      <div class="w-full h-0.5 md:h-1 bg-slate-200 mb-1"></div>
                      <div class="w-full h-0.5 md:h-1 bg-slate-200 mb-1"></div>
                      <div class="w-3/4 h-0.5 md:h-1 bg-slate-200 mb-4 md:mb-6"></div>
                      <div class="flex-1 bg-indigo-50/50 border border-indigo-100 flex items-center justify-center text-[9px] md:text-[10px] text-indigo-400 font-bold rounded text-center leading-tight p-1" v-html="$t('mockup.agent.geodesicModel').replace('\n', '<br>')"></div>
                   </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- 特性展示区：v1.2.0 六大核心亮点 Bento 网格 -->
    <section id="features" class="relative z-10 py-24 px-6 max-w-7xl mx-auto scroll-mt-16">
      <div class="mb-16 text-center">
        <h2 class="text-3xl font-extrabold tracking-tight text-slate-900 mb-4 font-serif-zh">{{ $t('features.title') }}</h2>
        <p class="text-slate-500 max-w-2xl mx-auto">{{ $t('features.subtitle') }}</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(240px,auto)]">
        <!-- 1. 全新品牌视觉 & 窗口自适应重构 -->
        <div class="md:col-span-2 rounded-3xl border border-slate-200/60 bg-white/50 backdrop-blur-xl p-8 flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group overflow-hidden relative">
          <div class="absolute top-0 right-0 p-8 opacity-[0.04] group-hover:opacity-[0.08] transition-opacity">
            <LayoutGrid class="w-40 h-40" />
          </div>
          <div class="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-white mb-6 relative z-10 shadow-sm">
            <LayoutGrid class="w-6 h-6" />
          </div>
          <div class="relative z-10">
            <h3 class="text-xl font-bold text-slate-900 mb-2">{{ $t('features.visual.title') }}</h3>
            <p class="text-slate-500 text-sm leading-relaxed max-w-xl">{{ $t('features.visual.desc') }}</p>
          </div>
        </div>

        <!-- 2. 课题工作空间 (Project Hub) -->
        <div class="rounded-3xl border border-slate-200/60 bg-white/50 backdrop-blur-xl p-8 flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <div class="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-6">
            <FolderKanban class="w-6 h-6" />
          </div>
          <div>
            <h3 class="text-xl font-bold text-slate-900 mb-2">{{ $t('features.projectHub.title') }}</h3>
            <p class="text-slate-500 text-sm leading-relaxed">{{ $t('features.projectHub.desc') }}</p>
          </div>
        </div>

        <!-- 3. 全新「学术智研台」 -->
        <div class="rounded-3xl border border-slate-200/60 bg-white/50 backdrop-blur-xl p-8 flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <div class="w-12 h-12 rounded-xl bg-cyan-50 border border-cyan-100 flex items-center justify-center text-cyan-600 mb-6">
            <Radar class="w-6 h-6" />
          </div>
          <div>
            <h3 class="text-xl font-bold text-slate-900 mb-2">{{ $t('features.researchHub.title') }}</h3>
            <p class="text-slate-500 text-sm leading-relaxed">{{ $t('features.researchHub.desc') }}</p>
          </div>
        </div>

        <!-- 4. 本机实验台 & 外部生态互通 -->
        <div class="md:col-span-2 rounded-3xl border border-slate-200/60 bg-white/50 backdrop-blur-xl p-8 flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group">
          <div class="absolute -bottom-10 -right-10 w-64 h-64 bg-cyan-100/40 rounded-full blur-3xl group-hover:bg-cyan-200/40 transition-colors"></div>
          <div class="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 mb-6 relative z-10">
            <Activity class="w-6 h-6" />
          </div>
          <div class="relative z-10">
            <h3 class="text-xl font-bold text-slate-900 mb-2">{{ $t('features.expLab.title') }}</h3>
            <p class="text-slate-500 text-sm leading-relaxed max-w-xl">{{ $t('features.expLab.desc') }}</p>
          </div>
        </div>

        <!-- 5. 论文工坊与文献管线升级 -->
        <div class="md:col-span-2 rounded-3xl border border-slate-200/60 bg-white/50 backdrop-blur-xl p-8 flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group">
          <div class="absolute -bottom-10 -right-10 w-64 h-64 bg-indigo-100/50 rounded-full blur-3xl group-hover:bg-indigo-200/50 transition-colors"></div>
          <div class="w-12 h-12 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 mb-6 relative z-10">
            <FileText class="w-6 h-6" />
          </div>
          <div class="relative z-10">
            <h3 class="text-xl font-bold text-slate-900 mb-2">{{ $t('features.studio.title') }}</h3>
            <p class="text-slate-500 text-sm leading-relaxed max-w-xl">{{ $t('features.studio.desc') }}</p>
          </div>
        </div>

        <!-- 6. 一键安装包管线 & 本地无损升级 -->
        <div class="rounded-3xl border border-slate-200/60 bg-white/50 backdrop-blur-xl p-8 flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <div class="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200/80 flex items-center justify-center text-slate-700 mb-6">
            <PackageCheck class="w-6 h-6" />
          </div>
          <div>
            <h3 class="text-xl font-bold text-slate-900 mb-2">{{ $t('features.installer.title') }}</h3>
            <p class="text-slate-500 text-sm leading-relaxed">{{ $t('features.installer.desc') }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 版本与更新公告区 -->
    <section id="releases" class="relative z-10 py-24 px-6 max-w-4xl mx-auto scroll-mt-16 border-t border-slate-200/50">
      <div class="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 class="text-3xl font-extrabold tracking-tight text-slate-900 mb-2 flex items-center gap-3 font-serif-zh">
            <Rocket class="text-indigo-500 w-8 h-8" /> {{ $t('releases.title') }}
          </h2>
          <p class="text-slate-500">{{ $t('releases.subtitle') }}</p>
        </div>

        <!-- 平台选择 Switcher (发行区) -->
        <div class="flex items-center gap-3">
          <div class="p-1 bg-slate-100/90 rounded-xl flex items-center gap-1 border border-slate-200/80">
            <button 
              v-for="plat in platforms" 
              :key="plat.id"
              @click="selectedPlatform = plat.id"
              :class="[
                'px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5',
                selectedPlatform === plat.id 
                  ? 'bg-white text-indigo-600 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-800'
              ]"
            >
              <component :is="plat.icon" class="w-3.5 h-3.5" />
              {{ plat.name }}
            </button>
          </div>

          <button @click="showModal = true" class="shrink-0 flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-indigo-600 transition-colors group px-3 py-2 rounded-xl hover:bg-slate-100">
            {{ $t('releases.history') }} <ArrowRight class="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>

      <!-- 核心最新大版本展示 -->
      <div v-if="latestRelease" class="relative pl-8 md:pl-12">
        <div class="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-cyan-100 border-4 border-white shadow-sm flex items-center justify-center">
          <div class="w-2 h-2 rounded-full bg-cyan-500"></div>
        </div>
        <div class="rounded-2xl border border-cyan-200/60 bg-cyan-50/30 backdrop-blur-md p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
          <div class="absolute top-0 right-0 px-3 py-1 bg-cyan-500 text-white text-[10px] font-bold rounded-bl-lg">{{ $t('releases.latestBadge') }}</div>
          
          <div class="flex flex-col xl:flex-row xl:items-center justify-between gap-6 mb-6">
            <div class="flex-1 min-w-0">
              <div class="flex flex-wrap items-center gap-2.5 mb-2">
                <h3 class="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                  {{ getReleaseTitle(latestRelease) }}
                </h3>
                <span class="shrink-0 px-2.5 py-0.5 text-[10px] font-bold rounded-full bg-indigo-50 text-indigo-600 border border-indigo-100/80">
                  {{ $t('releases.platformsBadge') }}
                </span>
              </div>
              <p class="text-xs sm:text-sm font-medium text-slate-500 flex items-center gap-1.5">
                <Calendar class="w-4 h-4 shrink-0 text-slate-400" /> 
                <span v-if="isReleaseAvailable(latestRelease)">{{ $t('releases.releasedDate', { date: latestRelease.date }) }}</span>
                <span v-else>{{ $t('releases.upcomingDate', { date: latestRelease.date }) }}</span>
              </p>
            </div>

            <!-- 当前平台下载通道 -->
            <div class="shrink-0 flex items-center">
              <template v-if="isReleaseAvailable(latestRelease) && getDownloadUrl(latestRelease, selectedPlatform)">
                <a 
                  :href="getDownloadUrl(latestRelease, selectedPlatform)" 
                  @click="recordDownload" 
                  target="_blank" 
                  class="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-md hover:bg-slate-800 transition-colors whitespace-nowrap"
                >
                  <Download class="w-4 h-4 shrink-0" /> {{ $t('releases.downloadPlatform', { version: latestRelease.version, platform: getPlatformName(selectedPlatform) }) }}
                </a>
              </template>
              <template v-else-if="!isReleaseAvailable(latestRelease)">
                <button 
                  @click="showToast($t('releases.stayTunedToast', { version: latestRelease.version }))" 
                  class="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-slate-700 hover:bg-slate-800 px-6 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-md transition-all whitespace-nowrap cursor-pointer"
                >
                  <Download class="w-4 h-4 shrink-0" /> {{ $t('releases.stayTuned', { version: latestRelease.version }) }}
                </button>
              </template>
              <template v-else>
                <button 
                  @click="showToast($t('releases.noPackageToast', { platform: getPlatformName(selectedPlatform) }))" 
                  class="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-slate-300 px-6 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm cursor-not-allowed whitespace-nowrap"
                >
                  <Download class="w-4 h-4 shrink-0" /> {{ $t('releases.noPackage') }}
                </button>
              </template>
            </div>
          </div>

          <div class="space-y-3 text-sm text-slate-600 leading-relaxed">
            <ul class="space-y-3">
              <li v-for="(highlight, index) in getReleaseHighlights(latestRelease)" :key="index" class="flex items-start gap-3">
                <CheckCircle2 class="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                <span v-html="highlight"></span>
              </li>
            </ul>
          </div>

          <!-- 查看 Bug 按钮 -->
          <div v-if="filteredBugs.length > 0" class="mt-8 pt-4 border-t border-cyan-200/40 flex justify-end items-center">
            <button 
              @click.stop="showBugsModal = true"
              type="button"
              class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-slate-200/90 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50 hover:text-indigo-600 hover:border-indigo-200 transition-all cursor-pointer group"
            >
              <AlertCircle class="w-3.5 h-3.5 text-amber-500 group-hover:scale-110 transition-transform" />
              <span>{{ $t('releases.viewKnownBugs', { platform: getPlatformName(selectedPlatform) }) }}</span>
              <span class="px-1.5 py-0.2 bg-amber-50 text-amber-700 text-[10px] rounded-full font-bold border border-amber-200/60">
                {{ filteredBugs.length }}
              </span>
              <ArrowRight class="w-3 h-3 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all" />
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- 底部 Footer -->
    <footer class="border-t border-slate-200/60 bg-white/30 backdrop-blur-lg relative z-10">
      <div class="max-w-7xl mx-auto px-6 py-16">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          
          <!-- 品牌与愿景展示区 -->
          <div class="lg:col-span-2 flex flex-col items-start">
            <div class="flex items-center gap-2.5 mb-4 cursor-pointer" @click="scrollToTop">
              <NexusLogo customClass="w-7 h-7" />
              <span class="font-extrabold text-lg tracking-tight text-slate-800">NexusOS</span>
            </div>
            <p class="text-sm text-slate-500 mb-6 max-w-sm leading-relaxed" v-html="$t('footer.brandDesc')">
            </p>
            <div class="text-[13px] font-medium text-slate-400">{{ $t('footer.copyright') }}</div>
          </div>

          <!-- 社区与反馈 -->
          <div>
            <h4 class="font-bold text-slate-800 mb-5 text-sm uppercase tracking-wide">{{ $t('footer.community.title') }}</h4>
            <ul class="space-y-3.5 text-sm text-slate-500">
              <li>
                <a href="https://github.com/Tomoyo-Kusosawa/NexusOS/issues" target="_blank" class="hover:text-indigo-600 transition-colors">{{ $t('footer.community.issues') }}</a>
              </li>
              <li>
                <button @click.stop="showBugsModal = true" type="button" class="hover:text-indigo-600 transition-colors text-left flex items-center gap-1.5 group cursor-pointer">
                  <span>{{ $t('footer.community.bugsList') }}</span>
                  <span class="px-1.5 py-0.5 text-[9px] bg-amber-50 text-amber-600 border border-amber-200 rounded-full font-bold group-hover:bg-amber-100 transition-colors">
                    {{ currentKnownBugs.length }}
                  </span>
                </button>
              </li>
              <li>
                <a href="mailto:support@nexusos.top" class="hover:text-indigo-600 transition-colors">{{ $t('footer.community.contact') }}</a>
              </li>
            </ul>
          </div>

          <!-- 支持与资源 -->
          <div>
            <h4 class="font-bold text-slate-800 mb-5 text-sm uppercase tracking-wide">{{ $t('footer.support.title') }}</h4>
            <ul class="space-y-3.5 text-sm text-slate-500">
              <li>
                <a href="https://github.com/Tomoyo-Kusosawa/NexusOS/pulls" target="_blank" class="hover:text-indigo-600 transition-colors">{{ $t('footer.support.pr') }}</a>
              </li>
              <li>
                <button @click="showFaqModal = true" class="hover:text-indigo-600 transition-colors text-left">{{ $t('footer.support.faq') }}</button>
              </li>
            </ul>
          </div>

          <!-- 法律与声明 & 网站统计 -->
          <div class="flex flex-col h-full">
            <h4 class="font-bold text-slate-800 mb-5 text-sm uppercase tracking-wide">{{ $t('footer.legal.title') }}</h4>
            <ul class="space-y-3 text-sm text-slate-500 mb-8">
              <li>
                <button @click="showPrivacyModal = true" class="hover:text-indigo-600 transition-colors block group text-left">
                  {{ $t('footer.legal.privacy') }}
                  <span class="mt-1 flex items-center gap-1 text-[10px] text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 w-fit group-hover:bg-emerald-100 transition-colors">
                    <ShieldCheck class="w-3 h-3" /> {{ $t('footer.legal.isolationBadge') }}
                  </span>
                </button>
              </li>
            </ul>
            
            <div class="mt-auto flex flex-col gap-2.5 text-[11px] font-medium text-slate-400">
              <div class="flex items-center gap-3 hover:text-slate-600 transition-colors cursor-default">
                <div class="flex items-center gap-1.5">
                  <Eye class="w-3.5 h-3.5 opacity-70" />
                  <span>{{ $t('footer.legal.views') }} <span class="font-mono tracking-tight text-slate-500">{{ visitCount }}</span></span>
                </div>
                <div class="flex items-center gap-1.5">
                  <Download class="w-3.5 h-3.5 opacity-70" />
                  <span>{{ $t('footer.legal.downloads') }} <span class="font-mono tracking-tight text-slate-500">{{ downloadCount }}</span></span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </footer>

    <!-- ================= 已知 Bug 模态框 ================= -->
    <Teleport defer to="body">
      <div 
        v-if="showBugsModal" 
        class="fixed inset-0 z-[100] bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4 transition-opacity duration-300"
        @click.self="showBugsModal = false"
      >
        <div class="bg-white rounded-2xl w-full max-w-2xl flex flex-col shadow-2xl transform transition-transform duration-300 max-h-[85vh] scale-100" @click.stop>
          <header class="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 rounded-t-2xl shrink-0">
            <div class="flex items-center gap-3">
              <h3 class="font-bold text-lg text-slate-800 flex items-center gap-2">
                <AlertCircle class="w-5 h-5 text-amber-500" /> {{ $t('bugsModal.title') }}
              </h3>
            </div>
            
            <div class="flex items-center gap-2">
              <div class="p-0.5 bg-slate-100 rounded-lg flex items-center border border-slate-200 text-[11px]">
                <button 
                  v-for="plat in platforms" 
                  :key="plat.id"
                  @click="selectedPlatform = plat.id"
                  :class="[
                    'px-2.5 py-1 rounded-md font-semibold transition-all flex items-center gap-1',
                    selectedPlatform === plat.id ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                  ]"
                >
                  <component :is="plat.icon" class="w-3 h-3" />
                  {{ plat.name }}
                </button>
              </div>
              <button 
                type="button"
                @click.stop="showBugsModal = false" 
                class="p-2 bg-white border border-slate-200 hover:bg-slate-100 rounded-md text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
              >
                <X class="w-4 h-4" />
              </button>
            </div>
          </header>
          
          <div class="overflow-y-auto p-6 space-y-4 flex-1">
            <div class="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600">
              <div v-html="$t('bugsModal.currentPlatformTip', { platform: getPlatformName(selectedPlatform) })"></div>
              <a 
                href="https://github.com/Tomoyo-Kusosawa/NexusOS/issues/new" 
                target="_blank" 
                class="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
              >
                <Github class="w-3.5 h-3.5" /> {{ $t('bugsModal.submitIssue') }}
              </a>
            </div>

            <div v-if="filteredBugs.length > 0" class="space-y-3 pt-2">
              <div 
                v-for="bug in filteredBugs" 
                :key="bug.id"
                class="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:border-slate-300 transition-colors"
              >
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="font-mono text-xs font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">#{{ bug.id }}</span>
                    <h4 class="font-bold text-slate-800 text-sm">{{ getBugTitle(bug) }}</h4>
                    <span class="text-[10px] text-slate-400 font-mono">{{ $t('bugsModal.affectedVersion', { version: bug.version }) }}</span>
                  </div>
                  <div class="flex items-center gap-2 shrink-0">
                    <span class="text-[10px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded font-medium">
                      {{ $t('bugsModal.platformLabel', { platform: bug.platforms.includes('all') ? $t('bugsModal.allPlatforms') : bug.platforms.join(' / ') }) }}
                    </span>
                    <span :class="['px-2 py-0.5 rounded text-[10px] font-bold border', getBugStatusColor(bug.status)]">
                      {{ getBugStatusLabel(bug.status) }}
                    </span>
                  </div>
                </div>

                <div v-if="getBugWorkaround(bug)" class="mt-3 p-3 bg-amber-50/50 border border-amber-100 rounded-lg text-xs text-amber-900 leading-relaxed font-mono">
                  <div class="font-sans font-bold text-amber-700 mb-1 flex items-center gap-1">
                    {{ $t('bugsModal.workaroundTitle') }}
                  </div>
                  {{ getBugWorkaround(bug) }}
                </div>
              </div>
            </div>

            <div v-else class="text-center py-12 text-slate-400 text-sm">
              <CheckCircle2 class="w-8 h-8 text-emerald-500 mx-auto mb-2 opacity-80" />
              {{ $t('bugsModal.empty') }}
            </div>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- ================= 历史版本模态框 ================= -->
    <Teleport defer to="body">
      <div 
        v-if="showModal" 
        class="fixed inset-0 z-[100] bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4 transition-opacity duration-300"
        @click.self="showModal = false"
      >
        <div class="bg-white rounded-2xl w-full max-w-2xl flex flex-col shadow-2xl transform transition-transform duration-300 max-h-[80vh] scale-100" @click.stop>
          <header class="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 rounded-t-2xl shrink-0">
            <div class="flex items-center gap-3">
              <h3 class="font-bold text-lg text-slate-800 flex items-center gap-2"><History class="w-5 h-5 text-indigo-500" /> {{ $t('historyModal.title') }}</h3>
            </div>
            
            <div class="flex items-center gap-2">
              <div class="p-0.5 bg-slate-100 rounded-lg flex items-center border border-slate-200 text-[11px]">
                <button 
                  v-for="plat in platforms" 
                  :key="plat.id"
                  @click="selectedPlatform = plat.id"
                  :class="[
                    'px-2.5 py-1 rounded-md font-semibold transition-all',
                    selectedPlatform === plat.id ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'
                  ]"
                >
                  {{ plat.name }}
                </button>
              </div>
              <button @click="showModal = false" class="p-2 bg-white border border-slate-200 hover:bg-slate-100 rounded-md text-slate-500 transition-colors"><X class="w-4 h-4" /></button>
            </div>
          </header>
          
          <div class="overflow-y-auto p-6 space-y-8 flex-1">
            <div v-for="release in visibleReleaseHistory" :key="release.version" class="border-l-2 border-slate-200 pl-6 relative">
              <div class="absolute -left-[5px] top-1 w-2 h-2 rounded-full" 
                   :class="release.isLatest ? 'bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.6)]' : 'bg-slate-300'"></div>
              
              <div class="flex justify-between items-start mb-3">
                <div>
                  <h4 class="font-bold text-slate-800 flex items-center gap-2">
                    {{ release.version }}
                    <span v-if="release.isLatest" class="bg-indigo-100 text-indigo-700 text-[10px] px-2 py-0.5 rounded-full uppercase">{{ $t('releases.latestBadge') }}</span>
                  </h4>
                  <span class="text-xs text-slate-400">{{ release.date }}</span>
                </div>

                <div class="flex items-center gap-2">
                  <template v-if="getDownloadUrl(release, selectedPlatform) && isReleaseAvailable(release)">
                    <a :href="getDownloadUrl(release, selectedPlatform)" class="text-[11px] font-bold text-slate-700 hover:text-indigo-600 border border-slate-200 px-3 py-1 rounded bg-slate-50 transition-colors cursor-pointer flex items-center gap-1">
                      <Download class="w-3 h-3" /> {{ $t('historyModal.downloadPkg', { platform: getPlatformName(selectedPlatform) }) }}
                    </a>
                  </template>
                  <template v-else-if="getDownloadUrl(release, selectedPlatform) && !isReleaseAvailable(release)">
                    <button @click="showToast($t('historyModal.stayTunedToast', { version: release.version }))" class="text-[11px] font-bold text-slate-400 border border-slate-200 px-3 py-1 rounded bg-slate-50 transition-colors cursor-not-allowed">
                      {{ $t('historyModal.stayTunedBtn') }}
                    </button>
                  </template>
                  <template v-else>
                    <button @click="showToast($t('historyModal.archivedToast'))" class="text-[11px] font-bold text-slate-400 border border-slate-200 px-3 py-1 rounded bg-slate-50 transition-colors">
                      {{ selectedPlatform === 'windows' ? $t('historyModal.archived') : $t('historyModal.noPkg') }}
                    </button>
                  </template>
                </div>
              </div>
              
              <ul class="text-sm text-slate-600 leading-relaxed space-y-2">
                <li v-for="(note, i) in getReleaseFullNotes(release)" :key="i" class="flex items-start gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-slate-400 mt-2 shrink-0"></span>
                  <span v-html="note"></span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- ================= 隐私政策与 EULA 模态框 ================= -->
    <Teleport defer to="body">
      <div 
        v-if="showPrivacyModal" 
        class="fixed inset-0 z-[100] bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4 transition-opacity duration-300"
        @click.self="showPrivacyModal = false"
      >
        <div class="bg-white rounded-2xl w-full max-w-3xl flex flex-col shadow-2xl transform transition-transform duration-300 max-h-[85vh] scale-100" @click.stop>
          <header class="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 rounded-t-2xl shrink-0">
            <h3 class="font-bold text-lg text-slate-800 flex items-center gap-2"><ShieldCheck class="w-5 h-5 text-emerald-500" /> {{ $t('privacyModal.title') }}</h3>
            <button @click="showPrivacyModal = false" class="p-2 bg-white border border-slate-200 hover:bg-slate-100 rounded-md text-slate-500 transition-colors"><X class="w-4 h-4" /></button>
          </header>
          
          <div class="overflow-y-auto p-6 md:p-8 space-y-6 text-[13px] text-slate-600 leading-relaxed flex-1">
            <p v-html="$t('privacyModal.intro')"></p>

            <div>
              <h4 class="font-bold text-slate-800 text-sm mb-2">{{ $t('privacyModal.s1Title') }}</h4>
              <ul class="list-disc pl-5 space-y-1.5">
                <li v-html="$t('privacyModal.s1p1')"></li>
                <li v-html="$t('privacyModal.s1p2')"></li>
                <li v-html="$t('privacyModal.s1p3')"></li>
              </ul>
            </div>

            <div>
              <h4 class="font-bold text-slate-800 text-sm mb-2">{{ $t('privacyModal.s2Title') }}</h4>
              <ul class="list-disc pl-5 space-y-1.5">
                <li v-html="$t('privacyModal.s2p1')"></li>
                <li v-html="$t('privacyModal.s2p2')"></li>
                <li v-html="$t('privacyModal.s2p3')"></li>
              </ul>
            </div>

            <div>
              <h4 class="font-bold text-slate-800 text-sm mb-2">{{ $t('privacyModal.s3Title') }}</h4>
              <ul class="list-disc pl-5 space-y-1.5">
                <li v-html="$t('privacyModal.s3p1')"></li>
                <li v-html="$t('privacyModal.s3p2')"></li>
              </ul>
            </div>

            <div>
              <h4 class="font-bold text-slate-800 text-sm mb-2">{{ $t('privacyModal.s4Title') }}</h4>
              <ul class="list-disc pl-5 space-y-1.5">
                <li v-html="$t('privacyModal.s4p1')"></li>
                <li v-html="$t('privacyModal.s4p2')"></li>
                <li v-html="$t('privacyModal.s4p3')"></li>
              </ul>
            </div>

            <div>
              <h4 class="font-bold text-slate-800 text-sm mb-2">{{ $t('privacyModal.s5Title') }}</h4>
              <p class="mb-2">{{ $t('privacyModal.s5Intro') }}</p>
              <ul class="list-disc pl-5 space-y-1.5">
                <li v-html="$t('privacyModal.s5p1')"></li>
                <li v-html="$t('privacyModal.s5p2')"></li>
              </ul>
            </div>

            <div>
              <h4 class="font-bold text-slate-800 text-sm mb-2">{{ $t('privacyModal.s6Title') }}</h4>
              <ul class="list-disc pl-5 space-y-1.5">
                <li v-html="$t('privacyModal.s6p1')"></li>
                <li v-html="$t('privacyModal.s6p2')"></li>
                <li v-html="$t('privacyModal.s6p3')"></li>
              </ul>
            </div>

            <div>
              <h4 class="font-bold text-slate-800 text-sm mb-2">{{ $t('privacyModal.s7Title') }}</h4>
              <p>{{ $t('privacyModal.s7Desc') }}</p>
            </div>

            <div>
              <h4 class="font-bold text-slate-800 text-sm mb-2">{{ $t('privacyModal.s8Title') }}</h4>
              <ul class="list-disc pl-5 space-y-1.5">
                <li v-html="$t('privacyModal.s8p1')"></li>
                <li v-html="$t('privacyModal.s8p2')"></li>
                <li v-html="$t('privacyModal.s8p3')"></li>
              </ul>
            </div>

            <div class="mt-8 p-5 bg-slate-50 border border-slate-200 rounded-xl text-center space-y-1">
              <p class="font-bold text-slate-700">{{ $t('privacyModal.thank') }}</p>
              <p class="text-slate-500">{{ $t('privacyModal.wish') }}</p>
              <p class="text-xs text-slate-400 pt-2">Copyright &copy; NexusOS. All rights reserved.</p>
            </div>
          </div>
          
          <footer class="px-6 py-4 border-t border-slate-100 flex justify-end bg-slate-50/50 rounded-b-2xl shrink-0">
            <button @click="showPrivacyModal = false" class="px-6 py-2 bg-indigo-600 text-white font-medium rounded-lg shadow-sm hover:bg-indigo-700 transition-colors">{{ $t('privacyModal.agreeBtn') }}</button>
          </footer>
        </div>
      </div>
    </Teleport>

    <!-- ================= 常见问题 (FAQ) 模态框 ================= -->
    <Teleport defer to="body">
      <div 
        v-if="showFaqModal" 
        class="fixed inset-0 z-[100] bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4 transition-opacity duration-300"
        @click.self="showFaqModal = false"
      >
        <div class="bg-white rounded-2xl w-full max-w-2xl flex flex-col shadow-2xl transform transition-transform duration-300 max-h-[85vh] scale-100" @click.stop>
          <header class="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 rounded-t-2xl shrink-0">
            <h3 class="font-bold text-lg text-slate-800 flex items-center gap-2"><HelpCircle class="w-5 h-5 text-indigo-500" /> {{ $t('faqModal.title') }}</h3>
            <button @click="showFaqModal = false" class="p-2 bg-white border border-slate-200 hover:bg-slate-100 rounded-md text-slate-500 transition-colors"><X class="w-4 h-4" /></button>
          </header>
          
          <div class="overflow-y-auto p-6 md:p-8 space-y-8 flex-1">
            <div class="space-y-2">
              <h4 class="font-bold text-slate-800 flex items-start gap-2 text-[15px]">
                <span class="text-indigo-500 font-black">Q.</span> {{ $t('faqModal.q1') }}
              </h4>
              <p class="text-[13px] text-slate-600 pl-6 leading-relaxed">
                <span class="text-slate-400 font-bold mr-1">A.</span> {{ $t('faqModal.a1') }}
              </p>
            </div>

            <div class="space-y-2">
              <h4 class="font-bold text-slate-800 flex items-start gap-2 text-[15px]">
                <span class="text-indigo-500 font-black">Q.</span> {{ $t('faqModal.q2') }}
              </h4>
              <p class="text-[13px] text-slate-600 pl-6 leading-relaxed">
                <span class="text-slate-400 font-bold mr-1">A.</span> {{ $t('faqModal.a2') }}
              </p>
            </div>

            <div class="space-y-2">
              <h4 class="font-bold text-slate-800 flex items-start gap-2 text-[15px]">
                <span class="text-indigo-500 font-black">Q.</span> {{ $t('faqModal.q3') }}
              </h4>
              <p class="text-[13px] text-slate-600 pl-6 leading-relaxed">
                <span class="text-slate-400 font-bold mr-1">A.</span> {{ $t('faqModal.a3') }}
              </p>
            </div>

            <div class="space-y-2">
              <h4 class="font-bold text-slate-800 flex items-start gap-2 text-[15px]">
                <span class="text-indigo-500 font-black">Q.</span> {{ $t('faqModal.q4') }}
              </h4>
              <p class="text-[13px] text-slate-600 pl-6 leading-relaxed">
                <span class="text-slate-400 font-bold mr-1">A.</span> {{ $t('faqModal.a4') }}
              </p>
            </div>

            <div class="space-y-2">
              <h4 class="font-bold text-slate-800 flex items-start gap-2 text-[15px]">
                <span class="text-indigo-500 font-black">Q.</span> {{ $t('faqModal.q5') }}
              </h4>
              <p class="text-[13px] text-slate-600 pl-6 leading-relaxed">
                <span class="text-slate-400 font-bold mr-1">A.</span> {{ $t('faqModal.a5') }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- Global Toast -->
    <div class="fixed top-10 left-1/2 -translate-x-1/2 z-[200] flex items-center gap-2 bg-slate-900 text-white px-5 py-3 rounded-full shadow-2xl pointer-events-none transition-all duration-300 transform" :class="toastVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'">
      <Info class="w-4 h-4 text-cyan-400" />
      <span class="text-sm font-medium tracking-wide">{{ toastMsg }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch, onUnmounted } from 'vue'
import { 
  Github, ArrowRight, Download, BookOpen, FileText, Network, Sparkles, 
  Languages, Bot, RefreshCw, ZoomIn, ZoomOut, Paperclip, CheckCircle2,
  AlertCircle, Globe, ChevronDown, Check,
  ShieldCheck, Rocket, Calendar, History, X, Info, HelpCircle, Eye,
  Monitor, Laptop, Terminal, LayoutGrid, FolderKanban, Radar, Activity, PackageCheck
} from 'lucide-vue-next'
import NexusLogo from './components/NexusLogo.vue'
import { useI18n } from 'vue-i18n'
import { releaseData } from './data/releases'
import { knownBugsData, bugStatusConfig } from './data/bugs'

// ==================== 国际化与语言配置 ====================
const { locale, t } = useI18n()

const languages = [
  { code: 'zh-CN', name: '简体中文' },
  { code: 'zh-TW', name: '繁體中文' },
  { code: 'en-US', name: 'English' }
]

const currentLang = computed(() => locale.value)
const langDropdownOpen = ref(false)

const currentLangName = computed(() => {
  return languages.find(l => l.code === locale.value)?.name || '简体中文'
})

const setLanguage = (langCode) => {
  locale.value = langCode
  langDropdownOpen.value = false
  localStorage.setItem('user-lang', langCode)
  if (activeTab.value === 'agent') {
    resetAgentSequence()
  }
}

// ==================== 平台支持配置 ====================
const platforms = [
  { id: 'windows', name: 'Windows', icon: Monitor },
  { id: 'macos', name: 'macOS', icon: Laptop },
  { id: 'linux', name: 'Linux', icon: Terminal }
]
const selectedPlatform = ref('windows')

function getPlatformName(id) {
  return platforms.find(p => p.id === id)?.name || 'Windows'
}

// ==================== 发版历史与国际化适配 ====================
const releaseHistory = ref(releaseData)

const getReleaseTitle = (release) => {
  if (!release) return ''
  return release.i18n?.[locale.value]?.title || release.i18n?.['zh-CN']?.title || t('releases.coreUpdate', { version: release.version })
}

const getReleaseHighlights = (release) => {
  if (!release) return []
  return release.i18n?.[locale.value]?.highlights || release.i18n?.['zh-CN']?.highlights || release.highlights || []
}

const getReleaseFullNotes = (release) => {
  if (!release) return []
  return release.i18n?.[locale.value]?.fullNotes || release.i18n?.['zh-CN']?.fullNotes || release.fullNotes || []
}

// 检查是否到达开放下载时间
const isReleaseAvailable = (release) => {
  if (!release) return false
  if (!release.releaseTime) return release.available
  return new Date() >= new Date(release.releaseTime)
}

function getDownloadUrl(release, platformId) {
  if (!release || !release.downloads) return ''
  return release.downloads[platformId] || ''
}

const isReleaseVisible = (release) => {
  if (!release) return false
  if (!release.visibleTime) return true
  return new Date() >= new Date(release.visibleTime)
}

const visibleReleaseHistory = computed(() => {
  return releaseHistory.value.filter(r => isReleaseVisible(r))
})

const latestRelease = computed(() => {
  return visibleReleaseHistory.value.find(r => r.isLatest) || visibleReleaseHistory.value[0] || null
})

const latestAvailableRelease = computed(() => {
  return visibleReleaseHistory.value.find(r => isReleaseAvailable(r) && r.available) || null
})

const hasUpcomingRelease = computed(() => {
  return latestRelease.value && !isReleaseAvailable(latestRelease.value)
})

const upcomingRelease = computed(() => {
  return hasUpcomingRelease.value ? latestRelease.value : null
})

// ==================== Bug 状态管理与国际化 ====================
const showBugsModal = ref(false)
const currentKnownBugs = ref(knownBugsData)

const filteredBugs = computed(() => {
  return currentKnownBugs.value.filter(bug => 
    bug.platforms.includes('all') || bug.platforms.includes(selectedPlatform.value)
  )
})

function getBugTitle(bug) {
  return bug.i18n?.[locale.value]?.title || bug.i18n?.['zh-CN']?.title || bug.title || ''
}

function getBugWorkaround(bug) {
  return bug.i18n?.[locale.value]?.workaround || bug.i18n?.['zh-CN']?.workaround || bug.workaround || ''
}

function getBugStatusLabel(status) {
  return bugStatusConfig[status]?.i18n?.[locale.value] || bugStatusConfig[status]?.i18n?.['zh-CN'] || status
}

function getBugStatusColor(status) {
  return bugStatusConfig[status]?.color || 'bg-slate-50 text-slate-600 border-slate-200'
}

// ==================== 状态控制 ====================
const showModal = ref(false)
const showPrivacyModal = ref(false)
const showFaqModal = ref(false)
const toastVisible = ref(false)
const toastMsg = ref('')
const mockupVisible = ref(false)
const mockupSection = ref(null)

const activeTab = ref('reader')

// Mockup 打字机和 Agent 状态
const studioTypedContent = ref('')
const agentTypedContent = ref('')
const agentThinkingOpacity = ref(0)
const agentStep = ref(0)
const agentStep1 = ref('')
const agentStep2 = ref('')
const agentStep3 = ref('')
const agentCompileOpacity = ref(0)
const agentPreviewClass = ref('opacity-0 translate-y-20')

let toastTimer = null
let studioTypingTimeout = null
let agentTimeout1, agentTimeout2, agentTypingTimeout = null
let studioCharIndex = 0
let agentCharIndex = 0

// 粒子生成
const particles = Array.from({ length: 50 }, (_, i) => ({
  id: i,
  style: {
    left: `${Math.random() * 100}%`,
    animationDelay: `${Math.random() * 8}s`,
    animationDuration: `${Math.random() * 10 + 8}s`
  }
}))

const studioTextRaw = "Recent advances in contrastive learning have significantly enhanced the performance of prototype networks in few-shot scenarios.\n\nIn this paper, we propose a novel framework that integrates geodesic distance modeling into the prototype learning pipeline... \n\n% Cursor 同步修改成功"
const agentTextRaw = "\\section{Introduction}\n\nExisting metric learning methods based on Euclidean distance often distort the intrinsic manifold of features. \n\nBy leveraging Geodesic distance as extracted from the provided baseline, our method accurately captures the shortest path on the non-linear feature surface, achieving state-of-the-art results on standard benchmarks.\n\n\\begin{figure}[h]\n\\centering\n\\includegraphics{framework}\n\\end{figure}"

// 统计
const visitCount = ref('...')
const downloadCount = ref('...')
const API_URL = 'https://www.nexusos.top/api/stats'

async function recordVisit() {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'visit' })
    })
    const data = await response.json()
    visitCount.value = data.visits.toLocaleString()
    downloadCount.value = data.downloads.toLocaleString()
  } catch (error) {
    visitCount.value = 'N/A'
    downloadCount.value = 'N/A'
  }
}

async function recordDownload() {
  try {
    const currentDownloads = parseInt(downloadCount.value.replace(/,/g, '')) || 0
    downloadCount.value = (currentDownloads + 1).toLocaleString()

    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'download' })
    })
  } catch (error) {
    console.error('下载量记录失败:', error)
  }
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function scrollToMockup() {
  const el = document.getElementById('mockup')
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}

function showToast(msg) {
  toastMsg.value = msg
  toastVisible.value = true
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastVisible.value = false
  }, 6000)
}

function tabBtnClass(tabId) {
  if (tabId === activeTab.value) {
    return "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-bold transition-all bg-indigo-50 shadow-sm border border-indigo-100 text-indigo-700"
  }
  return "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-slate-500 hover:bg-slate-200/50 hover:text-slate-800 border border-transparent"
}

function startStudioTyping() {
  if (studioCharIndex < studioTextRaw.length) {
    const char = studioTextRaw.charAt(studioCharIndex)
    if (char === '\n') studioTypedContent.value += '<br>'
    else if (char === ' ') studioTypedContent.value += '&nbsp;'
    else studioTypedContent.value += char
    studioCharIndex++
    studioTypingTimeout = setTimeout(startStudioTyping, Math.random() * 30 + 10)
  }
}

const agentI18nSteps = {
  'zh-CN': {
    step1Running: '意图分析与文献 RAG 检索',
    step1Done: 'RAG 知识库提取完毕',
    step2Pending: '多智能体深度推理',
    step2Running: '多智能体深度推理中...',
    step2Done: '多重论证逻辑通过',
    step3Pending: '实时生成 LaTeX 源码并下发编译',
    step3Running: '源码重写中...',
    step3Done: '编译下发成功'
  },
  'zh-TW': {
    step1Running: '意圖分析與文獻 RAG 檢索',
    step1Done: 'RAG 知識庫提取完畢',
    step2Pending: '多智能體深度推理',
    step2Running: '多智能體深度推理中...',
    step2Done: '多重論證邏輯通過',
    step3Pending: '實時生成 LaTeX 源碼並下發編譯',
    step3Running: '源碼重寫中...',
    step3Done: '編譯下發成功'
  },
  'en-US': {
    step1Running: 'Intent Analysis & Literature RAG Retrieval',
    step1Done: 'RAG Knowledge Extracted',
    step2Pending: 'Multi-Agent Deep Reasoning',
    step2Running: 'Multi-Agent Reasoning in progress...',
    step2Done: 'Logical Arguments Verified',
    step3Pending: 'Generate LaTeX source & trigger compilation',
    step3Running: 'Generating LaTeX code...',
    step3Done: 'Compilation Dispatched'
  }
}

function getAgentText(key) {
  const dict = agentI18nSteps[locale.value] || agentI18nSteps['zh-CN']
  return dict[key] || ''
}

function resetAgentSequence() {
  clearTimeout(agentTimeout1)
  clearTimeout(agentTimeout2)
  clearTimeout(agentTypingTimeout)
  runAgentSequence()
}

function runAgentSequence() {
  clearTimeout(agentTimeout1); clearTimeout(agentTimeout2); clearTimeout(agentTypingTimeout)
  
  agentThinkingOpacity.value = 1
  agentStep.value = 1
  agentStep1.value = `<i class="lucide-loader-2 w-4 h-4 animate-spin inline-block text-indigo-500"></i> <span class="text-indigo-600 align-middle">${getAgentText('step1Running')}</span>`
  agentStep2.value = `<div class="w-4 h-4 rounded-full border-2 border-slate-300 bg-white inline-block align-middle"></div> <span class="align-middle">${getAgentText('step2Pending')}</span>`
  agentStep3.value = `<div class="w-4 h-4 rounded-full border-2 border-slate-300 bg-white inline-block align-middle"></div> <span class="align-middle">${getAgentText('step3Pending')}</span>`
  
  agentTypedContent.value = ''
  agentPreviewClass.value = 'opacity-0 translate-y-20'
  agentCompileOpacity.value = 0
  agentCharIndex = 0

  agentTimeout1 = setTimeout(() => {
    agentStep1.value = `<i class="lucide-check-circle-2 w-4 h-4 inline-block text-emerald-500"></i> <span class="text-emerald-600 font-bold align-middle">${getAgentText('step1Done')}</span>`
    agentStep.value = 2
    agentStep2.value = `<i class="lucide-loader-2 w-4 h-4 animate-spin inline-block text-indigo-500"></i> <span class="text-indigo-600 align-middle">${getAgentText('step2Running')}</span>`
    
    agentTimeout2 = setTimeout(() => {
      agentStep2.value = `<i class="lucide-check-circle-2 w-4 h-4 inline-block text-emerald-500"></i> <span class="text-emerald-600 font-bold align-middle">${getAgentText('step2Done')}</span>`
      agentStep.value = 3
      agentStep3.value = `<i class="lucide-loader-2 w-4 h-4 animate-spin inline-block text-indigo-500"></i> <span class="text-indigo-600 align-middle">${getAgentText('step3Running')}</span>`
      
      startAgentTyping()
    }, 2000)
  }, 3000)
}

function startAgentTyping() {
  if (agentCharIndex < agentTextRaw.length) {
    const char = agentTextRaw.charAt(agentCharIndex)
    if (char === '\n') agentTypedContent.value += '<br>'
    else if (char === ' ') agentTypedContent.value += '&nbsp;'
    else agentTypedContent.value += char
    agentCharIndex++
    agentTypingTimeout = setTimeout(startAgentTyping, Math.random() * 15 + 5)
  } else {
    agentStep3.value = `<i class="lucide-check-circle-2 w-4 h-4 inline-block text-emerald-500"></i> <span class="text-emerald-600 font-bold align-middle">${getAgentText('step3Done')}</span>`
    agentCompileOpacity.value = 1
    agentPreviewClass.value = 'opacity-100 translate-y-0'
  }
}

watch(activeTab, (newTab) => {
  if (newTab === 'studio') {
    clearTimeout(studioTypingTimeout)
    studioCharIndex = 0
    studioTypedContent.value = ''
    startStudioTyping()
  }
  if (newTab === 'agent') {
    runAgentSequence()
  }
})

let observer = null
onMounted(() => {
  const savedLang = localStorage.getItem('user-lang')
  if (savedLang && ['zh-CN', 'zh-TW', 'en-US'].includes(savedLang)) {
    locale.value = savedLang
  }

  recordVisit()
  observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        mockupVisible.value = true
        observer.unobserve(entry.target)
      }
    })
  }, { threshold: 0.15 })
  
  if (mockupSection.value) {
    observer.observe(mockupSection.value)
  }
})

onUnmounted(() => {
  if (observer && mockupSection.value) {
    observer.unobserve(mockupSection.value)
  }
})
</script>

<style scoped>
.font-serif-zh {
  font-family: "Noto Serif SC", "Source Han Serif SC", "Source Han Serif CN", "Songti SC", "SimSun", "STSong", serif;
  font-feature-settings: "palt";
  letter-spacing: 0.04em;
}

@keyframes fadeIn {
  from { 
    opacity: 0; 
    transform: scale(0.98);
  }
  to { 
    opacity: 1; 
    transform: scale(1);
  }
}

.animate-fade-in {
  animation: fadeIn 1.5s ease-out forwards;
  font-smooth: always;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.particle-bg {
  position: absolute;
  bottom: -10px;
  width: 4px;
  height: 4px;
  background: linear-gradient(135deg, #06b6d4, #6366f1);
  border-radius: 50%;
  opacity: 0;
  animation: float-up linear infinite;
  box-shadow: 0 0 8px rgba(6, 182, 212, 0.6);
}

@keyframes float-up {
  0% {
    transform: translateY(0) scale(0.5);
    opacity: 0;
  }
  10% {
    opacity: 0.8;
  }
  90% {
    opacity: 0.3;
  }
  100% {
    transform: translateY(-100vh) scale(1);
    opacity: 0;
  }
}
</style>