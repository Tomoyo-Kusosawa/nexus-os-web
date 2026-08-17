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
          <span class="font-extrabold text-lg tracking-tight">NexusOS</span>
        </div>
        
        <!-- 右侧操作区 -->
        <div class="flex items-center gap-4">
          <a href="https://github.com/Tomoyo-Kusosawa/Nexus" target="_blank" class="text-slate-400 hover:text-slate-900 transition-colors">
            <Github class="w-5 h-5" />
          </a>
          <a href="#releases" class="flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-[0_4px_14px_0_rgba(0,0,0,0.1)] hover:bg-slate-800 transition-all hover:-translate-y-0.5">
            获取最新版
          </a>
        </div>
      </div>
    </header>

    <!-- 首屏视差区 -->
    <main class="relative z-10 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
      
      <!-- 首屏区域 -->
      <div class="w-full flex flex-col items-center justify-center min-h-screen pt-24 pb-16 relative overflow-hidden">
        
        <!-- 粒子发射背景层 -->
        <div class="absolute inset-0 z-0 pointer-events-none">
          <div v-for="p in particles" :key="p.id" 
              class="particle-bg"
              :style="p.style">
          </div>
        </div>

        <!-- 内容区域 -->
        <div class="relative z-10 flex flex-col items-center max-w-4xl">
          
          <!-- 动态智能微胶囊通知（自动判断预告中 / 已上线） -->
          <a 
            href="#releases" 
            class="animate-fade-up-1 mb-8 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold tracking-wide shadow-sm backdrop-blur-md transition-all cursor-pointer group"
            :class="hasUpcomingRelease 
              ? 'border-indigo-100 bg-indigo-50/80 text-indigo-700 hover:bg-indigo-100/90' 
              : 'border-emerald-100 bg-emerald-50/80 text-emerald-800 hover:bg-emerald-100/90 ring-2 ring-emerald-500/20'"
          >
            <!-- 预发期闪烁蓝点 vs 上线期常亮翡翠绿点 -->
            <span 
              class="flex h-2 w-2 rounded-full"
              :class="hasUpcomingRelease ? 'bg-indigo-500 animate-pulse' : 'bg-emerald-500 animate-ping'"
            ></span>
            
            <span v-if="hasUpcomingRelease">
              NexusOS {{ latestRelease?.version }} 跨平台新版将于 8.20 开放下载
            </span>
            <span v-else class="flex items-center gap-1">
              ✨ <b>NexusOS {{ latestRelease?.version }}</b> 跨平台正式版现已全面上线！
            </span>

            <ArrowRight class="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" :class="hasUpcomingRelease ? 'text-indigo-400' : 'text-emerald-500'" />
          </a>

          <h1 class="animate-fade-in text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter mb-8 font-serif-zh leading-tight text-slate-900">
            重塑您的学术生产力
          </h1>
          
          <p class="animate-fade-up-2 text-lg md:text-xl text-slate-500 max-w-2xl mb-10 leading-relaxed font-medium">
            告别工具碎片，一站式打造跨平台、私密、高效的本地化科研避风港。
          </p>
          
          <!-- 极简平台切换胶囊 -->
          <div class="animate-fade-up-3 mb-8 p-1 bg-slate-100/80 border border-slate-200/70 backdrop-blur-md rounded-2xl flex items-center gap-1 shadow-sm">
            <button 
              v-for="plat in platforms" 
              :key="plat.id"
              @click="selectedPlatform = plat.id"
              :class="[
                'px-4 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 flex items-center gap-1.5',
                selectedPlatform === plat.id 
                  ? 'bg-white text-slate-900 shadow-sm border border-slate-200/40' 
                  : 'text-slate-500 hover:text-slate-800'
              ]"
            >
              <component :is="plat.icon" class="w-3.5 h-3.5 opacity-80" />
              {{ plat.name }}
            </button>
          </div>

          <!-- 双轨下载与行动按钮组（到期后“预约”自动消失并变为立即下载） -->
          <div class="animate-fade-up-3 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            
            <!-- 1. 立即下载 / 预约主按钮 -->
            <div class="relative group w-full sm:w-auto">
              <div class="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full blur opacity-0 group-hover:opacity-100 transition duration-300"></div>
              
              <template v-if="latestAvailableRelease && getDownloadUrl(latestAvailableRelease, selectedPlatform)">
                <a 
                  :href="getDownloadUrl(latestAvailableRelease, selectedPlatform)" 
                  @click="recordDownload" 
                  target="_blank" 
                  class="relative w-full sm:w-auto flex items-center justify-center gap-2 rounded-full bg-slate-900 px-8 py-3.5 text-sm font-semibold text-white shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:bg-slate-800 hover:-translate-y-0.5 transition-all"
                >
                  <Download class="w-4 h-4" /> 立即下载 {{ getPlatformName(selectedPlatform) }} 版
                  <span class="text-[11px] opacity-70 font-mono">({{ latestAvailableRelease.version }})</span>
                </a>
              </template>
              <template v-else>
                <button 
                  @click="showToast(`${getPlatformName(selectedPlatform)} 版将于 8.20 开放下载！`)" 
                  class="relative w-full sm:w-auto flex items-center justify-center gap-2 rounded-full bg-slate-900 px-8 py-3.5 text-sm font-semibold text-white shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:bg-slate-800 transition-all cursor-pointer"
                >
                  <Download class="w-4 h-4" /> 预约 {{ getPlatformName(selectedPlatform) }} 版 (8.20)
                </button>
              </template>
            </div>

            <!-- 2. 特性探索 / 预发版本入口 -->
            <template v-if="hasUpcomingRelease">
              <a 
                href="#releases" 
                class="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full border border-indigo-200/80 bg-white/80 backdrop-blur-md px-6 py-3.5 text-sm font-semibold text-indigo-600 shadow-sm hover:bg-indigo-50/50 hover:border-indigo-300 transition-all cursor-pointer"
              >
                <Sparkles class="w-4 h-4 text-indigo-500" />
                查看 {{ upcomingRelease.version }} 更新亮点
              </a>
            </template>
            <template v-else>
              <a 
                href="#features" 
                class="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full border border-slate-200/80 bg-white/80 backdrop-blur-md px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 hover:border-slate-300 transition-all cursor-pointer"
              >
                探索核心特性
              </a>
            </template>

          </div>

        </div>
      </div>

      <!-- 交互式 Live Mockup 区域 -->
      <div ref="mockupSection" class="w-full max-w-5xl relative group perspective text-left transition-all duration-1000 ease-out mb-24" :class="mockupVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-24'">
        <div class="absolute -inset-1 bg-gradient-to-r from-cyan-100 to-indigo-100 rounded-[2rem] blur-2xl opacity-50 group-hover:opacity-70 transition duration-1000"></div>
        
        <div class="relative rounded-[1.5rem] border border-slate-200/60 bg-[#FAFAFA] shadow-2xl p-1.5 ring-1 ring-white/50 flex flex-col overflow-hidden">
          <!-- Mac 假边框 -->
          <div class="h-10 bg-white border-b border-slate-200 flex items-center px-4 gap-2 rounded-t-[1.25rem] shrink-0">
            <div class="flex gap-2 w-20">
              <div class="w-3 h-3 rounded-full bg-rose-400/80"></div>
              <div class="w-3 h-3 rounded-full bg-amber-400/80"></div>
              <div class="w-3 h-3 rounded-full bg-emerald-400/80"></div>
            </div>
            <div class="flex-1 text-center text-[11px] font-medium text-slate-400">NexusOS - 学术研究工作站</div>
            <div class="w-20"></div>
          </div>
          
          <div class="flex flex-col md:flex-row h-[650px] md:h-[550px] bg-white rounded-b-[1.25rem] overflow-hidden">
            <!-- 左侧交互导航 -->
            <nav class="w-full md:w-56 shrink-0 bg-slate-50 border-b md:border-b-0 md:border-r border-slate-200 p-3 md:p-4 flex flex-row md:flex-col gap-2 relative z-20 overflow-x-auto items-center md:items-stretch" style="scrollbar-width: none;">
              <p class="hidden md:block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 pl-2">Feature Showcase</p>
              
              <button @click="activeTab = 'reader'" :class="[tabBtnClass('reader'), 'shrink-0 whitespace-nowrap']">
                <BookOpen class="w-4 h-4" /> AI 聚合阅读器
              </button>
              <button @click="activeTab = 'studio'" :class="[tabBtnClass('studio'), 'shrink-0 whitespace-nowrap']">
                <FileText class="w-4 h-4" /> LaTeX 论文工坊
              </button>
              <button @click="activeTab = 'graph'" :class="[tabBtnClass('graph'), 'shrink-0 whitespace-nowrap']">
                <Network class="w-4 h-4" /> 知识图谱
              </button>
              <div class="hidden md:block h-px bg-slate-200 my-1"></div>
              <div class="block md:hidden w-px h-4 bg-slate-200 mx-1 shrink-0"></div>
              <button @click="activeTab = 'agent'" :class="[tabBtnClass('agent'), 'group shrink-0 whitespace-nowrap']">
                <Sparkles class="w-4 h-4 group-hover:text-amber-500 transition-colors" /> Super Agent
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
                          <Languages class="w-3.5 h-3.5 text-indigo-500" /> 翻译
                        </button>
                        <div class="w-px h-3 bg-slate-200 mx-0.5"></div>
                        <button class="px-2.5 py-1.5 hover:bg-slate-50 rounded-md text-[11px] font-semibold text-slate-700 flex items-center gap-1.5 transition-colors">
                          <Sparkles class="w-3.5 h-3.5 text-amber-500" /> 总结
                        </button>
                        <div class="w-px h-3 bg-slate-200 mx-0.5"></div>
                        <button class="px-2.5 py-1.5 hover:bg-slate-50 rounded-md text-[11px] font-semibold text-slate-700 flex items-center gap-1.5 transition-colors">
                          <Bot class="w-3.5 h-3.5 text-cyan-500" /> 解释
                        </button>
                      </span>
                    </p>
                    <p>This approach allows the model to learn a more robust representation by considering the intrinsic geometry of the data distribution, thereby improving cross-domain generalization capabilities significantly.</p>
                  </div>
                </div>
                
                <div class="w-full md:w-72 shrink-0 bg-slate-50 p-4 flex flex-col overflow-y-auto max-h-[45%] md:max-h-full border-t md:border-t-0 border-slate-200">
                  <div class="text-xs font-bold text-indigo-600 flex items-center gap-1.5 mb-4 border-b border-slate-200 pb-2 shrink-0">
                    <Bot class="w-4 h-4" /> Agent 侧边栏
                  </div>
                  <div class="bg-white border border-slate-200 rounded-xl p-3 shadow-sm mb-3 shrink-0">
                    <span class="text-[10px] text-slate-400 font-bold block mb-1">精读翻译 (DeepSeek)</span>
                    <p class="text-xs text-slate-700 leading-relaxed">为了解决这一局限性，我们提出了一种集成了<b>测地线距离 (Geodesic Distance)</b> 的自适应通用原型网络（AGPN）。</p>
                  </div>
                  <div class="bg-white border border-slate-200 rounded-xl p-3 shadow-sm shrink-0">
                    <span class="text-[10px] text-slate-400 font-bold block mb-1">概念延展解析</span>
                    <p class="text-[11px] text-slate-600 leading-relaxed">测地线距离常用于流形学习，与欧氏距离相比，它能更真实地反映高维曲面上的两点最短路径。</p>
                  </div>
                </div>
              </div>

              <!-- Studio Tab -->
              <div class="absolute inset-0 flex flex-col md:flex-row transition-opacity duration-500" :style="{ opacity: activeTab === 'studio' ? 1 : 0, pointerEvents: activeTab === 'studio' ? 'auto' : 'none' }">
                <div class="w-full md:w-1/2 h-1/2 md:h-full bg-[#0b1120] p-4 md:p-6 text-slate-300 font-mono text-[13px] leading-relaxed relative flex flex-col overflow-y-auto border-b md:border-b-0 md:border-r border-slate-800">
                  <div class="text-[10px] text-slate-500 mb-4 flex items-center justify-between shrink-0">
                    <span>main.tex</span>
                    <span class="text-indigo-400 flex items-center gap-1"><Sparkles class="w-3 h-3" /> AI Copilot 撰写中...</span>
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
                        <RefreshCw class="w-3 h-3 animate-spin text-emerald-400" /> PDF 实时渲染成功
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
                  <span class="block text-[9px] text-indigo-200 font-normal mb-0.5 uppercase tracking-widest">Target Paper</span>
                  AGPN 测地线原型网络
                </div>
                <div class="absolute left-[75%] top-[35%] -translate-x-1/2 -translate-y-1/2 bg-cyan-900/90 border-2 border-cyan-500 text-cyan-100 px-3 py-1.5 rounded-lg text-[11px] font-bold shadow-[0_0_20px_rgba(6,182,212,0.4)] z-20 hover:scale-110 transition-transform cursor-pointer whitespace-nowrap">
                  流形拓扑 (Manifold Topology)
                </div>
                <div class="absolute left-[25%] top-[30%] -translate-x-1/2 -translate-y-1/2 bg-emerald-900/90 border-2 border-emerald-500 text-emerald-100 px-3 py-1.5 rounded-lg text-[11px] font-bold shadow-[0_0_20px_rgba(16,185,129,0.4)] z-20 hover:scale-110 transition-transform cursor-pointer whitespace-nowrap">
                  少样本学习 (Few-Shot)
                </div>
                <div class="absolute left-[70%] top-[75%] -translate-x-1/2 -translate-y-1/2 bg-amber-900/90 border-2 border-amber-500 text-amber-100 px-3 py-1.5 rounded-lg text-[11px] font-bold shadow-[0_0_20px_rgba(245,158,11,0.4)] z-20 hover:scale-110 transition-transform cursor-pointer whitespace-nowrap">
                  元学习综述 (Meta-Learning)
                </div>
                <div class="absolute left-[20%] top-[70%] -translate-x-1/2 -translate-y-1/2 bg-slate-800 border-2 border-slate-500 text-slate-200 px-3 py-1.5 rounded-lg text-[11px] font-bold shadow-[0_0_20px_rgba(100,116,139,0.4)] z-20 hover:scale-110 transition-transform cursor-pointer whitespace-nowrap">
                  对比损失 (Contrastive Loss)
                </div>

                <div class="absolute left-[60%] top-[45%] -translate-x-1/2 -translate-y-1/2 bg-slate-800/90 border border-slate-600 text-slate-300 px-2.5 py-1 rounded-md text-[10px] z-10 hover:border-indigo-400 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap group">
                  <div class="w-2 h-2 rounded-full bg-indigo-400 group-hover:animate-ping"></div> 引自: Snell et al. (2017)
                </div>
                <div class="absolute left-[35%] top-[65%] -translate-x-1/2 -translate-y-1/2 bg-slate-800/90 border border-slate-600 text-slate-300 px-2.5 py-1 rounded-md text-[10px] z-10 hover:border-emerald-400 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap group">
                  <div class="w-2 h-2 rounded-full bg-emerald-400"></div> 实验 Baseline: ResNet-12
                </div>
                <div class="absolute left-[85%] top-[50%] -translate-x-1/2 -translate-y-1/2 bg-slate-800/90 border border-slate-600 text-slate-300 px-2.5 py-1 rounded-md text-[10px] z-10 hover:border-cyan-400 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap">
                  <div class="w-2 h-2 rounded-full bg-cyan-400"></div> 数据集: miniImageNet
                </div>
                <div class="absolute left-[30%] top-[45%] -translate-x-1/2 -translate-y-1/2 bg-indigo-900/50 border border-indigo-500/50 text-indigo-300 px-2.5 py-1 rounded-md text-[10px] z-10 hover:bg-indigo-800 transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap">
                  <FileText class="w-3 h-3" /> 我的批注: 距离度量改进
                </div>

                <div class="absolute left-[58%] top-[35%] text-[8px] text-cyan-400/80 font-mono rotate-[-15deg]">similarity: 0.94</div>
                <div class="absolute left-[32%] top-[40%] text-[8px] text-emerald-400/80 font-mono rotate-[25deg]">cites: 1,402</div>
                <div class="absolute left-[56%] top-[65%] text-[8px] text-amber-400/80 font-mono rotate-[10deg]">extends</div>
                <div class="absolute left-[15%] top-[40%] bg-slate-900/80 text-slate-500 text-[8px] px-1.5 py-0.5 rounded border border-slate-800">Cluster_A</div>
                <div class="absolute left-[80%] top-[25%] bg-slate-900/80 text-slate-500 text-[8px] px-1.5 py-0.5 rounded border border-slate-800">Cluster_B</div>

                <div class="absolute top-4 right-4 bg-slate-800/80 backdrop-blur-md border border-slate-700 rounded-lg p-3 flex flex-col gap-2 z-30 shadow-xl">
                  <div class="text-[9px] text-slate-400 font-bold uppercase tracking-wider mb-1">Graph Density</div>
                  <div class="flex items-center gap-3 text-xs text-slate-200">
                     <span class="flex items-center gap-1"><div class="w-2 h-2 rounded-full bg-indigo-500"></div> 142 Nodes</span>
                     <span class="flex items-center gap-1"><div class="w-2 h-2 rounded-full bg-emerald-500"></div> 358 Edges</span>
                  </div>
                </div>

                <div class="absolute bottom-4 left-4 bg-slate-800/90 backdrop-blur-md border border-slate-700 rounded-lg p-2 flex gap-2 z-30 shadow-lg">
                  <div class="w-7 h-7 rounded-md bg-slate-700 hover:bg-slate-600 cursor-pointer flex items-center justify-center text-slate-300 transition-colors"><ZoomIn class="w-4 h-4" /></div>
                  <div class="w-7 h-7 rounded-md bg-slate-700 hover:bg-slate-600 cursor-pointer flex items-center justify-center text-slate-300 transition-colors"><ZoomOut class="w-4 h-4" /></div>
                  <div class="w-px h-7 bg-slate-600 mx-1"></div>
                  <div class="w-7 h-7 rounded-md bg-indigo-600/30 text-indigo-400 border border-indigo-500/50 cursor-pointer flex items-center justify-center transition-colors shadow-inner" title="自动布局聚类"><Network class="w-4 h-4" /></div>
                </div>
              </div>

              <!-- Agent Tab -->
              <div class="absolute inset-0 flex flex-col md:flex-row transition-opacity duration-500 bg-white" :style="{ opacity: activeTab === 'agent' ? 1 : 0, pointerEvents: activeTab === 'agent' ? 'auto' : 'none' }">
                <div class="w-full md:w-1/2 h-1/2 md:h-full flex flex-col border-b md:border-b-0 md:border-r border-slate-200 relative bg-slate-50/50">
                   <div class="p-4 md:p-6 flex-1 overflow-y-auto space-y-6 md:space-y-8">
                      <div class="flex flex-col items-end gap-2.5">
                         <div class="bg-indigo-50 border border-indigo-100 text-indigo-900 text-[13px] p-4 rounded-2xl rounded-tr-sm shadow-sm max-w-[95%] md:max-w-[90%] leading-relaxed">
                           请基于上传的两篇核心文献，深度总结“测地线距离”的数学优势，并直接为我生成一段符合 CVPR 排版格式的 LaTeX 引言代码。
                         </div>
                         <div class="flex flex-wrap justify-end gap-2">
                           <span class="px-2.5 py-1 bg-white border border-slate-200 text-slate-500 rounded-md text-[10px] flex items-center gap-1.5 shadow-sm"><Paperclip class="w-3 h-3 text-emerald-500" /> Baseline_Paper.pdf</span>
                           <span class="px-2.5 py-1 bg-white border border-slate-200 text-slate-500 rounded-md text-[10px] flex items-center gap-1.5 shadow-sm"><Paperclip class="w-3 h-3 text-emerald-500" /> CVPR_Template.tex</span>
                         </div>
                      </div>
                      
                      <div class="flex flex-col gap-4 transition-opacity duration-500" :style="{ opacity: agentThinkingOpacity }">
                         <div class="flex items-center gap-3">
                           <div class="w-7 h-7 shrink-0 rounded-lg bg-indigo-600 text-white flex items-center justify-center shadow-md"><Bot class="w-4 h-4" /></div>
                           <span class="text-xs font-bold text-slate-700">Super Agent 自治执行中...</span>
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
                       <span class="text-emerald-400 px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded uppercase text-[9px] font-bold tracking-widest hidden sm:inline-block">Auto-Pilot</span>
                     </div>
                     <span class="text-emerald-400 flex items-center gap-1.5 transition-opacity font-sans text-xs font-bold bg-emerald-900/30 px-3 py-1 rounded-full whitespace-nowrap" :style="{ opacity: agentCompileOpacity }"><CheckCircle2 class="w-3.5 h-3.5" /> 编译无误</span>
                   </div>
                   <div class="p-4 md:p-6 overflow-y-auto flex-1">
                     <span class="text-indigo-200 typing-cursor" v-html="agentTypedContent"></span>
                   </div>
                   
                   <div class="absolute bottom-4 right-4 md:bottom-6 md:right-6 w-36 md:w-48 aspect-[1/1.4] bg-white rounded-xl shadow-2xl border border-slate-200 p-3 md:p-4 transform transition-all duration-700 flex flex-col z-20" :class="agentPreviewClass">
                      <div class="text-[8px] md:text-[9px] text-center font-bold mb-3 text-slate-800 uppercase tracking-wide">Preview</div>
                      <div class="w-full h-1 md:h-1.5 bg-slate-800 mb-1.5"></div>
                      <div class="w-5/6 h-1 md:h-1.5 bg-slate-800 mb-4 md:mb-6 mx-auto"></div>
                      <div class="w-full h-0.5 md:h-1 bg-slate-200 mb-1"></div>
                      <div class="w-full h-0.5 md:h-1 bg-slate-200 mb-1"></div>
                      <div class="w-3/4 h-0.5 md:h-1 bg-slate-200 mb-4 md:mb-6"></div>
                      <div class="flex-1 bg-indigo-50/50 border border-indigo-100 flex items-center justify-center text-[9px] md:text-[10px] text-indigo-400 font-bold rounded text-center leading-tight p-1">Geodesic<br>Model</div>
                   </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- 特性展示区 -->
    <section id="features" class="relative z-10 py-24 px-6 max-w-7xl mx-auto scroll-mt-16">
      <div class="mb-16 text-center">
        <h2 class="text-3xl font-extrabold tracking-tight text-slate-900 mb-4 font-serif-zh">重新定义科研工具链</h2>
        <p class="text-slate-500">抛弃在数十个软件间来回切换的枯燥，我们为您提供了一体化解法。</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 auto-rows-[250px]">
        <div class="md:col-span-2 rounded-3xl border border-slate-200/60 bg-white/50 backdrop-blur-xl p-8 flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group overflow-hidden relative">
          <div class="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity"><Cpu class="w-40 h-40" /></div>
          <div class="w-12 h-12 rounded-xl bg-cyan-50 border border-cyan-100 flex items-center justify-center text-cyan-600 mb-6"><Cpu class="w-6 h-6" /></div>
          <div class="relative z-10">
            <h3 class="text-xl font-bold mb-2">多模型全局 AI 中枢</h3>
            <p class="text-slate-500 text-sm leading-relaxed max-w-md">无缝接入 Ollama、DeepSeek 与 OpenAI。一次配置，全系统生效。从代码沙箱到全文翻译，它无处不在。</p>
          </div>
        </div>

        <div class="rounded-3xl border border-slate-200/60 bg-white/50 backdrop-blur-xl p-8 flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <div class="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-6"><ShieldCheck class="w-6 h-6" /></div>
          <div>
            <h3 class="text-xl font-bold mb-2">本地物理隔离</h3>
            <p class="text-slate-500 text-sm leading-relaxed">您的数据库和绝密论文完全保留在本地设备上，保护核心学术资产。</p>
          </div>
        </div>

        <div class="rounded-3xl border border-slate-200/60 bg-white/50 backdrop-blur-xl p-8 flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <div class="w-12 h-12 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 mb-6"><Network class="w-6 h-6" /></div>
          <div>
            <h3 class="text-xl font-bold mb-2">文献知识图谱</h3>
            <p class="text-slate-500 text-sm leading-relaxed">基于引用的可视化节点关系，在纷繁复杂的文献中瞬间找到核心主干。</p>
          </div>
        </div>

        <div class="md:col-span-2 rounded-3xl border border-slate-200/60 bg-white/50 backdrop-blur-xl p-8 flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group">
          <div class="absolute -bottom-10 -right-10 w-64 h-64 bg-indigo-100/50 rounded-full blur-3xl group-hover:bg-indigo-200/50 transition-colors"></div>
          <div class="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-white mb-6 relative z-10"><FileText class="w-6 h-6" /></div>
          <div class="relative z-10">
            <h3 class="text-xl font-bold mb-2">Cursor 级双向 LaTeX 论文工坊</h3>
            <p class="text-slate-500 text-sm leading-relaxed max-w-md">所见即所得的富文本，与底层严谨的 LaTeX 编译系统实时握手。拖拽即可排版，还能让 AI 根据模板自动调整宏包。</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 版本与更新公告区 -->
    <section id="releases" class="relative z-10 py-24 px-6 max-w-4xl mx-auto scroll-mt-16 border-t border-slate-200/50">
      <div class="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 class="text-3xl font-extrabold tracking-tight text-slate-900 mb-2 flex items-center gap-3 font-serif-zh">
            <Rocket class="text-indigo-500 w-8 h-8" /> 发行日志
          </h2>
          <p class="text-slate-500">获取 NexusOS 的最新核心架构版本，提供全平台原生支持。</p>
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
            历史版本 <ArrowRight class="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>

      <!-- 核心最新大版本展示 -->
      <div v-if="latestRelease" class="relative pl-8 md:pl-12">
        <div class="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-cyan-100 border-4 border-white shadow-sm flex items-center justify-center">
          <div class="w-2 h-2 rounded-full bg-cyan-500"></div>
        </div>
        <div class="rounded-2xl border border-cyan-200/60 bg-cyan-50/30 backdrop-blur-md p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
          <div class="absolute top-0 right-0 px-3 py-1 bg-cyan-500 text-white text-[10px] font-bold rounded-bl-lg">LATEST</div>
          
          <div class="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
            <div>
              <div class="flex items-center gap-2 mb-1">
                <h3 class="text-2xl font-bold text-slate-900">{{ latestRelease.version }} 跨平台核心更新</h3>
                <span class="px-2 py-0.5 text-[10px] font-bold rounded-full bg-indigo-50 text-indigo-600 border border-indigo-100">Win / Mac / Linux</span>
              </div>
              <p class="text-sm font-medium text-slate-500 flex items-center gap-1.5">
                <Calendar class="w-4 h-4" /> 
                <span v-if="isReleaseAvailable(latestRelease)">正式上线时间：{{ latestRelease.date }}</span>
                <span v-else>开放下载时间：{{ latestRelease.date }} 00:00 (北京时间)</span>
              </p>
            </div>

            <!-- 当前平台下载通道 -->
            <template v-if="isReleaseAvailable(latestRelease) && getDownloadUrl(latestRelease, selectedPlatform)">
              <a 
                :href="getDownloadUrl(latestRelease, selectedPlatform)" 
                @click="recordDownload" 
                target="_blank" 
                class="shrink-0 flex items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-slate-800 transition-colors"
              >
                <Download class="w-4 h-4" /> 下载 {{ latestRelease.version }} ({{ getPlatformName(selectedPlatform) }})
              </a>
            </template>
            <template v-else-if="!isReleaseAvailable(latestRelease)">
              <button 
                @click="showToast(`${latestRelease.version} 将于 8 月 20 日 00:00 开放全平台下载，敬请期待！`)" 
                class="shrink-0 flex items-center justify-center gap-2 rounded-full bg-slate-400 px-6 py-2.5 text-sm font-semibold text-white shadow-md cursor-not-allowed"
              >
                <Download class="w-4 h-4" /> 敬请期待 {{ latestRelease.version }} (8.20 开放)
              </button>
            </template>
            <template v-else>
              <button 
                @click="showToast(`当前版本未提供 ${getPlatformName(selectedPlatform)} 安装包`)" 
                class="shrink-0 flex items-center justify-center gap-2 rounded-full bg-slate-300 px-6 py-2.5 text-sm font-semibold text-white shadow-sm cursor-not-allowed"
              >
                <Download class="w-4 h-4" /> 暂无该平台安装包
              </button>
            </template>
          </div>

          <div class="space-y-3 text-sm text-slate-600 leading-relaxed">
            <ul class="space-y-3">
              <li v-for="(highlight, index) in latestRelease.highlights" :key="index" class="flex items-start gap-3">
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
              <span>查看 {{ getPlatformName(selectedPlatform) }} 已知 Bug</span>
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
            <p class="text-sm text-slate-500 mb-6 max-w-sm leading-relaxed">
              重塑您的学术生产力。<br>告别工具碎片，一站式打造私密、高效的本地化科研避风港。
            </p>
            <div class="text-[13px] font-medium text-slate-400">&copy; 2026 NexusOS. Crafted for Researchers.</div>
          </div>

          <!-- 社区与反馈 -->
          <div>
            <h4 class="font-bold text-slate-800 mb-5 text-sm uppercase tracking-wide">社区与反馈</h4>
            <ul class="space-y-3.5 text-sm text-slate-500">
              <li>
                <a href="https://github.com/Tomoyo-Kusosawa/Nexus/issues" target="_blank" class="hover:text-indigo-600 transition-colors">Bug 报告与建议</a>
              </li>
              <li>
                <button @click.stop="showBugsModal = true" type="button" class="hover:text-indigo-600 transition-colors text-left flex items-center gap-1.5 group cursor-pointer">
                  <span>已知 Bug 清单</span>
                  <span class="px-1.5 py-0.5 text-[9px] bg-amber-50 text-amber-600 border border-amber-200 rounded-full font-bold group-hover:bg-amber-100 transition-colors">
                    {{ currentKnownBugs.length }}
                  </span>
                </button>
              </li>
              <li>
                <a href="mailto:support@nexusos.top" class="hover:text-indigo-600 transition-colors">联系我们 (Email)</a>
              </li>
            </ul>
          </div>

          <!-- 支持与资源 -->
          <div>
            <h4 class="font-bold text-slate-800 mb-5 text-sm uppercase tracking-wide">支持与资源</h4>
            <ul class="space-y-3.5 text-sm text-slate-500">
              <li>
                <a href="https://github.com/Tomoyo-Kusosawa/Nexus/pulls" target="_blank" class="hover:text-indigo-600 transition-colors">成为贡献者 (PR)</a>
              </li>
              <li>
                <button @click="showFaqModal = true" class="hover:text-indigo-600 transition-colors text-left">常见问题 (FAQ)</button>
              </li>
            </ul>
          </div>

          <!-- 法律与声明 & 网站统计 -->
          <div class="flex flex-col h-full">
            <h4 class="font-bold text-slate-800 mb-5 text-sm uppercase tracking-wide">法律与声明</h4>
            <ul class="space-y-3 text-sm text-slate-500 mb-8">
              <li>
                <button @click="showPrivacyModal = true" class="hover:text-indigo-600 transition-colors block group text-left">
                  隐私政策 & EULA
                  <span class="mt-1 flex items-center gap-1 text-[10px] text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 w-fit group-hover:bg-emerald-100 transition-colors">
                    <ShieldCheck class="w-3 h-3" /> 100% 核心数据本地隔离
                  </span>
                </button>
              </li>
            </ul>
            
            <div class="mt-auto flex flex-col gap-2.5 text-[11px] font-medium text-slate-400">
              <div class="flex items-center gap-3 hover:text-slate-600 transition-colors cursor-default">
                <div class="flex items-center gap-1.5">
                  <Eye class="w-3.5 h-3.5 opacity-70" />
                  <span>浏览量: <span class="font-mono tracking-tight text-slate-500">{{ visitCount }}</span></span>
                </div>
                <div class="flex items-center gap-1.5">
                  <Download class="w-3.5 h-3.5 opacity-70" />
                  <span>下载量: <span class="font-mono tracking-tight text-slate-500">{{ downloadCount }}</span></span>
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
                <AlertCircle class="w-5 h-5 text-amber-500" /> 已知 Bug 与平台问题清单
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
              <div>
                当前正查看 <b>{{ getPlatformName(selectedPlatform) }}</b> 端的已知问题。若您遇到未列出的异常，欢迎向我们反馈。
              </div>
              <a 
                href="https://github.com/Tomoyo-Kusosawa/Nexus/issues/new" 
                target="_blank" 
                class="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
              >
                <Github class="w-3.5 h-3.5" /> 提交新 Issue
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
                    <h4 class="font-bold text-slate-800 text-sm">{{ bug.title }}</h4>
                    <span class="text-[10px] text-slate-400 font-mono">影响版本: {{ bug.version }}</span>
                  </div>
                  <div class="flex items-center gap-2 shrink-0">
                    <span class="text-[10px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded font-medium">
                      平台: {{ bug.platforms.includes('all') ? '全平台' : bug.platforms.join(' / ') }}
                    </span>
                    <span :class="['px-2 py-0.5 rounded text-[10px] font-bold border', bugStatusMap[bug.status]?.color || 'bg-slate-50 text-slate-600 border-slate-200']">
                      {{ bugStatusMap[bug.status]?.label || bug.status }}
                    </span>
                  </div>
                </div>

                <div v-if="bug.workaround" class="mt-3 p-3 bg-amber-50/50 border border-amber-100 rounded-lg text-xs text-amber-900 leading-relaxed font-mono">
                  <div class="font-sans font-bold text-amber-700 mb-1 flex items-center gap-1">
                    💡 暂行规避方案 / Workaround:
                  </div>
                  {{ bug.workaround }}
                </div>
              </div>
            </div>

            <div v-else class="text-center py-12 text-slate-400 text-sm">
              <CheckCircle2 class="w-8 h-8 text-emerald-500 mx-auto mb-2 opacity-80" />
              当前平台上暂无记录的未解决核心 Bug。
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
              <h3 class="font-bold text-lg text-slate-800 flex items-center gap-2"><History class="w-5 h-5 text-indigo-500" /> 所有历史版本公告</h3>
            </div>
            
            <div class="flex items-center gap-2">
              <div class="p-0.5 bg-slate-100 rounded-lg flex items-center border border-slate-200 text-[11px]">
                <button 
                  v-for="plat in platforms" 
                  :key="plat.id"
                  @click="selectedPlatform = plat.id"
                  :class="[
                    'px-2 py-1 rounded-md font-semibold transition-all',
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
                    <span v-if="release.isLatest" class="bg-indigo-100 text-indigo-700 text-[10px] px-2 py-0.5 rounded-full uppercase">LATEST</span>
                  </h4>
                  <span class="text-xs text-slate-400">{{ release.date }}</span>
                </div>

                <div class="flex items-center gap-2">
                  <template v-if="getDownloadUrl(release, selectedPlatform) && isReleaseAvailable(release)">
                    <a :href="getDownloadUrl(release, selectedPlatform)" class="text-[11px] font-bold text-slate-700 hover:text-indigo-600 border border-slate-200 px-3 py-1 rounded bg-slate-50 transition-colors cursor-pointer flex items-center gap-1">
                      <Download class="w-3 h-3" /> 下载 {{ getPlatformName(selectedPlatform) }} 包
                    </a>
                  </template>
                  <template v-else-if="getDownloadUrl(release, selectedPlatform) && !isReleaseAvailable(release)">
                    <button @click="showToast(`${release.version} 将于 8.20 00:00 开放下载，敬请期待！`)" class="text-[11px] font-bold text-slate-400 border border-slate-200 px-3 py-1 rounded bg-slate-50 transition-colors cursor-not-allowed">
                      敬请期待 (8.20)
                    </button>
                  </template>
                  <template v-else>
                    <button @click="showToast(`该版本仅提供 Windows 版本或安装包已归档`)" class="text-[11px] font-bold text-slate-400 border border-slate-200 px-3 py-1 rounded bg-slate-50 transition-colors">
                      {{ selectedPlatform === 'windows' ? '已归档' : '无该平台包' }}
                    </button>
                  </template>
                </div>
              </div>
              
              <ul class="text-sm text-slate-600 leading-relaxed space-y-2">
                <li v-for="(note, i) in release.fullNotes" :key="i" class="flex items-start gap-2">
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
            <h3 class="font-bold text-lg text-slate-800 flex items-center gap-2"><ShieldCheck class="w-5 h-5 text-emerald-500" /> NexusOS 用户许可协议与隐私政策</h3>
            <button @click="showPrivacyModal = false" class="p-2 bg-white border border-slate-200 hover:bg-slate-100 rounded-md text-slate-500 transition-colors"><X class="w-4 h-4" /></button>
          </header>
          
          <div class="overflow-y-auto p-6 md:p-8 space-y-6 text-[13px] text-slate-600 leading-relaxed flex-1">
            <p>欢迎使用 NexusOS 个人科研学习工作区（以下简称“本软件”）。在安装、复制或使用本软件之前，请务必仔细阅读本《用户许可协议》（以下简称“本协议”）。<br>
            <strong class="text-slate-800">重要提示：</strong>您一旦安装、复制或以任何方式使用本软件，即表示您已充分阅读、完全理解并无条件接受本协议的所有条款。如果您不同意本协议的任何条款，请立即停止安装并彻底删除本软件。</p>

            <div>
              <h4 class="font-bold text-slate-800 text-sm mb-2">1. 授权许可与使用限制</h4>
              <ul class="list-disc pl-5 space-y-1.5">
                <li><strong class="text-slate-700">许可范围：</strong>本软件按“原样”与“可用状态”提供。开发者授予您一项个人的、非排他性的、不可转让的、有限的使用许可，仅限于个人科研、学习及学术管理等合法用途。</li>
                <li><strong class="text-slate-700">行为限制：</strong>您不得对本软件进行逆向工程、反编译或反汇编；不得修改、篡改本软件的核心代码或绕过其安全机制；不得将本软件用于商业牟利、非法分发或任何违反法律法规的用途。</li>
                <li><strong class="text-slate-700">高危用途禁止：</strong>本软件并非为需要极高安全性的环境（如医疗急救、核设施、航空导航等）设计。因在此类环境中使用本软件造成的任何后果，开发者概不负责。</li>
              </ul>
            </div>

            <div>
              <h4 class="font-bold text-slate-800 text-sm mb-2">2. 数据安全与绝对免责</h4>
              <ul class="list-disc pl-5 space-y-1.5">
                <li><strong class="text-slate-700">本地架构声明：</strong>本软件为纯本地化架构，核心数据（如 PDF 文献、数据库、缓存）存储于您的设备本地硬盘。本软件不会主动备份您的数据至云端。</li>
                <li><strong class="text-slate-700">数据灭失风险：</strong>受限于操作系统、第三方安全软件、硬件故障或计算机病毒（如勒索软件），开发者不对任何形式的数据泄露、损坏、格式化或丢失承担任何直接或间接责任。 您负有完全的、定期的自行备份义务。</li>
                <li><strong class="text-slate-700">零遥测声明：</strong>本软件未内置主动窃取或上传用户数据的后门。但对于因系统底层机制、第三方输入法、剪贴板监控工具或网络代理软件造成的数据外泄，开发者概不负责。</li>
              </ul>
            </div>

            <div>
              <h4 class="font-bold text-slate-800 text-sm mb-2">3. 硬件损耗与性能免责</h4>
              <ul class="list-disc pl-5 space-y-1.5">
                <li><strong class="text-slate-700">性能占用：</strong>本软件的某些功能（如大规模 PDF 渲染、LaTeX 本地实时编译、调用本地大模型等）可能会高强度占用您的 CPU、GPU 或内存。</li>
                <li><strong class="text-slate-700">硬件免责：</strong>开发者不对因运行本软件导致的设备过热、死机、电池加速老化、硬件损耗或任何物理损坏承担任何责任。</li>
              </ul>
            </div>

            <div>
              <h4 class="font-bold text-slate-800 text-sm mb-2">4. 第三方 API、AI 服务与网络合规</h4>
              <ul class="list-disc pl-5 space-y-1.5">
                <li><strong class="text-slate-700">密钥自带：</strong>本软件支持接入第三方人工智能服务（如 OpenAI、DeepSeek 等）。您必须自行提供并保管 API Key。因配置错误、密钥泄露或代码被恶意篡改导致的任何巨额 Token 消耗及计费，由您全额自行承担。</li>
                <li><strong class="text-slate-700">AI 输出免责：</strong>开发者对第三方 AI 模型生成的回答之准确性、合法性、不侵权性、逻辑性及可用性不提供任何形式的担保，不对“AI 幻觉（Hallucination）”引发的任何后果负责。</li>
                <li><strong class="text-slate-700">网络环境合规：</strong>在使用需跨国连接的 API 时，您必须自行确保您的网络访问行为符合您所在国家或地区的法律法规。因违规联网导致的封号、法律制裁或行政处罚，开发者概不负责。</li>
              </ul>
            </div>

            <div>
              <h4 class="font-bold text-slate-800 text-sm mb-2">5. 学术诚信与风险自担</h4>
              <p class="mb-2">本软件提供的 AI 翻译、润色、总结、盲审模拟、代码映射及排版工坊（含 Beta 功能）等仅为辅助工具。您在此承诺并知悉：</p>
              <ul class="list-disc pl-5 space-y-1.5">
                <li><strong class="text-slate-700">独立审查义务：</strong>您必须对本软件及 AI 生成的任何学术内容进行严格的独立审查与事实核查。</li>
                <li><strong class="text-slate-700">学术后果自负：</strong>对于因依赖本软件或 AI 辅助功能导致的任何学术错误、数据造假指控、学术不端、查重违规、侵犯版权、被期刊拒稿、学位被撤销、职业生涯中断或学术声誉受损，开发者在任何情况、任何司法管辖区下均不承担任何连带责任。</li>
              </ul>
            </div>

            <div>
              <h4 class="font-bold text-slate-800 text-sm mb-2">6. 绝对免责条款与责任上限</h4>
              <ul class="list-disc pl-5 space-y-1.5">
                <li><strong class="text-slate-700">放弃所有明示或暗示的担保：</strong>开发者明确拒绝提供任何形式的担保，包括但不限于适销性、针对特定用途的适用性、无侵权性、抗攻击性以及无 Bug、无中断运行的暗示担保。</li>
                <li><strong class="text-slate-700">拒绝任何间接损害赔偿：</strong>在适用法律允许的最大范围内，开发者在任何情况下均不对由于使用、无法使用或滥用本软件引起的任何直接的、间接的、特殊的、惩罚性的、附带的或后果性的损害负责。</li>
                <li><strong class="text-slate-700">责任上限：</strong>无论因何种原因，开发者对您承担的全部累计最高法定赔偿责任仅为人民币零元（￥0.00）。</li>
              </ul>
            </div>

            <div>
              <h4 class="font-bold text-slate-800 text-sm mb-2">7. 用户的补偿义务</h4>
              <p>若因您违反本协议、滥用本软件、侵犯第三方知识产权或违反适用法律，导致任何第三方对开发者（或其团队成员）提出索赔、诉讼或行政处罚，您同意全额赔偿开发者因此遭受的所有损失（包括但不限于赔偿金、罚款、合理的律师费及诉讼费），并为开发者进行辩护。</p>
            </div>

            <div>
              <h4 class="font-bold text-slate-800 text-sm mb-2">8. 效力存续与争议解决</h4>
              <ul class="list-disc pl-5 space-y-1.5">
                <li><strong class="text-slate-700">终止：</strong>若您违反本协议任何条款，本授权许可立即终止，您必须立即销毁本软件的所有副本。</li>
                <li><strong class="text-slate-700">可分性：</strong>如果本协议的任何条款被具管辖权的法院裁定为无效或不可执行，该条款将被视为在最接近原意的范围内被修改并执行，本协议的其余条款将继续完全有效。</li>
                <li><strong class="text-slate-700">争议解决：</strong>如因本软件引发任何争议，您不可撤销地同意放弃提起或参与任何形式的集体诉讼的权利。</li>
              </ul>
            </div>

            <div class="mt-8 p-5 bg-slate-50 border border-slate-200 rounded-xl text-center space-y-1">
              <p class="font-bold text-slate-700">感谢您信任并使用 NexusOS。</p>
              <p class="text-slate-500">科研道路漫长，愿本工具能为您分担些许重负。</p>
              <p class="text-xs text-slate-400 pt-2">Copyright &copy; NexusOS. All rights reserved.</p>
            </div>
          </div>
          
          <footer class="px-6 py-4 border-t border-slate-100 flex justify-end bg-slate-50/50 rounded-b-2xl shrink-0">
            <button @click="showPrivacyModal = false" class="px-6 py-2 bg-indigo-600 text-white font-medium rounded-lg shadow-sm hover:bg-indigo-700 transition-colors">我已经阅读并知晓</button>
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
            <h3 class="font-bold text-lg text-slate-800 flex items-center gap-2"><HelpCircle class="w-5 h-5 text-indigo-500" /> 常见问题与解答 (FAQ)</h3>
            <button @click="showFaqModal = false" class="p-2 bg-white border border-slate-200 hover:bg-slate-100 rounded-md text-slate-500 transition-colors"><X class="w-4 h-4" /></button>
          </header>
          
          <div class="overflow-y-auto p-6 md:p-8 space-y-8 flex-1">
            <div class="space-y-2">
              <h4 class="font-bold text-slate-800 flex items-start gap-2 text-[15px]">
                <span class="text-indigo-500 font-black">Q.</span> NexusOS 真的是完全本地运行的吗？我的数据会上传到云端吗？
              </h4>
              <p class="text-[13px] text-slate-600 pl-6 leading-relaxed">
                <span class="text-slate-400 font-bold mr-1">A.</span> 是的。NexusOS 采用纯本地架构，所有您的 PDF 文献、笔记记录和工作区数据库均保存在您的本地硬盘中，没有任何主动上传机制。您可以完全断网使用（除联网检索和云端 AI 功能外）。
              </p>
            </div>

            <div class="space-y-2">
              <h4 class="font-bold text-slate-800 flex items-start gap-2 text-[15px]">
                <span class="text-indigo-500 font-black">Q.</span> 如何配置 AI 助手？支持哪些大模型？
              </h4>
              <p class="text-[13px] text-slate-600 pl-6 leading-relaxed">
                <span class="text-slate-400 font-bold mr-1">A.</span> 在软件的“设置 - 全局 AI 配置中心”中，您可以填入您购买或部署的 API Key 与 Base URL。目前原生支持 OpenAI、DeepSeek 等标准的对话接口，同时也完美支持使用 Ollama 部署的纯本地离线大模型。
              </p>
            </div>

            <div class="space-y-2">
              <h4 class="font-bold text-slate-800 flex items-start gap-2 text-[15px]">
                <span class="text-indigo-500 font-black">Q.</span> 支持多台电脑之间的数据同步吗？
              </h4>
              <p class="text-[13px] text-slate-600 pl-6 leading-relaxed">
                <span class="text-slate-400 font-bold mr-1">A.</span> 由于物理隔离的安全设定，NexusOS 目前不提供官方云同步服务。但您可以将工作区目录（包含 SQLite 数据库文件和 PDF 文件夹）存放在坚果云、OneDrive 等第三方网盘的同步文件夹中，从而实现多端漫游。
              </p>
            </div>

            <div class="space-y-2">
              <h4 class="font-bold text-slate-800 flex items-start gap-2 text-[15px]">
                <span class="text-indigo-500 font-black">Q.</span> 为什么导入的大型 PDF 有时解析会比较慢？
              </h4>
              <p class="text-[13px] text-slate-600 pl-6 leading-relaxed">
                <span class="text-slate-400 font-bold mr-1">A.</span> 为了保证数据绝对不离线，我们使用了前端本地的解析引擎。如果您导入的 PDF 包含极多高清图片或扫描版复杂公式，系统需要分配更多本地 CPU 资源进行渲染。
              </p>
            </div>

            <div class="space-y-2">
              <h4 class="font-bold text-slate-800 flex items-start gap-2 text-[15px]">
                <span class="text-indigo-500 font-black">Q.</span> 论文工坊 (Paper Studio) 导出的格式是什么？
              </h4>
              <p class="text-[13px] text-slate-600 pl-6 leading-relaxed">
                <span class="text-slate-400 font-bold mr-1">A.</span> 论文工坊能够将您的草稿实时双向转换为标准的 LaTeX 源码。定稿后，您可以直接一键复制或导出为 `.tex` 格式文件，无缝投递至 arXiv 或具体期刊的编辑系统。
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
  AlertCircle,
  Cpu, ShieldCheck, Rocket, Calendar, History, X, Info, HelpCircle, Eye,
  Monitor, Laptop, Terminal
} from 'lucide-vue-next'
import NexusLogo from './components/NexusLogo.vue'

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

