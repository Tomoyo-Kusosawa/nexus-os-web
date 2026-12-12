<template>
  <div
    class="h-screen w-screen overflow-hidden bg-white text-[#1d1d1f] selection:bg-indigo-100 selection:text-indigo-900 antialiased relative"
    @wheel.prevent="handleWheel"
    @touchstart="handleTouchStart"
    @touchend="handleTouchEnd"
  >
    <!-- ==================== 顶部极简毛玻璃导航 ==================== -->
    <header class="fixed top-0 left-0 right-0 z-50 h-14 bg-white/75 backdrop-blur-2xl border-b border-black/[0.05] transition-all">
      <div class="max-w-[1180px] mx-auto px-6 h-full flex items-center justify-between">
        <button @click="goToSlide(0)" class="flex items-center gap-2.5 cursor-pointer group">
          <NexusLogo customClass="w-7 h-7" />
          <span class="font-semibold text-[15px] tracking-tight text-[#1d1d1f]">NexusOS</span>
        </button>

        <div class="flex items-center gap-3">
          <!-- 语言切换 -->
          <div class="relative">
            <button
              @click="langDropdownOpen = !langDropdownOpen"
              @blur="closeLangDropdown"
              class="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-[#6e6e73] hover:text-[#1d1d1f] hover:bg-black/[0.04] transition-colors cursor-pointer"
            >
              <Globe class="w-3.5 h-3.5" />
              <span>{{ currentLangName }}</span>
              <ChevronDown class="w-3 h-3 opacity-60 transition-transform" :class="{ 'rotate-180': langDropdownOpen }" />
            </button>
            <transition
              enter-active-class="transition duration-150 ease-out"
              enter-from-class="opacity-0 scale-95 -translate-y-1"
              enter-to-class="opacity-100 scale-100 translate-y-0"
              leave-active-class="transition duration-100 ease-in"
              leave-from-class="opacity-100 scale-100"
              leave-to-class="opacity-0 scale-95"
            >
              <div
                v-if="langDropdownOpen"
                class="absolute right-0 mt-2 w-32 bg-white/95 backdrop-blur-2xl border border-black/[0.08] rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.12)] py-1.5 z-50 overflow-hidden"
              >
                <button
                  v-for="lang in languages"
                  :key="lang.code"
                  @mousedown.prevent="setLanguage(lang.code)"
                  class="w-full px-3.5 py-2 text-left text-xs flex items-center justify-between hover:bg-[#f5f5f7] transition-colors cursor-pointer"
                  :class="currentLang === lang.code ? 'text-indigo-600 font-semibold' : 'text-[#1d1d1f]'"
                >
                  <span>{{ lang.name }}</span>
                  <Check v-if="currentLang === lang.code" class="w-3.5 h-3.5 text-indigo-600" />
                </button>
              </div>
            </transition>
          </div>

          <button
            @click="goToSlide(4)"
            class="px-4 py-1.5 rounded-full bg-[#1d1d1f] text-white text-xs font-medium hover:bg-[#333336] transition-colors cursor-pointer"
          >
            {{ L.nav.getBtn }}
          </button>
        </div>
      </div>
    </header>

    <!-- ==================== 右侧全屏翻页指示点 ==================== -->
    <div class="fixed right-4 sm:right-6 top-1/2 -translate-y-1/2 z-40 hidden sm:flex flex-col items-center gap-3">
      <button
        v-for="(slide, idx) in totalSlides"
        :key="idx"
        @click="goToSlide(idx)"
        :title="slideNames[idx]"
        class="group p-1 cursor-pointer flex items-center justify-center"
      >
        <span
          class="block rounded-full transition-all duration-300"
          :class="currentSlide === idx
            ? 'w-2 h-6 bg-[#1d1d1f]'
            : 'w-2 h-2 bg-black/20 group-hover:bg-black/50'"
        ></span>
      </button>
    </div>

    <!-- ==================== 全屏滑动容器（5 个独立视窗） ==================== -->
    <div
      class="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
      :style="{ transform: `translateY(-${currentSlide * 100}vh)` }"
    >

      <!-- ========== SLIDE 0: Hero 首屏 ========== -->
      <section class="h-screen w-full shrink-0 pt-14 px-6 bg-white relative flex flex-col justify-center items-center overflow-hidden">
        <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[460px] bg-gradient-to-b from-cyan-100/50 via-indigo-100/35 to-transparent rounded-full blur-[110px] pointer-events-none"></div>

        <div class="relative z-10 max-w-4xl mx-auto text-center">
          <button
            @click="goToSlide(4)"
            class="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-indigo-600 mb-6 hover:opacity-80 transition-opacity cursor-pointer"
          >
            <span>{{ hasUpcomingRelease ? L.hero.upcomingEyebrow : L.hero.releasedEyebrow }}</span>
            <ArrowRight class="w-3.5 h-3.5" />
          </button>

          <h1
            class="tracking-tight text-[#1d1d1f] mb-6 leading-[1.08]"
            :class="currentLang === 'en-US'
              ? 'text-5xl sm:text-6xl lg:text-[4.75rem] font-bold tracking-[-0.03em]'
              : 'text-4xl sm:text-6xl lg:text-[4.6rem] font-bold tracking-[-0.02em]'"
          >
            {{ L.hero.title }}
          </h1>

          <p class="text-base sm:text-2xl text-[#6e6e73] font-normal max-w-2xl mx-auto leading-relaxed mb-10">
            {{ L.hero.subtitle }}
          </p>

          <div class="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <template v-if="latestAvailableRelease && getDownloadUrl(latestAvailableRelease, selectedPlatform)">
              <a
                :href="getDownloadUrl(latestAvailableRelease, selectedPlatform)"
                @click="recordDownload"
                target="_blank"
                class="inline-flex items-center justify-center gap-2 rounded-full bg-[#1d1d1f] text-white px-7 py-3.5 text-sm font-medium hover:bg-[#333336] transition-all shadow-[0_8px_24px_rgba(0,0,0,0.12)]"
              >
                <Download class="w-4 h-4 text-cyan-300" />
                <span>{{ L.hero.downloadFor }} {{ getPlatformName(selectedPlatform) }}</span>
              </a>
            </template>
            <template v-else>
              <button
                @click="showToast(L.hero.reserveToast.replace('{platform}', getPlatformName(selectedPlatform)))"
                class="inline-flex items-center justify-center gap-2 rounded-full bg-[#1d1d1f] text-white px-7 py-3.5 text-sm font-medium hover:bg-[#333336] transition-all shadow-[0_8px_24px_rgba(0,0,0,0.12)] cursor-pointer"
              >
                <Download class="w-4 h-4 text-cyan-300" />
                <span>{{ L.hero.reserveFor }} {{ getPlatformName(selectedPlatform) }}</span>
              </button>
            </template>

            <button
              @click="goToSlide(1)"
              class="inline-flex items-center justify-center gap-1.5 rounded-full px-6 py-3.5 text-sm font-medium text-indigo-600 hover:bg-indigo-50/70 transition-colors cursor-pointer"
            >
              <span>{{ L.hero.exploreStage }}</span>
              <ChevronRight class="w-4 h-4" />
            </button>
          </div>

          <div class="inline-flex items-center gap-1 p-1 rounded-full bg-[#f5f5f7]">
            <button
              v-for="plat in platforms"
              :key="plat.id"
              @click="selectedPlatform = plat.id"
              class="px-3.5 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer"
              :class="selectedPlatform === plat.id ? 'bg-white text-[#1d1d1f] shadow-xs' : 'text-[#6e6e73] hover:text-[#1d1d1f]'"
            >
              <component :is="plat.icon" class="w-3.5 h-3.5" />
              <span>{{ plat.name }}</span>
            </button>
          </div>
        </div>

        <button
          @click="goToSlide(1)"
          class="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-[#86868b] hover:text-[#1d1d1f] transition-colors cursor-pointer animate-bounce"
        >
          <span class="text-[10px] font-medium tracking-widest uppercase">Scroll</span>
          <ChevronDown class="w-4 h-4" />
        </button>
      </section>

      <!-- ========== SLIDE 1: 巨幅交互工作台演示 ========== -->
      <section class="h-screen w-full shrink-0 pt-14 px-4 sm:px-8 bg-[#f5f5f7] flex flex-col justify-center overflow-hidden">
        <div class="max-w-[1140px] w-full mx-auto">
          <div class="rounded-[1.75rem] border border-black/[0.08] bg-white/80 p-2 sm:p-2.5 shadow-[0_32px_90px_-20px_rgba(15,23,42,0.14)]">
            <div class="rounded-[1.35rem] bg-white border border-black/[0.06] overflow-hidden flex flex-col">

              <!-- 窗口顶栏 -->
              <div class="h-11 px-5 bg-[#fbfbfd] border-b border-black/[0.05] flex items-center justify-between gap-4 shrink-0">
                <div class="flex items-center gap-2 w-24">
                  <span class="w-3 h-3 rounded-full bg-[#ff5f57]"></span>
                  <span class="w-3 h-3 rounded-full bg-[#febc2e]"></span>
                  <span class="w-3 h-3 rounded-full bg-[#28c840]"></span>
                </div>

                <!-- 课题切换（真实联动） -->
                <div class="flex items-center gap-2 px-3 py-1 rounded-full bg-[#f5f5f7] text-xs font-medium text-[#1d1d1f]">
                  <FolderKanban class="w-3.5 h-3.5 text-indigo-600" />
                  <select v-model="activeProject" class="bg-transparent outline-none cursor-pointer font-medium">
                    <option value="cvpr">CVPR 2027 · Manifold Learning</option>
                    <option value="neurips">NeurIPS · Local RAG Agent</option>
                    <option value="thesis">PhD Thesis · Chapter 3</option>
                  </select>
                </div>

                <div class="w-24 flex justify-end">
                  <span class="text-[11px] font-mono text-[#86868b]">v1.1.0</span>
                </div>
              </div>

              <!-- 窗口主体 -->
              <div class="flex flex-col md:flex-row h-[calc(100vh-150px)] max-h-[560px] min-h-[430px]">
                <aside class="w-full md:w-52 shrink-0 bg-[#fbfbfd] border-b md:border-b-0 md:border-r border-black/[0.05] p-3 flex flex-row md:flex-col gap-1 overflow-x-auto">
                  <button
                    v-for="tab in stageTabs"
                    :key="tab.id"
                    @click="activeTab = tab.id"
                    class="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all shrink-0 whitespace-nowrap cursor-pointer text-left"
                    :class="activeTab === tab.id
                      ? 'bg-white text-[#1d1d1f] shadow-[0_2px_8px_rgba(0,0,0,0.06)] ring-1 ring-black/[0.04]'
                      : 'text-[#6e6e73] hover:text-[#1d1d1f] hover:bg-black/[0.03]'"
                  >
                    <component :is="tab.icon" class="w-4 h-4 shrink-0" :class="activeTab === tab.id ? 'text-indigo-600' : 'text-[#86868b]'" />
                    <span>{{ L.stage.tabs[tab.id] }}</span>
                  </button>

                  <div class="hidden md:block mt-auto px-3 py-2.5 rounded-xl bg-[#f5f5f7] text-[11px] text-[#6e6e73]">
                    <div class="flex items-center gap-1.5 font-medium text-[#1d1d1f] mb-0.5">
                      <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Local Vault
                    </div>
                    <div class="font-mono text-[10px] truncate">~/.nexusos/{{ activeProject }}</div>
                  </div>
                </aside>

                <div class="flex-1 bg-white overflow-hidden relative">

                  <!-- 1. 科研指挥台 -->
                  <div v-show="activeTab === 'dashboard'" class="h-full p-5 sm:p-6 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-5 bg-[#fbfbfd]/50">
                    <div class="lg:col-span-8 bg-white rounded-2xl border border-black/[0.06] p-5 flex flex-col">
                      <div class="flex items-center justify-between mb-4">
                        <div class="flex items-center gap-2">
                          <h3 class="text-sm font-semibold text-[#1d1d1f]">{{ L.stage.dashboard.p0Title }}</h3>
                          <span class="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600">{{ activeProject.toUpperCase() }}</span>
                        </div>
                        <span class="text-xs font-mono text-[#86868b]">{{ completedTaskCount }} / {{ currentProjectTasks.length }}</span>
                      </div>
                      <div class="space-y-2 flex-1">
                        <label
                          v-for="task in currentProjectTasks"
                          :key="task.id"
                          class="flex items-center gap-3 p-3 rounded-xl transition-all cursor-pointer"
                          :class="task.done ? 'bg-[#f5f5f7]/60 text-[#86868b] line-through' : 'bg-[#fbfbfd] hover:bg-[#f5f5f7] text-[#1d1d1f]'"
                        >
                          <input type="checkbox" v-model="task.done" class="rounded-full border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer" />
                          <span class="text-xs sm:text-sm font-medium flex-1">{{ task.title }}</span>
                          <span class="text-[11px] text-[#86868b]">{{ task.eta }}</span>
                        </label>
                      </div>
                      <div class="mt-4 pt-3 border-t border-black/[0.05] flex gap-2">
                        <input
                          v-model="quickNoteInput"
                          @keyup.enter="addQuickTask"
                          type="text"
                          :placeholder="L.stage.dashboard.placeholder"
                          class="flex-1 text-xs bg-[#f5f5f7] rounded-full px-4 py-2 outline-none focus:ring-2 focus:ring-indigo-500/20"
                        />
                        <button @click="addQuickTask" class="px-4 py-2 rounded-full bg-[#1d1d1f] text-white text-xs font-medium hover:bg-[#333336] cursor-pointer">
                          {{ L.stage.dashboard.add }}
                        </button>
                      </div>
                    </div>

                    <div class="lg:col-span-4 flex flex-col gap-4">
                      <div class="bg-white rounded-2xl border border-black/[0.06] p-5 text-center">
                        <div class="text-[11px] font-medium text-[#86868b] mb-1.5">{{ L.stage.dashboard.timer }}</div>
                        <div class="text-3xl font-semibold font-mono tracking-tight text-[#1d1d1f] mb-4">{{ formattedTimer }}</div>
                        <div class="flex gap-2">
                          <button
                            @click="toggleTimer"
                            class="flex-1 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer"
                            :class="timerRunning ? 'bg-amber-50 text-amber-700' : 'bg-indigo-600 text-white hover:bg-indigo-700'"
                          >
                            {{ timerRunning ? L.stage.dashboard.pause : L.stage.dashboard.start }}
                          </button>
                          <button @click="resetTimer" class="px-3.5 py-2 rounded-full text-xs font-medium bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#e8e8ed] cursor-pointer">
                            {{ L.stage.dashboard.reset }}
                          </button>
                        </div>
                      </div>

                      <div class="bg-white rounded-2xl border border-black/[0.06] p-5 flex-1 flex flex-col justify-between">
                        <div class="text-xs font-semibold text-[#1d1d1f] mb-2">{{ L.stage.dashboard.deadlines }}</div>
                        <div class="space-y-2.5 text-xs">
                          <div class="flex justify-between items-center">
                            <span class="font-medium text-[#1d1d1f]">ICML 2027</span>
                            <span class="font-mono text-rose-600 font-semibold">42d</span>
                          </div>
                          <div class="flex justify-between items-center">
                            <span class="font-medium text-[#1d1d1f]">ACL 2027</span>
                            <span class="font-mono text-indigo-600 font-semibold">68d</span>
                          </div>
                          <div class="flex justify-between items-center">
                            <span class="font-medium text-[#1d1d1f]">NeurIPS 2027</span>
                            <span class="font-mono text-[#86868b]">154d</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- 2. 学术智研台（支持增删维度 + 一键拉取 arXiv 论文） -->
                  <div v-show="activeTab === 'research'" class="h-full p-5 sm:p-6 overflow-y-auto flex flex-col">
                    <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <div>
                        <h3 class="text-sm font-semibold text-[#1d1d1f]">{{ L.stage.research.title }}</h3>
                        <p class="text-xs text-[#6e6e73] mt-0.5">{{ L.stage.research.desc }}</p>
                      </div>
                      <button
                        @click="importArxivPaper"
                        :disabled="arxivImported"
                        class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer"
                        :class="arxivImported ? 'bg-emerald-50 text-emerald-700' : 'bg-[#1d1d1f] text-white hover:bg-[#333336]'"
                      >
                        <Plus v-if="!arxivImported" class="w-3.5 h-3.5" />
                        <Check v-else class="w-3.5 h-3.5" />
                        <span>{{ arxivImported ? L.stage.research.imported : L.stage.research.importBtn }}</span>
                      </button>
                    </div>

                    <div class="flex flex-wrap gap-1.5 mb-3">
                      <button
                        v-for="dim in matrixDimensions"
                        :key="dim.id"
                        @click="toggleMatrixDim(dim.id)"
                        class="px-3 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer"
                        :class="activeMatrixDims.includes(dim.id) ? 'bg-indigo-600 text-white' : 'bg-[#f5f5f7] text-[#6e6e73] hover:text-[#1d1d1f]'"
                      >
                        {{ activeMatrixDims.includes(dim.id) ? '✓ ' : '+ ' }}{{ dim.label }}
                      </button>
                    </div>

                    <div class="rounded-2xl border border-black/[0.06] overflow-x-auto flex-1">
                      <table class="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr class="bg-[#fbfbfd] border-b border-black/[0.05] text-[#86868b]">
                            <th class="py-3 px-4 font-medium">Paper</th>
                            <th v-for="dimId in activeMatrixDims" :key="dimId" class="py-3 px-4 font-medium">{{ getDimLabel(dimId) }}</th>
                          </tr>
                        </thead>
                        <tbody class="divide-y divide-black/[0.04]">
                          <tr v-for="paper in demoMatrixPapers" :key="paper.id" class="hover:bg-[#fbfbfd] transition-colors">
                            <td class="py-3 px-4 font-medium text-[#1d1d1f] max-w-[200px]">
                              <div class="truncate">{{ paper.title }}</div>
                              <span class="text-[10px] text-indigo-600 font-mono">{{ paper.venue }}</span>
                            </td>
                            <td v-for="dimId in activeMatrixDims" :key="dimId" class="py-3 px-4 text-[#6e6e73]">
                              {{ paper.fields[dimId] }}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <!-- 3. 本机实验台（全新可交互设计：实时运行脚本 + 曲线切换） -->
                  <div v-show="activeTab === 'lab'" class="h-full p-5 sm:p-6 overflow-y-auto flex flex-col gap-4 bg-[#fbfbfd]/60">
                    <!-- 顶部环境与运行控制条 -->
                    <div class="bg-white rounded-2xl border border-black/[0.06] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                      <div class="flex flex-wrap items-center gap-3 text-xs">
                        <span class="inline-flex items-center gap-1.5 font-mono text-[#1d1d1f] font-medium">
                          <span class="w-2 h-2 rounded-full" :class="labRunning ? 'bg-emerald-500 animate-pulse' : 'bg-slate-300'"></span>
                          RTX 4090 · {{ labRunning ? '18.6 GB' : '2.1 GB' }}
                        </span>
                        <span class="text-black/15">|</span>
                        <span class="font-mono text-[#6e6e73]">conda: torch24</span>
                        <span class="text-black/15 hidden sm:inline">|</span>
                        <span class="hidden sm:inline-flex items-center gap-1 font-mono text-indigo-600">
                          <GitBranch class="w-3.5 h-3.5" /> exp/geodesic-v2
                        </span>
                      </div>

                      <button
                        @click="toggleLabRun"
                        class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer"
                        :class="labRunning ? 'bg-rose-50 text-rose-600 hover:bg-rose-100' : 'bg-[#1d1d1f] text-white hover:bg-[#333336]'"
                      >
                        <Square v-if="labRunning" class="w-3 h-3 fill-current" />
                        <Play v-else class="w-3 h-3 fill-current" />
                        <span>{{ labRunning ? L.stage.lab.stop : L.stage.lab.run }}</span>
                      </button>
                    </div>

                    <!-- 下方双栏：实时指标曲线 + 终端日志 -->
                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 min-h-0">
                      <!-- 曲线卡片 -->
                      <div class="lg:col-span-7 bg-white rounded-2xl border border-black/[0.06] p-4 flex flex-col">
                        <div class="flex items-center justify-between mb-3">
                          <div class="flex items-center gap-1 p-0.5 rounded-full bg-[#f5f5f7] text-[11px]">
                            <button
                              @click="labMetric = 'acc'"
                              class="px-2.5 py-1 rounded-full font-medium transition-all cursor-pointer"
                              :class="labMetric === 'acc' ? 'bg-white text-[#1d1d1f] shadow-2xs' : 'text-[#6e6e73]'"
                            >
                              Val Acc ({{ labAcc.toFixed(1) }}%)
                            </button>
                            <button
                              @click="labMetric === 'loss'"
                              class="px-2.5 py-1 rounded-full font-medium transition-all cursor-pointer"
                              :class="labMetric === 'loss' ? 'bg-white text-[#1d1d1f] shadow-2xs' : 'text-[#6e6e73]'"
                            >
                              Train Loss ({{ labLoss.toFixed(3) }})
                            </button>
                          </div>
                          <span class="text-[11px] font-mono text-[#86868b]">Epoch {{ labEpoch }}/100</span>
                        </div>

                        <div class="flex-1 bg-[#fbfbfd] rounded-xl p-3 flex items-center justify-center">
                          <svg viewBox="0 0 360 140" class="w-full h-full max-h-[180px]">
                            <g stroke="#e5e7eb" stroke-width="1" stroke-dasharray="3 3">
                              <line x1="15" y1="25" x2="345" y2="25" />
                              <line x1="15" y1="70" x2="345" y2="70" />
                              <line x1="15" y1="115" x2="345" y2="115" />
                            </g>
                            <path
                              v-if="labMetric === 'acc'"
                              d="M 15 115 Q 90 75, 175 48 T 280 30 T 345 22"
                              fill="none"
                              stroke="#10b981"
                              stroke-width="2.5"
                              stroke-linecap="round"
                            />
                            <path
                              v-else
                              d="M 15 24 Q 95 45, 175 82 T 280 108 T 345 118"
                              fill="none"
                              stroke="#6366f1"
                              stroke-width="2.5"
                              stroke-linecap="round"
                            />
                          </svg>
                        </div>
                      </div>

                      <!-- 终端日志卡片 -->
                      <div class="lg:col-span-5 bg-[#16181d] rounded-2xl p-4 text-slate-300 font-mono text-[11px] leading-relaxed flex flex-col overflow-hidden">
                        <div class="text-[10px] text-slate-500 border-b border-white/10 pb-2 mb-2 flex justify-between">
                          <span>train_agpn.py</span>
                          <span :class="labRunning ? 'text-emerald-400' : 'text-slate-500'">{{ labRunning ? '● running' : 'idle' }}</span>
                        </div>
                        <div class="space-y-1.5 overflow-y-auto flex-1">
                          <div v-for="(line, idx) in labLogs" :key="idx" :class="line.cls">{{ line.text }}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- 4. AI PDF 阅读器（划词三模式交互） -->
                  <div v-show="activeTab === 'reader'" class="h-full flex flex-col md:flex-row">
                    <div class="flex-1 p-6 overflow-y-auto border-b md:border-b-0 md:border-r border-black/[0.05]">
                      <div class="text-[11px] font-mono text-indigo-600 mb-2">IEEE TPAMI · Auto Metadata</div>
                      <h3 class="text-xl font-bold text-[#1d1d1f] mb-4 font-serif">Adaptive Prototype Network with Geodesic Distance</h3>
                      <p class="text-sm text-[#6e6e73] leading-relaxed mb-4">
                        In few-shot fault diagnosis, traditional Euclidean distance metrics often fail to capture the true underlying manifold structure of the feature space.
                      </p>
                      <div class="bg-indigo-50/80 border border-indigo-100 rounded-xl p-3 mb-3">
                        <p class="text-sm text-indigo-950 leading-relaxed mb-2.5">
                          We propose an adaptive generic prototype network (AGPN) that integrates geodesic distance along the learned Riemannian manifold.
                        </p>
                        <div class="flex flex-wrap gap-1.5">
                          <button
                            v-for="mode in ['translate', 'summarize', 'ask']"
                            :key="mode"
                            @click="readerAiMode = mode"
                            class="px-2.5 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer"
                            :class="readerAiMode === mode ? 'bg-[#1d1d1f] text-white' : 'bg-white text-[#1d1d1f] hover:bg-indigo-100/60'"
                          >
                            {{ L.stage.reader.modes[mode] }}
                          </button>
                        </div>
                      </div>
                    </div>

                    <div class="w-full md:w-72 bg-[#fbfbfd] p-5 space-y-3 overflow-y-auto">
                      <div class="text-xs font-semibold text-[#1d1d1f] flex items-center gap-1.5">
                        <Bot class="w-4 h-4 text-indigo-600" /> AI Assistant
                      </div>
                      <div class="bg-white rounded-xl p-4 border border-black/[0.05] text-xs text-[#1d1d1f] leading-relaxed">
                        {{ L.stage.reader.responses[readerAiMode] }}
                      </div>
                    </div>
                  </div>

                  <!-- 5. 论文工坊（Word <-> LaTeX 切换 + Preflight 体检） -->
                  <div v-show="activeTab === 'studio'" class="h-full flex flex-col">
                    <div class="px-5 py-2.5 bg-[#fbfbfd] border-b border-black/[0.05] flex items-center justify-between gap-3">
                      <div class="inline-flex p-0.5 rounded-full bg-[#f5f5f7] text-[11px]">
                        <button
                          @click="studioMode = 'latex'"
                          class="px-3 py-1 rounded-full font-medium cursor-pointer"
                          :class="studioMode === 'latex' ? 'bg-white text-[#1d1d1f] shadow-2xs' : 'text-[#6e6e73]'"
                        >
                          LaTeX
                        </button>
                        <button
                          @click="studioMode = 'word'"
                          class="px-3 py-1 rounded-full font-medium cursor-pointer"
                          :class="studioMode === 'word' ? 'bg-white text-[#1d1d1f] shadow-2xs' : 'text-[#6e6e73]'"
                        >
                          Word Sync
                        </button>
                      </div>

                      <button
                        @click="runPreflight"
                        class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer"
                        :class="preflightDone ? 'bg-emerald-50 text-emerald-700' : 'bg-[#1d1d1f] text-white hover:bg-[#333336]'"
                      >
                        <Check class="w-3 h-3" />
                        <span>{{ preflightDone ? L.stage.studio.preflightPassed : L.stage.studio.runPreflight }}</span>
                      </button>
                    </div>

                    <div class="flex-1 flex flex-col md:flex-row overflow-hidden">
                      <div v-if="studioMode === 'latex'" class="w-full md:w-1/2 bg-[#16181d] p-6 text-slate-300 font-mono text-xs leading-relaxed">
                        <div class="text-[10px] text-slate-500 mb-3">main.tex · SyncTeX</div>
                        <div class="space-y-2">
                          <div><span class="text-pink-400">\section</span>{<span class="text-emerald-300">Methodology</span>}</div>
                          <div>Given support set $S$, geodesic distance on $\mathcal{M}$:</div>
                          <div class="text-cyan-300">d_g(x_i, c_k) = \inf_\gamma \int_0^1 \|\dot{\gamma}(t)\| dt</div>
                        </div>
                      </div>
                      <div v-else class="w-full md:w-1/2 bg-white p-6 text-sm text-[#1d1d1f] border-r border-black/[0.05] space-y-3">
                        <div class="text-[10px] font-mono text-indigo-600">manuscript.docx · Live Two-Way Sync</div>
                        <h4 class="font-bold text-base">3. Methodology</h4>
                        <p class="text-xs text-[#6e6e73] leading-relaxed">Given support set S, the geodesic distance on the Riemannian manifold M is formulated with automatic equation & citation sync to LaTeX.</p>
                      </div>

                      <div class="w-full md:w-1/2 bg-[#f5f5f7] p-6 flex items-center justify-center">
                        <div class="w-full max-w-[260px] bg-white rounded-2xl shadow-md p-6 space-y-3">
                          <div class="text-xs font-bold font-serif text-center text-[#1d1d1f]">3. Methodology</div>
                          <div class="h-1.5 bg-[#f5f5f7] rounded w-full"></div>
                          <div class="h-1.5 bg-[#f5f5f7] rounded w-4/5"></div>
                          <div class="py-3 px-2 bg-[#fbfbfd] rounded-xl text-center font-serif italic text-xs text-[#1d1d1f]">
                            d<sub>g</sub>(x<sub>i</sub>, c<sub>k</sub>) = inf ∫ ||γ'(t)|| dt
                          </div>
                          <div class="text-[10px] font-medium text-center pt-1" :class="preflightDone ? 'text-emerald-600' : 'text-[#86868b]'">
                            {{ preflightDone ? '✓ 0 Warnings · Refs & Figs Verified' : 'SyncTeX Ready' }}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ========== SLIDE 2: 六大核心进化（紧凑 3x2 网格） ========== -->
      <section class="h-screen w-full shrink-0 pt-14 px-6 bg-white flex flex-col justify-center overflow-hidden">
        <div class="max-w-[1140px] w-full mx-auto">
          <div class="mb-7 sm:mb-8">
            <h2 class="text-2xl sm:text-4xl font-bold tracking-tight text-[#1d1d1f] mb-1.5">
              {{ L.highlights.title }}
            </h2>
            <p class="text-sm sm:text-base text-[#6e6e73]">
              {{ L.highlights.subtitle }}
            </p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div
              v-for="(card, idx) in L.highlights.cards"
              :key="card.id"
              @click="activeFeatureModal = card"
              class="rounded-2xl bg-[#f5f5f7] hover:bg-white border border-transparent hover:border-black/[0.08] p-5 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_16px_40px_-12px_rgba(0,0,0,0.08)] hover:-translate-y-0.5 cursor-pointer group"
            >
              <div class="flex items-center justify-between mb-4">
                <div class="w-9 h-9 rounded-xl bg-white flex items-center justify-center text-[#1d1d1f] shadow-2xs group-hover:bg-[#1d1d1f] group-hover:text-white transition-colors">
                  <component :is="highlightIcons[idx]" class="w-4 h-4" />
                </div>
                <span class="w-7 h-7 rounded-full bg-white/80 flex items-center justify-center text-[#6e6e73] group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                  <Plus class="w-3.5 h-3.5" />
                </span>
              </div>

              <div>
                <div class="text-[11px] font-semibold text-indigo-600 mb-1">{{ card.kicker }}</div>
                <h3 class="text-base sm:text-lg font-bold tracking-tight text-[#1d1d1f] mb-1.5 leading-snug">
                  {{ card.title }}
                </h3>
                <p class="text-xs sm:text-[13px] text-[#6e6e73] leading-relaxed">
                  {{ card.desc }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ========== SLIDE 3: 生态兼容视角（融入你的工作流） ========== -->
      <section class="h-screen w-full shrink-0 pt-14 px-6 bg-[#f5f5f7] flex flex-col justify-center overflow-hidden">
        <div class="max-w-[1040px] w-full mx-auto">
          <div class="max-w-3xl mx-auto text-center mb-14 sm:mb-16">
            <h2 class="text-3xl sm:text-5xl font-bold tracking-tight text-[#1d1d1f] mb-5 leading-[1.12]">
              {{ L.ecosystem.title }}
            </h2>
            <p class="text-base sm:text-lg text-[#6e6e73] leading-relaxed">
              {{ L.ecosystem.subtitle }}
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div
              v-for="(item, i) in L.ecosystem.pillars"
              :key="i"
              class="rounded-[1.75rem] bg-white p-7 sm:p-8 shadow-[0_12px_36px_-15px_rgba(0,0,0,0.05)] flex flex-col justify-between"
            >
              <div class="text-xs font-mono font-semibold text-indigo-600 mb-4">0{{ i + 1 }}</div>
              <div>
                <h3 class="text-xl font-bold tracking-tight text-[#1d1d1f] mb-2">{{ item.name }}</h3>
                <p class="text-sm text-[#6e6e73] leading-relaxed">{{ item.desc }}</p>
              </div>
            </div>
          </div>

          <div class="mt-12 text-center">
            <button
              @click="showPrivacyModal = true"
              class="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:underline cursor-pointer"
            >
              <span>{{ L.ecosystem.privacyLink }}</span>
              <ChevronRight class="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <!-- ========== SLIDE 4: 下载与页脚 ========== -->
      <section class="h-screen w-full shrink-0 pt-14 bg-white flex flex-col justify-between overflow-hidden">
        <div class="flex-1 flex items-center justify-center px-6">
          <div class="max-w-[880px] w-full rounded-[2rem] bg-[#f5f5f7] p-7 sm:p-10">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-black/[0.06]">
              <div>
                <div class="text-xs font-semibold text-indigo-600 mb-1">
                  {{ latestRelease?.version || 'v1.1.0' }} · {{ latestRelease?.date || '2026-12-20' }}
                </div>
                <h2 class="text-2xl sm:text-3xl font-bold tracking-tight text-[#1d1d1f]">
                  {{ L.download.title }}
                </h2>
              </div>

              <div class="inline-flex items-center gap-1 p-1 rounded-full bg-white self-start">
                <button
                  v-for="plat in platforms"
                  :key="plat.id"
                  @click="selectedPlatform = plat.id"
                  class="px-3.5 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer"
                  :class="selectedPlatform === plat.id ? 'bg-[#1d1d1f] text-white' : 'text-[#6e6e73] hover:text-[#1d1d1f]'"
                >
                  <component :is="plat.icon" class="w-3.5 h-3.5" />
                  <span>{{ plat.name }}</span>
                </button>
              </div>
            </div>

            <ul class="py-6 space-y-2.5 text-xs sm:text-sm text-[#424245] leading-relaxed">
              <li v-for="(item, idx) in getReleaseHighlights(latestRelease).slice(0, 5)" :key="idx" class="flex items-start gap-2.5">
                <Check class="w-4 h-4 text-indigo-600 mt-0.5 shrink-0" />
                <span v-html="item"></span>
              </li>
            </ul>

            <div class="pt-5 border-t border-black/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div class="flex items-center gap-4 text-xs font-medium text-[#6e6e73]">
                <button @click="showHistoryModal = true" class="hover:text-[#1d1d1f] transition-colors cursor-pointer">{{ L.download.history }}</button>
                <span class="text-black/15">·</span>
                <button @click="showBugsModal = true" class="hover:text-[#1d1d1f] transition-colors cursor-pointer">{{ L.download.knownBugs }} ({{ filteredBugs.length }})</button>
                <span class="text-black/15">·</span>
                <button @click="showFaqModal = true" class="hover:text-[#1d1d1f] transition-colors cursor-pointer">FAQ</button>
              </div>

              <template v-if="latestRelease && isReleaseAvailable(latestRelease) && getDownloadUrl(latestRelease, selectedPlatform)">
                <a
                  :href="getDownloadUrl(latestRelease, selectedPlatform)"
                  @click="recordDownload"
                  target="_blank"
                  class="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#1d1d1f] text-white px-7 py-3 text-sm font-medium hover:bg-[#333336] transition-colors"
                >
                  <Download class="w-4 h-4 text-cyan-300" />
                  <span>{{ L.hero.downloadFor }} {{ getPlatformName(selectedPlatform) }}</span>
                </a>
              </template>
              <template v-else>
                <button
                  @click="showToast(L.download.upcomingToast)"
                  class="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#1d1d1f] text-white px-7 py-3 text-sm font-medium hover:bg-[#333336] transition-colors cursor-pointer"
                >
                  <Download class="w-4 h-4 text-cyan-300" />
                  <span>{{ latestRelease?.version || 'v1.1.0' }} · {{ L.download.comingSoon }}</span>
                </button>
              </template>
            </div>
          </div>
        </div>

        <footer class="border-t border-black/[0.06] py-5 px-6 shrink-0">
          <div class="max-w-[1140px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6e6e73]">
            <div class="flex items-center gap-2">
              <NexusLogo customClass="w-5 h-5" />
              <span class="font-semibold text-[#1d1d1f]">NexusOS</span>
              <span class="text-black/20">|</span>
              <span>© 2026 NexusOS</span>
            </div>
            <div class="flex flex-wrap items-center gap-5">
              <a href="https://github.com/Tomoyo-Kusosawa/NexusOS/issues" target="_blank" class="hover:text-[#1d1d1f]">GitHub</a>
              <a href="mailto:support@nexusos.top" class="hover:text-[#1d1d1f]">support@nexusos.top</a>
              <button @click="showPrivacyModal = true" class="hover:text-[#1d1d1f] cursor-pointer">{{ L.footer.privacy }}</button>
              <span class="font-mono text-[11px] text-[#86868b]">{{ visitCount }} views · {{ downloadCount }} downloads</span>
            </div>
          </div>
        </footer>
      </section>
    </div>

    <!-- ==================== 弹窗：特性深度详情 ==================== -->
    <Teleport to="body">
      <div v-if="activeFeatureModal" class="fixed inset-0 z-[110] bg-black/35 backdrop-blur-md flex items-center justify-center p-4" @click.self="activeFeatureModal = null">
        <div class="bg-white rounded-[2rem] w-full max-w-xl p-8 sm:p-10 shadow-2xl relative">
          <button @click="activeFeatureModal = null" class="absolute top-6 right-6 w-8 h-8 rounded-full bg-[#f5f5f7] flex items-center justify-center text-[#6e6e73] hover:text-[#1d1d1f] cursor-pointer">
            <X class="w-4 h-4" />
          </button>
          <div class="text-xs font-semibold text-indigo-600 mb-2">{{ activeFeatureModal.kicker }}</div>
          <h3 class="text-2xl sm:text-3xl font-bold tracking-tight text-[#1d1d1f] mb-4">{{ activeFeatureModal.title }}</h3>
          <p class="text-sm sm:text-base text-[#6e6e73] leading-relaxed mb-6">{{ activeFeatureModal.desc }}</p>
          <ul class="space-y-3 bg-[#f5f5f7] rounded-2xl p-5 text-sm text-[#1d1d1f]">
            <li v-for="(d, i) in activeFeatureModal.details" :key="i" class="flex items-start gap-2.5">
              <Check class="w-4 h-4 text-indigo-600 mt-1 shrink-0" />
              <span>{{ d }}</span>
            </li>
          </ul>
        </div>
      </div>
    </Teleport>

    <!-- ==================== 弹窗：历史版本 ==================== -->
    <Teleport to="body">
      <div v-if="showHistoryModal" class="fixed inset-0 z-[110] bg-black/35 backdrop-blur-md flex items-center justify-center p-4" @click.self="showHistoryModal = false">
        <div class="bg-white rounded-[2rem] w-full max-w-2xl max-h-[82vh] flex flex-col shadow-2xl overflow-hidden">
          <header class="px-6 sm:px-8 py-5 border-b border-black/[0.06] flex flex-wrap items-center justify-between gap-3 shrink-0 bg-[#fbfbfd]">
            <h3 class="text-lg font-bold text-[#1d1d1f]">{{ L.download.history }}</h3>
            <div class="flex items-center gap-2">
              <div class="p-0.5 bg-[#f5f5f7] rounded-full flex items-center text-[11px]">
                <button
                  v-for="plat in platforms"
                  :key="plat.id"
                  @click="selectedPlatform = plat.id"
                  class="px-2.5 py-1 rounded-full font-medium transition-all cursor-pointer"
                  :class="selectedPlatform === plat.id ? 'bg-white text-[#1d1d1f] shadow-2xs' : 'text-[#6e6e73]'"
                >
                  {{ plat.name }}
                </button>
              </div>
              <button @click="showHistoryModal = false" class="w-8 h-8 rounded-full bg-[#f5f5f7] flex items-center justify-center cursor-pointer"><X class="w-4 h-4" /></button>
            </div>
          </header>

          <div class="p-6 sm:p-8 overflow-y-auto space-y-8 flex-1">
            <div v-for="r in visibleReleaseHistory" :key="r.version" class="border-l-2 border-black/[0.08] pl-5 relative">
              <div class="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full" :class="r.isLatest ? 'bg-indigo-600' : 'bg-black/20'"></div>

              <div class="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <h4 class="font-bold text-[#1d1d1f] flex items-center gap-2">
                    <span>{{ r.version }}</span>
                    <span v-if="r.isLatest" class="px-2 py-0.5 text-[10px] font-semibold rounded-full bg-indigo-50 text-indigo-600">Latest</span>
                  </h4>
                  <span class="text-xs text-[#86868b]">{{ r.date }}</span>
                </div>

                <div>
                  <template v-if="getDownloadUrl(r, selectedPlatform) && isReleaseAvailable(r)">
                    <a
                      :href="getDownloadUrl(r, selectedPlatform)"
                      @click="recordDownload"
                      target="_blank"
                      class="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1d1d1f] hover:text-indigo-600 bg-[#f5f5f7] hover:bg-indigo-50 px-3.5 py-1.5 rounded-full transition-colors"
                    >
                      <Download class="w-3.5 h-3.5" />
                      <span>{{ L.historyModal.downloadPkg }} ({{ getPlatformName(selectedPlatform) }})</span>
                    </a>
                  </template>
                  <template v-else-if="getDownloadUrl(r, selectedPlatform) && !isReleaseAvailable(r)">
                    <button
                      @click="showToast(L.historyModal.stayTunedToast.replace('{version}', r.version))"
                      class="text-xs font-medium text-[#86868b] bg-[#f5f5f7] px-3.5 py-1.5 rounded-full cursor-not-allowed"
                    >
                      {{ L.download.comingSoon }}
                    </button>
                  </template>
                  <template v-else>
                    <button
                      @click="showToast(L.historyModal.archivedToast)"
                      class="text-xs font-medium text-[#86868b] bg-[#f5f5f7] px-3.5 py-1.5 rounded-full cursor-pointer"
                    >
                      {{ selectedPlatform === 'windows' ? L.historyModal.archived : L.historyModal.noPkg }}
                    </button>
                  </template>
                </div>
              </div>

              <ul class="space-y-1.5 text-xs sm:text-sm text-[#6e6e73] leading-relaxed">
                <li v-for="(n, i) in getReleaseFullNotes(r)" :key="i" class="flex items-start gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-black/20 mt-2 shrink-0"></span>
                  <span v-html="n"></span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- ==================== 弹窗：已知问题 ==================== -->
    <Teleport to="body">
      <div v-if="showBugsModal" class="fixed inset-0 z-[110] bg-black/35 backdrop-blur-md flex items-center justify-center p-4" @click.self="showBugsModal = false">
        <div class="bg-white rounded-[2rem] w-full max-w-2xl max-h-[82vh] flex flex-col shadow-2xl overflow-hidden">
          <header class="px-6 sm:px-8 py-5 border-b border-black/[0.06] flex flex-wrap items-center justify-between gap-3 bg-[#fbfbfd]">
            <h3 class="text-lg font-bold text-[#1d1d1f]">{{ L.download.knownBugs }}</h3>
            <div class="flex items-center gap-2">
              <div class="p-0.5 bg-[#f5f5f7] rounded-full flex items-center text-[11px]">
                <button
                  v-for="plat in platforms"
                  :key="plat.id"
                  @click="selectedPlatform = plat.id"
                  class="px-2.5 py-1 rounded-full font-medium transition-all cursor-pointer"
                  :class="selectedPlatform === plat.id ? 'bg-white text-[#1d1d1f] shadow-2xs' : 'text-[#6e6e73]'"
                >
                  {{ plat.name }}
                </button>
              </div>
              <button @click="showBugsModal = false" class="w-8 h-8 rounded-full bg-[#f5f5f7] flex items-center justify-center cursor-pointer"><X class="w-4 h-4" /></button>
            </div>
          </header>

          <div class="p-6 sm:p-8 overflow-y-auto space-y-4 flex-1">
            <div class="flex items-center justify-between gap-3 p-4 rounded-2xl bg-[#f5f5f7] text-xs text-[#6e6e73]">
              <span>{{ L.bugsModal.tip }} ({{ getPlatformName(selectedPlatform) }})</span>
              <a
                href="https://github.com/Tomoyo-Kusosawa/NexusOS/issues/new"
                target="_blank"
                class="shrink-0 px-3 py-1.5 rounded-full bg-[#1d1d1f] text-white font-medium hover:bg-[#333336]"
              >
                {{ L.bugsModal.submitIssue }}
              </a>
            </div>

            <div v-if="filteredBugs.length === 0" class="text-center py-10 text-sm text-[#86868b]">{{ L.common.noBugs }}</div>

            <div v-for="bug in filteredBugs" :key="bug.id" class="p-4 rounded-2xl border border-black/[0.06] bg-white space-y-2">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2">
                  <span class="font-mono text-xs text-[#86868b]">#{{ bug.id }}</span>
                  <span class="text-sm font-semibold text-[#1d1d1f]">{{ getBugTitle(bug) }}</span>
                  <span class="text-[10px] font-mono text-[#86868b]">{{ bug.version }}</span>
                </div>
                <span :class="['px-2 py-0.5 rounded-full text-[10px] font-semibold border', getBugStatusColor(bug.status)]">
                  {{ getBugStatusLabel(bug.status) }}
                </span>
              </div>
              <div v-if="getBugWorkaround(bug)" class="text-xs text-amber-900 bg-amber-50/70 p-3 rounded-xl leading-relaxed">
                <span class="font-semibold">{{ L.bugsModal.workaround }}：</span>{{ getBugWorkaround(bug) }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- ==================== 弹窗：FAQ ==================== -->
    <Teleport to="body">
      <div v-if="showFaqModal" class="fixed inset-0 z-[110] bg-black/35 backdrop-blur-md flex items-center justify-center p-4" @click.self="showFaqModal = false">
        <div class="bg-white rounded-[2rem] w-full max-w-2xl max-h-[82vh] flex flex-col shadow-2xl overflow-hidden">
          <header class="px-8 py-5 border-b border-black/[0.06] flex items-center justify-between bg-[#fbfbfd]">
            <h3 class="text-lg font-bold text-[#1d1d1f]">{{ L.faqTitle }}</h3>
            <button @click="showFaqModal = false" class="w-8 h-8 rounded-full bg-[#f5f5f7] flex items-center justify-center cursor-pointer"><X class="w-4 h-4" /></button>
          </header>
          <div class="p-8 overflow-y-auto space-y-6 flex-1">
            <div v-for="(f, i) in L.faq" :key="i" class="space-y-1.5">
              <h4 class="text-sm font-bold text-[#1d1d1f] flex items-start gap-2">
                <span class="text-indigo-600 font-black">Q.</span>
                <span>{{ f.q }}</span>
              </h4>
              <p class="text-sm text-[#6e6e73] leading-relaxed pl-6">{{ f.a }}</p>
            </div>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- ==================== 弹窗：隐私声明 ==================== -->
    <Teleport to="body">
      <div v-if="showPrivacyModal" class="fixed inset-0 z-[110] bg-black/35 backdrop-blur-md flex items-center justify-center p-4" @click.self="showPrivacyModal = false">
        <div class="bg-white rounded-[2rem] w-full max-w-2xl max-h-[82vh] flex flex-col shadow-2xl overflow-hidden">
          <header class="px-8 py-5 border-b border-black/[0.06] flex items-center justify-between bg-[#fbfbfd]">
            <h3 class="text-lg font-bold text-[#1d1d1f]">{{ L.footer.privacy }}</h3>
            <button @click="showPrivacyModal = false" class="w-8 h-8 rounded-full bg-[#f5f5f7] flex items-center justify-center cursor-pointer"><X class="w-4 h-4" /></button>
          </header>
          <div class="p-8 overflow-y-auto space-y-5 text-sm text-[#6e6e73] leading-relaxed flex-1">
            <div v-for="(sec, i) in L.privacy.sections" :key="i" class="space-y-1.5">
              <h4 class="font-bold text-[#1d1d1f]">{{ sec.title }}</h4>
              <p>{{ sec.body }}</p>
            </div>
          </div>
          <footer class="px-8 py-4 border-t border-black/[0.06] flex justify-end bg-[#fbfbfd]">
            <button @click="showPrivacyModal = false" class="px-5 py-2 rounded-full bg-[#1d1d1f] text-white text-xs font-medium hover:bg-[#333336] cursor-pointer">
              {{ L.common.gotIt }}
            </button>
          </footer>
        </div>
      </div>
    </Teleport>

    <!-- 极简 Toast -->
    <div
      class="fixed bottom-8 left-1/2 -translate-x-1/2 z-[200] bg-[#1d1d1f] text-white px-5 py-2.5 rounded-full text-xs font-medium shadow-xl pointer-events-none transition-all duration-300"
      :class="toastVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'"
    >
      {{ toastMsg }}
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import {
  ArrowRight, ChevronRight, ChevronDown, Download, Globe, Check, X, Plus,
  Monitor, Laptop, Terminal, LayoutGrid, FolderKanban, Radar, Activity,
  BookOpen, FileText, Bot, PackageCheck, Play, Square, GitBranch
} from 'lucide-vue-next'
import NexusLogo from './components/NexusLogo.vue'
import { useI18n } from 'vue-i18n'
import { releaseData } from './data/releases'
import { knownBugsData, bugStatusConfig } from './data/bugs'

// ==================== 全屏单页翻页控制 ====================
const totalSlides = 5
const currentSlide = ref(0)
let isTransitioning = false
let touchStartY = 0

const anyModalOpen = computed(() =>
  Boolean(activeFeatureModal.value || showHistoryModal.value || showBugsModal.value || showFaqModal.value || showPrivacyModal.value)
)

function goToSlide(index) {
  if (index < 0 || index >= totalSlides || index === currentSlide.value) return
  currentSlide.value = index
}

function handleWheel(e) {
  if (anyModalOpen.value || isTransitioning) return
  if (Math.abs(e.deltaY) < 20) return
  isTransitioning = true
  if (e.deltaY > 0 && currentSlide.value < totalSlides - 1) currentSlide.value++
  else if (e.deltaY < 0 && currentSlide.value > 0) currentSlide.value--
  setTimeout(() => { isTransitioning = false }, 720)
}

function handleTouchStart(e) { touchStartY = e.touches[0].clientY }
function handleTouchEnd(e) {
  if (anyModalOpen.value || isTransitioning) return
  const diff = touchStartY - e.changedTouches[0].clientY
  if (Math.abs(diff) < 50) return
  isTransitioning = true
  if (diff > 0 && currentSlide.value < totalSlides - 1) currentSlide.value++
  else if (diff < 0 && currentSlide.value > 0) currentSlide.value--
  setTimeout(() => { isTransitioning = false }, 720)
}

// ==================== 内置完整三语文案 ====================
const copyDict = {
  'zh-CN': {
    nav: { getBtn: '获取 v1.1.0' },
    slides: ['首页', '工作台演示', '六大核心进化', '生态兼容', '下载'],
    hero: {
      upcomingEyebrow: 'NexusOS v1.1.0 · 2026 年 12 月 20 日发布',
      releasedEyebrow: 'NexusOS v1.1.0 现已发布',
      title: '让科研，回归思考本身',
      subtitle: '把繁琐的工具切换交给 NexusOS，把时间留给真正重要的发现',
      downloadFor: '下载',
      reserveFor: '预约',
      reserveToast: '已预约 {platform} 版本，12 月 20 日开放下载。',
      exploreStage: '探索工作台'
    },
    stage: {
      tabs: { dashboard: '科研指挥台', research: '学术智研台', lab: '本机实验台', reader: 'AI 阅读器', studio: '论文工坊' },
      dashboard: { p0Title: 'P0 核心任务', placeholder: '记录灵感或待办，回车添加...', add: '添加', timer: '专注计时', start: '开始', pause: '暂停', reset: '重置', deadlines: 'CCF 截稿倒计时' },
      research: { title: '全文文献横向对比矩阵', desc: '点击维度增删对比列，或直接从 arXiv 导入文献。', importBtn: '从 arXiv 导入一篇', imported: '已导入并提取' },
      lab: { run: '运行实验', stop: '停止' },
      reader: {
        modes: { translate: '精译', summarize: '提炼', ask: '追问' },
        responses: {
          translate: '我们提出自适应通用原型网络（AGPN），在学习的黎曼流形上引入测地线距离度量，显著提升小样本跨域诊断的泛化能力。',
          summarize: '核心创新：用黎曼流形上的测地线距离替代欧氏距离，解决特征空间非线性的度量失真问题。',
          ask: '对比传统 ProtoNet，AGPN 在 Mini-ImageNet 5-way 5-shot 上提升约 3.1%，但构图阶段存在 O(N²) 计算开销。'
        }
      },
      studio: { runPreflight: '投稿前 Preflight 体检', preflightPassed: '体检通过 (0 警告)' }
    },
    highlights: {
      title: '为严肃科研，重新设计。',
      subtitle: '六大核心进化，覆盖从文献调研到论文投稿的完整闭环。',
      cards: [
        { id: 'visual', kicker: '界面与视觉', title: '单屏科研指挥台', desc: '启用全新极简应用图标与全端自适应排版，任意缩放不溢出。', details: ['窗口、任务栏、托盘与安装程序统一更新新版图标。', '集成 P0 任务、顶会倒计时、专注计时器与全局命令面板。'] },
        { id: 'project', kicker: 'Project Hub', title: '多课题全局隔离', desc: '顶栏一键切换课题，文献、实验、笔记与待办互不干扰。', details: ['支持多课题独立上下文切换。', '新增「归入资产」工具，历史数据一键批量归档。'] },
        { id: 'research', kicker: '学术智研台', title: '15 维文献对比矩阵', desc: '直连 arXiv / OpenAlex 前沿雷达，自动通读 PDF 并横向提炼。', details: ['支持多镜像高速下载与自定义默认 PDF 目录。', '内置 CCF 截稿日历与学术出图工坊。'] },
        { id: 'lab', kicker: '本机实验台', title: 'GPU 与训练曲线联动', desc: '监测本机硬件与 Git/Conda 环境，内置脚本直跑并自动解析指标。', details: ['自动捕获终端日志并绘制 Loss / Acc / F1 曲线。', '支持本地文件夹静默入库及 Zotero / Obsidian 双向同步。'] },
        { id: 'studio', kicker: '论文工坊', title: 'Word ↔ LaTeX 双向流转', desc: '集成公式表格 OCR、SyncTeX 双向定位、Preflight 体检与 Rebuttal 助手。', details: ['PDF 元数据自适应提取，结合 Crossref / OpenAlex 自动补全。', '接入 OpenAlex 自动引文发现与知识图谱构网。'] },
        { id: 'installer', kicker: '无损升级', title: '覆盖安装，数据零丢失', desc: '升级自动保留 ~/.nexusos 中的全部数据库、PDF 文献库与密钥。', details: ['修复 Windows 环境探测，开箱即用。'] }
      ]
    },
    ecosystem: {
      title: '融入你的工作流，而不是推翻它。',
      subtitle: '无论你习惯用 Zotero 管理文献、用 Obsidian 记笔记，还是在 Conda 里跑实验，NexusOS 都能安静地与之衔接，把零散的碎片收束到同一块屏幕里。',
      pillars: [
        { name: 'Zotero / Obsidian', desc: '双向互通，零迁移成本' },
        { name: 'Git / Conda', desc: '自动感知本机环境与实验进程' },
        { name: 'Word / LaTeX', desc: '双向无损流转，不再反复重排' }
      ],
      privacyLink: '了解我们的本地优先与隐私保护机制'
    },
    privacy: {
      sections: [
        { title: '1. 100% 本地优先存储', body: '您的所有 PDF 文献、批注笔记、实验日志、代码与手稿均存储在您本机的 ~/.nexusos 目录中，NexusOS 不设立任何用于收集用户科研数据的云端数据库。' },
        { title: '2. 大模型与外部接口直连', body: '当您主动配置第三方大模型 API（如 OpenAI、DeepSeek、Claude）或访问 arXiv / OpenAlex 公开学术接口时，所有网络请求均由本机客户端直接发出，不经过 NexusOS 服务器中转或留存。' },
        { title: '3. 本地密钥与离线运行', body: 'API Key 等敏感配置均在本地加密保存。日常文献阅读、笔记管理、LaTeX 编译与本机实验监控均可完全离线使用。' },
        { title: '4. 官网匿名统计', body: '本官网仅记录匿名的页面总访问量与安装包下载次数，不收集任何 Cookie、账号或个人身份信息。' }
      ]
    },
    download: { title: '准备就绪，即刻开始。', history: '历史版本', knownBugs: '已知问题', comingSoon: '敬请期待', upcomingToast: 'v1.1.0 将于 2026-12-20 正式开放下载。' },
    historyModal: { downloadPkg: '下载安装包', stayTunedToast: '{version} 尚未开放下载，敬请期待。', archivedToast: '该历史版本安装包已归档或暂未提供此平台版本。', archived: '已归档', noPkg: '暂无此平台包' },
    bugsModal: { tip: '当前筛选平台', submitIssue: '提交新问题', workaround: '临时方案' },
    footer: { privacy: '隐私声明' },
    common: { noBugs: '当前平台暂无已知问题。', gotIt: '我知道了' },
    faqTitle: '常见问题 (FAQ)',
    faq: [
      { q: '升级到 v1.1.0 会丢失之前的文献、实验记录和笔记吗？', a: '不会。覆盖安装默认保留您本机 ~/.nexusos 目录中的 SQLite 数据库、PDF 文献库、笔记与本地加密密钥，实现完全无损升级。' },
      { q: 'NexusOS 需要联网才能使用吗？', a: '不需要。日常 PDF 阅读、批注、本地检索、LaTeX 编写编译与本机 GPU 实验监控均可完全离线运行；仅在主动检索 arXiv / OpenAlex 或调用在线大模型 API 时需要网络。' },
      { q: '支持自定义 PDF 默认下载目录吗？', a: '支持。v1.1.0 在设置中心新增了「默认 PDF 下载目录」自定义项，您可以将文献库指定到大容量磁盘或同步盘目录中。' },
      { q: '如何与我现有的 Zotero 或 Obsidian 配合使用？', a: '在设置中开启 Zotero / Obsidian 双向互通，或配置本地文件夹监听，系统会自动静默入库新下载的 PDF 并同步 Markdown 笔记。' },
      { q: '是否支持接入本地离线大模型（如 Ollama）？', a: '支持。您可以在 AI 设置中填写本地 Ollama 或任意兼容 OpenAI 接口的本地服务地址，实现全流程断网 AI 科研辅助。' }
    ]
  },
  'zh-TW': {
    nav: { getBtn: '取得 v1.1.0' },
    slides: ['首頁', '工作台演示', '六大核心進化', '生態相容', '下載'],
    hero: {
      upcomingEyebrow: 'NexusOS v1.1.0 · 2026 年 12 月 20 日發布',
      releasedEyebrow: 'NexusOS v1.1.0 現已發布',
      title: '讓科研，回歸思考本身',
      subtitle: '把繁瑣的工具切換交給 NexusOS，把時間留給真正重要的發現',
      downloadFor: '下載',
      reserveFor: '預約',
      reserveToast: '已預約 {platform} 版本，12 月 20 日開放下載。',
      exploreStage: '探索工作台'
    },
    stage: {
      tabs: { dashboard: '科研指揮台', research: '學術智研台', lab: '本機實驗台', reader: 'AI 閱讀器', studio: '論文工坊' },
      dashboard: { p0Title: 'P0 核心任務', placeholder: '記錄靈感或待辦，按 Enter 新增...', add: '新增', timer: '專注計時', start: '開始', pause: '暫停', reset: '重置', deadlines: 'CCF 截稿倒數' },
      research: { title: '全文文獻橫向對比矩陣', desc: '點擊維度增刪對比欄，或直接從 arXiv 匯入文獻。', importBtn: '從 arXiv 匯入一篇', imported: '已匯入並提取' },
      lab: { run: '運行實驗', stop: '停止' },
      reader: {
        modes: { translate: '精譯', summarize: '提煉', ask: '追問' },
        responses: {
          translate: '我們提出自適應通用原型網絡（AGPN），在學習的黎曼流形上引入測地線距離度量，顯著提升跨域泛化能力。',
          summarize: '核心創新：用黎曼流形上的測地線距離替代歐氏距離，解決特徵空間非線性度量失真。',
          ask: '對比傳統 ProtoNet，AGPN 在 5-way 5-shot 提升約 3.1%，構圖階段複雜度為 O(N²)。'
        }
      },
      studio: { runPreflight: '投稿前 Preflight 體檢', preflightPassed: '體檢通過 (0 警告)' }
    },
    highlights: {
      title: '為嚴肅科研，重新設計。',
      subtitle: '六大核心進化，覆蓋從文獻調研到論文投稿的完整閉環。',
      cards: [
        { id: 'visual', kicker: '介面與視覺', title: '單屏科研指揮台', desc: '啟用全新極簡應用圖示與全端自適應排版。', details: ['全線更新新版極簡圖示。', '整合 P0 任務、頂會倒數與專注計時器。'] },
        { id: 'project', kicker: 'Project Hub', title: '多課題全局隔離', desc: '頂欄一鍵切換課題，文獻與實驗互不干擾。', details: ['新增「歸入資產」批量歸檔工具。'] },
        { id: 'research', kicker: '學術智研台', title: '15 維文獻對比矩陣', desc: '直連 arXiv / OpenAlex 前沿雷達，自動通讀提煉。', details: ['內建 CCF 截稿日曆與學術出圖工坊。'] },
        { id: 'lab', kicker: '本機實驗台', title: 'GPU 與訓練曲線聯動', desc: '監測硬體與 Git/Conda，支援 Zotero / Obsidian 雙向同步。', details: ['自動解析 Loss / Acc / F1 曲線。'] },
        { id: 'studio', kicker: '論文工坊', title: 'Word ↔ LaTeX 雙向流轉', desc: '整合公式表格 OCR、SyncTeX、Preflight 體檢與 Rebuttal 助手。', details: ['接入 OpenAlex 自動引文圖譜。'] },
        { id: 'installer', kicker: '無損升級', title: '覆蓋安裝，資料零遺失', desc: '升級自動保留 ~/.nexusos 中的全部資料庫與文獻庫。', details: ['修復 Windows 環境探測。'] }
      ]
    },
    ecosystem: {
      title: '融入你的工作流，而不是推翻它。',
      subtitle: '無論你習慣用 Zotero 管理文獻、用 Obsidian 記筆記，還是在 Conda 裡跑實驗，NexusOS 都能安靜地與之銜接，把零散的碎片收束到同一塊螢幕裡。',
      pillars: [
        { name: 'Zotero / Obsidian', desc: '雙向互通，零遷移成本' },
        { name: 'Git / Conda', desc: '自動感知本機環境與實驗進程' },
        { name: 'Word / LaTeX', desc: '雙向無損流轉，不再反覆重排' }
      ],
      privacyLink: '了解我們的本地優先與隱私保護機制'
    },
    privacy: {
      sections: [
        { title: '1. 100% 本地優先儲存', body: '您的所有 PDF 文獻、批註筆記、實驗日誌與手稿均儲存在您本機的 ~/.nexusos 目錄中。' },
        { title: '2. 大模型與外部介面直連', body: '所有 API 請求均由本機客戶端直接發往對應服務商，不經過 NexusOS 伺服器中轉或留存。' }
      ]
    },
    download: { title: '準備就緒，即刻開始。', history: '歷史版本', knownBugs: '已知問題', comingSoon: '敬請期待', upcomingToast: 'v1.1.0 將於 2026-12-20 正式開放下載。' },
    historyModal: { downloadPkg: '下載安裝包', stayTunedToast: '{version} 尚未開放下載，敬請期待。', archivedToast: '該歷史版本已歸檔或暫無此平台包。', archived: '已歸檔', noPkg: '暫無此平台包' },
    bugsModal: { tip: '當前篩選平台', submitIssue: '提交新問題', workaround: '臨時方案' },
    footer: { privacy: '隱私聲明' },
    common: { noBugs: '當前平台暫無已知問題。', gotIt: '我知道了' },
    faqTitle: '常見問題 (FAQ)',
    faq: [
      { q: '升級到 v1.1.0 會遺失舊資料嗎？', a: '不會。覆蓋安裝預設保留 ~/.nexusos 中的全部資料庫與文獻庫。' },
      { q: '需要聯網才能使用嗎？', a: '日常閱讀、筆記、LaTeX 編寫與實驗監控均可完全離線運行。' },
      { q: '支援自訂 PDF 預設下載目錄嗎？', a: '支援，v1.1.0 可在設定中心自由指定下載與文獻存放目錄。' },
      { q: '如何與 Zotero / Obsidian 配合？', a: '在設定中開啟雙向同步或資料夾監聽即可。' },
      { q: '支援本地離線大模型嗎？', a: '支援接入 Ollama 或任何相容 OpenAI 介面的本地模型服務。' }
    ]
  },
  'en-US': {
    nav: { getBtn: 'Get v1.1.0' },
    slides: ['Home', 'Workspace', 'Features', 'Workflow', 'Download'],
    hero: {
      upcomingEyebrow: 'NexusOS v1.1.0 · Coming December 20, 2026',
      releasedEyebrow: 'NexusOS v1.1.0 is Now Available',
      title: 'Research, back to pure thinking',
      subtitle: 'Leave the constant tab-switching to NexusOS, and keep your focus for the discoveries that matter',
      downloadFor: 'Download for',
      reserveFor: 'Reserve for',
      reserveToast: 'Reserved {platform} build. Available Dec 20, 2026.',
      exploreStage: 'Explore workspace'
    },
    stage: {
      tabs: { dashboard: 'Command Hub', research: 'Research Hub', lab: 'Local Lab', reader: 'AI Reader', studio: 'Paper Studio' },
      dashboard: { p0Title: 'P0 Research Tasks', placeholder: 'Capture an idea or task, press Enter...', add: 'Add', timer: 'Focus Timer', start: 'Start', pause: 'Pause', reset: 'Reset', deadlines: 'CCF Deadlines' },
      research: { title: 'Full-Text Literature Matrix', desc: 'Toggle dimensions or import a paper from arXiv.', importBtn: 'Import from arXiv', imported: 'Imported & Parsed' },
      lab: { run: 'Run Script', stop: 'Stop' },
      reader: {
        modes: { translate: 'Translate', summarize: 'Summarize', ask: 'Ask AI' },
        responses: {
          translate: 'Proposes AGPN integrating geodesic distance along the learned Riemannian manifold for stronger generalization.',
          summarize: 'Core idea: replaces Euclidean distance with manifold geodesic distance to preserve non-linear feature geometry.',
          ask: 'Outperforms standard ProtoNet by +3.1% on 5-way 5-shot Mini-ImageNet with O(N²) graph construction cost.'
        }
      },
      studio: { runPreflight: 'Run Preflight Check', preflightPassed: 'Preflight Passed (0 Warnings)' }
    },
    highlights: {
      title: 'Designed for serious research.',
      subtitle: 'Six core upgrades covering your entire workflow from discovery to submission.',
      cards: [
        { id: 'visual', kicker: 'Design', title: 'Single-screen Command Hub', desc: 'New minimalist icon and responsive layout that scales cleanly at any size.', details: ['Unified new app icon across all surfaces.', 'P0 tasks, deadlines, focus timer, and command palette.'] },
        { id: 'project', kicker: 'Project Hub', title: 'True project isolation', desc: 'Switch research projects in one click with isolated papers, notes, and tasks.', details: ['Batch assign legacy assets in seconds.'] },
        { id: 'research', kicker: 'Research Hub', title: '15-dim paper matrix', desc: 'Live arXiv / OpenAlex radar with full-text PDF extraction.', details: ['Custom PDF download directory and CCF calendar.'] },
        { id: 'lab', kicker: 'Local Lab', title: 'Live GPU & curves', desc: 'Monitor hardware, run scripts, and sync with Zotero & Obsidian.', details: ['Auto-parses Loss / Acc / F1 from terminal logs.'] },
        { id: 'studio', kicker: 'Paper Studio', title: 'Two-way Word ↔ LaTeX', desc: 'Formula OCR, SyncTeX, Preflight checks, and Rebuttal assistant.', details: ['Adaptive PDF metadata and OpenAlex citation graphs.'] },
        { id: 'installer', kicker: 'Lossless', title: 'Zero data loss upgrades', desc: 'In-place updates automatically preserve your entire ~/.nexusos folder.', details: ['Fixed Windows environment detection.'] }
      ]
    },
    ecosystem: {
      title: 'Fits your workflow, never replaces it.',
      subtitle: 'Whether you manage libraries in Zotero, take notes in Obsidian, or train models in Conda, NexusOS quietly bridges the pieces onto a single screen.',
      pillars: [
        { name: 'Zotero / Obsidian', desc: 'Two-way sync with zero migration friction' },
        { name: 'Git / Conda', desc: 'Automatically detects local envs & runs' },
        { name: 'Word / LaTeX', desc: 'Lossless two-way flow without reformatting' }
      ],
      privacyLink: 'Learn about our Local-First privacy architecture'
    },
    privacy: {
      sections: [
        { title: '1. 100% Local-First Storage', body: 'All PDFs, annotations, experiment logs, and manuscripts stay inside ~/.nexusos on your local drive.' },
        { title: '2. Direct API Connections', body: 'LLM API and arXiv / OpenAlex requests go directly from your machine without passing through NexusOS servers.' }
      ]
    },
    download: { title: 'Ready when you are.', history: 'Release History', knownBugs: 'Known Issues', comingSoon: 'Coming Soon', upcomingToast: 'v1.1.0 launches on Dec 20, 2026.' },
    historyModal: { downloadPkg: 'Download', stayTunedToast: '{version} is not yet available.', archivedToast: 'This release is archived or unavailable for this platform.', archived: 'Archived', noPkg: 'Unavailable' },
    bugsModal: { tip: 'Filtered platform', submitIssue: 'Report Issue', workaround: 'Workaround' },
    footer: { privacy: 'Privacy' },
    common: { noBugs: 'No known issues on this platform.', gotIt: 'Got it' },
    faqTitle: 'Frequently Asked Questions',
    faq: [
      { q: 'Will upgrading to v1.1.0 overwrite my existing data?', a: 'No. Overwriting installation preserves your entire ~/.nexusos directory including SQLite databases and PDFs.' },
      { q: 'Can NexusOS run completely offline?', a: 'Yes. Reading, notes, local search, LaTeX compilation, and local experiment monitoring work 100% offline.' },
      { q: 'Can I customize the default PDF download folder?', a: 'Yes. v1.1.0 adds a custom default PDF download directory option in Settings.' },
      { q: 'Does it work with Zotero and Obsidian?', a: 'Yes. Enable two-way Zotero / Obsidian sync or local folder watching in Settings.' },
      { q: 'Can I use local LLMs like Ollama?', a: 'Yes. Point the AI endpoint to Ollama or any OpenAI-compatible local server.' }
    ]
  }
}

// ==================== 语言状态 ====================
const { locale } = useI18n()
const languages = [
  { code: 'zh-CN', name: '简体中文' },
  { code: 'zh-TW', name: '繁體中文' },
  { code: 'en-US', name: 'English' }
]
const currentLang = ref(locale.value || 'zh-CN')
const langDropdownOpen = ref(false)
const L = computed(() => copyDict[currentLang.value] || copyDict['zh-CN'])
const slideNames = computed(() => L.value.slides || [])
const currentLangName = computed(() => languages.find(l => l.code === currentLang.value)?.name || '简体中文')

function setLanguage(code) {
  currentLang.value = code
  locale.value = code
  langDropdownOpen.value = false
  localStorage.setItem('user-lang', code)
}
const closeLangDropdown = () => setTimeout(() => { langDropdownOpen.value = false }, 150)

// ==================== 平台与版本 ====================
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

const getReleaseHighlights = (r) => r?.i18n?.[currentLang.value]?.highlights || r?.i18n?.['zh-CN']?.highlights || []
const getReleaseFullNotes = (r) => r?.i18n?.[currentLang.value]?.fullNotes || r?.i18n?.['zh-CN']?.fullNotes || []

// ==================== 工作台交互 ====================
const activeTab = ref('dashboard')
const activeProject = ref('cvpr')
const stageTabs = [
  { id: 'dashboard', icon: LayoutGrid },
  { id: 'research', icon: Radar },
  { id: 'lab', icon: Activity },
  { id: 'reader', icon: BookOpen },
  { id: 'studio', icon: FileText }
]
const highlightIcons = [LayoutGrid, FolderKanban, Radar, Activity, FileText, PackageCheck]

// 按课题隔离的任务列表
const projectTasksMap = ref({
  cvpr: [
    { id: 1, title: 'Finish ablation table for Geodesic Prototype Network', eta: 'Today', done: false },
    { id: 2, title: 'Run 5-way 5-shot benchmark on RTX 4090', eta: 'Today', done: true },
    { id: 3, title: 'Run Preflight submission check for CVPR', eta: 'Tomorrow', done: false }
  ],
  neurips: [
    { id: 4, title: 'Evaluate layout-aware chunking on SciBench-PDF', eta: 'Today', done: false },
    { id: 5, title: 'Sync Zotero references to local SQLite vault', eta: 'Done', done: true }
  ],
  thesis: [
    { id: 6, title: 'Convert Chapter 3 Word draft to LaTeX template', eta: 'Friday', done: false },
    { id: 7, title: 'Verify all equation cross-references via SyncTeX', eta: 'Next week', done: false }
  ]
})
const currentProjectTasks = computed(() => projectTasksMap.value[activeProject.value] || [])
const quickNoteInput = ref('')
const completedTaskCount = computed(() => currentProjectTasks.value.filter(t => t.done).length)
function addQuickTask() {
  const v = quickNoteInput.value.trim()
  if (!v) return
  projectTasksMap.value[activeProject.value].unshift({ id: Date.now(), title: v, eta: 'Now', done: false })
  quickNoteInput.value = ''
}

// 专注计时器
const timerSeconds = ref(25 * 60)
const timerRunning = ref(false)
let timerInterval = null
const formattedTimer = computed(() => `${String(Math.floor(timerSeconds.value / 60)).padStart(2, '0')}:${String(timerSeconds.value % 60).padStart(2, '0')}`)
function toggleTimer() {
  if (timerRunning.value) { clearInterval(timerInterval); timerRunning.value = false }
  else { timerRunning.value = true; timerInterval = setInterval(() => { if (timerSeconds.value > 0) timerSeconds.value--; else toggleTimer() }, 1000) }
}
function resetTimer() { clearInterval(timerInterval); timerRunning.value = false; timerSeconds.value = 25 * 60 }

// 学术智研台
const matrixDimensions = [
  { id: 'method', label: 'Method' },
  { id: 'dataset', label: 'Dataset' },
  { id: 'metric', label: 'Metric' },
  { id: 'limit', label: 'Limitation' }
]
const activeMatrixDims = ref(['method', 'dataset', 'metric'])
const getDimLabel = (id) => matrixDimensions.find(d => d.id === id)?.label || id
function toggleMatrixDim(id) {
  if (activeMatrixDims.value.includes(id)) {
    if (activeMatrixDims.value.length > 1) activeMatrixDims.value = activeMatrixDims.value.filter(d => d !== id)
  } else activeMatrixDims.value.push(id)
}
const arxivImported = ref(false)
const demoMatrixPapers = ref([
  { id: 1, title: 'Adaptive Prototype Network with Geodesic Distance', venue: 'TPAMI 2026', fields: { method: 'Riemannian Geodesic', dataset: 'Mini-ImageNet', metric: '94.8%', limit: 'O(N²) graph' } },
  { id: 2, title: 'Prototypical Networks for Few-shot Learning', venue: 'NeurIPS', fields: { method: 'Euclidean Centroids', dataset: 'Omniglot', metric: '68.2%', limit: 'Linear space' } }
])
function importArxivPaper() {
  if (arxivImported.value) return
  arxivImported.value = true
  demoMatrixPapers.value.unshift({
    id: 3,
    title: 'Local-First RAG for Long-Context Scientific PDFs',
    venue: 'arXiv:2612.0412',
    fields: { method: 'Layout-Aware Chunking', dataset: 'SciBench-PDF', metric: 'F1 89.4', limit: 'OCR VRAM' }
  })
}

// 本机实验台交互
const labRunning = ref(false)
const labMetric = ref('acc')
const labEpoch = ref(80)
const labAcc = ref(93.2)
const labLoss = ref(0.165)
const labLogs = ref([
  { text: '[14:02:11] Conda env: torch24 (CUDA 12.4)', cls: 'text-slate-500' },
  { text: '[14:02:18] Epoch 040 | loss=0.291 | acc=86.5%', cls: 'text-cyan-300' },
  { text: '[14:03:04] Epoch 080 | loss=0.165 | acc=93.2%', cls: 'text-emerald-400' }
])
let labTimer = null
function toggleLabRun() {
  if (labRunning.value) {
    clearInterval(labTimer)
    labRunning.value = false
    labLogs.value.push({ text: '[Stopped by user]', cls: 'text-amber-400' })
    return
  }
  labRunning.value = true
  if (labEpoch.value >= 100) { labEpoch.value = 80; labAcc.value = 93.2; labLoss.value = 0.165 }
  labTimer = setInterval(() => {
    if (labEpoch.value < 100) {
      labEpoch.value += 5
      labAcc.value = Math.min(94.8, +(labAcc.value + 0.4).toFixed(1))
      labLoss.value = Math.max(0.142, +(labLoss.value - 0.006).toFixed(3))
      labLogs.value.push({
        text: `[Live] Epoch ${String(labEpoch.value).padStart(3, '0')} | loss=${labLoss.value.toFixed(3)} | acc=${labAcc.value.toFixed(1)}%`,
        cls: labEpoch.value === 100 ? 'text-emerald-300 font-bold' : 'text-cyan-300'
      })
      if (labLogs.value.length > 6) labLogs.value.shift()
    } else {
      clearInterval(labTimer)
      labRunning.value = false
      labLogs.value.push({ text: '[Saved] Metrics synced to Project Hub ✓', cls: 'text-indigo-300' })
    }
  }, 900)
}

// AI 阅读器 & 论文工坊交互
const readerAiMode = ref('translate')
const studioMode = ref('latex')
const preflightDone = ref(false)
function runPreflight() {
  preflightDone.value = true
}

// ==================== 弹窗、Bugs 与统计 ====================
const activeFeatureModal = ref(null)
const showHistoryModal = ref(false)
const showBugsModal = ref(false)
const showFaqModal = ref(false)
const showPrivacyModal = ref(false)

const filteredBugs = computed(() => knownBugsData.filter(b => b.platforms.includes('all') || b.platforms.includes(selectedPlatform.value)))
const getBugTitle = (b) => b.i18n?.[currentLang.value]?.title || b.i18n?.['zh-CN']?.title || b.title || ''
const getBugWorkaround = (b) => b.i18n?.[currentLang.value]?.workaround || b.i18n?.['zh-CN']?.workaround || ''
const getBugStatusLabel = (s) => bugStatusConfig[s]?.i18n?.[currentLang.value] || bugStatusConfig[s]?.i18n?.['zh-CN'] || s
const getBugStatusColor = (s) => bugStatusConfig[s]?.color || 'bg-slate-50 text-slate-600 border-slate-200'

const toastVisible = ref(false)
const toastMsg = ref('')
let toastTimer = null
function showToast(msg) { toastMsg.value = msg; toastVisible.value = true; clearTimeout(toastTimer); toastTimer = setTimeout(() => { toastVisible.value = false }, 3500) }

const visitCount = ref('...')
const downloadCount = ref('...')
const API_URL = 'https://www.nexusos.top/api/stats'
async function recordVisit() {
  try {
    const res = await fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'visit' }) })
    const data = await res.json()
    visitCount.value = data.visits.toLocaleString()
    downloadCount.value = data.downloads.toLocaleString()
  } catch { visitCount.value = '12,480'; downloadCount.value = '3,920' }
}
async function recordDownload() {
  try {
    const curr = parseInt(String(downloadCount.value).replace(/,/g, '')) || 0
    downloadCount.value = (curr + 1).toLocaleString()
    await fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'download' }) })
  } catch {}
}

function onKeydown(e) {
  if (e.key === 'Escape') {
    activeFeatureModal.value = null
    showHistoryModal.value = false
    showBugsModal.value = false
    showFaqModal.value = false
    showPrivacyModal.value = false
    return
  }
  if (anyModalOpen.value || ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return
  if (e.key === 'ArrowDown' || e.key === 'PageDown') {
    e.preventDefault()
    if (currentSlide.value < totalSlides - 1) currentSlide.value++
  } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
    e.preventDefault()
    if (currentSlide.value > 0) currentSlide.value--
  }
}

onMounted(() => {
  const saved = localStorage.getItem('user-lang')
  if (saved && ['zh-CN', 'zh-TW', 'en-US'].includes(saved)) { currentLang.value = saved; locale.value = saved }
  recordVisit()
  window.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  clearInterval(timerInterval)
  clearInterval(labTimer)
  window.removeEventListener('keydown', onKeydown)
})
</script>