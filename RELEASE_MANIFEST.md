# 发布清单 / Release manifest

**History Atlas 0.9.0-rc.1 · GitHub source**
单独的公开源码快照，沿用 RC 版本号。未包含旧 Git 对象、打包脚本输入、内部成品或课堂存档。没有部署或发布步骤。

## 文件范围 / Included paths

基线为已审查的 Public-Source.zip，SHA-256 为 `4ea74667941986a5c381bbc079f13f5944dc82deac17973cb2e034c8877b761d`。首次入库只调整双语 README、CI、发布清单与校验值。应用源码、数据、测试、许可文件及构建结果保持一致。
The archive hash identifies the reviewed input only. GitHub generates its own source archives. Check extracted files against SHA256SUMS.

[SHA256SUMS](SHA256SUMS) 按相对路径列出除自身外全部 43 个文件的 SHA-256。仓库共跟踪 44 个文件。在仓库根目录运行 `python3 tests/public.py` 复核，或在提供 GNU Coreutils 的系统运行 `sha256sum -c SHA256SUMS`。

| 路径 | 用途与权利 / Scope and rights |
| --- | --- |
| LICENSE、VERSION、README*.md、CHANGELOG.md、维护文档和 .github/ | 标准 MIT 许可、版本、项目编写的安装与维护说明、模板及只读权限测试 CI。无部署凭据。 |
| build.py、src/、tests/、tools/scan.py | 原创程序、样式、测试和本机模式扫描工具。MIT。保留算法所需参数、界面标签和示意几何代码。 |
| src/lab.js、src/lab.css、src/library.js | 研究室及图志库通用渲染源码。无原始数据或硬编码观点。依赖记录索引及引用接口，未打入运行页。 |
| data/land.geojson、data/relief.js | Natural Earth 公有领域现代陆地、晕渲地形。无政区。原始输入与授权地址见 THIRD_PARTY。 |
| vendor/three.min.js、vendor/three.LICENSE | Three.js r149，保留原版文件头和上游 MIT 全文。 |
| THIRD_PARTY、licenses/basemaps-GPL3.txt | 第三方声明与许可原文。保留部分未随包分发项目的既有许可记录，不对第三方重新授权。 |

## 排除依据 / Exclusions

- 审核时原仓库 6 个可达提交中有 5 个包含受限历史地图或史料。原提交链、标签对象、Git 配置、旧 ZIP、编译 HTML、嵌入学生页、截图、讲义和缓存一律不进入新快照。
- 204 项权利记录中，156 项明确暂停外发，涉及 96 份原文、4 件馆藏图像、6 个课堂节选和 50 份历史区域文件。连同派生的疆域图与几何、课堂对照图、位置索引、地图处理脚本全部排除。独立读取并核对公有领域陆地文件，未从历史疆域图倒推海岸。
- 对其余项目也未作整体放行。另行排除 39 份摘要、事件与人物政权语料、历史说明、练习题库、答案生成规则、教师讲评和所有课堂内容包。课程编辑器保留处理使用者自编题目与作答的程序，无预置答案。
- 不含教科书、试卷、教材版面、档案站点原件、私人保存记录、远程仓库设置或浏览器配置。模拟结果为模型输出，场景均为非等比例示意。独立的许可说明以 [THIRD_PARTY](THIRD_PARTY) 为准。

## 检查与边界 / Verification

- 本地 Linux、Python 3.12、Node 24。两次构建相同。默认产物为 `dist/History-Atlas.html`，SHA-256 为 `f9878a46ad3c3e85e520767f81ff7bb533f3c96da9758a7fd6ac2cba3ddbabc1`。成品按需构建，不随源码 ZIP 分发。
- WebKit 26.5 实际打开本地文件。全程拦截 HTTP(S)，加载后启用离线模拟。检查地形图、日期与对照、切换英文、三类模拟单步、3D、自建课程和空白试卷导出。Chromium 离线内存环境另测 DOCX、CSV、JSON、HTML 与打印视图转 PDF。未验收操作系统打印对话框或 Word 客户端。
- 保留 30 模型动态检查、80 个任务每项 18 组策略和 4,800 步对照试验。测试检查算法运行，不说明模型已获历史校准。
- 本机核对源码、解码的 Git 对象、归档和构建页。按指纹、原文片段、图像字节、编码轮廓与教师材料检查排除范围。原始资料和逐条比对脚本留在隔离环境。公开测试复核文件清单、允许的资产和构建结果。
- 常见密钥、邮箱、本机路径模式扫描不能保证不存在任何敏感信息。远程 CI 结果以对应提交的 Actions 记录为准。实体 iPad Safari、Windows、macOS 和独立教师审核尚未验收。内部版验收结果不转用于本版。

## English summary

This source-only export contains 44 files including the checksum list. Use a new repository with no inherited Git objects. Five of the six private revisions contained held inputs. All 156 explicitly held items, their map and classroom derivatives, additional prose collections, prompts, teacher solutions, old builds and user data are excluded. No deployment or GitHub publication is performed.

The only supplied third-party runtime inputs are Three.js r149 and two public-domain Natural Earth layers. Retain their notices. The GPL text is preserved for reference to excluded material. Source-only lab and library renderers have no active data provider. The local course editor starts empty. The export is limited to original code under MIT and the separately identified inputs. Site labels do not establish reconstruction accuracy.

Local checks covered repeatable build output, source inventory, simulation dynamics, WebKit local startup and Chromium in-memory export. Pattern checks cannot certify an absence of secrets. See the Actions run for the exact revision. Physical devices and independent academic review remain unverified. The private release's acceptance counts do not apply.