// ==================== 核心数据层：发版历史记录 ====================
const releaseHistory = ref([
  {
    version: 'v1.0.2',
    date: '2026-08-20',
    // 设定为 8月20日 00:00 (北京时间)，对应 UTC 8月19日 16:00
    releaseTime: '2026-08-20T00:00:00+08:00',
    visibleTime: '2026-08-17T00:00:00+08:00',
    downloads: {
      windows: 'https://gh-proxy.com/https://github.com/Tomoyo-Kusosawa/Nexus/releases/download/v1.0.2/NexusOS_Setup_v1.0.2.exe',
      macos: 'https://gh-proxy.com/https://github.com/Tomoyo-Kusosawa/Nexus/releases/download/v1.0.2/NexusOS_Setup_v1.0.2_macOS.dmg',
      linux: 'https://gh-proxy.com/https://github.com/Tomoyo-Kusosawa/Nexus/releases/download/v1.0.2/NexusOS_Setup_v1.0.2_Linux.tar.xz'
    },
    isLatest: true,
    available: true,
    highlights: [
      '<b>全平台多架构深度适配：</b>原生支持 Windows、macOS 与 Linux 桌面环境，构建轻量级本地物理隔离沙箱。',
      '<b>Super Agent 自动化论文工坊：</b>搭载自主学术写作智能体，实现多源文献 RAG 检索、公式定理推导到标准 LaTeX 论文工程的全流程编排。',
      '<b>动态可插拔科研技能生态：</b>支持通过 GitHub 一键拉取与热插拔专业学术 Agent 技能，灵活拓展前沿领域科研工作流。',
      '<b>流式全景拓扑与交互重塑：</b>引入全景聚光灯网络拓扑与自适应视窗，带来更清晰、沉浸的科研资产管理体验。'
    ],
    fullNotes: [
      '<b>全平台生态破壁：</b>正式交付 <b>macOS 与 Linux 专属版本</b>，完成 WebKit/Gtk 渲染内核适配与跨平台 Node.js 环境探针。',
      '全新上线 <b>AI Agent Super 模式</b>，实现从论文构思、多模态图表解析到 LaTeX 源码生成的一体化深度工作流。',
      '重构资产图谱体系，升级为聚光灯交互拓扑，支持毫秒级无感知切换与关系漫游。',
      'UI 视觉美学大幅升级，首页仪表盘全面采用 <i>Modern Glassmorphism</i> 设计，彻底解决深浅色模式适配问题。',
      '优化 LaTeX 编译管线，隐藏 Windows 后台子进程黑框，并提供独立全屏阅读视窗。'
    ]
  },
  {
    version: 'v1.0.1',
    date: '2026-08-01',
    downloads: {
      windows: 'https://gh-proxy.com/https://github.com/Tomoyo-Kusosawa/Nexus/releases/download/NexusOS/NexusOS_Setup_v1.0.1.exe'
    },
    isLatest: false,
    available: true,
    highlights: [
      '<b>系统级 Agent 助手：</b>初步引入 Agent 学术写作管家。',
      '<b>工坊编译增强：</b>论文工坊底层编译器深度集成。'
    ],
    fullNotes: [
      '引入第一代 <b>Agent 学术管家</b> 框架，初步支持基础对话指令拦截。',
      '论文工坊的 LaTeX 编译器能力增强，新增支持用户自定义上传 .zip 期刊排版模板。',
      '大幅改善了针对长篇综述文献进行“全局搜索”时的响应速度和内存占用。'
    ]
  },
  {
    version: 'v1.0.0',
    date: '2026-07-15',
    downloads: {},
    isLatest: false,
    available: false,
    highlights: [
      'NexusOS 正式版发布，底层架构全面本地化。',
      'PDF 阅读器、笔记管理及时间流引擎上线。'
    ],
    fullNotes: [
      '<b>NexusOS 1.0.0 正式版</b> 闪亮登场，为您带来纯净无网依赖的本地科研工作区！',
      '底层数据库与大模型架构全面本地隔离，保障您的核心实验数据与绝密论文隐私安全。',
      '内置自主研发的沉浸式 PDF 阅读器，支持深度划线聚合、双语即时翻译与结构化卡片笔记。',
      '创新的“时间流管理”引擎上线，一站式接管您的科研实验进度、截稿倒计时与日常安排。'
    ]
  }
])

