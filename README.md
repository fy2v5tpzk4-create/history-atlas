# History Atlas · 0.9.0-rc.1

[English](README.en.md) · [发布清单](RELEASE_MANIFEST.md) · [原创代码 MIT](LICENSE) · [第三方声明](THIRD_PARTY)

这是可独立构建的公开源码快照。候选版本号保持不变。地图采用 Natural Earth 现代陆地与地形，时间轴用于按年标注。所有历史疆域与馆藏内容均已移出。

## 构建与启动

```sh
git clone https://github.com/fy2v5tpzk4-create/history-atlas.git
cd history-atlas
```

1. 获取仓库源码（可使用下方命令或下载源码后完整解压），进入含本文件和 `build.py` 的目录。保留隐藏的 `.github` 文件夹。
2. 安装 Python 3.10 或更新版本。无需安装 Python 软件包。macOS 和 Linux 运行 `python3 build.py`，Windows 运行 `py -3 build.py`。
3. 用支持 JavaScript 的现代浏览器打开 `dist/History-Atlas.html`。构建和启动无需联网、服务器、账户或 API 密钥。选择右上角 **EN** 切换语言。

在地图页切换年份，用标注按钮添加本机笔记。双屏显示同一现代地形，只有个人标注随日期变化。切到决策挑战，调整政策后点“单步”观察指数。自建课程从“创建课程”开始，空白试卷与作答可以分别导出。

## 包含范围与已知限制

| 范围 | 公开版行为 |
| --- | --- |
| 地图 | 现代自然地理、时期导航、缩放、标注、测距和面积估算。无历史政区、争议线、事件目录或逐年疆域变化。 |
| 模拟与决策 | 保留模拟引擎、30 组算法参数、80 组策略配置和沙盒。数值为虚构教学指数，不能用于证明史实或预测现实。未附原课程的历史背景与结论。 |
| 三维场景 | 20 个程序化几何示意。站点书目仅供定位，形态、比例、布局和颜色包含推测。无档案照片或考古精度保证。 |
| 课程和资料 | 可在本机自建题目和练习。无内置题库、教师讲评、答案、三堂预制探究课或可检索馆藏。史料研究与图志库仅保留通用渲染源码，未接入运行版。 |
| 适用范围 | 不提供 Cambridge 0470 或 9489 的完整教学覆盖，未获考试局认证。实体 iPad Safari、Windows、macOS 和独立教师复核仍未验收。 |

公开版使用独立的本机存档键，仅支持本版导出的可信 JSON。请勿导入内部版、旧版或他人存档。浏览器可能限制本地文件存储与下载。移动文件前请先备份。课程、作答和导出均为明文，同一浏览器没有师生权限隔离。不要提交实际课堂资料。

## 测试

构建只需 Python。下面的开发检查另需 Node.js 20+，在项目根目录执行。

```sh
python3 tests/public.py
node tests/sim.cjs
node tests/dynamics.cjs
```

可选浏览器检查需要联网安装测试依赖。运行检查时不从网络加载教学内容。

```sh
npm install --no-save --no-package-lock --ignore-scripts playwright@1.62.1
npx --no-install playwright install webkit chromium
node tests/start.cjs webkit
node tests/export.cjs
```

Windows 可将 `python3` 换为 `py -3`。Linux 如缺少浏览器依赖，可按 CI 配置安装。Git 检出中可运行 `python3 tools/scan.py --history dist/History-Atlas.html`。详见 [SECURITY.md](SECURITY.md)。

[GitHub Actions](https://github.com/fy2v5tpzk4-create/history-atlas/actions/workflows/check.yml) 在推送和拉取请求时执行。CI 核对文件清单、两次构建结果与预期指纹，检查 Git 历史、模拟计算、浏览器离线操作、依赖漏洞和许可。审计临时安装与运行版相同版本的 Three.js，仅用于核对。CI 不向仓库上传测试产物。

## 授权与维护

原创程序代码采用标准 MIT 许可。Three.js 按其自有 MIT 许可提供，Natural Earth 资料为公有领域。第三方许可、署名和版权声明独立保留。主体许可不授予对排除素材、第三方商标或引文原作的权利。详见 [THIRD_PARTY](THIRD_PARTY)。

仅使用本快照作为新仓库起点，不合并原仓库历史或内部附件。校验文件列出审核范围。CI 没有部署或发布任务。项目处于维护阶段，参见 [贡献说明](CONTRIBUTING.md) 和 [行为准则](CODE_OF_CONDUCT.md)。
