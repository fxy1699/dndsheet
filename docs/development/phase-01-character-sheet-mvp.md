# `PHASE-01` 首版车卡

状态：已验收
版本：1.0
基线日期：2026-12-14
维护角色：阶段负责人
状态确认日期：2026-12-17
验收角色：项目维护角色

## 目标与范围

完成开团前角色卡创建流程的首版交付：填卡 → 核对 → 交付。首版只支持首轮验收样例对应的组合（2014 规则、1 级、人类、吟游诗人、贵族背景）。

- 关联需求：`REQ-001`、`REQ-002`、`REQ-003`、`REQ-004`、`REQ-005`、`REQ-006`、`REQ-007`
- 关联验收：`AC-009`、`AC-010`、`AC-011`、`AC-012`、`AC-013`
- 关联 ADR：[ADR-0001](../architecture/decisions/0001-dnd-rule-content-sourcing.md)（D&D 规则资料来源与授权）、[ADR-0002](../architecture/decisions/0002-frontend-tech-stack.md)（前端技术栈选型：Vite + React + TypeScript + pnpm + CSS Modules，纯前端无后端）
- PRD 基线：[`docs/PRD.md`](../PRD.md) 版本 1.0（2026-12-14 确认）

## 前置条件与阻塞项

- `PHASE-00` 已验收。
- PRD 评审已确认（见 `docs/PRD.md` 版本 1.0），不再阻塞实施。
- D&D 规则资料来源与授权已调研并决策，见 [ADR-0001](../architecture/decisions/0001-dnd-rule-content-sourcing.md)，不再阻塞任务拆解。
- 前端技术栈已确定，见 [ADR-0002](../architecture/decisions/0002-frontend-tech-stack.md)：Vite + React + TypeScript + pnpm + CSS Modules，纯前端无后端。

## 任务拆解

