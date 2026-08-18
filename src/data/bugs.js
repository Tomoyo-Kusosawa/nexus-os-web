// src/data/bugs.js
export const bugStatusConfig = {
  investigating: {
    color: 'bg-amber-50 text-amber-600 border-amber-200',
    i18n: { 'zh-CN': '调查中', 'zh-TW': '調查中', 'en-US': 'Investigating' }
  },
  fixing: {
    color: 'bg-indigo-50 text-indigo-600 border-indigo-200',
    i18n: { 'zh-CN': '修复中', 'zh-TW': '修復中', 'en-US': 'Fixing' }
  },
  planned: {
    color: 'bg-blue-50 text-blue-600 border-blue-200',
    i18n: { 'zh-CN': '预计下版本修复', 'zh-TW': '預計下版本修復', 'en-US': 'Planned for next release' }
  }
}

export const knownBugsData = [
//   {
//     id: 'BUG-108',
//     version: 'v1.0.2',
//     platforms: ['linux'],
//     status: 'investigating',
//     i18n: {
//       'zh-CN': {
//         title: 'Wayland 桌面环境下窗口毛玻璃特效偶尔失效',
//         workaround: '可在启动命令后添加 `--enable-features=UseOzonePlatform --ozone-platform=wayland` 启用原生后端。'
//       },
//       'zh-TW': {
//         title: 'Wayland 桌面環境下視窗毛玻璃特效偶爾失效',
//         workaround: '可在啟動命令後添加 `--enable-features=UseOzonePlatform --ozone-platform=wayland` 啟用原生後端。'
//       },
//       'en-US': {
//         title: 'Occasional blur rendering glitch under Wayland desktop sessions',
//         workaround: 'Append `--enable-features=UseOzonePlatform --ozone-platform=wayland` to your startup flags.'
//       }
//     }
//   },
//   {
//     id: 'BUG-105',
//     version: 'v1.0.1',
//     platforms: ['windows', 'macos'],
//     status: 'fixing',
//     i18n: {
//       'zh-CN': {
//         title: '超大公式（超过 300 字符）在实时预览区可能溢出边界',
//         workaround: '建议在 LaTeX 代码中将公式用 multline 或 split 环境包裹以自动分行。'
//       },
//       'zh-TW': {
//         title: '超大公式（超過 300 字元）在實時預覽區可能溢出邊界',
//         workaround: '建議在 LaTeX 代碼中將公式用 multline 或 split 環境包裹以自動分行。'
//       },
//       'en-US': {
//         title: 'Extremely long formulas (>300 chars) might overflow preview boundaries',
//         workaround: 'Wrap multi-line formulas with `multline` or `split` environments.'
//       }
//     }
//   }
]