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
      
      <div class="w-full flex flex-col items-center justify-center min-h-screen pt-20 pb-12">
        <a href="#releases" class="animate-fade-up-1 mb-14 inline-flex items-center gap-2 rounded-full border border-slate-200/60 bg-white/50 px-3 py-1 text-xs font-semibold tracking-wide text-slate-600 shadow-sm backdrop-blur-md hover:bg-white transition-colors cursor-pointer">
          <span class="flex h-2 w-2 rounded-full bg-cyan-400"></span>
          NexusOS {{ latestRelease.version }} 现已发布 <ArrowRight class="w-3.5 h-3.5 ml-1 text-slate-400" />
        </a>

        <h1 class="animate-focus text-5xl md:text-7xl font-extrabold tracking-tighter mb-10 max-w-4xl font-serif-zh leading-tight md:leading-tight">
          <span class="bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-slate-800 to-slate-500">
            重塑您的学术生产力
          </span>
        </h1>
        
        <p class="animate-fade-up-2 text-lg md:text-xl text-slate-500 max-w-3xl mb-16 leading-relaxed font-medium">
          告别工具碎片，一站式打造私密、高效的本地化科研避风港。
        </p>

        <div class="animate-fade-up-3 flex flex-col sm:flex-row items-center gap-6">
          <a :href="latestRelease.downloadUrl" class="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full bg-slate-900 px-8 py-3.5 text-sm font-semibold text-white shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.2)] hover:bg-slate-800 hover:-translate-y-0.5 transition-all">
            <Download class="w-4 h-4" /> Windows 版下载
          </a>
          <button @click="showToast('Mac 与 Linux 跨平台版本正在火热开发中，敬请期待后续更新！')" class="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full border border-slate-200/80 bg-white/60 backdrop-blur-md px-8 py-3.5 text-sm font-semibold text-slate-700 shadow-sm hover:bg-white hover:border-slate-300 transition-all cursor-pointer">
            Mac / Linux 版本
          </button>
        </div>
      </div>

      <!-- 交互式 Live Mockup 区域 -->
      <div ref="mockupSection" class="w-full max-w-5xl relative group perspective text-left transition-all duration-1000 ease-out mt-24 mb-24" :class="mockupVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-24'">
        <div class="absolute -inset-1 bg-gradient-to-r from-cyan-100 to-indigo-100 rounded-[2rem] blur-2xl opacity-50 group-hover:opacity-70 transition duration-1000"></div>
        
        <div class="relative rounded-[1.5rem] border border-slate-200/60 bg-[#FAFAFA] shadow-2xl p-1.5 ring-1 ring-white/50 flex flex-col overflow-hidden">
          <!-- Mac 假边框 -->
          <div class="h-10 bg-white border-b border-slate-200 flex items-center px-4 gap-2 rounded-t-[1.25rem] shrink-0">
            <div class="flex gap-2 w-20">
              <div class="w-3 h-3 rounded-full bg-slate-200"></div>
              <div class="w-3 h-3 rounded-full bg-slate-200"></div>
              <div class="w-3 h-3 rounded-full bg-slate-200"></div>
            </div>
            <div class="flex-1 text-center text-[11px] font-medium text-slate-400">NexusOS - 学术研究工作站</div>
            <div class="w-20"></div>
          </div>
          
          <div class="flex flex-col md:flex-row h-[650px] md:h-[550px] bg-white rounded-b-[1.25rem] overflow-hidden">
            <!-- 左侧交互导航 (移动端自适应为横向滚动) -->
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
              
              <!-- Reader Tab (自适应上下堆叠) -->
              <div class="absolute inset-0 flex flex-col md:flex-row transition-opacity duration-500 z-10" :style="{ opacity: activeTab === 'reader' ? 1 : 0, pointerEvents: activeTab === 'reader' ? 'auto' : 'none', zIndex: activeTab === 'reader' ? 10 : 0 }">
                <div class="flex-1 p-5 md:p-8 border-b md:border-b-0 md:border-r border-slate-100 overflow-y-auto">
                  <h2 class="text-xl md:text-2xl font-bold text-slate-800 mb-6 font-serif">Adaptive prototype network with geodesic distance...</h2>
                  <div class="space-y-4 text-[13px] text-slate-600 leading-relaxed text-justify">
                    <p>In few-shot fault diagnosis, prototype networks have demonstrated remarkable performance. However, traditional Euclidean distance metrics often fail to capture the true underlying manifold structure of the feature space.</p>
                    
                    <!-- 优化后的文本选择与悬浮工具栏 -->
                    <p class="bg-indigo-50/80 text-indigo-900 px-1 py-0.5 rounded relative cursor-text group transition-colors hover:bg-indigo-100/60">
                      To address this limitation, we propose an adaptive generic prototype network (AGPN) that integrates geodesic distance.
                      
                      <!-- 悬浮的轻量化多功能菜单 -->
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

              <!-- Studio Tab (自适应上下堆叠) -->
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

              <!-- Graph Tab (复杂多核心图谱结构) -->
              <div class="absolute inset-0 bg-slate-900 transition-opacity duration-500 overflow-hidden" :style="{ opacity: activeTab === 'graph' ? 1 : 0, pointerEvents: activeTab === 'graph' ? 'auto' : 'none' }">
                <!-- 基础网格背景 -->
                <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+CjxwYXRoIGQ9Ik0wIDBMMDAgNDBNNDAgMEwwIDAiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIi8+Cjwvc3ZnPg==')] opacity-50"></div>
                
                <!-- 复杂的底层 SVG 连线与星系节点点阵 -->
                <svg class="absolute inset-0 w-full h-full pointer-events-none z-0">
                  <!-- 弱关联背景次级连线 -->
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
                  
                  <!-- 跨聚类贝塞尔曲线 (模拟高级流形关系) -->
                  <g fill="none" stroke-width="1.5" stroke-dasharray="4 4" class="opacity-30">
                    <path d="M 25% 30% Q 50% 0% 75% 35%" stroke="#0ea5e9" />
                    <path d="M 20% 70% Q 45% 100% 70% 75%" stroke="#f59e0b" />
                    <path d="M 25% 30% Q 10% 50% 20% 70%" stroke="#10b981" />
                    <path d="M 75% 35% Q 95% 55% 70% 75%" stroke="#8b5cf6" />
                  </g>

                  <!-- 核心主干连线 (高亮) -->
                  <g stroke-width="2">
                    <line x1="45%" y1="55%" x2="25%" y2="30%" stroke="#06b6d4" class="opacity-60" stroke-dasharray="6 3" />
                    <line x1="45%" y1="55%" x2="75%" y2="35%" stroke="#6366f1" class="opacity-70" />
                    <line x1="45%" y1="55%" x2="70%" y2="75%" stroke="#f59e0b" class="opacity-60" stroke-dasharray="3 3" />
                    <line x1="45%" y1="55%" x2="20%" y2="70%" stroke="#10b981" class="opacity-50" />
                    <line x1="25%" y1="30%" x2="75%" y2="35%" stroke="#475569" stroke-width="1.5" class="opacity-50" />
                    <line x1="75%" y1="35%" x2="70%" y2="75%" stroke="#6366f1" stroke-width="1.5" class="opacity-40" />
                    <line x1="25%" y1="30%" x2="20%" y2="70%" stroke="#06b6d4" stroke-width="1.5" class="opacity-40" />
                  </g>

                  <!-- 散落的星点卫星节点 -->
                  <circle cx="10%" cy="20%" r="3" fill="#475569" />
                  <circle cx="15%" cy="50%" r="4" fill="#64748b" />
                  <circle cx="50%" cy="10%" r="3" fill="#475569" />
                  <circle cx="85%" cy="20%" r="2" fill="#64748b" />
                  <circle cx="90%" cy="60%" r="4" fill="#475569" />
                  <circle cx="45%" cy="85%" r="3" fill="#64748b" />
                  <circle cx="35%" cy="40%" r="5" fill="#3b82f6" class="opacity-40" />
                  <circle cx="60%" cy="60%" r="6" fill="#8b5cf6" class="opacity-30" />
                </svg>

                <!-- ============ 核心聚类节点 ============ -->
                <!-- 中心网络 1 -->
                <div class="absolute left-[45%] top-[55%] -translate-x-1/2 -translate-y-1/2 bg-indigo-600 text-white px-3 py-2 rounded-xl text-xs font-bold shadow-[0_0_30px_rgba(79,70,229,0.7)] z-20 hover:scale-110 transition-transform cursor-pointer whitespace-nowrap border border-indigo-400">
                  <span class="block text-[9px] text-indigo-200 font-normal mb-0.5 uppercase tracking-widest">Target Paper</span>
                  AGPN 测地线原型网络
                </div>

                <!-- 聚类核心 2 (右上) -->
                <div class="absolute left-[75%] top-[35%] -translate-x-1/2 -translate-y-1/2 bg-cyan-900/90 border-2 border-cyan-500 text-cyan-100 px-3 py-1.5 rounded-lg text-[11px] font-bold shadow-[0_0_20px_rgba(6,182,212,0.4)] z-20 hover:scale-110 transition-transform cursor-pointer whitespace-nowrap">
                  流形拓扑 (Manifold Topology)
                </div>

                <!-- 聚类核心 3 (左上) -->
                <div class="absolute left-[25%] top-[30%] -translate-x-1/2 -translate-y-1/2 bg-emerald-900/90 border-2 border-emerald-500 text-emerald-100 px-3 py-1.5 rounded-lg text-[11px] font-bold shadow-[0_0_20px_rgba(16,185,129,0.4)] z-20 hover:scale-110 transition-transform cursor-pointer whitespace-nowrap">
                  少样本学习 (Few-Shot)
                </div>

                <!-- 聚类核心 4 (右下) -->
                <div class="absolute left-[70%] top-[75%] -translate-x-1/2 -translate-y-1/2 bg-amber-900/90 border-2 border-amber-500 text-amber-100 px-3 py-1.5 rounded-lg text-[11px] font-bold shadow-[0_0_20px_rgba(245,158,11,0.4)] z-20 hover:scale-110 transition-transform cursor-pointer whitespace-nowrap">
                  元学习综述 (Meta-Learning)
                </div>

                <!-- 聚类核心 5 (左下) -->
                <div class="absolute left-[20%] top-[70%] -translate-x-1/2 -translate-y-1/2 bg-slate-800 border-2 border-slate-500 text-slate-200 px-3 py-1.5 rounded-lg text-[11px] font-bold shadow-[0_0_20px_rgba(100,116,139,0.4)] z-20 hover:scale-110 transition-transform cursor-pointer whitespace-nowrap">
                  对比损失 (Contrastive Loss)
                </div>


                <!-- ============ 关联文献与笔记节点 ============ -->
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


                <!-- ============ 悬浮数据标识 (增加复杂感) ============ -->
                <div class="absolute left-[58%] top-[35%] text-[8px] text-cyan-400/80 font-mono rotate-[-15deg]">similarity: 0.94</div>
                <div class="absolute left-[32%] top-[40%] text-[8px] text-emerald-400/80 font-mono rotate-[25deg]">cites: 1,402</div>
                <div class="absolute left-[56%] top-[65%] text-[8px] text-amber-400/80 font-mono rotate-[10deg]">extends</div>
                
                <div class="absolute left-[15%] top-[40%] bg-slate-900/80 text-slate-500 text-[8px] px-1.5 py-0.5 rounded border border-slate-800">Cluster_A</div>
                <div class="absolute left-[80%] top-[25%] bg-slate-900/80 text-slate-500 text-[8px] px-1.5 py-0.5 rounded border border-slate-800">Cluster_B</div>

                <!-- 浮窗控件面板 -->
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

              <!-- Agent Tab (自适应上下堆叠) -->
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

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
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

    <!-- 版本与更新公告区 (基于动态数据渲染) -->
    <section id="releases" class="relative z-10 py-24 px-6 max-w-4xl mx-auto scroll-mt-16 border-t border-slate-200/50">
      <div class="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 class="text-3xl font-extrabold tracking-tight text-slate-900 mb-4 flex items-center gap-3 font-serif-zh">
            <Rocket class="text-indigo-500 w-8 h-8" /> 发行日志
          </h2>
          <p class="text-slate-500">获取 NexusOS 的最新核心架构版本。</p>
        </div>
        <button @click="showModal = true" class="shrink-0 flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors group">
          查看全部历史版本 <ArrowRight class="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <!-- 仅留 LATEST 核心大版本展示 -->
      <div v-if="latestRelease" class="relative pl-8 md:pl-12">
        <div class="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-cyan-100 border-4 border-white shadow-sm flex items-center justify-center">
          <div class="w-2 h-2 rounded-full bg-cyan-500"></div>
        </div>
        <div class="rounded-2xl border border-cyan-200/60 bg-cyan-50/30 backdrop-blur-md p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
          <div class="absolute top-0 right-0 px-3 py-1 bg-cyan-500 text-white text-[10px] font-bold rounded-bl-lg">LATEST</div>
          <div class="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
            <div>
              <h3 class="text-2xl font-bold text-slate-900 mb-1">{{ latestRelease.version }} 核心更新</h3>
              <p class="text-sm font-medium text-slate-500 flex items-center gap-1.5">
                <Calendar class="w-4 h-4" /> {{ latestRelease.date }}
              </p>
            </div>
            <a :href="latestRelease.downloadUrl" class="shrink-0 flex items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-slate-800 transition-colors">
              <Download class="w-4 h-4" /> 下载 {{ latestRelease.version }}
            </a>
          </div>
          <div class="space-y-3 text-sm text-slate-600 leading-relaxed">
            <ul class="space-y-3">
              <li v-for="(highlight, index) in latestRelease.highlights" :key="index" class="flex items-start gap-3">
                <CheckCircle2 class="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                <span v-html="highlight"></span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- 底部 Footer -->
    <footer class="border-t border-slate-200/60 bg-white/30 backdrop-blur-lg relative z-10">
      <div class="max-w-7xl mx-auto px-6 py-12 text-center flex flex-col items-center">
        <div class="flex items-center gap-2.5 mb-5 opacity-70">
          <NexusLogo customClass="w-6 h-6" />
          <span class="font-bold text-sm tracking-tight text-slate-600">NexusOS</span>
        </div>
        <div class="text-sm font-medium text-slate-400">&copy; 2026 NexusOS. Crafted for Researchers.</div>
      </div>
    </footer>

    <!-- ================= 历史版本模态框 (动态数据列表) ================= -->
    <Teleport defer to="body">
      <div v-if="showModal" class="fixed inset-0 z-[100] bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4 transition-opacity duration-300">
        <div class="bg-white rounded-2xl w-full max-w-2xl flex flex-col shadow-2xl transform transition-transform duration-300 max-h-[80vh] scale-100">
          <header class="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 rounded-t-2xl shrink-0">
            <h3 class="font-bold text-lg text-slate-800 flex items-center gap-2"><History class="w-5 h-5 text-indigo-500" /> 所有历史版本公告</h3>
            <button @click="showModal = false" class="p-2 bg-white border border-slate-200 hover:bg-slate-100 rounded-md text-slate-500 transition-colors"><X class="w-4 h-4" /></button>
          </header>
          
          <div class="overflow-y-auto p-6 space-y-8 flex-1">
            <div v-for="release in releaseHistory" :key="release.version" class="border-l-2 border-slate-200 pl-6 relative">
              <!-- 节点样式区分：是否最新 -->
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
                
                <a v-if="release.available" :href="release.downloadUrl" class="text-[11px] font-bold text-slate-500 hover:text-indigo-600 border border-slate-200 px-3 py-1 rounded bg-slate-50 transition-colors cursor-pointer">
                  下载安装包
                </a>
                <button v-else @click="showToast('该历史版本的安装包已归档，不再提供公开下载，请获取最新版本。')" class="text-[11px] font-bold text-slate-500 hover:text-indigo-600 border border-slate-200 px-3 py-1 rounded bg-slate-50 transition-colors">
                  下载安装包
                </button>
              </div>
              
              <!-- 渲染完整的更新公告日志 -->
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
  Languages, Bot, RefreshCw, ZoomIn, ZoomOut, Paperclip, Loader2, CheckCircle2,
  Cpu, ShieldCheck, Rocket, Calendar, History, X, Info
} from 'lucide-vue-next'
import NexusLogo from './components/NexusLogo.vue'

