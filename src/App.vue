<template>
  <div class="min-h-screen bg-[#fbfcfd] text-slate-900 selection:bg-indigo-100 selection:text-indigo-900 relative overflow-x-clip">
    <!-- 全局柔和苹果风环境光影 -->
    <div class="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      <div class="absolute -top-[12%] -left-[8%] w-[52%] h-[52%] rounded-full bg-gradient-to-br from-cyan-200/35 via-sky-100/25 to-transparent blur-[110px] animate-slow-pan"></div>
      <div class="absolute top-[28%] -right-[10%] w-[58%] h-[58%] rounded-full bg-gradient-to-bl from-indigo-200/30 via-blue-100/20 to-transparent blur-[130px] animate-slow-pan-reverse"></div>
      <div class="absolute bottom-[-10%] left-[25%] w-[45%] h-[40%] rounded-full bg-gradient-to-tr from-slate-200/40 via-cyan-100/20 to-transparent blur-[120px]"></div>
    </div>

    <!-- 顶部毛玻璃导航栏 -->
    <header class="fixed top-0 left-0 right-0 z-50 border-b border-slate-200/60 bg-white/70 backdrop-blur-2xl transition-all">
      <div class="max-w-7xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-4">
        <!-- 品牌 Logo -->
        <div class="flex items-center gap-2.5 cursor-pointer group shrink-0" @click="scrollToTop">
          <NexusLogo customClass="w-8 h-8" />
          <div class="flex items-center gap-2">
            <span class="font-extrabold text-lg tracking-tight text-slate-900">NexusOS</span>
            <span class="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200/80">
              v1.1.0
            </span>
          </div>
        </div>

        <!-- 中部导航锚点 -->
        <nav class="hidden lg:flex items-center gap-1 bg-slate-100/70 p-1 rounded-full border border-slate-200/60">
          <a href="#workspace" class="px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-white transition-all">
            {{ L.nav.workspace }}
          </a>
          <a href="#features" class="px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-white transition-all">
            {{ L.nav.features }}
          </a>
          <a href="#architecture" class="px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-white transition-all">
            {{ L.nav.architecture }}
          </a>
          <a href="#releases" class="px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-white transition-all">
            {{ L.nav.releases }}
          </a>
        </nav>

        <!-- 右侧操作区 -->
        <div class="flex items-center gap-2.5 sm:gap-3">
          <!-- Ctrl+K 快捷命令入口 -->
          <button
            @click="openCommandPalette"
            class="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium text-slate-500 bg-white/80 hover:bg-white hover:text-slate-800 border border-slate-200/80 shadow-xs transition-all cursor-pointer"
          >
            <Search class="w-3.5 h-3.5 text-slate-400" />
            <span>{{ L.nav.quickSearch }}</span>
            <kbd class="px-1.5 py-0.5 text-[10px] font-mono font-semibold bg-slate-100 text-slate-500 rounded border border-slate-200">⌘K</kbd>
          </button>

          <!-- 语言切换 -->
          <div class="relative">
            <button
              @click="langDropdownOpen = !langDropdownOpen"
              @blur="closeLangDropdown"
              class="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 transition-all border border-slate-200/70 bg-white/70 cursor-pointer"
            >
              <Globe class="w-3.5 h-3.5 text-slate-500" />
              <span class="hidden sm:inline">{{ currentLangName }}</span>
              <ChevronDown class="w-3 h-3 text-slate-400 transition-transform duration-200" :class="{ 'rotate-180': langDropdownOpen }" />
            </button>

            <transition
              enter-active-class="transition duration-150 ease-out"
              enter-from-class="transform scale-95 opacity-0 -translate-y-1"
              enter-to-class="transform scale-100 opacity-100 translate-y-0"
              leave-active-class="transition duration-100 ease-in"
              leave-from-class="transform scale-100 opacity-100 translate-y-0"
              leave-to-class="transform scale-95 opacity-0 -translate-y-1"
            >
              <div
                v-if="langDropdownOpen"
                class="absolute right-0 mt-2 w-36 bg-white/95 backdrop-blur-2xl border border-slate-200/80 rounded-2xl shadow-xl py-1.5 z-50 overflow-hidden ring-1 ring-black/5"
              >
                <button
                  v-for="lang in languages"
                  :key="lang.code"
                  @mousedown.prevent="setLanguage(lang.code)"
                  class="w-full px-3.5 py-2 text-left text-xs font-medium flex items-center justify-between transition-colors hover:bg-slate-50 cursor-pointer"
                  :class="currentLang === lang.code ? 'text-indigo-600 font-semibold bg-indigo-50/50' : 'text-slate-600'"
                >
                  <span>{{ lang.name }}</span>
                  <Check class="w-3.5 h-3.5 text-indigo-600" v-if="currentLang === lang.code" />
                </button>
              </div>
            </transition>
          </div>

          <a
            href="#releases"
            class="flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-[0_4px_14px_rgba(15,23,42,0.16)] hover:bg-slate-800 transition-all hover:-translate-y-0.5"
          >
            <Download class="w-3.5 h-3.5 text-cyan-300" />
            <span>{{ L.nav.getLatest }}</span>
          </a>
        </div>
      </div>
    </header>

    <!-- 主内容流 -->
    <main class="relative z-10 w-full flex flex-col items-center">

      <!-- ==================== 1. Hero 首屏 ==================== -->
      <section class="w-full min-h-[760px] flex flex-col justify-center items-center pt-28 pb-16 px-6 relative">
        <!-- 粒子微光 -->
        <div class="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div v-for="p in particles" :key="p.id" class="particle-bg" :style="p.style"></div>
        </div>

        <div class="relative z-10 flex flex-col items-center max-w-5xl w-full text-center">
          <!-- 版本动态胶囊 -->
          <a
            href="#releases"
            class="mb-7 inline-flex items-center gap-2.5 rounded-full border px-4 py-1.5 text-xs font-semibold shadow-xs backdrop-blur-xl transition-all duration-300 hover:scale-[1.02] group"
            :class="hasUpcomingRelease
              ? 'border-indigo-200/80 bg-white/80 text-indigo-700 hover:bg-indigo-50/90'
              : 'border-emerald-200/80 bg-emerald-50/85 text-emerald-800 hover:bg-emerald-100/80'"
          >
            <span class="relative flex h-2 w-2 shrink-0">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" :class="hasUpcomingRelease ? 'bg-indigo-400' : 'bg-emerald-400'"></span>
              <span class="relative inline-flex rounded-full h-2 w-2" :class="hasUpcomingRelease ? 'bg-indigo-500' : 'bg-emerald-500'"></span>
            </span>
            <span>{{ hasUpcomingRelease ? L.hero.upcomingBadge : L.hero.releasedBadge }}</span>
            <ArrowRight class="w-3.5 h-3.5 transition-transform group-hover:translate-x-1 opacity-70" />
          </a>

          <!-- 主标题 -->
          <h1
            class="tracking-tight mb-6 leading-[1.12] text-slate-900 select-none transition-all duration-300"
            :class="[
              currentLang === 'en-US'
                ? 'text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight'
                : 'text-4xl sm:text-5xl md:text-6xl lg:text-[4.1rem] font-black font-serif-zh'
            ]"
          >
            {{ L.hero.title }}
          </h1>

          <!-- 副标题 -->
          <p class="text-base sm:text-lg text-slate-500 max-w-3xl mb-10 leading-relaxed font-normal">
            {{ L.hero.subtitle }}
          </p>

          <!-- 平台选择器 -->
          <div class="mb-8 p-1.5 bg-slate-200/50 border border-slate-300/60 backdrop-blur-xl rounded-2xl inline-flex items-center gap-1 shadow-inner">
            <button
              v-for="plat in platforms"
              :key="plat.id"
              @click="selectedPlatform = plat.id"
              :class="[
                'px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 flex items-center gap-2 cursor-pointer',
                selectedPlatform === plat.id
                  ? 'bg-white text-slate-900 shadow-sm border border-slate-200/60'
                  : 'text-slate-500 hover:text-slate-800 hover:bg-white/50'
              ]"
            >
              <component :is="plat.icon" class="w-3.5 h-3.5 opacity-80" />
              <span>{{ plat.name }}</span>
            </button>
          </div>

          <!-- 主行动按钮组 -->
          <div class="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-14">
            <div class="relative group w-full sm:w-auto">
              <div class="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-indigo-500 to-blue-600 rounded-full blur-md opacity-20 group-hover:opacity-50 transition duration-500"></div>
              <template v-if="latestAvailableRelease && getDownloadUrl(latestAvailableRelease, selectedPlatform)">
                <a
                  :href="getDownloadUrl(latestAvailableRelease, selectedPlatform)"
                  @click="recordDownload"
                  target="_blank"
                  class="relative w-full sm:w-auto flex items-center justify-center gap-2.5 rounded-full bg-slate-900 px-8 py-4 text-sm font-semibold text-white shadow-[0_8px_25px_rgba(15,23,42,0.22)] hover:bg-slate-800 hover:-translate-y-0.5 transition-all"
                >
                  <Download class="w-4 h-4 text-cyan-300" />
                  <span>{{ L.hero.downloadNow }} {{ getPlatformName(selectedPlatform) }}</span>
                  <span class="text-[11px] opacity-70 font-mono">({{ latestAvailableRelease.version }})</span>
                </a>
              </template>
              <template v-else>
                <button
                  @click="showToast(L.hero.reserveToast.replace('{platform}', getPlatformName(selectedPlatform)))"
                  class="relative w-full sm:w-auto flex items-center justify-center gap-2.5 rounded-full bg-slate-900 px-8 py-4 text-sm font-semibold text-white shadow-[0_8px_25px_rgba(15,23,42,0.22)] hover:bg-slate-800 transition-all cursor-pointer"
                >
                  <Download class="w-4 h-4 text-cyan-300" />
                  <span>{{ L.hero.reserveNow }} {{ getPlatformName(selectedPlatform) }}</span>
                </button>
              </template>
            </div>

            <a
              href="#workspace"
              class="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full border border-slate-200/90 bg-white/85 backdrop-blur-xl px-7 py-4 text-sm font-semibold text-slate-700 shadow-xs hover:bg-white hover:border-slate-300 hover:-translate-y-0.5 transition-all"
            >
              <Sparkles class="w-4 h-4 text-indigo-500" />
              <span>{{ L.hero.tryDemo }}</span>
            </a>
          </div>

          <!-- 核心能力指标条 -->
          <div class="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 w-full max-w-4xl">
            <div
              v-for="(metric, idx) in L.hero.metrics"
              :key="idx"
              class="rounded-2xl border border-slate-200/70 bg-white/60 backdrop-blur-xl px-4 py-3.5 text-left hover:bg-white/90 transition-all shadow-2xs"
            >
              <div class="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight font-mono">{{ metric.value }}</div>
              <div class="text-xs text-slate-500 mt-0.5 font-medium">{{ metric.label }}</div>
            </div>
          </div>
        </div>
      </section>

      <!-- ==================== 2. 交互式桌面工作台演示 ==================== -->
      <section id="workspace" ref="mockupSection" class="w-full max-w-6xl px-5 sm:px-6 pt-8 pb-24 scroll-mt-20 transition-all duration-700" :class="mockupVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'">
        <div class="text-center mb-10">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-indigo-50 text-indigo-600 border border-indigo-100 mb-3">
            <Monitor class="w-3.5 h-3.5" /> {{ L.workspace.badge }}
          </span>
          <h2 class="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-3 font-serif-zh">
            {{ L.workspace.title }}
          </h2>
          <p class="text-slate-500 max-w-2xl mx-auto text-sm sm:text-base">
            {{ L.workspace.subtitle }}
          </p>
        </div>

        <!-- 模拟桌面端主窗口 -->
        <div class="relative group">
          <div class="absolute -inset-1.5 bg-gradient-to-r from-cyan-200/50 via-indigo-200/40 to-blue-200/50 rounded-[2rem] blur-2xl opacity-60 group-hover:opacity-80 transition duration-700"></div>

          <div class="relative rounded-[1.5rem] border border-slate-200/80 bg-[#f8fafc] shadow-[0_24px_70px_-15px_rgba(15,23,42,0.14)] overflow-hidden ring-1 ring-white/80">
            <!-- 窗口顶部栏 -->
            <div class="h-11 bg-white/95 border-b border-slate-200/80 flex items-center justify-between px-4 gap-3">
              <div class="flex items-center gap-2 w-32">
                <span class="w-3 h-3 rounded-full bg-rose-400/90"></span>
                <span class="w-3 h-3 rounded-full bg-amber-400/90"></span>
                <span class="w-3 h-3 rounded-full bg-emerald-400/90"></span>
              </div>

              <!-- 课题切换模拟胶囊 -->
              <div class="flex items-center gap-2 bg-slate-100/90 border border-slate-200/70 rounded-lg px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                <FolderKanban class="w-3.5 h-3.5 text-indigo-500" />
                <select v-model="activeProject" class="bg-transparent outline-none cursor-pointer text-slate-700 font-semibold">
                  <option value="cvpr">CVPR 2027 · Few-Shot Manifold</option>
                  <option value="neurips">NeurIPS · Local RAG Agent</option>
                  <option value="thesis">PhD Thesis · Chapter 3</option>
                </select>
              </div>

              <div class="hidden sm:flex items-center justify-end gap-2 w-32">
                <button @click="openCommandPalette" class="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-500 border border-slate-200 hover:bg-slate-200/70 transition-colors cursor-pointer">
                  Ctrl+K
                </button>
              </div>
            </div>

            <!-- 窗口主体 -->
            <div class="flex flex-col md:flex-row h-[640px] md:h-[560px] bg-white">
              <!-- 左侧模块切换栏 -->
              <aside class="w-full md:w-56 shrink-0 bg-slate-50/90 border-b md:border-b-0 md:border-r border-slate-200/80 p-3 flex flex-row md:flex-col gap-1.5 overflow-x-auto">
                <div class="hidden md:block text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2.5 pt-1 pb-2">
                  {{ L.workspace.sidebarTitle }}
                </div>

                <button
                  v-for="tab in workspaceTabs"
                  :key="tab.id"
                  @click="activeTab = tab.id"
                  :class="[
                    'flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all shrink-0 whitespace-nowrap cursor-pointer text-left',
                    activeTab === tab.id
                      ? 'bg-white text-indigo-700 shadow-xs border border-indigo-100/90 ring-1 ring-indigo-500/10'
                      : 'text-slate-600 hover:bg-slate-200/50 hover:text-slate-900 border border-transparent'
                  ]"
                >
                  <component :is="tab.icon" class="w-4 h-4 shrink-0" :class="activeTab === tab.id ? 'text-indigo-600' : 'text-slate-400'" />
                  <span>{{ L.workspace.tabs[tab.id] }}</span>
                </button>

                <!-- 底部本机状态小卡 -->
                <div class="hidden md:flex mt-auto flex-col gap-2 p-3 rounded-xl bg-white border border-slate-200/70 text-[11px]">
                  <div class="flex items-center justify-between text-slate-500">
                    <span class="flex items-center gap-1.5 font-semibold text-slate-700">
                      <span class="w-2 h-2 rounded-full bg-emerald-500"></span> Local-First
                    </span>
                    <span class="font-mono text-[10px] text-slate-400">SQLite</span>
                  </div>
                  <div class="text-[10px] text-slate-400 leading-relaxed">
                    ~/.nexusos/{{ activeProject }}
                  </div>
                </div>
              </aside>

              <!-- 右侧交互舞台 -->
              <div class="flex-1 relative overflow-hidden bg-white">

                <!-- TAB 1: 单屏科研指挥台 -->
                <div v-show="activeTab === 'dashboard'" class="h-full p-5 sm:p-6 overflow-y-auto bg-slate-50/40">
                  <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 h-full">
                    <!-- P0 任务列表 -->
                    <div class="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-5 flex flex-col shadow-2xs">
                      <div class="flex items-center justify-between mb-4">
                        <h3 class="text-sm font-bold text-slate-800 flex items-center gap-2">
                          <CheckCircle2 class="w-4 h-4 text-indigo-500" /> {{ L.workspace.dashboard.p0Title }}
                        </h3>
                        <span class="text-[11px] font-mono text-slate-400">{{ completedTaskCount }}/{{ demoTasks.length }}</span>
                      </div>
                      <div class="space-y-2.5 flex-1">
                        <label
                          v-for="task in demoTasks"
                          :key="task.id"
                          class="flex items-start gap-3 p-3 rounded-xl border transition-all cursor-pointer"
                          :class="task.done ? 'bg-slate-50/80 border-slate-100 text-slate-400 line-through' : 'bg-white border-slate-200/70 hover:border-indigo-200 text-slate-700'"
                        >
                          <input type="checkbox" v-model="task.done" class="mt-0.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer" />
                          <div class="flex-1 min-w-0">
                            <div class="text-xs font-semibold">{{ task.title }}</div>
                            <div class="text-[10px] text-slate-400 mt-0.5 flex items-center gap-2">
                              <span class="px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-600 font-semibold">{{ task.tag }}</span>
                              <span>{{ task.eta }}</span>
                            </div>
                          </div>
                        </label>
                      </div>
                      <!-- 灵感速记 -->
                      <div class="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2">
                        <input
                          v-model="quickNoteInput"
                          @keyup.enter="addQuickTask"
                          type="text"
                          :placeholder="L.workspace.dashboard.quickNotePlaceholder"
                          class="flex-1 text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 outline-none focus:border-indigo-400 focus:bg-white transition-all"
                        />
                        <button @click="addQuickTask" class="px-3 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors cursor-pointer">
                          {{ L.workspace.dashboard.addBtn }}
                        </button>
                      </div>
                    </div>

                    <!-- 右侧：专注计时器 + 顶会倒计时 -->
                    <div class="flex flex-col gap-4">
                      <!-- 真实可交互专注计时器 -->
                      <div class="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs flex flex-col items-center text-center">
                        <span class="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">{{ L.workspace.dashboard.focusTimer }}</span>
                        <div class="text-3xl font-black font-mono text-slate-900 tracking-tight mb-4">{{ formattedTimer }}</div>
                        <div class="flex items-center gap-2 w-full">
                          <button
                            @click="toggleTimer"
                            class="flex-1 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer"
                            :class="timerRunning ? 'bg-amber-50 text-amber-700 border border-amber-200' : 'bg-indigo-600 text-white hover:bg-indigo-700'"
                          >
                            {{ timerRunning ? L.workspace.dashboard.pause : L.workspace.dashboard.start }}
                          </button>
                          <button @click="resetTimer" class="px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors cursor-pointer">
                            {{ L.workspace.dashboard.reset }}
                          </button>
                        </div>
                      </div>

                      <!-- CCF 顶会截稿倒计时 -->
                      <div class="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs flex-1">
                        <h4 class="text-xs font-bold text-slate-800 mb-3 flex items-center gap-1.5">
                          <Calendar class="w-3.5 h-3.5 text-cyan-600" /> {{ L.workspace.dashboard.ccfTitle }}
                        </h4>
                        <div class="space-y-2.5">
                          <div class="flex items-center justify-between text-xs p-2 rounded-lg bg-rose-50/60 border border-rose-100">
                            <div>
                              <div class="font-bold text-slate-800">ICML 2027</div>
                              <div class="text-[10px] text-slate-500">CCF-A · Machine Learning</div>
                            </div>
                            <span class="font-mono font-bold text-rose-600">42d</span>
                          </div>
                          <div class="flex items-center justify-between text-xs p-2 rounded-lg bg-indigo-50/50 border border-indigo-100">
                            <div>
                              <div class="font-bold text-slate-800">ACL 2027</div>
                              <div class="text-[10px] text-slate-500">CCF-A · NLP</div>
                            </div>
                            <span class="font-mono font-bold text-indigo-600">68d</span>
                          </div>
                          <div class="flex items-center justify-between text-xs p-2 rounded-lg bg-slate-50 border border-slate-100">
                            <div>
                              <div class="font-bold text-slate-800">NeurIPS 2027</div>
                              <div class="text-[10px] text-slate-500">CCF-A · AI</div>
                            </div>
                            <span class="font-mono font-bold text-slate-600">154d</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- TAB 2: 学术智研台 (文献横向对比矩阵) -->
                <div v-show="activeTab === 'research'" class="h-full p-5 sm:p-6 overflow-y-auto bg-white flex flex-col">
                  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                    <div>
                      <h3 class="text-sm font-bold text-slate-900 flex items-center gap-2">
                        <Radar class="w-4 h-4 text-cyan-600" /> {{ L.workspace.research.matrixTitle }}
                      </h3>
                      <p class="text-[11px] text-slate-500 mt-0.5">{{ L.workspace.research.matrixDesc }}</p>
                    </div>
                    <span class="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-cyan-50 text-cyan-700 border border-cyan-100 self-start">
                      arXiv + OpenAlex Live
                    </span>
                  </div>

                  <!-- 可交互的预设学术维度开关 -->
                  <div class="flex flex-wrap gap-1.5 mb-4">
                    <button
                      v-for="dim in matrixDimensions"
                      :key="dim.id"
                      @click="toggleMatrixDim(dim.id)"
                      class="px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-all cursor-pointer"
                      :class="activeMatrixDims.includes(dim.id)
                        ? 'bg-indigo-50 border-indigo-200 text-indigo-700'
                        : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-600'"
                    >
                      {{ activeMatrixDims.includes(dim.id) ? '✓ ' : '+ ' }}{{ dim.label }}
                    </button>
                  </div>

                  <!-- 横向对比表格 -->
                  <div class="border border-slate-200/80 rounded-xl overflow-x-auto flex-1">
                    <table class="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr class="bg-slate-50 border-b border-slate-200/80 text-slate-500">
                          <th class="py-2.5 px-3 font-bold whitespace-nowrap">Paper / Venue</th>
                          <th v-for="dimId in activeMatrixDims" :key="dimId" class="py-2.5 px-3 font-bold whitespace-nowrap">
                            {{ getDimLabel(dimId) }}
                          </th>
                        </tr>
                      </thead>
                      <tbody class="divide-y divide-slate-100">
                        <tr v-for="paper in demoMatrixPapers" :key="paper.id" class="hover:bg-slate-50/70 transition-colors">
                          <td class="py-3 px-3 font-semibold text-slate-800 max-w-[180px]">
                            <div class="truncate">{{ paper.title }}</div>
                            <span class="text-[10px] font-mono text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded mt-1 inline-block">{{ paper.venue }}</span>
                          </td>
                          <td v-for="dimId in activeMatrixDims" :key="dimId" class="py-3 px-3 text-slate-600 leading-relaxed min-w-[130px]">
                            {{ paper.fields[dimId] }}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <!-- TAB 3: 本机实验台 -->
                <div v-show="activeTab === 'lab'" class="h-full p-5 sm:p-6 overflow-y-auto bg-slate-50/40 flex flex-col gap-4">
                  <!-- 硬件监控条 -->
                  <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div class="bg-white rounded-xl border border-slate-200/80 p-3.5">
                      <div class="flex justify-between text-xs mb-1.5">
                        <span class="font-bold text-slate-700">NVIDIA RTX 4090</span>
                        <span class="font-mono text-emerald-600 font-bold">78%</span>
                      </div>
                      <div class="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div class="h-full bg-emerald-500 rounded-full w-[78%]"></div>
                      </div>
                      <div class="text-[10px] text-slate-400 mt-1.5 font-mono">VRAM 18.6 / 24.0 GB · 64°C</div>
                    </div>

                    <div class="bg-white rounded-xl border border-slate-200/80 p-3.5">
                      <div class="flex justify-between text-xs mb-1.5">
                        <span class="font-bold text-slate-700">CPU / RAM</span>
                        <span class="font-mono text-indigo-600 font-bold">42%</span>
                      </div>
                      <div class="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div class="h-full bg-indigo-500 rounded-full w-[42%]"></div>
                      </div>
                      <div class="text-[10px] text-slate-400 mt-1.5 font-mono">32.4 / 64.0 GB · Conda: torch24</div>
                    </div>

                    <div class="bg-white rounded-xl border border-slate-200/80 p-3.5">
                      <div class="flex justify-between text-xs mb-1.5">
                        <span class="font-bold text-slate-700">Git Branch</span>
                        <span class="font-mono text-cyan-600 font-bold">clean</span>
                      </div>
                      <div class="text-xs font-mono text-slate-600 truncate">exp/geodesic-v2</div>
                      <div class="text-[10px] text-slate-400 mt-1.5">Auto-logged to SQLite</div>
                    </div>
                  </div>

                  <!-- 训练曲线 + 终端日志 -->
                  <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1 min-h-0">
                    <div class="bg-white rounded-2xl border border-slate-200/80 p-4 flex flex-col">
                      <div class="flex items-center justify-between mb-3">
                        <span class="text-xs font-bold text-slate-800">Auto-Parsed Training Curve</span>
                        <div class="flex items-center gap-3 text-[10px] font-mono">
                          <span class="text-indigo-600 font-bold">● Loss: 0.142</span>
                          <span class="text-emerald-600 font-bold">● Acc: 94.8%</span>
                        </div>
                      </div>
                      <div class="flex-1 bg-slate-50/70 rounded-xl border border-slate-100 p-3 flex items-center justify-center">
                        <svg viewBox="0 0 320 140" class="w-full h-full">
                          <g stroke="#e2e8f0" stroke-width="1" stroke-dasharray="3 3">
                            <line x1="20" y1="25" x2="300" y2="25" />
                            <line x1="20" y1="60" x2="300" y2="60" />
                            <line x1="20" y1="95" x2="300" y2="95" />
                            <line x1="20" y1="125" x2="300" y2="125" />
                          </g>
                          <!-- Loss 曲线 -->
                          <path d="M 20 25 Q 70 40, 120 75 T 220 105 T 300 116" fill="none" stroke="#6366f1" stroke-width="2.5" stroke-linecap="round" />
                          <!-- Acc 曲线 -->
                          <path d="M 20 115 Q 75 80, 130 55 T 230 34 T 300 24" fill="none" stroke="#10b981" stroke-width="2.5" stroke-linecap="round" />
                        </svg>
                      </div>
                    </div>

                    <div class="bg-[#0f172a] rounded-2xl p-4 text-slate-300 font-mono text-[11px] leading-relaxed flex flex-col overflow-hidden">
                      <div class="flex items-center justify-between text-[10px] text-slate-400 border-b border-slate-800 pb-2 mb-2">
                        <span>python train_agpn.py --epochs 100</span>
                        <span class="text-emerald-400">● Running</span>
                      </div>
                      <div class="space-y-1 overflow-y-auto">
                        <div class="text-slate-500">[14:02:11] Loading dataset: Mini-ImageNet (5-way 5-shot)</div>
                        <div class="text-cyan-300">[14:02:14] Epoch 020/100 | loss=0.412 | val_acc=82.4%</div>
                        <div class="text-cyan-300">[14:03:02] Epoch 050/100 | loss=0.238 | val_acc=89.7%</div>
                        <div class="text-emerald-400">[14:04:19] Epoch 080/100 | loss=0.165 | val_acc=93.2%</div>
                        <div class="text-emerald-300 font-bold">[14:05:08] Epoch 100/100 | loss=0.142 | val_acc=94.8% (Best)</div>
                        <div class="text-indigo-300">[14:05:09] Metrics auto-synced to Project Hub ✓</div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- TAB 4: AI PDF 阅读器 -->
                <div v-show="activeTab === 'reader'" class="h-full flex flex-col md:flex-row">
                  <div class="flex-1 p-6 border-b md:border-b-0 md:border-r border-slate-100 overflow-y-auto">
                    <div class="text-[10px] font-mono text-indigo-600 uppercase tracking-wider mb-2">IEEE TPAMI · Auto-Extracted Metadata</div>
                    <h3 class="text-xl font-bold text-slate-900 mb-4 font-serif">Adaptive Prototype Network with Geodesic Distance for Few-Shot Diagnosis</h3>
                    <div class="space-y-3.5 text-[13px] text-slate-600 leading-relaxed">
                      <p>In few-shot fault diagnosis, prototype networks have demonstrated remarkable performance. However, traditional Euclidean distance metrics often fail to capture the true underlying manifold structure of the feature space.</p>
                      <p class="bg-indigo-50/90 text-indigo-950 px-2 py-1 rounded-lg border border-indigo-100 relative group cursor-text">
                        To address this limitation, we propose an adaptive generic prototype network (AGPN) that integrates geodesic distance along the learned Riemannian manifold.
                      </p>
                      <p>This approach allows the model to learn a more robust representation by considering the intrinsic geometry of the data distribution, improving cross-domain generalization significantly.</p>
                    </div>
                  </div>

                  <div class="w-full md:w-72 shrink-0 bg-slate-50/80 p-4 flex flex-col gap-3 overflow-y-auto">
                    <div class="text-xs font-bold text-indigo-600 flex items-center gap-1.5 border-b border-slate-200 pb-2">
                      <Bot class="w-4 h-4" /> AI Reading Assistant
                    </div>
                    <div class="bg-white border border-slate-200/80 rounded-xl p-3 shadow-2xs">
                      <div class="text-[10px] font-bold text-slate-400 uppercase mb-1">{{ L.workspace.reader.transTitle }}</div>
                      <p class="text-xs text-slate-700 leading-relaxed">{{ L.workspace.reader.transBody }}</p>
                    </div>
                    <div class="bg-white border border-slate-200/80 rounded-xl p-3 shadow-2xs">
                      <div class="text-[10px] font-bold text-slate-400 uppercase mb-1">{{ L.workspace.reader.insightTitle }}</div>
                      <p class="text-[11px] text-slate-600 leading-relaxed">{{ L.workspace.reader.insightBody }}</p>
                    </div>
                  </div>
                </div>

                <!-- TAB 5: 论文工坊 (Word <-> LaTeX) -->
                <div v-show="activeTab === 'studio'" class="h-full flex flex-col md:flex-row">
                  <div class="w-full md:w-1/2 h-1/2 md:h-full bg-[#0b1120] p-5 text-slate-300 font-mono text-xs leading-relaxed flex flex-col overflow-y-auto">
                    <div class="flex items-center justify-between text-[10px] text-slate-400 mb-3 pb-2 border-b border-slate-800">
                      <span>main.tex · SyncTeX Ready</span>
                      <span class="text-emerald-400">Word ↔ LaTeX</span>
                    </div>
                    <div class="space-y-1.5">
                      <div><span class="text-pink-400">\section</span>{<span class="text-emerald-300">Methodology</span>}</div>
                      <div class="text-slate-300">Given a support set $S$, the geodesic distance on manifold $\mathcal{M}$ is computed as:</div>
                      <div class="text-cyan-300 pl-2">d_g(x_i, c_k) = \inf_\gamma \int_0^1 \|\dot{\gamma}(t)\| dt</div>
                      <div class="text-indigo-300 pt-2">% Preflight Check: 0 Warnings · Refs 100% Matched</div>
                    </div>
                  </div>
                  <div class="w-full md:w-1/2 h-1/2 md:h-full bg-slate-100/80 p-5 flex flex-col items-center justify-center">
                    <div class="w-full max-w-[260px] bg-white rounded-xl shadow-md border border-slate-200 p-5 space-y-3">
                      <div class="text-xs font-bold text-slate-800 font-serif text-center">3. Methodology</div>
                      <div class="h-1.5 bg-slate-200 rounded w-full"></div>
                      <div class="h-1.5 bg-slate-200 rounded w-5/6"></div>
                      <div class="p-2.5 rounded-lg bg-indigo-50/70 border border-indigo-100 text-center font-serif italic text-xs text-indigo-900">
                        d<sub>g</sub>(x<sub>i</sub>, c<sub>k</sub>) = inf ∫ ||γ'(t)|| dt
                      </div>
                      <div class="flex items-center justify-between pt-2 border-t border-slate-100 text-[10px]">
                        <span class="text-emerald-600 font-bold flex items-center gap-1"><CheckCircle2 class="w-3 h-3" /> Preflight Passed</span>
                        <span class="text-slate-400">PDF Ready</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ==================== 3. 六大核心进化 Bento Grid（可点击弹窗） ==================== -->
      <section id="features" class="w-full max-w-7xl px-5 sm:px-6 py-24 scroll-mt-16">
        <div class="text-center mb-14">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-cyan-50 text-cyan-700 border border-cyan-100 mb-3">
            <Sparkles class="w-3.5 h-3.5" /> v1.1.0 Capabilities
          </span>
          <h2 class="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-3 font-serif-zh">
            {{ L.features.title }}
          </h2>
          <p class="text-slate-500 max-w-2xl mx-auto text-sm sm:text-base">
            {{ L.features.subtitle }}
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            v-for="(item, idx) in L.features.items"
            :key="item.id"
            @click="openFeatureDetail(item)"
            :class="[
              'rounded-3xl border border-slate-200/70 bg-white/70 backdrop-blur-xl p-7 flex flex-col justify-between hover:shadow-[0_20px_45px_-15px_rgba(15,23,42,0.1)] hover:border-indigo-200/80 hover:-translate-y-1 transition-all duration-300 cursor-pointer group relative overflow-hidden',
              (idx === 0 || idx === 3 || idx === 4) ? 'md:col-span-2' : 'md:col-span-1'
            ]"
          >
            <div class="flex items-start justify-between gap-4 mb-6">
              <div class="w-12 h-12 rounded-2xl flex items-center justify-center border shadow-2xs" :class="featureIconStyles[idx]">
                <component :is="featureIcons[idx]" class="w-6 h-6" />
              </div>
              <span class="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400 group-hover:text-indigo-600 transition-colors">
                {{ L.features.learnMore }}
                <ArrowRight class="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>

            <div>
              <h3 class="text-xl font-bold text-slate-900 mb-2.5 tracking-tight">{{ item.title }}</h3>
              <p class="text-sm text-slate-500 leading-relaxed mb-5">{{ item.desc }}</p>

              <!-- 特性标签组 -->
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="tag in item.tags"
                  :key="tag"
                  class="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-100/80 text-slate-600 border border-slate-200/60"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ==================== 4. 本地优先架构与对比矩阵 ==================== -->
      <section id="architecture" class="w-full max-w-6xl px-5 sm:px-6 py-24 scroll-mt-16 border-t border-slate-200/60">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <!-- 左侧说明 -->
          <div class="lg:col-span-5 space-y-5">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-100">
              <ShieldCheck class="w-3.5 h-3.5" /> {{ L.architecture.badge }}
            </span>
            <h2 class="text-3xl font-extrabold tracking-tight text-slate-900 font-serif-zh leading-tight">
              {{ L.architecture.title }}
            </h2>
            <p class="text-sm sm:text-base text-slate-500 leading-relaxed">
              {{ L.architecture.desc }}
            </p>
            <div class="space-y-3 pt-2">
              <div v-for="(point, i) in L.architecture.points" :key="i" class="flex items-start gap-3">
                <CheckCircle2 class="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                <span class="text-sm text-slate-700">{{ point }}</span>
              </div>
            </div>
            <div class="pt-3">
              <button
                @click="showPrivacyModal = true"
                class="inline-flex items-center gap-2 text-xs font-bold text-indigo-600 hover:text-indigo-700 cursor-pointer group"
              >
                <span>{{ L.architecture.readPrivacy }}</span>
                <ArrowRight class="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          <!-- 右侧对比卡片 -->
          <div class="lg:col-span-7">
            <div class="rounded-3xl border border-slate-200/80 bg-white/80 backdrop-blur-xl shadow-sm overflow-hidden">
              <div class="px-6 py-4 bg-slate-50/80 border-b border-slate-200/70 flex items-center justify-between">
                <span class="text-xs font-bold text-slate-700">{{ L.architecture.compareTitle }}</span>
                <span class="text-[11px] font-mono text-emerald-600 font-semibold">100% Local Data</span>
              </div>
              <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr class="border-b border-slate-100 text-slate-400 text-xs">
                      <th class="py-3.5 px-5 font-semibold">{{ L.architecture.colFeature }}</th>
                      <th class="py-3.5 px-5 font-bold text-indigo-700 bg-indigo-50/40">NexusOS v1.1.0</th>
                      <th class="py-3.5 px-5 font-semibold">{{ L.architecture.colCloud }}</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100">
                    <tr v-for="(row, rIdx) in L.architecture.rows" :key="rIdx">
                      <td class="py-3.5 px-5 font-medium text-slate-700">{{ row.name }}</td>
                      <td class="py-3.5 px-5 font-semibold text-slate-900 bg-indigo-50/25">{{ row.nexus }}</td>
                      <td class="py-3.5 px-5 text-slate-400">{{ row.cloud }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ==================== 5. 版本发布与下载区 ==================== -->
      <section id="releases" class="w-full max-w-4xl px-5 sm:px-6 py-24 scroll-mt-16 border-t border-slate-200/60">
        <div class="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 class="text-3xl font-extrabold tracking-tight text-slate-900 mb-2 flex items-center gap-3 font-serif-zh">
              <Rocket class="text-indigo-500 w-7 h-7" /> {{ L.releases.title }}
            </h2>
            <p class="text-slate-500 text-sm">{{ L.releases.subtitle }}</p>
          </div>

          <div class="flex items-center gap-3">
            <div class="p-1 bg-slate-100 rounded-xl flex items-center gap-1 border border-slate-200/80">
              <button
                v-for="plat in platforms"
                :key="plat.id"
                @click="selectedPlatform = plat.id"
                :class="[
                  'px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer',
                  selectedPlatform === plat.id ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-500 hover:text-slate-800'
                ]"
              >
                <component :is="plat.icon" class="w-3.5 h-3.5" />
                <span>{{ plat.name }}</span>
              </button>
            </div>

            <button
              @click="showHistoryModal = true"
              class="shrink-0 flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-indigo-600 transition-colors px-3 py-2 rounded-xl hover:bg-slate-100 cursor-pointer"
            >
              <History class="w-3.5 h-3.5" />
              <span>{{ L.releases.history }}</span>
            </button>
          </div>
        </div>

        <!-- 最新版本主卡片 -->
        <div v-if="latestRelease" class="rounded-3xl border border-cyan-200/70 bg-white/80 backdrop-blur-xl p-6 sm:p-8 shadow-sm relative overflow-hidden">
          <div class="absolute top-0 right-0 px-3.5 py-1 bg-slate-900 text-white text-[10px] font-bold rounded-bl-xl tracking-wider uppercase">
            {{ L.releases.latestBadge }}
          </div>

          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-7">
            <div>
              <div class="flex flex-wrap items-center gap-2.5 mb-2">
                <h3 class="text-2xl font-extrabold text-slate-900 tracking-tight">
                  {{ getReleaseTitle(latestRelease) }}
                </h3>
                <span class="px-2.5 py-0.5 text-[10px] font-bold rounded-full bg-indigo-50 text-indigo-600 border border-indigo-100">
                  Windows / macOS / Linux
                </span>
              </div>
              <p class="text-xs font-medium text-slate-500 flex items-center gap-1.5">
                <Calendar class="w-3.5 h-3.5 text-slate-400" />
                <span>{{ isReleaseAvailable(latestRelease) ? L.releases.releasedOn : L.releases.upcomingOn }} {{ latestRelease.date }}</span>
              </p>
            </div>

            <div class="shrink-0">
              <template v-if="isReleaseAvailable(latestRelease) && getDownloadUrl(latestRelease, selectedPlatform)">
                <a
                  :href="getDownloadUrl(latestRelease, selectedPlatform)"
                  @click="recordDownload"
                  target="_blank"
                  class="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-md hover:bg-slate-800 transition-all"
                >
                  <Download class="w-4 h-4 text-cyan-300" />
                  <span>{{ L.releases.downloadBtn }} {{ latestRelease.version }} ({{ getPlatformName(selectedPlatform) }})</span>
                </a>
              </template>
              <template v-else-if="!isReleaseAvailable(latestRelease)">
                <button
                  @click="showToast(L.releases.upcomingToast.replace('{version}', latestRelease.version))"
                  class="inline-flex items-center justify-center gap-2 rounded-full bg-slate-800 hover:bg-slate-900 px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-md transition-all cursor-pointer"
                >
                  <Download class="w-4 h-4 text-cyan-300" />
                  <span>{{ latestRelease.version }} · {{ L.releases.comingSoon }}</span>
                </button>
              </template>
              <template v-else>
                <button
                  @click="showToast(L.releases.noPkgToast)"
                  class="inline-flex items-center justify-center gap-2 rounded-full bg-slate-300 px-6 py-3 text-xs sm:text-sm font-semibold text-white cursor-not-allowed"
                >
                  <Download class="w-4 h-4" />
                  <span>{{ L.releases.noPkg }}</span>
                </button>
              </template>
            </div>
          </div>

          <ul class="space-y-3 text-sm text-slate-600 leading-relaxed">
            <li v-for="(highlight, idx) in getReleaseHighlights(latestRelease)" :key="idx" class="flex items-start gap-3">
              <CheckCircle2 class="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
              <span v-html="highlight"></span>
            </li>
          </ul>

          <div class="mt-7 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span class="text-slate-400">{{ L.releases.upgradeTip }}</span>
            <button
              v-if="filteredBugs.length > 0"
              @click="showBugsModal = true"
              class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 hover:text-indigo-600 hover:border-indigo-200 transition-all cursor-pointer"
            >
              <AlertCircle class="w-3.5 h-3.5 text-amber-500" />
              <span>{{ L.releases.knownBugs }} ({{ filteredBugs.length }})</span>
            </button>
          </div>
        </div>
      </section>
    </main>

    <!-- ==================== 底部 Footer ==================== -->
    <footer class="border-t border-slate-200/70 bg-white/50 backdrop-blur-xl relative z-10">
      <div class="max-w-7xl mx-auto px-6 py-14">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div class="lg:col-span-2 flex flex-col items-start">
            <div class="flex items-center gap-2.5 mb-3 cursor-pointer" @click="scrollToTop">
              <NexusLogo customClass="w-7 h-7" />
              <span class="font-extrabold text-lg tracking-tight text-slate-900">NexusOS</span>
            </div>
            <p class="text-sm text-slate-500 mb-5 max-w-sm leading-relaxed">{{ L.footer.brandDesc }}</p>
            <div class="text-xs text-slate-400">© 2026 NexusOS. All rights reserved.</div>
          </div>

          <div>
            <h4 class="font-bold text-slate-800 mb-4 text-xs uppercase tracking-wider">{{ L.footer.community }}</h4>
            <ul class="space-y-3 text-sm text-slate-500">
              <li><a href="https://github.com/Tomoyo-Kusosawa/NexusOS/issues" target="_blank" class="hover:text-indigo-600 transition-colors">GitHub Issues</a></li>
              <li>
                <button @click="showBugsModal = true" class="hover:text-indigo-600 transition-colors cursor-pointer">
                  {{ L.footer.bugsList }} ({{ currentKnownBugs.length }})
                </button>
              </li>
              <li><a href="mailto:support@nexusos.top" class="hover:text-indigo-600 transition-colors">support@nexusos.top</a></li>
            </ul>
          </div>

          <div>
            <h4 class="font-bold text-slate-800 mb-4 text-xs uppercase tracking-wider">{{ L.footer.resources }}</h4>
            <ul class="space-y-3 text-sm text-slate-500">
              <li><button @click="showHistoryModal = true" class="hover:text-indigo-600 transition-colors cursor-pointer">{{ L.releases.history }}</button></li>
              <li><button @click="showFaqModal = true" class="hover:text-indigo-600 transition-colors cursor-pointer">{{ L.footer.faq }}</button></li>
              <li><button @click="openCommandPalette" class="hover:text-indigo-600 transition-colors cursor-pointer">{{ L.nav.quickSearch }} (⌘K)</button></li>
            </ul>
          </div>

          <div class="flex flex-col">
            <h4 class="font-bold text-slate-800 mb-4 text-xs uppercase tracking-wider">{{ L.footer.legal }}</h4>
            <button @click="showPrivacyModal = true" class="text-left text-sm text-slate-500 hover:text-indigo-600 transition-colors mb-6 cursor-pointer">
              {{ L.footer.privacy }}
              <span class="mt-1.5 flex items-center gap-1 text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 w-fit">
                <ShieldCheck class="w-3 h-3" /> Local-First
              </span>
            </button>
            <div class="mt-auto flex items-center gap-4 text-[11px] text-slate-400 font-mono">
              <span class="flex items-center gap-1"><Eye class="w-3.5 h-3.5" /> {{ visitCount }}</span>
              <span class="flex items-center gap-1"><Download class="w-3.5 h-3.5" /> {{ downloadCount }}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>

    <!-- ==================== 弹窗 1：Ctrl+K 全局命令面板 ==================== -->
    <Teleport to="body">
      <div v-if="showCommandModal" class="fixed inset-0 z-[120] bg-slate-950/40 backdrop-blur-xs flex items-start justify-center pt-24 p-4" @click.self="showCommandModal = false">
        <div class="bg-white rounded-2xl w-full max-w-lg shadow-2xl border border-slate-200/80 overflow-hidden">
          <div class="flex items-center gap-3 px-4 py-3.5 border-b border-slate-100">
            <Search class="w-4 h-4 text-slate-400 shrink-0" />
            <input
              ref="commandInputRef"
              v-model="commandQuery"
              type="text"
              :placeholder="L.command.placeholder"
              class="w-full text-sm text-slate-800 outline-none placeholder:text-slate-400"
            />
            <button @click="showCommandModal = false" class="text-[10px] font-mono px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded cursor-pointer">ESC</button>
          </div>
          <div class="max-h-72 overflow-y-auto p-2 space-y-1">
            <button
              v-for="cmd in filteredCommands"
              :key="cmd.id"
              @click="executeCommand(cmd)"
              class="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-xs font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 transition-colors cursor-pointer"
            >
              <span class="flex items-center gap-2.5">
                <component :is="cmd.icon" class="w-4 h-4 opacity-70" />
                <span>{{ cmd.label }}</span>
              </span>
              <ArrowRight class="w-3.5 h-3.5 opacity-40" />
            </button>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- ==================== 弹窗 2：特性深度详情弹窗 ==================== -->
    <Teleport to="body">
      <div v-if="activeFeatureModal" class="fixed inset-0 z-[110] bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4" @click.self="activeFeatureModal = null">
        <div class="bg-white rounded-3xl w-full max-w-xl shadow-2xl border border-slate-200/80 overflow-hidden">
          <header class="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/60">
            <h3 class="font-bold text-lg text-slate-900">{{ activeFeatureModal.title }}</h3>
            <button @click="activeFeatureModal = null" class="p-2 rounded-lg bg-white border border-slate-200 text-slate-500 hover:text-slate-800 cursor-pointer">
              <X class="w-4 h-4" />
            </button>
          </header>
          <div class="p-6 space-y-4">
            <p class="text-sm text-slate-600 leading-relaxed">{{ activeFeatureModal.desc }}</p>
            <div class="bg-slate-50 rounded-2xl border border-slate-200/70 p-4 space-y-2.5">
              <div class="text-xs font-bold text-slate-800">{{ L.features.highlightsLabel }}</div>
              <ul class="space-y-2 text-xs text-slate-600">
                <li v-for="(detail, idx) in activeFeatureModal.details" :key="idx" class="flex items-start gap-2">
                  <CheckCircle2 class="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                  <span>{{ detail }}</span>
                </li>
              </ul>
            </div>
          </div>
          <footer class="px-6 py-4 border-t border-slate-100 flex justify-end bg-slate-50/40">
            <button @click="activeFeatureModal = null" class="px-5 py-2 rounded-full bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 cursor-pointer">
              {{ L.common.close }}
            </button>
          </footer>
        </div>
      </div>
    </Teleport>

    <!-- ==================== 弹窗 3：历史版本 ==================== -->
    <Teleport to="body">
      <div v-if="showHistoryModal" class="fixed inset-0 z-[110] bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4" @click.self="showHistoryModal = false">
        <div class="bg-white rounded-3xl w-full max-w-2xl flex flex-col shadow-2xl max-h-[82vh]">
          <header class="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/60 rounded-t-3xl">
            <h3 class="font-bold text-lg text-slate-900 flex items-center gap-2"><History class="w-5 h-5 text-indigo-500" /> {{ L.releases.history }}</h3>
            <button @click="showHistoryModal = false" class="p-2 bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-slate-800 cursor-pointer"><X class="w-4 h-4" /></button>
          </header>
          <div class="overflow-y-auto p-6 space-y-7">
            <div v-for="release in visibleReleaseHistory" :key="release.version" class="border-l-2 border-slate-200 pl-5 relative">
              <div class="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full" :class="release.isLatest ? 'bg-indigo-500' : 'bg-slate-300'"></div>
              <div class="flex items-center justify-between mb-2">
                <div>
                  <h4 class="font-bold text-slate-900">{{ getReleaseTitle(release) }}</h4>
                  <span class="text-xs text-slate-400">{{ release.date }}</span>
                </div>
              </div>
              <ul class="space-y-1.5 text-xs sm:text-sm text-slate-600">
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

    <!-- ==================== 弹窗 4：已知问题 ==================== -->
    <Teleport to="body">
      <div v-if="showBugsModal" class="fixed inset-0 z-[110] bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4" @click.self="showBugsModal = false">
        <div class="bg-white rounded-3xl w-full max-w-2xl flex flex-col shadow-2xl max-h-[82vh]">
          <header class="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/60 rounded-t-3xl">
            <h3 class="font-bold text-lg text-slate-900 flex items-center gap-2"><AlertCircle class="w-5 h-5 text-amber-500" /> {{ L.footer.bugsList }}</h3>
            <button @click="showBugsModal = false" class="p-2 bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-slate-800 cursor-pointer"><X class="w-4 h-4" /></button>
          </header>
          <div class="overflow-y-auto p-6 space-y-3">
            <div v-if="filteredBugs.length === 0" class="text-center py-10 text-slate-400 text-sm">
              <CheckCircle2 class="w-8 h-8 text-emerald-500 mx-auto mb-2" />
              {{ L.common.noBugs }}
            </div>
            <div v-for="bug in filteredBugs" :key="bug.id" class="p-4 rounded-2xl border border-slate-200 bg-white">
              <div class="flex items-center justify-between gap-2 mb-1">
                <span class="font-bold text-sm text-slate-800">#{{ bug.id }} {{ getBugTitle(bug) }}</span>
                <span :class="['px-2 py-0.5 rounded text-[10px] font-bold border', getBugStatusColor(bug.status)]">
                  {{ getBugStatusLabel(bug.status) }}
                </span>
              </div>
              <p v-if="getBugWorkaround(bug)" class="text-xs text-amber-800 bg-amber-50/70 p-2.5 rounded-lg mt-2">{{ getBugWorkaround(bug) }}</p>
            </div>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- ==================== 弹窗 5：FAQ 手风琴 ==================== -->
    <Teleport to="body">
      <div v-if="showFaqModal" class="fixed inset-0 z-[110] bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4" @click.self="showFaqModal = false">
        <div class="bg-white rounded-3xl w-full max-w-2xl flex flex-col shadow-2xl max-h-[82vh]">
          <header class="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/60 rounded-t-3xl">
            <h3 class="font-bold text-lg text-slate-900 flex items-center gap-2"><HelpCircle class="w-5 h-5 text-indigo-500" /> {{ L.footer.faq }}</h3>
            <button @click="showFaqModal = false" class="p-2 bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-slate-800 cursor-pointer"><X class="w-4 h-4" /></button>
          </header>
          <div class="overflow-y-auto p-6 space-y-3">
            <div v-for="(faq, idx) in L.faqItems" :key="idx" class="border border-slate-200/80 rounded-2xl overflow-hidden">
              <button
                @click="openFaqIdx = openFaqIdx === idx ? -1 : idx"
                class="w-full px-5 py-4 text-left flex items-center justify-between gap-3 font-bold text-sm text-slate-800 hover:bg-slate-50 cursor-pointer"
              >
                <span>{{ faq.q }}</span>
                <ChevronDown class="w-4 h-4 text-slate-400 transition-transform" :class="{ 'rotate-180': openFaqIdx === idx }" />
              </button>
              <div v-if="openFaqIdx === idx" class="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3 bg-slate-50/40">
                {{ faq.a }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- ==================== 弹窗 6：隐私与本地安全声明 ==================== -->
    <Teleport to="body">
      <div v-if="showPrivacyModal" class="fixed inset-0 z-[110] bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4" @click.self="showPrivacyModal = false">
        <div class="bg-white rounded-3xl w-full max-w-2xl flex flex-col shadow-2xl max-h-[82vh]">
          <header class="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/60 rounded-t-3xl">
            <h3 class="font-bold text-lg text-slate-900 flex items-center gap-2"><ShieldCheck class="w-5 h-5 text-emerald-500" /> {{ L.footer.privacy }}</h3>
            <button @click="showPrivacyModal = false" class="p-2 bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-slate-800 cursor-pointer"><X class="w-4 h-4" /></button>
          </header>
          <div class="overflow-y-auto p-6 space-y-4 text-sm text-slate-600 leading-relaxed">
            <p v-for="(p, i) in L.privacyParagraphs" :key="i">{{ p }}</p>
          </div>
          <footer class="px-6 py-4 border-t border-slate-100 flex justify-end bg-slate-50/40 rounded-b-3xl">
            <button @click="showPrivacyModal = false" class="px-5 py-2 rounded-full bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 cursor-pointer">
              {{ L.common.gotIt }}
            </button>
          </footer>
        </div>
      </div>
    </Teleport>

    <!-- 全局 Toast -->
    <div
      class="fixed top-20 left-1/2 -translate-x-1/2 z-[200] flex items-center gap-2 bg-slate-900 text-white px-5 py-3 rounded-full shadow-2xl pointer-events-none transition-all duration-300"
      :class="toastVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'"
    >
      <Info class="w-4 h-4 text-cyan-400" />
      <span class="text-xs sm:text-sm font-medium">{{ toastMsg }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'
import {
  ArrowRight, Download, BookOpen, FileText, Sparkles, Bot, CheckCircle2,
  AlertCircle, Globe, ChevronDown, Check, ShieldCheck, Rocket, Calendar,
  History, X, Info, HelpCircle, Eye, Monitor, Laptop, Terminal,
  LayoutGrid, FolderKanban, Radar, Activity, PackageCheck, Search
} from 'lucide-vue-next'
import NexusLogo from './components/NexusLogo.vue'
import { useI18n } from 'vue-i18n'
import { releaseData } from './data/releases'
import { knownBugsData, bugStatusConfig } from './data/bugs'

// ==================== 内置完整三语文案（彻底杜绝 key 裸露） ====================
const copyDict = {
  'zh-CN': {
    nav: {
      workspace: '工作台演示',
      features: '核心能力',
      architecture: '本地架构',
      releases: '版本发布',
      quickSearch: '快速跳转',
      getLatest: '获取 v1.1.0'
    },
    hero: {
      upcomingBadge: 'NexusOS v1.1.0 · 预计 2026 年 12 月 20 日正式发布',
      releasedBadge: 'NexusOS v1.1.0 现已发布 · 学术智研台、课题隔离与本机实验台上线',
      title: '本地优先的科研一体化操作系统',
      subtitle: '将前沿论文雷达、全能 AI PDF 阅读器、全文文献对比矩阵、本机实验运行监控、Word↔LaTeX 论文工坊与引文知识图谱融为一体——所有科研数据 100% 留在您的本机硬盘。',
      downloadNow: '立即下载',
      reserveNow: '预约下载',
      reserveToast: '已为您记录 {platform} 版本预约，12 月 20 日正式开放下载。',
      tryDemo: '体验交互工作台',
      metrics: [
        { value: '100%', label: '本地硬盘数据主权' },
        { value: '15 维', label: '全文文献横向对比矩阵' },
        { value: 'Word↔TeX', label: '双向流转与 SyncTeX' },
        { value: '0 上传', label: '核心论文与实验隐私隔离' }
      ]
    },
    workspace: {
      badge: 'Interactive Preview',
      title: '一个窗口，接管完整科研闭环',
      subtitle: '点击左侧不同模块或切换顶部课题，直接体验 v1.1.0 的核心交互界面。',
      sidebarTitle: '核心工作区',
      tabs: {
        dashboard: '科研指挥台',
        research: '学术智研台',
        lab: '本机实验台',
        reader: 'AI PDF 阅读器',
        studio: '论文工坊'
      },
      dashboard: {
        p0Title: 'P0 核心科研任务',
        quickNotePlaceholder: '输入灵感或待办，按回车快速入库...',
        addBtn: '添加',
        focusTimer: '专注计时器',
        start: '开始专注',
        pause: '暂停',
        reset: '重置',
        ccfTitle: 'CCF 顶会截稿日历'
      },
      research: {
        matrixTitle: '全文级文献横向对比矩阵',
        matrixDesc: '点击下方预设学术维度，一键增删对比列（支持自动通读整篇 PDF 提取）。'
      },
      reader: {
        transTitle: '学术级精译',
        transBody: '为解决这一局限，我们提出了自适应通用原型网络（AGPN），在学习的黎曼流形上引入测地线距离度量。',
        insightTitle: '核心方法提炼',
        insightBody: '用流形测地线距离替代传统欧氏距离，显著提升小样本跨域故障诊断的泛化能力。'
      }
    },
    features: {
      title: 'v1.1.0 六大核心进化',
      subtitle: '点击任意卡片查看详细工作流与技术特性',
      learnMore: '查看详情',
      highlightsLabel: '核心特性明细',
      items: [
        {
          id: 'visual',
          title: '全新品牌视觉 & 窗口自适应重构',
          desc: '启用全新极简立体应用图标；全面重构桌面窗口响应式布局，任意缩放尺寸不溢出、不乱折行；首页精简为无滚动单屏科研指挥台。',
          tags: ['全新图标', '全端自适应', '单屏指挥台', 'Ctrl+K 命令面板'],
          details: [
            '窗口、任务栏、托盘与安装程序全线启用新版极简立体图标。',
            '全面修复窄屏与分屏下的排版溢出问题，支持任意比例拖拽缩放。',
            '首页集成 P0 核心任务、顶会倒计时、专注计时器与灵感速记，一屏直达。'
          ]
        },
        {
          id: 'project',
          title: '课题工作空间 (Project Hub)',
          desc: '真正实现多课题全局隔离切换，支持将已有文献、实验、笔记、待办一键批量归入对应课题。',
          tags: ['多课题隔离', '顶栏一键切换', '批量归入资产'],
          details: [
            '每个课题拥有独立的文献、实验记录、笔记与任务上下文，互不干扰。',
            '新增「归入资产」批量工具，历史数据秒级整理归档。'
          ]
        },
        {
          id: 'research',
          title: '全新「学术智研台」',
          desc: '接入真实 arXiv / OpenAlex 前沿雷达、多镜像 PDF 下载、CCF 顶会截稿日历、15 维度全文文献对比矩阵及学术出图工坊。',
          tags: ['arXiv / OpenAlex', '15 维对比矩阵', 'CCF 日历', '出图工坊'],
          details: [
            '支持自定义默认 PDF 下载目录与多镜像高速拉取并一键入库。',
            '内置 15 个预设学术提取维度（数据集、基线、局限性、复现成本等）一键增删。'
          ]
        },
        {
          id: 'lab',
          title: '本机实验台 & 外部生态互通',
          desc: '实时监测本机 GPU/CPU/内存与 Git/Conda 环境，支持内置脚本直跑与训练曲线自动解析、本地文件夹静默入库及 Zotero / Obsidian 双向同步。',
          tags: ['GPU/CPU 监控', '曲线自动解析', '文件夹监听', 'Zotero / Obsidian'],
          details: [
            '内置脚本运行器自动捕获终端日志并解析 Loss / Accuracy / F1 指标曲线。',
            '支持监听本地下载目录静默入库并自动构建本地 RAG 向量索引。'
          ]
        },
        {
          id: 'studio',
          title: '论文工坊与文献管线升级',
          desc: '新增 Word↔LaTeX 双向流转、公式/表格 OCR、SyncTeX 双向定位、投稿前 Preflight 体检、Rebuttal 审稿回复助手与自动引文图谱。',
          tags: ['Word↔LaTeX', '公式表格 OCR', 'Preflight 体检', 'Rebuttal 助手'],
          details: [
            'PDF 元数据自适应提取：结合版面字号分析、Crossref/OpenAlex 补全与 AI 兜底。',
            '接入 OpenAlex 自动引文发现，一键构建局部与全局引文知识图谱。'
          ]
        },
        {
          id: 'installer',
          title: '一键安装包管线 & 无损升级',
          desc: '修复 Windows 环境探测、自动同步新版品牌图标，覆盖安装默认保留全部本地科研数据与加密密钥。',
          tags: ['无损覆盖升级', '保留 ~/.nexusos', '离线可用'],
          details: [
            '老版本用户直接运行新安装包即可无损升级，完整保留 SQLite 数据库与 PDF 文献库。'
          ]
        }
      ]
    },
    architecture: {
      badge: 'Local-First Architecture',
      title: '你的科研资产，理应 100% 属于你的硬盘',
      desc: '未发表的实验数据、手稿源码与批注笔记绝不强制上传云端。NexusOS 将所有核心数据以开放格式保存在本机 ~/.nexusos 目录。',
      points: [
        'SQLite 本地数据库 + 原始 PDF / Markdown / TeX 文件，随时可备份迁移',
        '支持接入本地大模型（Ollama 等）或自带 API Key，零中间商留存',
        '与 Zotero、Obsidian 无缝双向互通，不锁死你的既有工作流'
      ],
      readPrivacy: '查看完整本地隐私与安全声明',
      compareTitle: '工作流模式对比',
      colFeature: '核心维度',
      colCloud: '传统云端工具组合',
      rows: [
        { name: '数据隐私与存储', nexus: '100% 本机硬盘隔离', cloud: '强制上传第三方服务器' },
        { name: '多课题上下文切换', nexus: '顶栏一键全局隔离', cloud: '手动切换多个文件夹/软件' },
        { name: '文献横向对比', nexus: '全文通读 + 15 维自动矩阵', cloud: '人工复制粘贴到 Excel' },
        { name: '实验监控与论文写作', nexus: '同屏联动，指标直通图表', cloud: '终端/WandB/Overleaf 割裂' }
      ]
    },
    releases: {
      title: '版本发布与下载',
      subtitle: '选择你的操作系统获取最新安装包，覆盖安装自动保留全部本地数据',
      history: '历史版本',
      latestBadge: 'Latest',
      releasedOn: '发布日期：',
      upcomingOn: '预计发布：',
      downloadBtn: '下载',
      comingSoon: '敬请期待',
      upcomingToast: '{version} 将于 2026-12-20 正式开放下载，敬请期待。',
      noPkg: '暂无该平台包',
      noPkgToast: '当前版本暂未提供该平台安装包。',
      upgradeTip: '老版本无损升级：自动保留 ~/.nexusos 中的数据库与文献库',
      knownBugs: '查看已知问题'
    },
    footer: {
      brandDesc: '本地优先的科研一体化操作系统，为严肃研究者打造纯净、高效、可控的全流程工作台。',
      community: '社区与反馈',
      bugsList: '已知问题清单',
      resources: '支持与资源',
      faq: '常见问题 (FAQ)',
      legal: '隐私与安全',
      privacy: '隐私声明与本地隔离协议'
    },
    command: {
      placeholder: '输入关键词跳转区块或打开功能...'
    },
    common: {
      close: '关闭',
      gotIt: '我知道了',
      noBugs: '当前平台暂无已知问题。'
    },
    faqItems: [
      { q: '升级到 v1.1.0 会丢失之前的文献和笔记吗？', a: '不会。覆盖安装会自动保留您本机 ~/.nexusos 目录下的 SQLite 数据库、PDF 文献库、笔记与本地配置。' },
      { q: 'NexusOS 需要联网才能使用吗？', a: '日常阅读、笔记、本地检索、LaTeX 编写与实验监控均可完全离线运行；仅在使用 arXiv/OpenAlex 检索或在线大模型 API 时需要网络。' },
      { q: '可以自定义 PDF 默认下载目录吗？', a: '可以。v1.1.0 在设置中心新增了「默认 PDF 下载目录」自定义选项，方便您管理大容量文献库。' },
      { q: '如何与我现有的 Zotero 或 Obsidian 配合使用？', a: '在设置中开启 Zotero / Obsidian 双向同步或指定本地监听文件夹，即可实现文献与 Markdown 笔记的自动互通。' }
    ],
    privacyParagraphs: [
      'NexusOS 严格遵循 Local-First（本地优先）设计原则：您的所有 PDF 文献、批注笔记、实验日志、代码与手稿均 100% 存储在您自己的本地硬盘中，我们不设立任何用于收集用户科研数据的云端数据库。',
      '当您主动配置第三方大模型 API 或访问 arXiv / OpenAlex 公开学术接口时，请求仅由您的本机客户端直接发往对应服务商，不经过 NexusOS 服务器中转或留存。',
      '官网仅统计匿名的页面访问量与安装包下载次数，不追踪任何个人身份信息。'
    ]
  },
  'zh-TW': {
    nav: {
      workspace: '工作台演示',
      features: '核心能力',
      architecture: '本地架構',
      releases: '版本發布',
      quickSearch: '快速跳轉',
      getLatest: '取得 v1.1.0'
    },
    hero: {
      upcomingBadge: 'NexusOS v1.1.0 · 預計 2026 年 12 月 20 日正式發布',
      releasedBadge: 'NexusOS v1.1.0 現已發布 · 學術智研台、課題隔離與本機實驗台上線',
      title: '本地優先的科研一體化作業系統',
      subtitle: '將前沿論文雷達、全能 AI PDF 閱讀器、全文文獻對比矩陣、本機實驗監控、Word↔LaTeX 論文工坊與引文知識圖譜融為一體——所有科研資料 100% 留在您的本機硬碟。',
      downloadNow: '立即下載',
      reserveNow: '預約下載',
      reserveToast: '已為您記錄 {platform} 版本預約，12 月 20 日正式開放下載。',
      tryDemo: '體驗互動工作台',
      metrics: [
        { value: '100%', label: '本機硬碟資料主權' },
        { value: '15 維', label: '全文文獻橫向對比矩陣' },
        { value: 'Word↔TeX', label: '雙向流轉與 SyncTeX' },
        { value: '0 上傳', label: '核心論文與實驗隱私隔離' }
      ]
    },
    workspace: {
      badge: 'Interactive Preview',
      title: '一個視窗，接管完整科研閉環',
      subtitle: '點擊左側不同模組或切換頂部課題，直接體驗 v1.1.0 的核心互動介面。',
      sidebarTitle: '核心工作區',
      tabs: {
        dashboard: '科研指揮台',
        research: '學術智研台',
        lab: '本機實驗台',
        reader: 'AI PDF 閱讀器',
        studio: '論文工坊'
      },
      dashboard: {
        p0Title: 'P0 核心科研任務',
        quickNotePlaceholder: '輸入靈感或待辦，按 Enter 快速入庫...',
        addBtn: '新增',
        focusTimer: '專注計時器',
        start: '開始專注',
        pause: '暫停',
        reset: '重置',
        ccfTitle: 'CCF 頂會截稿日曆'
      },
      research: {
        matrixTitle: '全文級文獻橫向對比矩陣',
        matrixDesc: '點擊下方預設學術維度，一鍵增刪對比欄位。'
      },
      reader: {
        transTitle: '學術級精譯',
        transBody: '為解決這一局限，我們提出了自適應通用原型網絡（AGPN），在學習的黎曼流形上引入測地線距離度量。',
        insightTitle: '核心方法提煉',
        insightBody: '用流形測地線距離替代傳統歐氏距離，顯著提升小樣本跨域故障診斷的泛化能力。'
      }
    },
    features: {
      title: 'v1.1.0 六大核心進化',
      subtitle: '點擊任意卡片查看詳細工作流與技術特性',
      learnMore: '查看詳情',
      highlightsLabel: '核心特性明細',
      items: [
        {
          id: 'visual',
          title: '全新品牌視覺 & 視窗自適應重構',
          desc: '啟用全新極簡立體應用圖示；全面重構桌面視窗響應式排版，首頁精簡為無滾動單屏科研指揮台。',
          tags: ['全新圖示', '全端自適應', '單屏指揮台', 'Ctrl+K 命令面板'],
          details: ['全線啟用新版極簡立體圖示。', '修復窄屏與分屏下的排版溢出問題。', '首頁整合 P0 任務、頂會倒數與專注計時器。']
        },
        {
          id: 'project',
          title: '課題工作空間 (Project Hub)',
          desc: '真正實現多課題全局隔離切換，支援將已有文獻、實驗、筆記、待辦一鍵批量歸入對應課題。',
          tags: ['多課題隔離', '頂欄一鍵切換', '批量歸入資產'],
          details: ['每個課題擁有獨立的上下文，互不干擾。', '新增「歸入資產」批量整理工具。']
        },
        {
          id: 'research',
          title: '全新「學術智研台」',
          desc: '接入真實 arXiv / OpenAlex 前沿雷達、多鏡像 PDF 下載、CCF 截稿日曆、15 維度全文對比矩陣及出圖工坊。',
          tags: ['arXiv / OpenAlex', '15 維對比矩陣', 'CCF 日曆', '出圖工坊'],
          details: ['支援自訂預設 PDF 下載目錄與多鏡像下載。', '內建 15 個預設學術提取維度一鍵增刪。']
        },
        {
          id: 'lab',
          title: '本機實驗台 & 外部生態互通',
          desc: '實時監測 GPU/CPU/記憶體與 Git/Conda 環境，支援腳本直跑與曲線解析、資料夾靜默入庫及 Zotero / Obsidian 雙向同步。',
          tags: ['GPU/CPU 監控', '曲線自動解析', '資料夾監聽', 'Zotero / Obsidian'],
          details: ['自動捕獲終端日誌並解析 Loss / Acc / F1 曲線。', '支援本地資料夾靜默入庫與自動 RAG 索引。']
        },
        {
          id: 'studio',
          title: '論文工坊與文獻管線升級',
          desc: '新增 Word↔LaTeX 雙向流轉、公式/表格 OCR、SyncTeX、Preflight 體檢、Rebuttal 助手與自動引文圖譜。',
          tags: ['Word↔LaTeX', '公式表格 OCR', 'Preflight 體檢', 'Rebuttal 助手'],
          details: ['PDF 元數據自適應提取與 OpenAlex 自動引文構網。']
        },
        {
          id: 'installer',
          title: '一鍵安裝包管線 & 無損升級',
          desc: '修復 Windows 環境探測、自動同步新版品牌圖示，覆蓋安裝預設保留全部本地科研資料。',
          tags: ['無損覆蓋升級', '保留 ~/.nexusos', '離線可用'],
          details: ['覆蓋安裝完整保留 SQLite 資料庫與 PDF 文獻庫。']
        }
      ]
    },
    architecture: {
      badge: 'Local-First Architecture',
      title: '你的科研資產，理應 100% 屬於你的硬碟',
      desc: '未發表的實驗資料、手稿源碼與批註筆記絕不強制上傳雲端。所有核心資料皆保存在本機 ~/.nexusos 目錄。',
      points: [
        'SQLite 本地資料庫 + 原始 PDF / Markdown / TeX 檔案',
        '支援接入本地大模型或自帶 API Key，零中間商留存',
        '與 Zotero、Obsidian 無縫雙向互通'
      ],
      readPrivacy: '查看完整本地隱私與安全聲明',
      compareTitle: '工作流模式對比',
      colFeature: '核心維度',
      colCloud: '傳統雲端工具組合',
      rows: [
        { name: '資料隱私與儲存', nexus: '100% 本機硬碟隔離', cloud: '強制上傳第三方伺服器' },
        { name: '多課題上下文切換', nexus: '頂欄一鍵全局隔離', cloud: '手動切換多個資料夾' },
        { name: '文獻橫向對比', nexus: '全文通讀 + 15 維自動矩陣', cloud: '人工複製貼上到 Excel' },
        { name: '實驗監控與論文寫作', nexus: '同屏聯動，指標直通圖表', cloud: '多個軟體之間來回切換' }
      ]
    },
    releases: {
      title: '版本發布與下載',
      subtitle: '選擇你的作業系統取得最新安裝包，覆蓋安裝自動保留全部本地資料',
      history: '歷史版本',
      latestBadge: 'Latest',
      releasedOn: '發布日期：',
      upcomingOn: '預計發布：',
      downloadBtn: '下載',
      comingSoon: '敬請期待',
      upcomingToast: '{version} 將於 2026-12-20 正式開放下載，敬請期待。',
      noPkg: '暫無該平台包',
      noPkgToast: '當前版本暫未提供該平台安裝包。',
      upgradeTip: '老版本無損升級：自動保留 ~/.nexusos 中的資料庫與文獻庫',
      knownBugs: '查看已知問題'
    },
    footer: {
      brandDesc: '本地優先的科研一體化作業系統，為嚴肅研究者打造純淨、高效、可控的全流程工作台。',
      community: '社群與回饋',
      bugsList: '已知問題清單',
      resources: '支援與資源',
      faq: '常見問題 (FAQ)',
      legal: '隱私與安全',
      privacy: '隱私聲明與本地隔離協議'
    },
    command: { placeholder: '輸入關鍵詞跳轉區塊或開啟功能...' },
    common: { close: '關閉', gotIt: '我知道了', noBugs: '當前平台暫無已知問題。' },
    faqItems: [
      { q: '升級到 v1.1.0 會遺失之前的文獻和筆記嗎？', a: '不會。覆蓋安裝會自動保留您本機 ~/.nexusos 目錄下的所有資料庫與文獻庫。' },
      { q: 'NexusOS 需要聯網才能使用嗎？', a: '日常閱讀、筆記、LaTeX 編寫與實驗監控均可完全離線運行。' }
    ],
    privacyParagraphs: [
      'NexusOS 嚴格遵循 Local-First 原則，您的所有研究資料 100% 儲存在本機硬碟中，不設立任何收集使用者科研資料的雲端伺服器。'
    ]
  },
  'en-US': {
    nav: {
      workspace: 'Workspace',
      features: 'Features',
      architecture: 'Local-First',
      releases: 'Releases',
      quickSearch: 'Quick Jump',
      getLatest: 'Get v1.1.0'
    },
    hero: {
      upcomingBadge: 'NexusOS v1.1.0 · Launching December 20, 2026',
      releasedBadge: 'NexusOS v1.1.0 is Live · Research Hub, Project Isolation & Local Exp Lab',
      title: 'Local-First All-in-One Research OS',
      subtitle: 'Unifying paper radar, AI PDF reader, full-text comparison matrix, local experiment monitor, Word↔LaTeX studio, and citation graphs—with 100% of your data staying on your local drive.',
      downloadNow: 'Download for',
      reserveNow: 'Reserve for',
      reserveToast: 'Reserved {platform} build. Public download opens on Dec 20, 2026.',
      tryDemo: 'Try Interactive Workspace',
      metrics: [
        { value: '100%', label: 'Local Drive Ownership' },
        { value: '15 Dims', label: 'Full-Text Paper Matrix' },
        { value: 'Word↔TeX', label: 'Two-Way SyncTeX Studio' },
        { value: '0 Cloud', label: 'Zero Forced Data Upload' }
      ]
    },
    workspace: {
      badge: 'Interactive Preview',
      title: 'One Window for Your Entire Research Loop',
      subtitle: 'Switch modules on the left or change projects at the top to explore v1.1.0.',
      sidebarTitle: 'Workspace',
      tabs: {
        dashboard: 'Command Hub',
        research: 'Research Hub',
        lab: 'Local Exp Lab',
        reader: 'AI PDF Reader',
        studio: 'Paper Studio'
      },
      dashboard: {
        p0Title: 'P0 Research Tasks',
        quickNotePlaceholder: 'Capture a quick idea or task and press Enter...',
        addBtn: 'Add',
        focusTimer: 'Focus Timer',
        start: 'Start',
        pause: 'Pause',
        reset: 'Reset',
        ccfTitle: 'CCF Deadlines'
      },
      research: {
        matrixTitle: 'Full-Text Literature Comparison Matrix',
        matrixDesc: 'Toggle preset academic dimensions below to customize columns instantly.'
      },
      reader: {
        transTitle: 'Academic Translation',
        transBody: 'To address this limitation, we propose AGPN, integrating geodesic distance along the learned Riemannian manifold.',
        insightTitle: 'Key Takeaway',
        insightBody: 'Replaces Euclidean metrics with manifold geodesic distance for stronger cross-domain generalization.'
      }
    },
    features: {
      title: 'Six Core Upgrades in v1.1.0',
      subtitle: 'Click any card to inspect workflows and technical details',
      learnMore: 'Details',
      highlightsLabel: 'Key Highlights',
      items: [
        {
          id: 'visual',
          title: 'Refreshed Identity & Responsive Layout',
          desc: 'New minimalist app icon, refactored responsive desktop layouts that scale cleanly at any size, and a zero-scroll Research Command Dashboard.',
          tags: ['New Icon', 'Responsive UI', 'Single-Screen Hub', 'Ctrl+K Palette'],
          details: ['Unified new icon across window, tray, and installer.', 'Zero overflow at any window aspect ratio.', 'Single-screen dashboard with P0 tasks, deadlines, and focus timer.']
        },
        {
          id: 'project',
          title: 'Project Hub',
          desc: 'True multi-project global isolation with one-click batch assignment for papers, experiments, notes, and tasks.',
          tags: ['Project Isolation', 'Instant Switch', 'Batch Assign'],
          details: ['Isolated context per research project.', 'Batch assign legacy assets in seconds.']
        },
        {
          id: 'research',
          title: 'Academic Research Hub',
          desc: 'Real-time arXiv / OpenAlex radar, multi-mirror PDF downloads, CCF deadline calendar, 15-dimension comparison matrix, and figure studio.',
          tags: ['arXiv / OpenAlex', '15-Dim Matrix', 'CCF Calendar', 'Figure Studio'],
          details: ['Custom default PDF download directory.', '15 preset extraction dimensions with one-click toggle.']
        },
        {
          id: 'lab',
          title: 'Local Exp Lab & Ecosystem Sync',
          desc: 'Live GPU/CPU/RAM & Git/Conda monitoring, built-in script runner with curve parsing, silent folder watcher, and Zotero / Obsidian sync.',
          tags: ['GPU Monitor', 'Curve Parsing', 'Folder Watcher', 'Zotero / Obsidian'],
          details: ['Auto-parses Loss/Acc/F1 from terminal logs.', 'Silent folder ingestion with automatic local RAG indexing.']
        },
        {
          id: 'studio',
          title: 'Paper Studio & PDF Pipeline',
          desc: 'Two-way Word↔LaTeX conversion, formula/table OCR, SyncTeX, Preflight submission check, Rebuttal assistant, and citation graphs.',
          tags: ['Word↔LaTeX', 'OCR', 'Preflight Check', 'Rebuttal Helper'],
          details: ['Adaptive PDF metadata extraction and OpenAlex citation graph builder.']
        },
        {
          id: 'installer',
          title: 'Upgraded Installer & Lossless Upgrade',
          desc: 'Fixed Windows environment detection, auto-synced brand icons, and seamless upgrades preserving all local data.',
          tags: ['Lossless Upgrade', 'Preserves ~/.nexusos', 'Offline Ready'],
          details: ['In-place upgrade keeps your SQLite database, PDF library, and local keys intact.']
        }
      ]
    },
    architecture: {
      badge: 'Local-First Architecture',
      title: 'Your Research Assets Belong 100% on Your Drive',
      desc: 'Unpublished experiments, manuscripts, and notes never leave your machine unless you choose to sync. Everything lives cleanly inside ~/.nexusos.',
      points: [
        'Local SQLite database + standard PDF / Markdown / TeX files',
        'Bring your own local LLM (Ollama) or API key with zero middleman storage',
        'Seamless two-way workflow with Zotero and Obsidian'
      ],
      readPrivacy: 'Read Full Local Privacy Statement',
      compareTitle: 'Workflow Comparison',
      colFeature: 'Dimension',
      colCloud: 'Fragmented Cloud Tools',
      rows: [
        { name: 'Data Ownership', nexus: '100% Local Drive', cloud: 'Stored on 3rd-party clouds' },
        { name: 'Project Isolation', nexus: 'One-click global switch', cloud: 'Manual folder juggling' },
        { name: 'Literature Matrix', nexus: 'Full-text 15-dim matrix', cloud: 'Manual Excel copy-paste' },
        { name: 'Lab & Writing', nexus: 'Unified single window', cloud: 'Disconnected apps' }
      ]
    },
    releases: {
      title: 'Releases & Downloads',
      subtitle: 'Pick your OS to get the latest installer. Upgrades preserve all local data.',
      history: 'Version History',
      latestBadge: 'Latest',
      releasedOn: 'Released: ',
      upcomingOn: 'Scheduled: ',
      downloadBtn: 'Download',
      comingSoon: 'Coming Soon',
      upcomingToast: '{version} launches on 2026-12-20. Stay tuned!',
      noPkg: 'Unavailable',
      noPkgToast: 'No package available for this platform yet.',
      upgradeTip: 'Lossless upgrade: automatically preserves ~/.nexusos database and PDFs',
      knownBugs: 'Known Issues'
    },
    footer: {
      brandDesc: 'A local-first all-in-one research operating system built for focused, private, and high-velocity academic work.',
      community: 'Community',
      bugsList: 'Known Issues',
      resources: 'Resources',
      faq: 'FAQ',
      legal: 'Privacy & Security',
      privacy: 'Privacy & Local Isolation Policy'
    },
    command: { placeholder: 'Type to jump to a section or open a modal...' },
    common: { close: 'Close', gotIt: 'Got it', noBugs: 'No known issues on this platform.' },
    faqItems: [
      { q: 'Will upgrading to v1.1.0 overwrite my existing papers and notes?', a: 'No. Overwriting installation preserves your entire ~/.nexusos directory including SQLite databases and PDFs.' },
      { q: 'Can NexusOS run completely offline?', a: 'Yes. Reading, notes, local search, LaTeX editing, and local experiment monitoring work 100% offline.' }
    ],
    privacyParagraphs: [
      'NexusOS is strictly Local-First. All PDFs, annotations, experiment logs, and manuscripts stay 100% on your local drive.'
    ]
  }
}

// ==================== 语言与国际化同步 ====================
const { locale } = useI18n()
const languages = [
  { code: 'zh-CN', name: '简体中文' },
  { code: 'zh-TW', name: '繁體中文' },
  { code: 'en-US', name: 'English' }
]
const currentLang = ref(locale.value || 'zh-CN')
const langDropdownOpen = ref(false)

const L = computed(() => copyDict[currentLang.value] || copyDict['zh-CN'])
const currentLangName = computed(() => languages.find(l => l.code === currentLang.value)?.name || '简体中文')

function setLanguage(code) {
  currentLang.value = code
  locale.value = code
  langDropdownOpen.value = false
  localStorage.setItem('user-lang', code)
}
function closeLangDropdown() {
  setTimeout(() => { langDropdownOpen.value = false }, 150)
}

// ==================== 平台与版本逻辑 ====================
const platforms = [
  { id: 'windows', name: 'Windows', icon: Monitor },
  { id: 'macos', name: 'macOS', icon: Laptop },
  { id: 'linux', name: 'Linux', icon: Terminal }
]
const selectedPlatform = ref('windows')
const getPlatformName = (id) => platforms.find(p => p.id === id)?.name || 'Windows'

const releaseHistory = ref(releaseData)
const isReleaseVisible = (r) => !r?.visibleTime || new Date() >= new Date(r.visibleTime)
const isReleaseAvailable = (r) => r ? (r.releaseTime ? new Date() >= new Date(r.releaseTime) : r.available) : false
const getDownloadUrl = (r, plat) => r?.downloads?.[plat] || ''

const visibleReleaseHistory = computed(() => releaseHistory.value.filter(isReleaseVisible))
const latestRelease = computed(() => visibleReleaseHistory.value.find(r => r.isLatest) || visibleReleaseHistory.value[0] || null)
const latestAvailableRelease = computed(() => visibleReleaseHistory.value.find(r => isReleaseAvailable(r) && r.available) || null)
const hasUpcomingRelease = computed(() => latestRelease.value && !isReleaseAvailable(latestRelease.value))

const getReleaseTitle = (r) => r?.i18n?.[currentLang.value]?.title || r?.i18n?.['zh-CN']?.title || `NexusOS ${r?.version}`
const getReleaseHighlights = (r) => r?.i18n?.[currentLang.value]?.highlights || r?.i18n?.['zh-CN']?.highlights || []
const getReleaseFullNotes = (r) => r?.i18n?.[currentLang.value]?.fullNotes || r?.i18n?.['zh-CN']?.fullNotes || []

// ==================== 交互工作台状态 ====================
const activeTab = ref('dashboard')
const activeProject = ref('cvpr')
const workspaceTabs = [
  { id: 'dashboard', icon: LayoutGrid },
  { id: 'research', icon: Radar },
  { id: 'lab', icon: Activity },
  { id: 'reader', icon: BookOpen },
  { id: 'studio', icon: FileText }
]

// 指挥台 P0 任务
const demoTasks = ref([
  { id: 1, title: 'Finish ablation table for Geodesic Prototype Network', tag: 'Paper', eta: 'Today', done: false },
  { id: 2, title: 'Run 5-way 5-shot benchmark on RTX 4090', tag: 'Experiment', eta: 'Today', done: true },
  { id: 3, title: 'Export BibTeX & run Preflight submission check', tag: 'CVPR', eta: 'Tomorrow', done: false }
])
const quickNoteInput = ref('')
const completedTaskCount = computed(() => demoTasks.value.filter(t => t.done).length)
function addQuickTask() {
  const val = quickNoteInput.value.trim()
  if (!val) return
  demoTasks.value.unshift({ id: Date.now(), title: val, tag: 'Quick Note', eta: 'Now', done: false })
  quickNoteInput.value = ''
}

// 指挥台真实专注计时器
const timerSeconds = ref(25 * 60)
const timerRunning = ref(false)
let timerInterval = null
const formattedTimer = computed(() => {
  const m = String(Math.floor(timerSeconds.value / 60)).padStart(2, '0')
  const s = String(timerSeconds.value % 60).padStart(2, '0')
  return `${m}:${s}`
})
function toggleTimer() {
  if (timerRunning.value) {
    clearInterval(timerInterval)
    timerRunning.value = false
  } else {
    timerRunning.value = true
    timerInterval = setInterval(() => {
      if (timerSeconds.value > 0) timerSeconds.value--
      else toggleTimer()
    }, 1000)
  }
}
function resetTimer() {
  clearInterval(timerInterval)
  timerRunning.value = false
  timerSeconds.value = 25 * 60
}

// 学术智研台文献对比矩阵
const matrixDimensions = [
  { id: 'method', label: 'Core Method' },
  { id: 'dataset', label: 'Dataset' },
  { id: 'metric', label: 'Main Metric' },
  { id: 'limit', label: 'Limitation' }
]
const activeMatrixDims = ref(['method', 'dataset', 'metric'])
const getDimLabel = (id) => matrixDimensions.find(d => d.id === id)?.label || id
function toggleMatrixDim(id) {
  if (activeMatrixDims.value.includes(id)) {
    if (activeMatrixDims.value.length > 1) {
      activeMatrixDims.value = activeMatrixDims.value.filter(d => d !== id)
    }
  } else {
    activeMatrixDims.value.push(id)
  }
}
const demoMatrixPapers = [
  {
    id: 1,
    title: 'Adaptive Prototype Network with Geodesic Distance',
    venue: 'TPAMI 2026',
    fields: { method: 'Riemannian Geodesic Metric', dataset: 'Mini-ImageNet / CWRU', metric: '94.8% (+3.1%)', limit: 'Graph build O(N²)' }
  },
  {
    id: 2,
    title: 'ProtoNet: Prototypical Networks for Few-shot Learning',
    venue: 'NeurIPS',
    fields: { method: 'Euclidean Class Centroids', dataset: 'Omniglot / Mini-ImageNet', metric: '68.2%', limit: 'Linear space assumption' }
  },
  {
    id: 3,
    title: 'Local-First RAG for Long-Context Scientific PDFs',
    venue: 'ACL 2026',
    fields: { method: 'Layout-Aware Chunking', dataset: 'SciBench-PDF', metric: 'F1 89.4', limit: 'Needs GPU for OCR' }
  }
]

// ==================== Bento 图标与特性详情弹窗 ====================
const featureIcons = [LayoutGrid, FolderKanban, Radar, Activity, FileText, PackageCheck]
const featureIconStyles = [
  'bg-slate-900 border-slate-800 text-white',
  'bg-indigo-50 border-indigo-100 text-indigo-600',
  'bg-cyan-50 border-cyan-100 text-cyan-600',
  'bg-emerald-50 border-emerald-100 text-emerald-600',
  'bg-amber-50 border-amber-100 text-amber-600',
  'bg-slate-100 border-slate-200 text-slate-700'
]
const activeFeatureModal = ref(null)
const openFeatureDetail = (item) => { activeFeatureModal.value = item }

// ==================== Ctrl+K 命令面板 ====================
const showCommandModal = ref(false)
const commandQuery = ref('')
const commandInputRef = ref(null)

const commands = computed(() => [
  { id: 'ws', label: L.value.nav.workspace, icon: Monitor, action: () => scrollToId('workspace') },
  { id: 'ft', label: L.value.nav.features, icon: Sparkles, action: () => scrollToId('features') },
  { id: 'ar', label: L.value.nav.architecture, icon: ShieldCheck, action: () => scrollToId('architecture') },
  { id: 'rl', label: L.value.nav.releases, icon: Rocket, action: () => scrollToId('releases') },
  { id: 'hs', label: L.value.releases.history, icon: History, action: () => { showHistoryModal.value = true } },
  { id: 'fq', label: L.value.footer.faq, icon: HelpCircle, action: () => { showFaqModal.value = true } },
  { id: 'pr', label: L.value.footer.privacy, icon: ShieldCheck, action: () => { showPrivacyModal.value = true } }
])

const filteredCommands = computed(() => {
  const q = commandQuery.value.trim().toLowerCase()
  if (!q) return commands.value
  return commands.value.filter(c => c.label.toLowerCase().includes(q))
})

function openCommandPalette() {
  showCommandModal.value = true
  commandQuery.value = ''
  nextTick(() => commandInputRef.value?.focus())
}
function executeCommand(cmd) {
  showCommandModal.value = false
  cmd.action()
}

// ==================== 其余弹窗与 Bug 管理 ====================
const showHistoryModal = ref(false)
const showBugsModal = ref(false)
const showFaqModal = ref(false)
const showPrivacyModal = ref(false)
const openFaqIdx = ref(0)

const currentKnownBugs = ref(knownBugsData)
const filteredBugs = computed(() => currentKnownBugs.value.filter(b => b.platforms.includes('all') || b.platforms.includes(selectedPlatform.value)))
const getBugTitle = (b) => b.i18n?.[currentLang.value]?.title || b.i18n?.['zh-CN']?.title || b.title || ''
const getBugWorkaround = (b) => b.i18n?.[currentLang.value]?.workaround || b.i18n?.['zh-CN']?.workaround || ''
const getBugStatusLabel = (s) => bugStatusConfig[s]?.i18n?.[currentLang.value] || bugStatusConfig[s]?.i18n?.['zh-CN'] || s
const getBugStatusColor = (s) => bugStatusConfig[s]?.color || 'bg-slate-50 text-slate-600 border-slate-200'

// ==================== Toast、粒子、统计与快捷键 ====================
const toastVisible = ref(false)
const toastMsg = ref('')
let toastTimer = null
function showToast(msg) {
  toastMsg.value = msg
  toastVisible.value = true
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { toastVisible.value = false }, 4000)
}

const particles = Array.from({ length: 36 }, (_, i) => ({
  id: i,
  style: {
    left: `${Math.random() * 100}%`,
    animationDelay: `${Math.random() * 8}s`,
    animationDuration: `${Math.random() * 10 + 10}s`
  }
}))

const visitCount = ref('...')
const downloadCount = ref('...')
const API_URL = 'https://www.nexusos.top/api/stats'

async function recordVisit() {
  try {
    const res = await fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'visit' }) })
    const data = await res.json()
    visitCount.value = data.visits.toLocaleString()
    downloadCount.value = data.downloads.toLocaleString()
  } catch {
    visitCount.value = '12,480'
    downloadCount.value = '3,920'
  }
}