const showBugsModal = ref(false)

const bugStatusMap = {
  investigating: { label: '调查中', color: 'bg-amber-50 text-amber-600 border-amber-200' },
  fixing: { label: '修复中', color: 'bg-indigo-50 text-indigo-600 border-indigo-200' },
  planned: { label: '预计下版本修复', color: 'bg-blue-50 text-blue-600 border-blue-200' }
}

const currentKnownBugs = ref([])

const filteredBugs = computed(() => {
  return currentKnownBugs.value.filter(bug => 
    bug.platforms.includes('all') || bug.platforms.includes(selectedPlatform.value)
  )
})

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

// 是否处于“预告期”（已展示但未到下载时间）
const hasUpcomingRelease = computed(() => {
  return latestRelease.value && !isReleaseAvailable(latestRelease.value)
})

const upcomingRelease = computed(() => {
  return hasUpcomingRelease.value ? latestRelease.value : null
})

// --- 状态控制 ---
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
const agentStep1 = ref('<i class="lucide-loader-2 w-4 h-4 animate-spin inline-block text-indigo-500"></i> <span class="text-indigo-600 align-middle">意图分析与文献 RAG 检索</span>')
const agentStep2 = ref('<div class="w-4 h-4 rounded-full border-2 border-slate-300 bg-white inline-block align-middle"></div> <span class="align-middle">多智能体深度推理</span>')
const agentStep3 = ref('<div class="w-4 h-4 rounded-full border-2 border-slate-300 bg-white inline-block align-middle"></div> <span class="align-middle">实时生成 LaTeX 源码并下发编译</span>')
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