// ==================== 核心数据层：发版历史记录 ====================
// 在此管理各个版本，最上面的为最新版本
const releaseHistory = ref([
  {
    version: 'v1.0.2',
    date: '2026-08-20',
    downloadUrl: 'https://github.com/Tomoyo-Kusosawa/Nexus/releases/download/v1.0.2/NexusOS_Setup_v1.0.2.exe',
    isLatest: true,
    available: true,
    highlights: [
      '<b>全局 Token 精准统计：</b>重构拦截器，支持多模型计费与实时动态呼吸进度条反馈。',
      '<b>AI Agent Super模式：</b>新增 Super 模式，支持一体化生成学术期刊论文。',
      '<b>UI 美学大幅升级：</b>首页仪表盘全面采用 Modern Glassmorphism 设计，解决深浅色模式适配问题。'
    ],
    fullNotes: [
      '新增全局 Token 精准统计机制，重构请求拦截器，完美支持 OpenAI/Ollama 多模型计费与界面实时反馈。',
      '全新上线 <b>AI Agent Super 模式</b>，实现从论文构思、多模态图表解析到 LaTeX 源码生成的一体化深度工作流。',
      'UI 视觉美学大幅升级，首页仪表盘全面采用 <i>Modern Glassmorphism</i> 设计，彻底解决长期存在的深浅色模式适配问题。',
      '修复了阅读器中 PDF 拖拽缩放可能导致文本高亮选区错位的问题。',
      '深度优化了文献知识图谱的底层节点渲染性能，目前已支持 1000+ 引用节点时的丝滑缩放操作。'
    ]
  },
  {
    version: 'v1.0.1',
    date: '2026-08-01',
    downloadUrl: '',
    isLatest: false,
    available: false,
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
    downloadUrl: '',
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

// 自动计算并返回最新的发行版本，供外部主界面直接绑定
const latestRelease = computed(() => {
  return releaseHistory.value.find(r => r.isLatest) || releaseHistory.value[0]
})
// =============================================================

// --- 状态控制 ---
const showModal = ref(false)
const toastVisible = ref(false)
const toastMsg = ref('')
const mockupVisible = ref(false)
const mockupSection = ref(null)

const activeTab = ref('reader')

// Mockup 打字机和 Agent 状态
const studioTypedContent = ref('')
const agentTypedContent = ref('')
const agentThinkingOpacity = ref(0)
const agentStep = ref(0) // 1, 2, 3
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

// 内容文本
const studioTextRaw = "Recent advances in contrastive learning have significantly enhanced the performance of prototype networks in few-shot scenarios.\n\nIn this paper, we propose a novel framework that integrates geodesic distance modeling into the prototype learning pipeline... \n\n% Cursor 同步修改成功";
const agentTextRaw = "\\section{Introduction}\n\nExisting metric learning methods based on Euclidean distance often distort the intrinsic manifold of features. \n\nBy leveraging Geodesic distance as extracted from the provided baseline, our method accurately captures the shortest path on the non-linear feature surface, achieving state-of-the-art results on standard benchmarks.\n\n\\begin{figure}[h]\n\\centering\n\\includegraphics{framework}\n\\end{figure}";

// --- 方法 ---

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showToast(msg) {
  toastMsg.value = msg;
  toastVisible.value = true;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastVisible.value = false;
  }, 6000);
}

function tabBtnClass(tabId) {
  if (tabId === activeTab.value) {
    return "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-bold transition-all bg-indigo-50 shadow-sm border border-indigo-100 text-indigo-700"
  }
  return "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-slate-500 hover:bg-slate-200/50 hover:text-slate-800 border border-transparent"
}

// 模拟打字机
function startStudioTyping() {
  if (studioCharIndex < studioTextRaw.length) {
    const char = studioTextRaw.charAt(studioCharIndex);
    if (char === '\n') studioTypedContent.value += '<br>';
    else if (char === ' ') studioTypedContent.value += '&nbsp;';
    else studioTypedContent.value += char;
    studioCharIndex++;
    studioTypingTimeout = setTimeout(startStudioTyping, Math.random() * 30 + 10);
  }
}

function runAgentSequence() {
  clearTimeout(agentTimeout1); clearTimeout(agentTimeout2); clearTimeout(agentTypingTimeout);
  
  agentThinkingOpacity.value = 1;
  agentStep.value = 1;
  agentStep1.value = '<i class="lucide-loader-2 w-4 h-4 animate-spin inline-block text-indigo-500"></i> <span class="text-indigo-600 align-middle">意图分析与文献 RAG 检索</span>';
  agentStep2.value = '<div class="w-4 h-4 rounded-full border-2 border-slate-300 bg-white inline-block align-middle"></div> <span class="align-middle">多智能体深度推理</span>';
  agentStep3.value = '<div class="w-4 h-4 rounded-full border-2 border-slate-300 bg-white inline-block align-middle"></div> <span class="align-middle">实时生成 LaTeX 源码并下发编译</span>';
  
  agentTypedContent.value = '';
  agentPreviewClass.value = 'opacity-0 translate-y-20';
  agentCompileOpacity.value = 0;
  agentCharIndex = 0;

  agentTimeout1 = setTimeout(() => {
    agentStep1.value = '<i class="lucide-check-circle-2 w-4 h-4 inline-block text-emerald-500"></i> <span class="text-emerald-600 font-bold align-middle">RAG 知识库提取完毕</span>';
    agentStep.value = 2;
    agentStep2.value = '<i class="lucide-loader-2 w-4 h-4 animate-spin inline-block text-indigo-500"></i> <span class="text-indigo-600 align-middle">多智能体深度推理中...</span>';
    
    agentTimeout2 = setTimeout(() => {
      agentStep2.value = '<i class="lucide-check-circle-2 w-4 h-4 inline-block text-emerald-500"></i> <span class="text-emerald-600 font-bold align-middle">多重论证逻辑通过</span>';
      agentStep.value = 3;
      agentStep3.value = '<i class="lucide-loader-2 w-4 h-4 animate-spin inline-block text-indigo-500"></i> <span class="text-indigo-600 align-middle">源码重写中...</span>';
      
      startAgentTyping();
    }, 2000);
  }, 3000);
}

function startAgentTyping() {
  if (agentCharIndex < agentTextRaw.length) {
    const char = agentTextRaw.charAt(agentCharIndex);
    if (char === '\n') agentTypedContent.value += '<br>';
    else if (char === ' ') agentTypedContent.value += '&nbsp;';
    else agentTypedContent.value += char;
    agentCharIndex++;
    agentTypingTimeout = setTimeout(startAgentTyping, Math.random() * 15 + 5);
  } else {
    agentStep3.value = '<i class="lucide-check-circle-2 w-4 h-4 inline-block text-emerald-500"></i> <span class="text-emerald-600 font-bold align-middle">编译下发成功</span>';
    agentCompileOpacity.value = 1;
    agentPreviewClass.value = 'opacity-100 translate-y-0';
  }
}

// 监听 Tab 切换执行动画
watch(activeTab, (newTab) => {
  if (newTab === 'studio') {
    clearTimeout(studioTypingTimeout);
    studioCharIndex = 0;
    studioTypedContent.value = '';
    startStudioTyping();
  }
  if (newTab === 'agent') {
    runAgentSequence();
  }
})

// 监听滚动显示 Mockup
let observer = null;
onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        mockupVisible.value = true;
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  
  if(mockupSection.value) {
    observer.observe(mockupSection.value);
  }
})

onUnmounted(() => {
  if(observer && mockupSection.value) {
     observer.unobserve(mockupSection.value);
  }
})
</script>