async function recordDownload() {
  try {
    const curr = parseInt(String(downloadCount.value).replace(/,/g, '')) || 0
    downloadCount.value = (curr + 1).toLocaleString()
    await fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'download' }) })
  } catch {}
}

const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
const scrollToId = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

const mockupVisible = ref(false)
const mockupSection = ref(null)
let observer = null

function handleGlobalKeydown(e) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    openCommandPalette()
  } else if (e.key === 'Escape') {
    showCommandModal.value = false
    activeFeatureModal.value = null
  }
}

onMounted(() => {
  const saved = localStorage.getItem('user-lang')
  if (saved && ['zh-CN', 'zh-TW', 'en-US'].includes(saved)) {
    currentLang.value = saved
    locale.value = saved
  }
  recordVisit()
  window.addEventListener('keydown', handleGlobalKeydown)
  observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        mockupVisible.value = true
        observer.unobserve(entry.target)
      }
    })
  }, { threshold: 0.1 })
  if (mockupSection.value) observer.observe(mockupSection.value)
})

onUnmounted(() => {
  clearInterval(timerInterval)
  window.removeEventListener('keydown', handleGlobalKeydown)
  if (observer && mockupSection.value) observer.unobserve(mockupSection.value)
})
</script>

<style scoped>
.font-serif-zh {
  font-family: "Noto Serif SC", "Source Han Serif SC", "Songti SC", serif;
  letter-spacing: 0.02em;
}

.particle-bg {
  position: absolute;
  bottom: -10px;
  width: 3px;
  height: 3px;
  background: linear-gradient(135deg, #06b6d4, #6366f1);
  border-radius: 50%;
  opacity: 0;
  animation: float-up linear infinite;
}

@keyframes float-up {
  0% { transform: translateY(0) scale(0.6); opacity: 0; }
  15% { opacity: 0.55; }
  85% { opacity: 0.25; }
  100% { transform: translateY(-90vh) scale(1); opacity: 0; }
}
</style>