| 编号 | 任务 | 产出 | 验证方法 | 状态 |
| --- | --- | --- | --- | --- |
| `TASK-001` | 搭建项目骨架 | Vite + React + TypeScript 项目，pnpm 管理依赖，CSS Modules 可用，按 [ADR-0002](../architecture/decisions/0002-frontend-tech-stack.md) | 本地跑通 `pnpm dev`，空白页面可访问 | 已完成 |
| `TASK-002` | 设计规则数据结构 | 规则数据的 TypeScript 类型定义，按授权来源（SRD/CC BY 4.0 与 Fan Content Policy）分开存放，落实 [ADR-0001](../architecture/decisions/0001-dnd-rule-content-sourcing.md) | 人工评审类型定义和目录结构 | 已完成 |
| `TASK-003` | 整理首轮验收样例的规则数据 | 2014 规则下人类种族、吟游诗人 1 级职业数据、贵族背景数据（按来源标注） | 对照官方 SRD/PHB 内容人工核对字段 | 已完成 |
| `TASK-004` | 实现计算引擎 | 覆盖 1 级角色通用计算项（属性调整值、技能/工具熟练加值、生命值、护甲等级等）并记录每项计算依据，对应 `REQ-004` | 单元测试覆盖样例角色的计算结果和依据 | 已完成 |
| `TASK-005` | 实现填卡表单 | 规则版本选择、等级固定 1 级、种族/职业/背景限定为首版范围，对应 `REQ-001`、`REQ-002`、`REQ-003` | 人工测试：无法选择首版范围外的选项 | 已完成 |
| `TASK-006` | 实现本地自动保存与恢复 | 填卡过程自动写入浏览器本地存储，重新打开自动恢复，对应 `REQ-006` | 人工测试：中途关闭页面后重新打开验证 | 已完成 |
| `TASK-007` | 实现核对视图 | 展示关键数值和计算依据，对应 `REQ-004` | 人工测试：核对样例角色的展示内容 | 已完成 |
| `TASK-008` | 实现房规手动覆盖与标记 | 允许手动修改计算结果并标记为手动调整，对应 `REQ-007`（参考思路：不直接改 `CalculatedValue.total`，而是单独记一条"手动调整量"，展示时把系统计算结果和手动调整分开标注，类似 DaggerHeart-CharacterSheet 的 Manual Final Adjustment 模式，细节到本任务开始时再设计，不是现在的决策） | 人工测试：覆盖后检查标记是否清晰 | 已完成 |
| `TASK-009` | 实现打印交付样式 | `@media print` 打印样式，空字段处理，对应 `REQ-005` | 浏览器打印预览人工检查版式 | 已完成 |
| `TASK-010` | 添加 Fan Content Policy 法律声明 | 页面上展示"未经 Wizards of the Coast 认可或赞助"声明，落实 [ADR-0001](../architecture/decisions/0001-dnd-rule-content-sourcing.md) | 人工检查声明位置和文案 | 已完成 |
| `TASK-011` | 执行验收场景并记录证据 | `AC-009`~`AC-013` 的验收结果、证据和日期 | 按 [验收场景与证据](#验收场景与证据) 逐项执行 | 已完成 |

## 验收场景与证据

### `AC-009` 用首轮验收样例完成建卡

- 样例：2014 规则、1 级、人类、吟游诗人、贵族背景（见 [PRD 首轮验收样例](../PRD.md#首轮验收样例)）
- 步骤：从空白状态开始，按填卡流程创建该样例角色，核对规则版本、等级、种族/职业/背景在首版支持范围内
- 预期结果：能够完整创建该样例角色，且无法选择首版不支持的规则版本、等级或种族/职业/背景组合
- 实际结果：填卡表单默认就是该样例组合（2014/1 级/人类/吟游诗人/贵族），种族、职业、背景、等级为固定展示，不提供其他选项；规则版本下拉框里 2024 选项可见但被禁用（`disabled`），无法选中
- 验收日期：2026-12-17
- 验收角色：项目维护角色
- 证据：`CharacterCreationForm.test.tsx` 的 `fixes ancestry, class, background and level to the first acceptance sample`、`disables the 2024 rule version option (REQ-001/REQ-003)` 两个用例；人工在浏览器里按验收步骤实际核对通过
- 状态：已验收

### `AC-010` 核对环节展示计算依据

- 样例：同 `AC-009` 样例角色
- 步骤：核对关键数值（属性调整值、技能加值等），检查卡面是否展示计算来源
- 预期结果：计算结果覆盖 1 级角色通用计算项，且展示计算依据而不只是最终数值
- 实际结果：核对视图展示六项属性值、六项豁免、18 项技能检定、生命值、护甲等级、先攻、被动感知，每项数值旁边都带着计算依据（例如"15（基础值 +14，人类 种族加成 +1）"），不只是孤立数字；熟练的豁免/技能额外标注"（熟练）"
- 验收日期：2026-12-17
- 验收角色：项目维护角色
- 证据：`deriveCharacterSheet.test.ts`（对照首轮验收样例校验计算结果）、`CharacterReview.test.tsx` 的 `shows a calculated value together with its basis, not just the number`、`marks proficient skills and saving throws` 两个用例；人工在浏览器里按验收步骤实际核对通过
- 状态：已验收

### `AC-011` 通过浏览器打印完成交付

- 样例：同 `AC-009` 样例角色（人类/吟游诗人/贵族，核对页面展示的基础属性和技能选择用于验证打印机制，非最终锁定的样例数值）
- 步骤：完成核对后，点击"打印"按钮调用浏览器打印功能，检查打印预览和导出的 PDF
- 预期结果：打印版式可读，空字段处理符合预期，不依赖额外生成的 PDF 文件
- 实际结果：首次检查发现中文在打印预览和导出 PDF 中完全空白、排版错位，修复后（改用 Web 字体 Noto Sans SC 并等待字体加载完成再打印）重新检查，中文正常显示、计算依据和熟练标记正确、排版整齐，符合预期
- 验收日期：2026-12-16
- 验收角色：项目维护角色
- 证据：人工打印预览截图和导出的 PDF（`~/Downloads/面团车卡器.pdf`），对照 `src/calculator` 的计算结果逐项核对数值和依据文案
- 状态：已验收

### `AC-012` 中途关闭页面后自动恢复草稿

- 样例：同 `AC-009` 样例角色，填写到一半
- 步骤：填卡中途关闭页面，重新打开
- 预期结果：自动恢复关闭前的未完成内容，不需要手动操作
- 实际结果：表单任意字段变化都会自动写入 `localStorage`（固定 key，只保留一份进行中草稿），页面重新加载时自动从 `localStorage` 恢复，不需要手动操作；本地数据损坏或格式不对时会回退到默认草稿，不会导致页面崩溃
- 验收日期：2026-12-17
- 验收角色：项目维护角色
- 证据：`App.test.tsx` 的 `autosaves a form change to local storage (REQ-006)`、`restores the saved draft on the next mount instead of starting blank` 两个用例；`characterDraft.test.ts` 覆盖损坏数据和非法形状数据的兜底；人工在浏览器里按验收步骤实际核对通过
- 状态：已验收

### `AC-013` 手动覆盖计算数值后标记为手动调整

- 样例：同 `AC-009` 样例角色
- 步骤：对某个自动计算的数值手动覆盖
- 预期结果：卡面明确标记该数值为手动调整，区别于系统计算结果
- 实际结果：核对视图每个数值都能直接改写，改成和系统计算不同的数字后，旁边标出"（手动调整，系统计算为 X）"，系统原本算出来的值不会丢；改回和系统计算一致的数字，标记自动消失
- 验收日期：2026-12-17
- 验收角色：项目维护角色
- 证据：`CharacterReview.test.tsx` 的 `marks a manually overridden value and keeps the system result visible (REQ-007)`、`clears the override and its marker when set back to the calculated value` 两个用例；人工在浏览器里按验收步骤实际核对通过
- 状态：已验收

## 实际交付

- `TASK-001`：完成项目骨架搭建。`pnpm create vite` 生成 Vite + React + TypeScript 项目，依赖用 pnpm 管理，样式用 CSS Modules（`src/App.module.css`），清空默认模板的示例内容，替换为最小占位页面。新增测试框架 Vitest + React Testing Library（`src/test/setup.ts`、`src/App.test.tsx`），为后续任务（尤其 `TASK-004` 计算引擎）提供单元测试基础。验证：`pnpm build` 构建成功，`pnpm dev` 本地可访问且标题正确，`pnpm lint`（oxlint）无报错，`pnpm test`（Vitest）通过。CI 新增 `build` job 跑 `install`/`lint`/`test`/`build`。新增根目录 `README.md`，包含运行命令、法律声明入口和协作文档入口。
- `TASK-002`：完成规则数据结构设计（`src/rules/types.ts`）。定义 `RuleSource`（授权来源元信息）、`Ancestry`（种族）、`CharacterClass`（职业）、`Background`（背景）等类型；数据目录按内容类型组织（`src/rules/ancestries/`、`src/rules/classes/`、`src/rules/backgrounds/`），授权来源靠每条数据的 `RuleSource` 字段标注，不靠目录位置区分（参考 5etools 的 `source` 字段做法，见 [ADR-0001 Amendment](../architecture/decisions/0001-dnd-rule-content-sourcing.md#amendment)），具体数据留给 `TASK-003` 填充。验证：`pnpm build`（类型检查）和 `pnpm lint` 均通过，人工评审类型定义和目录约定。
- 代码风格和国际化基础设施（不单独对应某个 `TASK-NNN`，见下方"计划偏差"）：TypeScript 开启 `strict` 模式；新增 Prettier 和 `.editorconfig`；代码标识符和注释统一英文；引入 i18next + react-i18next，页面文案放进 `src/i18n/locales/zh-CN/`，首版只提供中文资源。详见 [ADR-0002 Amendment](../architecture/decisions/0002-frontend-tech-stack.md#amendment)。
- `TASK-003`：完成首轮验收样例的规则数据（人类种族 `src/rules/ancestries/human.ts`、吟游诗人 1 级职业数据 `src/rules/classes/bard.ts`、贵族背景 `src/rules/backgrounds/noble.ts`），字段对照 SRD 5.1 与 2014 版 PHB 人工核对；贵族背景的特性描述改写为自己的措辞，不照搬 PHB 原文（落实 ADR-0001）。新增测试（`src/rules/rules.test.ts`）：一是校验每条数据的 `license` 字段符合预期（人类/吟游诗人为 `CC-BY-4.0`，贵族为 `FAN-CONTENT-POLICY`），二是校验样例角色的关键字段（人类六项属性各 +1、吟游诗人 d8 生命骰、贵族技能熟练）。验证：`pnpm build`/`lint`/`test` 均通过。
- `TASK-004`：完成计算引擎（`src/calculator/`），纯函数、不依赖 React。覆盖属性值（基础值 + 种族加成）、属性调整值、熟练加值（1 级固定 +2）、豁免检定、技能检定、生命值（1 级取生命骰最大值 + CON 调整值）、护甲等级（无护甲 10 + DEX 调整值）、先攻、被动感知。每个计算结果都带 `steps`（计算依据的分项列表），不只给最终数字（落实 `REQ-004`）。新增 `src/rules/skills.ts`（18 项技能与对应属性的映射表，SRD 通用规则，不是某条具体内容）。新增测试（`src/calculator/calculator.test.ts`），用首轮验收样例角色（人类吟游诗人）验证属性调整值、豁免、技能、生命值、护甲、先攻、被动感知的计算结果和依据分项。验证：`pnpm build`/`lint`/`test` 均通过（15 个用例）。
- `TASK-005`：完成填卡表单（`src/features/character-creation/`）。规则版本选择：2014 可选，2024 显示但禁用并标注"待开放"（对应 `REQ-001`，解决 `REQ-001` 和 `REQ-003` 之间"首版只有一套数据"的矛盾，不是新的产品决策，只是实现方式）；等级、种族、职业、背景固定显示为首版样例（人类/吟游诗人/贵族/1 级），不提供其他选项（对应 `REQ-002`、`REQ-003`）；六项基础属性值用数字输入框，不预设生成方式（标准数组/点数购买等留待后续需求，当前只接受直接输入）；吟游诗人"任选 3 项技能"用复选框实现，达到上限后其余选项禁用，背景授予的技能（历史、游说）不可重复选择。页面文案（种族/职业/背景/技能名称）通过 i18next 翻译成中文，不直接显示规则数据里的英文名。替换了 `TASK-001` 占位页面（删除 `src/App.module.css`、`src/App.test.tsx`），`App.tsx` 改为渲染填卡表单并持有表单状态。新增测试（`CharacterCreationForm.test.tsx`），同时给 Vitest 测试环境补上 `afterEach(cleanup)`（之前没有，多个测试共用同一个 DOM 会导致断言找到重复元素）。验证：`pnpm build`/`lint`/`format:check`/`test` 均通过（18 个用例）。
- `TASK-006`：完成本地自动保存与恢复（`src/storage/characterDraft.ts`）。用固定 key 的 `localStorage` 存一份草稿（符合 `REQ-006`"只保留一份进行中草稿，不做多存档管理"），`App.tsx` 用 `useEffect` 在表单数据变化时自动写入，挂载时用 `loadDraft() ?? createDefaultDraft()` 恢复。读取时做了形状校验（`isCharacterDraft`），本地数据损坏、被手动改坏或是旧版本格式时返回 `null` 走默认值，不会让应用崩溃。新增测试：`characterDraft.test.ts` 覆盖存取、清除、损坏数据和非法形状数据；重新建的 `App.test.tsx` 模拟"改表单 → 卸载（相当于关闭页面）→ 重新挂载（相当于重新打开）"，验证恢复的是上次的输入而不是空白表单。验证：`pnpm build`/`lint`/`format:check`/`test` 均通过（25 个用例）。
- `TASK-007`：完成核对视图（`src/features/character-review/`）。`deriveCharacterSheet.ts` 把填卡数据和规则数据、计算引擎串起来，算出属性值、六项豁免、18 项技能（标出熟练）、生命值、护甲等级、先攻、被动感知。`CalculatedValueDisplay.tsx` 把每个 `CalculatedValue` 渲染成"总值 + 依据分项"，不只给数字（落实 `REQ-004`）。`App.tsx` 加了"去核对"/"返回填卡"的页面切换。实施前先重构了已合并的 `TASK-004` 计算引擎：`CalculationStep.source` 原来是拼好的英文字符串（如 `"Human ancestry"`），核对视图要中文展示依据却没法翻译，改成 `sourceKey` + `sourceParams`，由 UI 层通过 i18next 的 `calculationSource.*` 翻译；不改变 `TASK-004` 已记录的交付说明，只在这里补充这次重构的原因。新增测试：`deriveCharacterSheet.test.ts`（对照首轮验收样例校验整张核对结果）、`CharacterReview.test.tsx`（校验某项数值连同依据一起展示、熟练项有标记）；`App.test.tsx` 补充"填卡/核对"页面切换的用例。验证：`pnpm build`/`lint`/`format:check`/`test` 均通过（29 个用例）。
- `TASK-008`：完成房规手动覆盖与标记。`CharacterDraft` 新增 `overrides: Record<string, number>` 字段（按字段 id 存手动调整值，比如 `ability.STR`、`skill.History`、`hitPoints`），随自动保存一起持久化；`isCharacterDraft` 校验不强制要求这个字段，旧存档缺这个字段时按空对象处理，不会被判定为非法数据。核对视图里每个数值旁边加了一个可编辑输入框：没有覆盖时显示系统计算值；一旦改成和系统计算不同的数字，就记为"手动调整"，旁边用醒目样式标出"（手动调整，系统计算为 X）"，不会把系统计算结果直接覆盖掉、也不会混着看不出来；改回和系统计算一致的数字，标记自动消失，不残留"假的手动调整"。新增测试覆盖"标记手动调整"和"改回原值清除标记"两种情况。验证：`pnpm build`/`lint`/`format:check`/`test` 均通过（31 个用例）。
- `TASK-009`：完成打印交付样式的代码部分。全局样式（`src/index.css`）加了 `@media print` 规则：隐藏所有按钮（填卡/核对切换按钮不属于交付内容），设置 `@page` 页边距。核对视图（`CharacterReview.module.css`）打印时去掉最大宽度限制、给表格和表格行加 `break-inside: avoid`，减少打印分页把同一行切断的情况。每个数值的可编辑输入框（`CalculatedValueDisplay.tsx`）打印时隐藏，换成一个纯文本的只读复制（`printOnlyValue`）——这是因为依赖浏览器把 `<input>` 的实时值渲染进打印输出在不同浏览器上不可靠，纯文本节点没有这个风险。状态标记为"待验收"而不是"已完成"：自动化测试只能验证"打印专用文字节点存在且内容正确"这类结构性内容，没法验证真实打印预览的版式效果，`AC-011` 的验收还需要人工在浏览器里实际打印预览检查。核对视图补充了一个"打印"按钮（调用 `window.print()`），原计划只靠用户自己触发浏览器打印功能（`Ctrl/Cmd+P`），实测发现这样找不到入口，不够好用，所以加了显式按钮；按钮本身在打印时也会被全局的"隐藏按钮"规则隐藏，不会出现在打印结果里。

**打印预览人工检查发现真实缺陷并已修复**：第一次人工检查发现中文在打印预览和导出的 PDF 里完全空白（英文、数字正常），且排版错位；网页本身（不打印）中文显示正常，说明问题只出在打印这条渲染路径上。最初判断是字体栈缺中文字体，加了系统中文字体名（`PingFang SC`、`Microsoft YaHei` 等）没有解决问题。进一步确认是 Chrome/WebKit 把系统字体打印成 PDF 时的已知缺陷——系统字体在打印/PDF 导出时经常无法正确内嵌/子集化，中文字形会直接丢失，网页屏幕渲染不走这条路径所以没事。修复方式是改用 Web 字体（`index.html` 引入 Google Fonts 的 Noto Sans SC），不依赖操作系统字体解析，字体会被正常内嵌进打印输出；并且在"打印"按钮里加了 `await document.fonts.ready` 再调用 `window.print()`，避免字体还没加载完就触发打印快照。这次教训记入下方"计划偏差"。

- `TASK-010`：完成 Fan Content Policy 法律声明。新增 `src/LegalNotice.tsx`，文案"本产品为非官方内容，依据 Wizards of the Coast 的 Fan Content Policy 制作，未经 Wizards of the Coast 认可或赞助。"，在填卡和核对两个页面都常驻展示（`App.tsx` 两个分支各渲染一次）。没有做成按钮或可关闭的提示条，因为法律声明不应该能被用户关掉；也没有排除在打印之外（不像导航按钮那样在 `@media print` 里隐藏），因为打印出来的角色卡本身带着"贵族"背景这条 Fan Content Policy 内容，交付给 DM 的纸面上也需要带着这条声明，不只是网页上有。新增测试验证声明在两个页面都显示。验证：`pnpm build`/`lint`/`format:check`/`test` 均通过（34 个用例）。
- `TASK-011`：完成验收场景执行和证据记录。`AC-009`~`AC-013` 全部"已验收"，详见上方"验收场景与证据"；本任务不新增代码，只整理验收记录。
- 必填项校验（不对应某个 `TASK-NNN`，见下方"已知缺陷与后续工作"）：新增 `src/features/character-creation/validation.ts`，校验六项基础属性值不能为空、吟游诗人必须选满 3 项技能；校验不通过时字段旁展示提示文案，"去核对"按钮禁用。顺带修了一个潜在 bug：清空属性值输入框原本会被 `Number('')` 静默转成 0，现在会被判定为"缺失"。新增测试覆盖"按钮默认禁用并显示提示""选满技能后启用""清空属性值后重新禁用"。验证：`pnpm build`/`lint`/`format:check`/`test` 均通过（36 个用例）。

## 计划偏差与延期事项

- 代码风格约束（TypeScript `strict`、Prettier、`.editorconfig`）和国际化基础设施（i18next）不在原始任务拆解（`TASK-001`~`TASK-011`）之内，是执行 `TASK-001`/`TASK-002` 过程中发现的缺口，临时补充并记入 [ADR-0002](../architecture/decisions/0002-frontend-tech-stack.md#amendment)，不新增 `TASK-NNN` 编号。后续任务如果再出现类似的跨任务基础设施缺口，优先在本节记录，而不是只写进 ADR/changelog。
- `TASK-002` 的规则数据目录组织方式在 `TASK-003` 实施前调整：原计划按授权来源分目录（`srd/`/`fan-content/`），参考同类开源项目实际做法（Foundry VTT 官方系统只收 SRD 内容、5etools 用字段标注来源）后改为按内容类型分目录、靠 `RuleSource` 字段标注授权，记入 [ADR-0001 Amendment](../architecture/decisions/0001-dnd-rule-content-sourcing.md#amendment)。改动发生在初次提交之前，`TASK-002`/`TASK-003` 的实际交付记录已经直接按最终结构描述，不保留中间版本。
- `TASK-005` 实施前发现 `REQ-001`（首版支持 2014/2024 两种规则版本可选）和 `REQ-003`（角色数据范围仅限首轮验收样例，目前只有 2014 数据）之间存在"选了 2024 却没有数据可用"的矛盾。处理方式：不回 PRD 重新评审，因为两条需求本身没有冲突（`REQ-001` 讲的是产品方向，`REQ-003` 讲的是首版范围），矛盾只出现在"怎么实现 UI"这个层面；解决方案是 2024 选项在表单里可见但禁用并标注"待开放"，等以后有 2024 数据再开放，不算需求变化。
- `TASK-009` 原计划只依赖浏览器自带的打印入口（`Ctrl/Cmd+P`），不另外加按钮；实测发现用户找不到打印入口，体验不够好，补充了一个"打印"按钮调用 `window.print()`。这不改变 `REQ-005`"通用打印格式、不生成固定 PDF"的结论，只是补了一个触发入口。
- `TASK-009` 人工打印预览检查发现真实缺陷：中文在打印预览和导出的 PDF 里完全空白、排版错位，网页本身显示正常。第一次诊断（字体栈缺中文字体名）凭经验判断、没有实际验证就改了代码，结果没解决问题——这是一次教训：对于渲染类问题，没有人工验证就不能认为"修好了"。实际原因是 Chrome/WebKit 把系统字体打印成 PDF 时经常丢失中文字形，和字体名单无关。改用 Web 字体（Noto Sans SC）并在打印前等待 `document.fonts.ready` 后解决，人工重新打印预览和导出 PDF 确认中文正常显示、排版整齐，`TASK-009` 状态改为"已完成"。

## 已知缺陷与后续工作

- D&D 规则资料来源、版本和授权调研已完成，见 [ADR-0001](../architecture/decisions/0001-dnd-rule-content-sourcing.md)，不再是未决事项。
- `docs/documentation-guide.md` 的验收检查清单里"检查必填项缺失提示"这一条，补上了：新增 `src/features/character-creation/validation.ts`（`validateDraft`），校验两类必填项——六项基础属性值（清空输入框会被当成"缺失"而不是静默变成 0，之前的实现里清空数字输入框会被 `Number('')` 转成 0，是个潜在 bug）、吟游诗人必须选满 3 项技能（原来只限制"最多选 3 项"，没要求"至少选 3 项"）。缺失时在对应字段旁边展示提示文案，并且"去核对"按钮在校验不通过时禁用、下面展示"请先完成必填项再进入核对"。这个修复不对应原始任务拆解里的某个 `TASK-NNN`，是 `PHASE-01` 全部任务完成、按文档规范验收清单自查时发现的缺口，修完后才进入正式的 Phase 验收确认。