function runAgentSequence() {
  clearTimeout(agentTimeout1); clearTimeout(agentTimeout2); clearTimeout(agentTypingTimeout)
  
  agentThinkingOpacity.value = 1
  agentStep.value = 1
  agentStep1.value = '<i class="lucide-loader-2 w-4 h-4 animate-spin inline-block text-indigo-500"></i> <span class="text-indigo-600 align-middle">意图分析与文献 RAG 检索</span>'
  agentStep2.value = '<div class="w-4 h-4 rounded-full border-2 border-slate-300 bg-white inline-block align-middle"></div> <span class="align-middle">多智能体深度推理</span>'
  agentStep3.value = '<div class="w-4 h-4 rounded-full border-2 border-slate-300 bg-white inline-block align-middle"></div> <span class="align-middle">实时生成 LaTeX 源码并下发编译</span>'
  
  agentTypedContent.value = ''
  agentPreviewClass.value = 'opacity-0 translate-y-20'
  agentCompileOpacity.value = 0
  agentCharIndex = 0

  agentTimeout1 = setTimeout(() => {
    agentStep1.value = '<i class="lucide-check-circle-2 w-4 h-4 inline-block text-emerald-500"></i> <span class="text-emerald-600 font-bold align-middle">RAG 知识库提取完毕</span>'
    agentStep.value = 2
    agentStep2.value = '<i class="lucide-loader-2 w-4 h-4 animate-spin inline-block text-indigo-500"></i> <span class="text-indigo-600 align-middle">多智能体深度推理中...</span>'
    
    agentTimeout2 = setTimeout(() => {
      agentStep2.value = '<i class="lucide-check-circle-2 w-4 h-4 inline-block text-emerald-500"></i> <span class="text-emerald-600 font-bold align-middle">多重论证逻辑通过</span>'
      agentStep.value = 3
      agentStep3.value = '<i class="lucide-loader-2 w-4 h-4 animate-spin inline-block text-indigo-500"></i> <span class="text-indigo-600 align-middle">源码重写中...</span>'
      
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
    agentStep3.value = '<i class="lucide-check-circle-2 w-4 h-4 inline-block text-emerald-500"></i> <span class="text-emerald-600 font-bold align-middle">编译下发成功</span>'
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