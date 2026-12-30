# 文档与项目变更记录

状态：维护中
版本：5.3
基线日期：2026-12-30
维护角色：变更记录维护人
状态确认日期：待定

这里记录影响产品范围、开发阶段、架构决策、缺陷状态或使用方式的重要变化。当前有效内容以对应的 PRD、阶段文档、ADR、缺陷记录、路线图和进度总览为准，本文件提供时间线和入口。

## 记录规则

- 使用 `YYYY-MM-DD` 记录日期，按时间倒序排列。
- 记录会改变用户行为、验收口径、技术边界、阶段状态或交付方式的变化。
- 错别字、链接修正和不改变含义的排版调整不单独记录。
- 每条记录写清变化、原因、影响和详细文档入口。
- Changelog 只做摘要。需求细节写在 PRD，实施过程写在 Phase，技术决策写在 ADR，缺陷处理写在 `buglist.md`。
- 同一变化只在本文件写一次。关联文档通过链接引用这条变化，避免维护两份相同历史。

## 变更记录

### 2026-12-30（续 14）

- **开发** 完成 `TASK-077`（属性值方框改用真实盾形图形）：用绝对定位的 `aria-hidden` SVG 在方框背后画盾形轮廓，文字内容放进新增的 `.abilityBoxContent` 层正常排布在上层，不裁剪、不影响可访问性和可编辑性。实现过程中发现并修复一个视觉缺陷——初版盾形收窄区域从 60% 高度就开始收到底部尖点，导致较长的计算依据文字（如半精灵种族加成说明）视觉溢出盾形轮廓；改成只在最后 ~8% 高度做浅收窄且收到扁平边而不是尖点，确保收窄区域落在内容下方预留的空白内边距里。用半精灵角色在编辑/预览/打印三种场景下核对换行文字均完整落在轮廓内。全量测试（274 个，无断言变化）通过。`PHASE-13` 下一步是 `TASK-078`（配色与字体贴近官方印刷版）。详见 [Phase 13 实际交付](development/phase-13-visual-fidelity-deepening.md#task-077-属性值方框改用真实盾形图形)。

### 2026-12-30（续 13）

- **开发** 完成 `TASK-076`（修复打印模式属性方框拉伸缺陷）：根因是 `.abilityBoxGrid` 原本的单列堆叠依赖屏幕端 4 栏网格的窄栏宽度才显得紧凑，打印时 `.sheet`/`.column` 退化成 `display: block` 导致这个约束消失，方框被拉伸成整行宽。修复为打印场景下给 `.abilityBoxGrid` 新增 3 列网格布局，仅限 `@media print` 生效，不影响屏幕显示。用 Playwright 生成真实 A4 PDF 核对 6 个方框排成紧凑的 3×2 网格，并用半精灵角色核对较长计算依据文字在窄列下正常换行不溢出。全量测试（274 个，纯 CSS 改动）通过。`PHASE-13` 下一步是 `TASK-077`（属性方框改用真实盾形图形）。详见 [Phase 13 实际交付](development/phase-13-visual-fidelity-deepening.md#task-076-修复打印模式属性方框拉伸缺陷)。

### 2026-12-30（续 12）

- **产品** 评审确认 `PHASE-13`（官方角色卡视觉质感深化）：确认 `REQ-034`——修复打印模式下属性方框拉伸变形的已知缺陷、属性方框改用真实盾形图形、配色/字体进一步贴近官方 2014 PHB 印刷版、补充边框/装饰纹样，均只涉及核对/交付页面的视觉表现层，不改变计算逻辑或填卡交互。授权风险沿用 `ADR-0001` 已确认的视觉复刻风险范围，不新增 ADR。`docs/PRD.md` 推进到版本 12.0，`AC-040` 登记到 `docs/traceability.md`，`docs/development/phase-13-visual-fidelity-deepening.md` 建立（状态：待做，任务拆解 `TASK-076`~`TASK-080`），`docs/development/roadmap.md`、`docs/development/timeline.md` 同步新增 `PHASE-13` 行。详见 [Phase 13](development/phase-13-visual-fidelity-deepening.md)。

### 2026-12-30（续 11）

- **产品** `PHASE-12`（响应式布局与移动端适配）正式验收通过：用户复核 `TASK-075` 的回归验证结果（样例 FA/FB 的 Playwright 自测证据：三档断点下完整建卡操作无横向溢出、360px 最小宽度下无 `NaN` 泄漏且打印按钮可用）后确认，`AC-039` 状态改为"已验收"，`PHASE-12` 文档状态改为"已验收"，`docs/traceability.md`、`docs/development/roadmap.md`、`docs/development/timeline.md` 同步更新。`PHASE-00`~`PHASE-12` 全部验收完成。下一步计划讨论"视觉精细度深化"方向。详见 [Phase 12](development/phase-12-responsive-layout.md)、[Roadmap](development/roadmap.md) 和 [开发进度](development/timeline.md)。

### 2026-12-30（续 10）

- **开发** 完成 `TASK-075`（确定并执行代表性验收样例），`PHASE-12` 全部任务完成：用 2 个代表性样例（样例 FA：桌面/平板/手机三档宽度下分别走完整建卡操作，职业切换/属性值编辑/技能勾选/护甲选择/法术选择/预览模式切换；样例 FB：360px 最小宽度下完整走一遍建卡操作）通过 Playwright 自动化执行，确认三档断点下交互均可完成、无横向溢出、无 `NaN` 泄漏、控制台无报错，预览截图人工核对视觉效果正确。`AC-039` 已记录 Agent 自测结果，状态为"待验收"，`PHASE-12` 文档状态改为"待验收"，`docs/traceability.md`、`docs/development/roadmap.md`、`docs/development/timeline.md` 同步更新，等待用户复核后正式确认验收。详见 [Phase 12 实际交付](development/phase-12-responsive-layout.md#task-075-确定并执行代表性验收样例)。

### 2026-12-30（续 9）

- **开发** 完成 `TASK-074`（打印版式固定桌面宽度渲染），验证性任务，无代码改动：`TASK-072`/`TASK-073` 新增的断点媒体查询都显式限定 `screen` 类型，打印时完全不匹配，现有 `@media print` 规则始终强制单栏流式排版。用 Playwright 在四档视口宽度下核对打印样式的计算属性完全一致，并用 `page.pdf()` 从桌面（1400px）和手机（360px）视口分别生成真实 A4 PDF，人工核对两份 PDF 第一页逐像素一致，确认现有架构已满足打印版式不随屏幕宽度变化的要求。`PHASE-12` 下一步是 `TASK-075`（确定并执行代表性验收样例）。详见 [Phase 12 实际交付](development/phase-12-responsive-layout.md#task-074-打印版式固定桌面宽度渲染)。

### 2026-12-30（续 8）

- **开发** 完成 `TASK-073`（手机断点布局重排与最小宽度适配）：`CharacterSheet.sheet.module.css` 的手机断点（<600px）补上头部字段单栏和容器内边距收紧两条规则。用 Playwright 自动化检测 390px/360px 下的横向溢出，在 360px 发现当前/临时生命值空白输入框溢出容器 3px——根因是 `<input>` 无显式宽度时使用浏览器默认固有宽度撑破了窄表格单元格，不是网格断点本身的问题；修复为给 `.headerBlankInput` 补上 `width: 100%`。复验两个宽度下均无溢出。全量测试（274 个）通过。`PHASE-12` 下一步是 `TASK-074`（打印版式固定桌面宽度渲染）。详见 [Phase 12 实际交付](development/phase-12-responsive-layout.md#task-073-手机断点布局重排与最小宽度适配)。

### 2026-12-30（续 7）

- **开发** 完成 `TASK-072`（平板断点布局重排）：`CharacterSheet.sheet.module.css` 新增平板断点（600px~1023px）媒体查询，主体网格改为 2×2 两栏布局（依赖网格默认自动换行，不重排 DOM 顺序），头部字段改为固定两栏；原有的单一 800px 断点下调为 599px，构成三档断点的手机档，首尾相接无空档无重叠。全量测试（274 个，纯 CSS 改动不影响测试）通过；用 Playwright 截图核对 600px/820px/1023px/599px/1024px 五个边界宽度，确认平板范围内统一命中 2×2 布局，之前 820px 下的挤压变形问题已消失。`PHASE-12` 下一步是 `TASK-073`（手机断点布局与最小宽度适配）。详见 [Phase 12 实际交付](development/phase-12-responsive-layout.md#task-072-平板断点布局重排)。

### 2026-12-30（续 6）

- **开发** 完成 `TASK-071`（设计三档断点的布局规范）：确认桌面（≥1024px）/平板（600~1023px）/手机（<600px，下限 360px）三档断点；主体 4 栏网格在平板下改为 2×2 两栏两行（不打乱 DOM 顺序），手机下单栏堆叠（断点阈值从现有的 800px 调整到 600px）；头部字段网格在平板/手机下分别改成固定两栏/单栏；手机下容器内边距收紧；新增的媒体查询显式写成 `@media screen and (...)`，保证打印样式不受影响。规范里指出了平板宽度排版混乱的根因：现有唯一断点阈值（800px）低于平板实测宽度（820px），导致平板仍命中桌面网格被挤压。`PHASE-12` 下一步是 `TASK-072`（平板断点布局实现）。详见 [Phase 12 实际交付](development/phase-12-responsive-layout.md#task-071-设计三档断点的布局规范)。

### 2026-12-30（续 5）

- **产品** 评审确认 `PHASE-12`（响应式布局与移动端适配）：针对当前页面在平板/手机宽度下排版挤压变形的问题，确认 `REQ-033`——桌面/平板/手机三档断点分别设计布局，最小支持宽度 360px，预览/交付模式下的打印版式固定按桌面宽度渲染，不改变现有信息架构和计算逻辑。`docs/PRD.md` 推进到版本 11.0，`AC-039` 登记到 `docs/traceability.md`，`docs/development/phase-12-responsive-layout.md` 建立（状态：待做），`docs/development/roadmap.md`、`docs/development/timeline.md` 同步新增 `PHASE-12` 行。评审讨论中确认后续还有一个"视觉精细度深化"方向（更贴近官方卡真实图形/质感），放在 `PHASE-12` 验收后再单独评审立项。详见 [Phase 12](development/phase-12-responsive-layout.md)。

### 2026-12-30（续 4）

- **产品** `PHASE-11`（法术数据组织方式重构）正式验收通过：用户复核 `TASK-070` 的回归验证结果（全量测试通过、Playwright 人工核对法师/吟游诗人/牧师三个代表性职业的法术选择弹窗）后确认，`BUG-002` 状态为 `Resolved`，`PHASE-11` 文档状态改为"已验收"，`docs/development/roadmap.md`、`docs/development/timeline.md` 同步更新。`PHASE-00`~`PHASE-11` 全部验收完成。下一步是规划后续 Phase 方向。详见 [Phase 11](development/phase-11-spell-data-reorg.md)、[Roadmap](development/roadmap.md) 和 [开发进度](development/timeline.md)。

### 2026-12-30（续 3）

- **开发** 完成 `TASK-070`（回归验证，关闭 `BUG-002`），`PHASE-11` 全部任务完成：全量测试（274 个，数量不变）全部通过；用 Playwright 人工核对法师（法术书型）/吟游诗人（已知型）/牧师（全清单型）三个代表性职业的法术选择弹窗，候选条目数量和按学派分类均和重构前一致，无异常显示。`docs/development/buglist.md` 的 `BUG-002` 状态改为 `Resolved`，补充处理与验证记录。`PHASE-11` 文档状态改为"待验收"，`docs/development/roadmap.md`、`docs/development/timeline.md` 同步更新，等待用户复核后正式确认验收。详见 [Phase 11 实际交付](development/phase-11-spell-data-reorg.md#task-070-回归验证关闭-bug-002)。

### 2026-12-30（续 2）

- **开发** 完成 `TASK-069`（新增筛选 helper，8 个职业文件的法术池改成筛选表达式）：`src/rules/spells/index.ts` 新增 `cantripIdsForClass`/`spellIdsForClass` 两个按职业筛选 `classes` 字段的 helper；8 个施法职业文件（吟游诗人/牧师/德鲁伊/圣骑士/游侠/术士/邪术师/法师）的 `spellSelection.cantrips.pool`/`spells.pool` 硬编码 id 数组全部替换成筛选表达式。`pnpm build`/`lint`/`format:check`/`test`（274 个测试，数量不变）全部通过，确认筛选结果和改动前的硬编码数组行为完全一致。`PHASE-11` 下一步是 `TASK-070`（回归验证并关闭 `BUG-002`）。详见 [Phase 11 实际交付](development/phase-11-spell-data-reorg.md#task-069-新增筛选-helper8-个职业文件的法术池改成筛选表达式)。

### 2026-12-30（续）

- **开发** 完成 `TASK-065`~`TASK-068`（`Spell` 类型新增 `classes` 字段，全部 169 条法术数据标注）：`types.ts` 新增必填字段 `classes: string[]`，`cantrips.ts`/`level1.ts`/`level2.ts`/`level3.ts` 全部标注完成，标注依据是对现有 8 个职业文件硬编码 `pool` 数组的反向查表，保证和重构前行为完全一致。批量脚本处理时因为两条法术名称（`Hunter's Mark`/`Arcanist's Magic Aura`）用双引号包裹漏判，靠数量核对发现并人工补齐。单元测试新增校验每条法术 `classes` 非空且职业 id 合法，测试数 272→274。`PHASE-11` 下一步是 `TASK-069`（新增筛选 helper，改造 8 个职业文件）。详见 [Phase 11 实际交付](development/phase-11-spell-data-reorg.md#实际交付)。

### 2026-12-30

- **开发** 建立 `PHASE-11`（法术数据组织方式重构）并完成任务拆解：修复 `BUG-002`，法术数据改成自带候选职业标注（`classes: string[]`），职业法术池通过筛选法术数据得到，不再手写 id 列表。这是纯开发维护重构，不涉及用户可见行为变化，不走 PRD 评审流程，没有对应的 `REQ`/`AC` 编号，验收标准直接用 `BUG-002` 的关闭条件。登记 `TASK-065`~`TASK-070`，不在本轮范围的子职业相关法术名单（`bonusSpells`/`spellPoolExtension`/三分之一施法子职业自己的过滤池）已在 Phase 文档中说明原因。`docs/development/roadmap.md`、`docs/development/timeline.md` 同步新增 `PHASE-11` 行。详见 [Phase 11](development/phase-11-spell-data-reorg.md)。

### 2026-12-29（续 8）

- **产品** `PHASE-10`（核对/交付流程合并）正式验收通过：用户复核 `TASK-064` 的 Agent 自测证据（样例 EA/EB 在真实浏览器里走完建卡→交付全流程的记录）后确认，`AC-036`~`AC-038` 状态改为"已验收"，`PHASE-10` 文档状态改为"已验收"，`docs/development/roadmap.md`、`docs/development/timeline.md` 同步更新。`PHASE-00`~`PHASE-10` 全部验收完成。下一步是规划后续 Phase 方向。详见 [Phase 10](development/phase-10-merge-review-into-creation.md)、[Roadmap](development/roadmap.md) 和 [开发进度](development/timeline.md)。

### 2026-12-29（续 7）

- **产品** 完成 `TASK-064`（确定并执行代表性验收样例），`PHASE-10` 全部任务完成：用 2 个代表性样例（样例 EA：半精灵游侠 2 级，走完整建卡流程+护甲等级手动覆盖+交付模式切换；样例 EB：清空全部属性值）通过 Playwright 走完全程，确认无"去核对"按钮、计算依据/手动覆盖紧跟字段、预览模式下无可交互控件、页面全文不出现"NaN"、打印按钮始终可用。`AC-036`~`AC-038` 已记录 Agent 自测结果，状态为"待验收"，`PHASE-10` 文档状态改为"待验收"，等待用户复核后正式确认。`docs/traceability.md`、`docs/development/roadmap.md`、`docs/development/timeline.md` 同步更新。详见 [Phase 10 实际交付](development/phase-10-merge-review-into-creation.md#task-064-确定并执行代表性验收样例对应-ac-036ac-038)。

### 2026-12-29（续 6）

- **开发** 完成 `TASK-063`（交付模式切换实现）：新增本地组件状态 `isPreviewMode`（不写入 `CharacterDraft`），页面上新增"预览/交付"按钮，切换后所有下拉框/复选框/文本输入框换成纯文字展示（`CalculatedValueDisplay` 新增 `readOnly` 属性，计算依据和手动覆盖标记保持可见）；法术选择弹窗在预览模式下直接不渲染（已选列表已在施法结果表格展示）；"打印"按钮只在预览模式下出现，搭配"返回编辑"按钮退回正常状态。单元测试新增一组模式切换覆盖，原有两个直接点击打印的测试调整为先进入预览模式。测试数 269→272；另用 Playwright 在真实浏览器确认预览模式下页面上不存在任何 `<select>` 或可交互的复选框。`PHASE-10` 下一步是 `TASK-064`，`TASK-059`~`063` 全部完成。详见 [Phase 10 实际交付](development/phase-10-merge-review-into-creation.md#task-063-交付模式切换实现)。

### 2026-12-29（续 5）

- **开发** 完成 `TASK-062`（完整性提示不再阻断操作）：核查确认"必填项未填完禁用操作"的拦截逻辑已随 `TASK-060` 去掉独立核对步骤自然消失，新增单元测试把这点显式断言下来。真正新做的是"基础值缺失时显示占位符而非 `NaN`"：`CalculatedValueDisplay.tsx` 新增系统值缺失判断，输入框/打印文字显示"—"，计算依据换成"缺少基础值，暂无法计算"；属性方框的调整值徽章同步从容易误解的"+0"改成"—"。新增独立的 `CalculatedValueDisplay.test.tsx`，测试过程中抓到一个真实 bug（"手动覆盖+系统值缺失"同时出现时计算依据仍泄漏"基础值 NaN"）并修正。测试数 262→269；另用 Playwright 在真实浏览器确认清空全部属性值后页面不出现任何"NaN"字样、打印按钮仍可点击。`PHASE-10` 下一步是 `TASK-063`。详见 [Phase 10 实际交付](development/phase-10-merge-review-into-creation.md#task-062-完整性提示不再阻断操作)。

### 2026-12-29（续 4）

- **开发** 完成 `TASK-061`（计算依据与手动覆盖内嵌到输入控件）：把页面从"头部信息条（纯展示）+ 四列计算结果"改造成"头部信息条（规则版本/等级/职业/背景/种族/阵营都是下拉选择）+ 四列，每列同时装着相关输入控件和计算结果"——属性方框内嵌可编辑基础值输入框（调整值/依据/覆盖实时联动）；技能选择 fieldset 挪到技能检定表格前；护甲/持盾挪到 AC 方框前；法术选择挪到施法结果前；子职业/超魔法挪到特性表格前。整体容器合并成一个（不再区分窄表单/宽卡面），`TASK-060` 的打印过渡 CSS 随之移除（打印问题留给 `TASK-063`）。两处因为复选框全局下标顺序变化而断裂的旧测试改成按组精确定位；"header strip" 测试改成直接断言下拉框取值。另用 Playwright 在真实浏览器确认基础值实时联动和各选择类 fieldset 的新位置。`PHASE-10` 下一步是 `TASK-062`。详见 [Phase 10 实际交付](development/phase-10-merge-review-into-creation.md#task-061-计算依据与手动覆盖内嵌到输入控件)。

### 2026-12-29（续 3）

- **开发** 完成 `TASK-060`（基础合并，去掉独立核对步骤）：新建 `src/features/character-sheet/CharacterSheet.tsx`，合并原 `CharacterCreationForm`/`CharacterReview` 的渲染内容和状态逻辑（表单和核对内容先作为兄弟节点拼在同一页，内部结构不变，字段级交错留给 `TASK-061`）；`App.tsx` 去掉 `step` 状态和"去核对"/"返回填卡"按钮；原两个组件及其 CSS/测试文件全部删除。顺带修了合并产生的一个真实问题：打印时会连填卡表单原始控件一起打印，加了一条过渡 CSS（`TASK-063` 会替换）只打印卡面。单元测试合并成 `CharacterSheet.test.tsx`（266→262，删除了已不存在的"性格特质"核对区块测试和已消失的分步交互测试，新增一个"计算结果立刻可见"的测试），修了两处合并后产生的文字歧义。另用 Playwright 在真实浏览器确认页面结构和打印效果。详见 [Phase 10 实际交付](development/phase-10-merge-review-into-creation.md#task-060-基础合并去掉独立核对步骤)。

### 2026-12-29（续 2）

- **开发** 完成 `TASK-059`（设计合并方案与模式切换规范）：核对 `CharacterCreationForm`/`CharacterReview` 现有全部字段，产出字段级合并对照表（编辑模式/预览模式各自的渲染方式）——属性值方框内嵌可编辑基础值输入框、技能选择与技能检定合并成一张表、种族/职业/背景的特性与详情直接跟在对应下拉框下方、"性格特质"展示区块删除（文本框本身已是最终效果）。`PHASE-10`、Roadmap、开发进度状态改为"进行中"。详见 [Phase 10 实际交付](development/phase-10-merge-review-into-creation.md#实际交付)。

### 2026-12-29（续）

- **开发** `PHASE-10`（核对/交付流程合并）完成任务拆解：确定实现方案——`CharacterCreationForm`/`CharacterReview` 合并成一个组件，每个字段的渲染改成"控件+紧跟计算结果"一体；新增预览/导出模式开关（参照 `DaggerHeart-CharacterSheet` 的 `isPreviewMode`），控件在预览模式下换成只读文字展示。登记 `TASK-059`~`TASK-064`。`docs/development/timeline.md` 更新下一步。详见 [Phase 10 任务拆解](development/phase-10-merge-review-into-creation.md#任务拆解)。

### 2026-12-29

- **产品** `PHASE-10`（核对/交付流程合并）PRD 正式评审确认：`REQ-030`~`REQ-032`/`AC-036`~`AC-038` 登记，PRD 升级到版本 10.0。参考本地 `DaggerHeart-CharacterSheet` 项目的所见即所得设计，取消独立的"核对"步骤，填卡页面本身即最终卡面；"交付"改为页面内预览/导出模式切换，不建立独立页面；`REQ-004`（计算依据）/`REQ-007`（手动覆盖）从核对页面专属改为内嵌到填卡页面对应字段旁；去掉"必填项未填完就禁用操作"的拦截逻辑，保留提示文字，新增"基础值缺失时显示占位符而非 `NaN`"的技术要求。同步更新 PRD"当前产品方向"和"流程边界·核对"小节文字。`docs/development/roadmap.md`、`docs/development/timeline.md` 同步新增 `PHASE-10` 行，新建 [Phase 10 文档](development/phase-10-merge-review-into-creation.md)。详见 [PRD](PRD.md#phase-10-已确认的评审结论)。

### 2026-12-28（续）

- **产品** `PHASE-09`（核对/交付页面视觉复刻）正式验收通过：用户复核 `TASK-058` 的 Agent 自测证据（样例 CA/CB 在真实浏览器里走完建卡→核对流程的记录，含打印预览核对）后确认，`AC-035` 状态改为"已验收"，`PHASE-09` 文档状态改为"已验收"，`docs/development/roadmap.md`、`docs/development/timeline.md` 同步更新。`PHASE-00`~`PHASE-09` 全部验收完成。下一步是规划后续 Phase 方向。详见 [Phase 09](development/phase-09-review-page-visual-replication.md)、[Roadmap](development/roadmap.md) 和 [开发进度](development/timeline.md)。

### 2026-12-28

- **产品** 完成 `TASK-058`（确定并执行代表性验收样例），`PHASE-09` 全部任务完成：用 2 个代表性样例（样例 CA：5 级人类战士/链甲+盾牌/阵营/性格特质全填；样例 CB：3 级精灵法师/阵营未选择/性格字段留空）通过 Playwright 走完建卡→核对流程，覆盖全部"有数据"区块取值、阵营选择与未选占位、性格特质四字段填写与"未填写"占位、施法区块在新版式下的展示、12 个禁用态空白字段、打印预览下内容完整。`AC-035` 已记录 Agent 自测结果，状态为"待验收"，`PHASE-09` 文档状态改为"待验收"，等待用户复核后正式确认。`docs/traceability.md`、`docs/development/roadmap.md`、`docs/development/timeline.md` 同步更新。详见 [Phase 09 实际交付](development/phase-09-review-page-visual-replication.md#task-058-确定并执行代表性验收样例对应-ac-035)。

### 2026-12-25（续 19）

- **开发** 完成 `TASK-057`（核对页面特性与性格区重做）：核对页面第 4 列新增"性格特质"表格，展示 `TASK-054` 收集但此前从未显示过的性格特质/理想/羁绊/缺点四个字段（空字段显示"未填写"占位）。确认"特性与熟练项区"/"其他熟练项与语言"本身已在 `PHASE-02`/`05` 存在、且已从 `TASK-055` 的全局 `.table` 样式继承视觉效果，本任务不改动其结构；`TASK-053` 设计规范把"其他熟练与语言"画在第 2 列，但保持现状不搬迁，理由记录在 Phase 文档。单元测试 264→266；另用 Playwright 在真实浏览器核对展示效果。`PHASE-09` 下一步是 `TASK-058` 确定并执行代表性验收样例。详见 [Phase 09 实际交付](development/phase-09-review-page-visual-replication.md#task-057-核对页面特性与性格区重做)。

### 2026-12-25（续 18）

- **开发** 完成 `TASK-056`（核对页面 AC/生命值/攻击区重做）：`deriveCharacterSheet.ts` 新增 `proficiencyBonus` 字段（修正 `TASK-055` 遗漏——熟练加值早就在计算依据里用到但从未单独展示）；核对页面第 2 列顶部新增灵感（空白禁用）+ 熟练加值（数据）方框；第 3 列 AC/先攻/速度改成三格一行方框，生命值拆成当前（空白）/最大（数据）/临时（空白）三行，新增生命骰文本展示、死亡豁免（空白装饰圆圈）、攻击与法术施法（空白表格）、装备（空白文本框+货币格）。单元测试 259→264。另发现本地检查清单一直缺了 `pnpm format:check`，`TASK-055` 的 PR 曾因此在 CI 才被挡下，`TASK-056` 起补上。详见 [Phase 09 实际交付](development/phase-09-review-page-visual-replication.md#task-056-核对页面-ac生命值攻击区重做)。

### 2026-12-25（续 17）

- **开发** 完成 `TASK-055`（核对页面头部与属性/豁免/技能区重做）：核对页面整体应用纸张底色/暗红棕色双线边框/衬线字体（保留 `Noto Sans SC` 中文回退，避免重新引入 `REQ-005` 的打印丢字问题）；新增头部信息条（角色名/玩家姓名/经验值为禁用态空白框，职业与等级/背景/种族/阵营填真实数据）；属性区从表格改成盾牌状方框（大号调整值+可编辑分数，圆角而非真圆形裁剪，因为计算依据文字和手动调整标记裁不进圆里）；豁免/技能表格加上双线框和熟练圆点标记（纯装饰，不改变原有文字）。单元测试 256→259（4 个依赖"属性是表格行"的旧测试改为用 `closest('.abilityBox')` 定位）；另用 Playwright 在真实浏览器截图核对视觉效果。详见 [Phase 09 实际交付](development/phase-09-review-page-visual-replication.md#task-055-核对页面头部与属性豁免技能区重做)。

### 2026-12-25（续 16）

- **开发** 完成 `TASK-054`（数据模型扩展与填卡表单接入）：`CharacterDraft` 新增 `alignment`（9 选 1 下拉）、`personalityTraits`/`ideals`/`bonds`/`flaws`（四个开放文本框），均不接入计算依据、不参与必填校验。填卡表单新增对应交互，`storage/characterDraft.ts` 补上旧草稿迁移默认值。单元测试 252→256；额外用 Playwright 在真实浏览器核对填写与 `REQ-006` 自动保存/恢复正确，不止是单元测试通过。顺带修正 `TASK-053` 设计规范里一处事实错误（先攻其实早在 `PHASE-01` 就已展示，不是本轮新增）。`PHASE-09` 下一步是 `TASK-055`。详见 [Phase 09 实际交付](development/phase-09-review-page-visual-replication.md#task-054-数据模型扩展与填卡表单接入)。

### 2026-12-25（续 15）

- **开发** 完成 `TASK-053`（视觉设计规范整理）：产出核对/交付页面视觉复刻的设计 token（纸张底色/暗红棕色框线/衬线字体等风格致敬级别规范，不照搬官方字体/图形文件）、四列版面结构和字段级渲染对照表，供 `TASK-054`~`TASK-057` 实施参照。`PHASE-09`、Roadmap、开发进度状态改为"进行中"。详见 [Phase 09 实际交付](development/phase-09-review-page-visual-replication.md#实际交付)。

### 2026-12-25（续 14）

- **开发** `PHASE-09`（核对/交付页面视觉复刻）完成任务拆解：核对官方卡第一页完整区块清单，按"有数据/不建模机制/不追踪游戏进程/新增数据字段"四类处理方式逐一分类（新增字段为阵营下拉 + 性格特质/理想/羁绊/缺点四个文本框），登记 `TASK-053`~`TASK-058`。`docs/development/timeline.md` 更新下一步。详见 [Phase 09 任务拆解](development/phase-09-review-page-visual-replication.md#任务拆解)。

### 2026-12-25（续 13）

- **产品** `PHASE-09`（核对/交付页面视觉复刻）PRD 正式评审确认：`REQ-029`/`AC-035` 登记，PRD 升级到版本 9.0。核对/交付页面的视觉版式从朴素表格改为复刻 2014 PHB 官方角色卡第一页的视觉效果，覆盖官方卡第一页全部区块；项目不建模的机制（攻击与法术施法表格）复刻空白框架不填数据；"性格特质/理想/羁绊/缺点"升级为新增的开放文本输入框。`docs/development/roadmap.md`、`docs/development/timeline.md` 同步新增 `PHASE-09` 行。详见 [PRD](PRD.md#phase-09-已确认的评审结论)。
- **架构** `ADR-0001` 追加 Amendment（版本 1.1→1.2）：记录"完全复刻官方角色卡视觉版式"这个决策的授权风险——WotC Fan Content Policy 没有明确澄清"重新绘制一份视觉上相同的表单版式"是否属于被禁止的"verbatim copying"，用户在知悉这一灰色地带后明确选择接受风险继续推进。详见 [ADR-0001 Amendment](architecture/decisions/0001-dnd-rule-content-sourcing.md#2026-12-25角色卡视觉版式复刻的授权风险)。

### 2026-12-25（续 12）

- **发布** 发布 `v0.3.0`：`develop` 分支合并到 `main`（`gh pr merge --merge`，保留合并提交而非 squash，避免重复此前 `v0.2.0` 发布时的祖先关系断裂问题），打上 annotated tag `v0.3.0` 并推送，锁定 `PHASE-03`~`PHASE-08`、PRD 版本基线 8.0、`AC-018`~`AC-034`。同步发布 GitHub Release，按 Conventional Commits 的 `type`（feat/fix/docs）分组整理本轮提交记录。详见 [GitHub Release](https://github.com/fxy1699/dndsheet/releases/tag/v0.3.0)。

### 2026-12-25（续 11）

- **文档** README 更新产品范围说明到 `PHASE-08`：版本 0.1→0.2，基线日期更新，替换掉仍停留在首版固定组合（人类/吟游诗人/贵族）的过时描述，改为准确反映当前 9 种族/12 职业（含约 40 个子职业）/13 个标准背景/护甲盾牌系统/选择类加成等职业特性的范围。详见 [README](../README.md)。

### 2026-12-25（续 10）

- **产品** `PHASE-08`（集中处理选择类加成缺陷与无甲防御）正式验收通过：用户复核 `TASK-052` 的 Agent 自测证据（6 个代表性样例在真实浏览器里走完建卡→核对流程的记录）后确认，`AC-031`~`AC-034` 状态改为"已验收"，`PHASE-08` 文档状态改为"已验收"，`docs/development/roadmap.md`、`docs/development/timeline.md` 同步更新。`PHASE-00`~`PHASE-08` 全部验收完成，`BUG-001`/`BUG-003`/`BUG-004` 全部关闭，下一步是规划后续 Phase 方向。详见 [Phase 08](development/phase-08-choice-bonuses-and-unarmored-defense.md)、[Roadmap](development/roadmap.md) 和 [开发进度](development/timeline.md)。

### 2026-12-25（续 9）

- **开发** 完成 `TASK-052`（确定并执行代表性验收样例）：确定 6 个代表性样例（样例 BA~BF，覆盖半精灵选择类加成、游荡者/吟游诗人专精、术士超魔法展示、武僧/野蛮人无甲防御），用 Playwright 逐一走完整填卡→核对流程执行，对应 `AC-031`~`AC-034`。执行过程中发现一处测试方法问题（本地自动保存导致样例间草稿残留，不是产品缺陷），改成每个样例用独立浏览器上下文后全部通过。`AC-031`~`AC-034` 已记录 Agent 自测结果，状态仍为"待验收"，等待用户复核后正式确认。`PHASE-08` 整体状态改为"待验收"。详见 [Phase 08 实际交付](development/phase-08-choice-bonuses-and-unarmored-defense.md#实际交付)。

### 2026-12-25（续 8）

- **开发** 完成 `TASK-051`（武僧/野蛮人无甲防御）：`CharacterClass` 新增 `unarmoredDefenseAbility` 字段（武僧 WIS，野蛮人 CON），`calculateArmorClass` 新增可选参数，只在未选择任何护甲时才叠加这个第二属性的调整值，选了护甲后完全不生效；野蛮人持盾时这个加值继续生效，武僧本来就没有持盾选项所以不需要额外判断。对应 `REQ-028`。详见 [Phase 08 实际交付](development/phase-08-choice-bonuses-and-unarmored-defense.md#实际交付)。

### 2026-12-25（续 7）

- **开发** 完成 `TASK-050`（超魔法选择的文字展示），关闭 `BUG-004`：`CharacterClass` 新增 `metamagic` 字段（术士 3 级起，选 2 项，8 个固定选项），填卡表单新增对应选择交互，`deriveCharacterSheet.ts` 把已选项名称并入 `classFeatures`，纯文字展示不接入计算。顺带把 `CharacterReview.tsx` 内联的 `translateTrait()` 提取成共享模块 `src/i18n/translateTrait.ts`。修复过程中发现并改正一处翻译归档错误（8 条翻译最初被加进了错误的 JSON 区块）。对应 `REQ-027`。详见 [Phase 08 实际交付](development/phase-08-choice-bonuses-and-unarmored-defense.md#实际交付)、[`BUG-004`](development/buglist.md#bug-004)。

### 2026-12-25（续 6）

- **开发** 完成 `TASK-049`（技能检定支持专精），关闭 `BUG-003`：`CharacterClass` 新增 `expertise` 字段（游荡者 1 级起、吟游诗人 3 级起，各选 2 项），`calculateSkillCheck` 新增专精档位（只在已熟练时生效，再叠加一次熟练加值），填卡表单新增"从已熟练技能里选 N 项"的交互（选项范围随当前已熟练技能动态变化）。复查后确认不需要专门设计新引擎，复用既有的"可选修饰量参数"计算模式即可。对应 `REQ-026`。详见 [Phase 08 实际交付](development/phase-08-choice-bonuses-and-unarmored-defense.md#实际交付)、[`BUG-003`](development/buglist.md#bug-003)。

### 2026-12-25（续 5）

- **开发** 完成 `TASK-048`（种族选择类加成数据模型与填卡表单接入），关闭 `BUG-001`：`Ancestry` 类型扩展出通用的 `choiceAbilityBonus`/`skillChoice` 字段，半精灵数据更新，填卡表单新增对应选择交互，`calculateAbilityScore` 和技能熟练计算接入这两项选择，核对页面计算依据自动体现。对应 `REQ-025`。详见 [Phase 08 实际交付](development/phase-08-choice-bonuses-and-unarmored-defense.md#实际交付)、[`BUG-001`](development/buglist.md#bug-001)。

### 2026-12-25（续 4）

- **开发** `PHASE-08`（集中处理选择类加成缺陷与无甲防御）任务拆解完成：登记 `TASK-048`~`TASK-052`（种族选择类加成、技能检定支持专精、超魔法选择的文字展示、武僧/野蛮人无甲防御、代表性验收样例），`docs/traceability.md` 同步补上 `AC-031`~`AC-034` 的证据链接，`docs/development/timeline.md` 更新下一步。详见 [Phase 08 任务拆解](development/phase-08-choice-bonuses-and-unarmored-defense.md#任务拆解)。

### 2026-12-25（续 3）

- **产品** `PHASE-08`（集中处理选择类加成缺陷与无甲防御）PRD 正式评审确认：`REQ-025`（种族选择类加成，`BUG-001`）、`REQ-026`（技能检定支持专精，`BUG-003`）、`REQ-027`（超魔法选择的文字展示，`BUG-004`）、`REQ-028`（武僧/野蛮人无甲防御）。`BUG-002` 不在本轮范围，继续单独延期。讨论后确认本轮复用既有"可选修饰量参数"计算模式，不需要新建 ADR。`docs/PRD.md` 版本升到 8.0，登记 `AC-031`~`AC-034`，建立 [Phase 08](development/phase-08-choice-bonuses-and-unarmored-defense.md) 文档，`docs/development/roadmap.md`、`docs/development/timeline.md` 同步更新。下一步是 `PHASE-08` 任务拆解。

### 2026-12-25（续 2）

- **产品** `PHASE-07`（开放护甲/盾牌装备系统）正式验收通过：用户复核 `TASK-047` 的 Agent 自测证据（4 个代表性样例在真实浏览器里走完建卡→核对流程的记录）后确认，`AC-029`~`AC-030` 状态改为"已验收"，`PHASE-07` 文档状态改为"已验收"，`docs/development/roadmap.md`、`docs/development/timeline.md` 同步更新。`PHASE-00`~`PHASE-07` 全部验收完成，下一步是规划后续 Phase 方向。详见 [Phase 07](development/phase-07-armor-shield.md)、[Roadmap](development/roadmap.md) 和 [开发进度](development/timeline.md)。

### 2026-12-25（续）

- **开发** 完成 `TASK-047`（确定并执行代表性验收样例）：确定 4 个代表性样例（样例 AA~AD，覆盖轻/中/重甲、无护甲和盾牌加值），用 Playwright 逐一走完整填卡→核对流程执行，对应 `AC-029`~`AC-030`。整理验收样例时发现 `TASK-046` 的"实际交付"说明此前因工具链一次瞬时文件系统错误而没有真正保存，已在本轮补回，相关记录见 [Phase 07 计划偏差](development/phase-07-armor-shield.md#计划偏差与延期事项)。`AC-029`~`AC-030` 已记录 Agent 自测结果，状态仍为"待验收"，等待用户复核后正式确认。`PHASE-07` 整体状态改为"待验收"。详见 [Phase 07 实际交付](development/phase-07-armor-shield.md#实际交付)。

### 2026-12-25

- **开发** 完成 `TASK-046`（AC 计算接入护甲/盾牌）：`calculateArmorClass` 扩展为可选接受护甲和是否持盾，不选护甲时行为和之前完全一致（向后兼容）；选了护甲后按护甲基础值和 DEX 加值上限三态语义（轻甲不限、中甲正值封顶负值不封顶、重甲完全不受 DEX 影响）计算，加盾牌再 +2。`deriveCharacterSheet.ts` 接入，核对页面沿用现有的计算依据展示机制自动显示护甲/盾牌步骤。对应 `REQ-024`。详见 [Phase 07 实际交付](development/phase-07-armor-shield.md#实际交付)。

### 2026-12-24（续 9）

- **开发** 完成 `TASK-045`（填卡表单接入护甲/盾牌选择）：`CharacterDraft` 新增 `armorId`/`hasShield` 字段，填卡表单新增护甲下拉（按职业熟练过滤）和盾牌勾选框（只在职业熟练盾牌时出现），切换职业时重置已选护甲/盾牌。对应 `REQ-023`。详见 [Phase 07 实际交付](development/phase-07-armor-shield.md#实际交付)。

### 2026-12-24（续 8）

- **开发** 完成 `TASK-044`（护甲/盾牌数据整理）：新增 `Armor` 类型和 `ARMORS`/`ARMOR_BY_ID` 聚合，收录 2014 SRD 5.1 全部 12 件护甲；新增 `SHIELD_AC_BONUS` 常量（盾牌固定 +2，不作为 `Armor` 建模）；新增 `armorCategoriesForClass()`/`armorsForClass()`，从职业的 `armorProficiencies` 自由文本解析出实际能穿的护甲类别和是否能持盾。对应 `REQ-023`。详见 [Phase 07 实际交付](development/phase-07-armor-shield.md#实际交付)。

### 2026-12-24（续 7）

- **开发** `PHASE-07`（开放护甲/盾牌装备系统）任务拆解完成：登记 `TASK-044`~`TASK-047`（护甲/盾牌数据整理、填卡表单接入护甲/盾牌选择、AC 计算接入护甲/盾牌、代表性验收样例），`docs/traceability.md` 同步补上 `AC-029`~`AC-030` 的证据链接，`docs/development/timeline.md` 更新下一步。详见 [Phase 07 任务拆解](development/phase-07-armor-shield.md#任务拆解)。

### 2026-12-24（续 6）

- **产品** `PHASE-07`（开放护甲/盾牌装备系统）PRD 正式评审确认：`REQ-023`（护甲/盾牌数据范围，收录 SRD 全部护甲/盾牌，下拉选项按职业护甲熟练过滤）、`REQ-024`（AC 计算接入护甲/盾牌，按真实护甲公式计算，武僧/野蛮人的无甲防御特殊公式延期），`docs/PRD.md` 版本升到 7.0，登记 `AC-029`~`AC-030`，建立 [Phase 07](development/phase-07-armor-shield.md) 文档，`docs/development/roadmap.md`、`docs/development/timeline.md` 同步更新。下一步是 `PHASE-07` 任务拆解。

### 2026-12-24（续 5）

- **产品** `PHASE-06`（开放子职业选择）正式验收通过：用户复核 `TASK-043` 的 Agent 自测证据（12 个代表性样例在真实浏览器里走完建卡→核对流程的记录，含发现并修复魔法盗贼戏法池缺陷的过程）后确认，`AC-027`~`AC-028` 状态改为"已验收"，`PHASE-06` 文档状态改为"已验收"，`docs/development/roadmap.md`、`docs/development/timeline.md` 同步更新。`PHASE-00`~`PHASE-06` 全部验收完成，下一步是规划后续 Phase 方向。详见 [Phase 06](development/phase-06-subclasses.md)、[Roadmap](development/roadmap.md) 和 [开发进度](development/timeline.md)。

### 2026-12-24（续 4）

- **开发** 完成 `TASK-043`（确定并执行代表性验收样例）：确定 12 个代表性样例（样例 O~Z，每个职业一个新增子职业），用 Playwright 逐一走完整填卡→核对流程执行，对应 `AC-027`~`AC-028`。执行过程中发现并修复了魔法盗贼（`arcane-trickster`）戏法池数量不足导致核对按钮永远禁用的阻塞性缺陷：补上官方规则里魔法盗贼额外免费获得的"法手"戏法，使戏法池恢复到足够数量；新增一条回归测试防止同类问题再次出现。`AC-027`~`AC-028` 已记录 Agent 自测结果，状态仍为"待验收"，等待用户复核后正式确认。`PHASE-06` 整体状态改为"待验收"。详见 [Phase 06 实际交付](development/phase-06-subclasses.md#实际交付)。

### 2026-12-24（续 3）

- **开发** 完成 `TASK-042`（核对页面接入子职业特性展示）：子职业特性和子职业额外法术在实现 `TASK-038`/`TASK-040` 时就已自动接入核对页面的现有展示区块；本任务补上此前缺失的展示项——新增 `subclassName` 字段和"子职业"展示行，核对页面现在会明确显示当前选的是哪个子职业，覆盖全部 40 个子职业。详见 [Phase 06 实际交付](development/phase-06-subclasses.md#实际交付)。

### 2026-12-24（续 2）

- **开发** 完成 `TASK-041`（自动数值型子职业特性接入计算）：逐一复核全部 40 个子职业的特性文字，确认只有术士龙裔血脉的"龙鳞坚韧"（生命值上限每级 +1）符合"自动获得、不需要玩家选择"的接入条件。新增 `Subclass.hitPointBonusPerLevel` 字段，`calculateHitPoints()` 新增可选的子职业加值参数（和 `calculateSpeed` 的职业速度加值参数同一模式），`deriveCharacterSheet.ts` 接入。其余 39 个子职业特性继续按既有风格做纯文字展示，不登记新的已知缺陷。详见 [Phase 06 实际交付](development/phase-06-subclasses.md#实际交付)。

### 2026-12-24（续）

- **开发** 完成 `TASK-040`（整理牵涉法术的子职业数据与法术机制扩展）：`SUBCLASSES` 总数从 26 个增加到 40 个。新增牧师知识/光明/自然/风暴/诡术/战争 6 个领域（领域法术自动常备）、邪术师魔仙/远古者 2 个主顾（恩惠法术扩展可选池子，不自动获得）、圣骑士虔诚/远古/复仇全部 3 个誓言（誓言法术自动常备，虔诚誓言的誓言法术是本项目此前从未建模的缺口）、武僧四象之道（纯文字）、战士魔导骑士和盗贼魔法盗贼（让原本不施法的职业获得独立施法位）。`Subclass` 类型新增 `bonusSpells`/`spellPoolExtension`/`spellcasting` 三个字段区分不同的法术机制，新增 `resolveCasterProfile()` 统一解析"当前实际生效的施法来源"，`deriveCharacterSheet.ts`/`CharacterCreationForm.tsx`/`validation.ts` 原先直接读职业自身施法字段的地方都改为通过这个解析函数读取。部分 2014 PHB 原文法术本项目法术数据库尚未收录，对应列表暂时只收录数据库里已有的部分，缺口记录在 [Phase 06 计划偏差](development/phase-06-subclasses.md#计划偏差与延期事项)。详见 [Phase 06 实际交付](development/phase-06-subclasses.md#实际交付)。

### 2026-12-24

- **开发** 完成 `TASK-039`（整理不牵涉法术的子职业数据）：`SUBCLASSES` 总数从 3 个增加到 26 个，补上 8 个职业此前从未真正建模过的 SRD 默认子职业（野蛮人狂战士之路、吟游诗人博学院、德鲁伊大地结界、战士冠军、武僧开掌之道、游侠猎人、盗贼盗贼公会、法师塑能学派），新增 15 个 Fan Content Policy 子职业（野蛮人图腾战士之路、吟游诗人勇气学院、德鲁伊月环、战士战斗大师、武僧暗影之道、游侠兽群守护者、盗贼刺客、术士狂野魔法、法师其余 7 学派）。任务拆解时发现的范围偏差（原计划 16 个，实际 23 个；圣骑士誓言整体移到 `TASK-040`）记录在 [Phase 06 计划偏差](development/phase-06-subclasses.md#计划偏差与延期事项)。详见 [Phase 06 实际交付](development/phase-06-subclasses.md#实际交付)。

### 2026-12-23

- **开发** 完成 `TASK-038`（子职业数据模型与选择交互基础设施）：新增 `Subclass` 类型和 `SUBCLASSES`/`SUBCLASS_BY_ID` 聚合，把原来硬编码进牧师/术士/邪术师三个职业特性文字里的子职业（生命领域、龙裔血脉、邪魔）迁移成独立数据，填卡表单新增子职业下拉选择控件，核对页面的职业特性计算合并选定子职业的特性，对应 `REQ-021`、`REQ-022`。详见 [Phase 06 实际交付](development/phase-06-subclasses.md#实际交付)。

- **开发** `PHASE-06`（开放子职业选择）任务拆解完成：登记 `TASK-038`~`TASK-043`（数据模型与选择交互基础设施、不牵涉法术的 16 个子职业数据、牵涉法术的 10 个子职业数据与法术机制扩展、自动数值型特性接入计算、核对页面展示、代表性验收样例），`docs/traceability.md` 同步补上 `AC-027`~`AC-028` 的证据链接，`docs/development/timeline.md` 更新下一步。详见 [Phase 06 任务拆解](development/phase-06-subclasses.md#任务拆解)。

- **产品** `PHASE-06`（开放子职业选择）PRD 正式评审确认：`REQ-021`（子职业选择范围，12 个职业全部开放 2014 PHB 全部子职业，走 Fan Content Policy 授权，只收录 5 级以内特性）、`REQ-022`（子职业特性计算范围，沿用 `REQ-018` 分级原则，法术类子职业全部纳入），`docs/PRD.md` 版本升到 6.0，登记 `AC-027`~`AC-028`，建立 [Phase 06](development/phase-06-subclasses.md) 文档，`docs/development/roadmap.md`、`docs/development/timeline.md` 同步更新。下一步是 `PHASE-06` 任务拆解。

- **产品** `PHASE-05`（扩大背景范围）正式验收通过：用户复核 `TASK-037` 的 Agent 自测证据（4 个代表性样例在真实浏览器里走完建卡→核对流程的记录）后确认，`AC-025`~`AC-026` 状态改为"已验收"，`PHASE-05` 文档状态改为"已验收"，`docs/development/roadmap.md`、`docs/development/timeline.md` 同步更新。`PHASE-00`~`PHASE-05` 全部验收完成，下一步是规划后续 Phase 方向。详见 [Phase 05](development/phase-05-expand-backgrounds.md)、[Roadmap](development/roadmap.md) 和 [开发进度](development/timeline.md)。

- **开发** 完成 `TASK-037`（确定并执行代表性验收样例）：确定 4 个代表性样例（矮人战士罪犯、龙裔德鲁伊贤者、半身人邪术师士兵、人类吟游诗人贵族），覆盖新背景的技能熟练计算和背景详情展示，确认老背景的展示缺口已修复，对应 `AC-025`~`AC-026`。详见 [Phase 05 实际交付](development/phase-05-expand-backgrounds.md#实际交付)。

- **开发** 完成 `TASK-036`（核对页面接入背景详情展示）：新增"背景详情"区块，展示工具熟练、语言数、起始装备、背景特性，覆盖全部 13 个背景（含已有的 Acolyte、Noble），对应 `REQ-020`。修复了从 `PHASE-01` 起就存在的展示缺口。详见 [Phase 05 实际交付](development/phase-05-expand-backgrounds.md#实际交付)。

- **开发** 完成 `TASK-035`（整理 11 个新背景数据）：新增 Charlatan、Criminal、Entertainer、Folk Hero、Guild Artisan、Hermit、Outlander、Sage、Sailor、Soldier、Urchin 共 11 个背景，走 Fan Content Policy 授权，对应 `REQ-019`。背景总数从 2 个变成 13 个。详见 [Phase 05 实际交付](development/phase-05-expand-backgrounds.md#实际交付)。

### 2026-12-22

- **产品** 建立 `PHASE-05` 文档（[Phase 05](development/phase-05-expand-backgrounds.md)），拆解 `TASK-035`~`TASK-037`：整理 11 个新背景数据、核对页面接入背景详情展示、确定并执行代表性验收样例。`docs/development/timeline.md`、`roadmap.md` 同步链接到新文档。
- **产品** 正式评审确认 `PHASE-05` PRD：分配 `REQ-019`（背景范围扩大，新增 11 个 2014 PHB 标准背景，走 Fan Content Policy 授权）、`REQ-020`（背景详情展示：工具熟练/语言数/起始装备/背景特性接入核对页面，覆盖新老背景），登记到[需求与验收追踪表](traceability.md)（新增 `AC-025`~`AC-026`，状态"待验收"）。讨论中发现 2014 SRD 5.1 只收录 Acolyte 一个背景（`ADR-0001`），新背景和已有 Noble 一样走 Fan Content Policy；同时发现背景的工具熟练/语言数/起始装备/背景特性从 `PHASE-01` 起从未在核对页面展示过，本轮一并修复。PRD 状态保持"已确认"（版本 5.0）。详见 [PRD](PRD.md#phase-05-已确认的评审结论)。

- **产品** `PHASE-04`（等级范围开放，2~5 级）正式验收通过：用户复核 `TASK-033`/`TASK-034` 的 Agent 自测证据（4 个代表性样例在真实浏览器里走完建卡→核对流程的记录）后确认，`AC-021`~`AC-024` 状态改为"已验收"，`PHASE-04` 文档状态改为"已验收"，`docs/development/roadmap.md`、`docs/development/timeline.md` 同步更新。`PHASE-00`~`PHASE-04` 全部验收完成，下一步是规划后续 Phase 方向。详见 [Phase 04](development/phase-04-level-range-2-5.md)、[Roadmap](development/roadmap.md) 和 [开发进度](development/timeline.md)。

- **开发** 确认 `TASK-034`（执行验收场景并记录证据）已随 `TASK-033` 一并交付：确定代表性验收样例后紧接着就用这些样例跑完了 `AC-021`~`AC-024` 的验收步骤，两者是同一次 Playwright 会话的产出，无法拆成两次独立提交。`AC-021`~`AC-024` 的实际结果、证据、日期已写入 Phase 文档，状态暂标"待验收"，等待用户/维护角色复核。`PHASE-04` 任务拆解表同步标记 `TASK-034` 为"已完成"。详见 [Phase 04 实际交付](development/phase-04-level-range-2-5.md#实际交付)。

- **开发** 完成 `TASK-033`（梳理 2~5 级职业特性的计算范围并确定验收样例）：逐一核对 12 个职业在 2~5 级解锁的核心特性，自动数值型（野蛮人快速移动、武僧无甲移动/气点数、游荡者偷袭骰、吟游诗人全才）接入对应派生数值计算；选择型且影响已显示数值的（游荡者/吟游诗人的专精、术士的超魔法）登记为已知缺陷 `BUG-003`/`BUG-004`，延期处理；确定 4 个代表性验收样例（侏儒法师、半兽人圣骑士、提夫林游荡者、矮人武僧），对应 `REQ-018`。详见 [Phase 04 实际交付](development/phase-04-level-range-2-5.md#实际交付)。
- **开发** 登记 [`BUG-003`](development/buglist.md#bug-003)（`Deferred`，P1）和 [`BUG-004`](development/buglist.md#bug-004)（`Deferred`，P2）：分别是游荡者/吟游诗人的"专精"（会改变已显示的技能检定数值）和术士的"超魔法"（不影响任何已显示数值，优先级更低）未接入计算/未实现选择交互。`PHASE-04` 文档同步补充链接。

- **开发** 确认 `TASK-032`（填卡表单接入等级相关的法术选择）已随 `TASK-031` 一并交付：法术池数据模型改成按最高可选环阶过滤后，表单必须同时改成按这个过滤结果渲染，两者是同一处代码改动，无法拆成两次独立提交。`TASK-032` 要求的人工测试已在 `TASK-031` 交付时用 Playwright 核对过，单元测试对应 `CharacterCreationForm.test.tsx` 的 5 个用例。`PHASE-04` 任务拆解表同步标记 `TASK-032` 为"已完成"。详见 [Phase 04 实际交付](development/phase-04-level-range-2-5.md#实际交付)。
- **开发** 登记 [`BUG-002`](development/buglist.md#bug-002)（`Deferred`，P2）：法术数据按"职业持有候选 id 列表"组织，每个法术 id 要在所有能选它的职业文件里各列一次，新增法术或新增职业候选时要改多处；`TASK-031` 给圣骑士补充 2 条法术时实际碰到这个重复维护成本。讨论后决定延期，不影响任何玩家可见功能，适合后续集中安排时间单独重构（法术数据改成自带候选职业标注，职业文件的法术池通过筛选得到）。`PHASE-04` 文档同步补充链接。

### 2026-12-21

- **开发** 完成 `TASK-031`（扩展法术池数据模型支持多环阶、随等级变化的数量与游侠/圣骑士）：`SpellPoolRule.count` 改用新的 `SpellCountRule` 联合类型（固定值/已知表格/等级+调整值/半等级+调整值 四种形状，覆盖 8 个施法职业在 1~5 级的所有数量算法）；法术池从"按环阶分别设置独立字段"改成"1~3 环合并成一个池子，按角色当前最高可选环阶过滤显示"，更贴近 SRD 规则本身（已知/已准备数量是跨环阶合计，不是按环阶拆分）；游侠、圣骑士新增为施法职业（半血统，2 级起）。`CharacterDraft.chosenLevel1Spells` 改名为 `chosenSpells`。对应 `REQ-017`。详见 [Phase 04 实际交付](development/phase-04-level-range-2-5.md#实际交付)和[计划偏差](development/phase-04-level-range-2-5.md#计划偏差与延期事项)。
- **开发** 完成 `TASK-030`（整理 2 环、3 环法术数据）：新增 52 条 2 环法术、42 条 3 环法术（`src/rules/spells/level2.ts`/`level3.ts`），对照官方 SRD 5.1 原文核实；游侠、圣骑士各自新增 1 条专属 1 环法术（猎人印记、神恩术），1 环法术总数从 47 条变成 49 条；`Spell.level` 类型扩展支持 2/3 环，对应 `REQ-017`。研究过程中额外核实了法术位格数、已知/准备数公式、戏法数量随等级增长的规律，记录供 `TASK-031` 使用，其中发现邪术师的魔契魔法法术位结构和其他职业不同（整体升级到最高环阶，不叠加），现有数据模型需要为此扩展。详见 [Phase 04 实际交付](development/phase-04-level-range-2-5.md#实际交付)。
- **开发** 完成 `TASK-029`（实现 4 级属性加值提升 ASI 交互）：`CharacterDraft` 新增 `abilityScoreImprovement` 字段（2 个槽位，支持"同一属性 +2"或"两项属性各 +1"），填卡表单在等级 ≥ 4 时渲染 ASI 选择区，选项按属性最终值不超过 20 的规则禁用，`validateDraft` 新增 `missingASICount` 校验，对应 `REQ-016`。详见 [Phase 04 实际交付](development/phase-04-level-range-2-5.md#实际交付)。
- **开发** 完成 `TASK-028`（生命值与熟练加值随等级计算）：`calculateHitPoints` 新增 `level` 参数，2~5 级按 SRD 固定值选项（生命骰平均数向上取整）逐级增长；`deriveCharacterSheet` 删掉写死的 1 级常量，改用角色实际等级驱动熟练加值和生命值计算，对应 `REQ-016`。详见 [Phase 04 实际交付](development/phase-04-level-range-2-5.md#实际交付)。
- **开发** 完成 `TASK-027`（开放等级选择，扩展角色草稿数据结构）：`CharacterDraft` 新增 `level` 字段（默认 1 级，向后兼容旧存档），填卡表单的等级从固定展示"1"改成 1~5 的下拉选择，对应 `REQ-015`。本任务只开放选等级和存草稿，生命值/熟练加值/ASI/法术随等级变化留给后续任务。详见 [Phase 04 实际交付](development/phase-04-level-range-2-5.md#实际交付)。
- **产品** 建立 `PHASE-04` 文档（[Phase 04](development/phase-04-level-range-2-5.md)），拆解 `TASK-027`~`TASK-034`：开放等级选择、生命值与熟练加值随等级计算、4 级 ASI 交互、整理 2/3 环法术数据、扩展法术池数据模型（含游侠/圣骑士新增为施法职业）、填卡表单接入等级相关法术选择、梳理职业特性计算范围并确定验收样例、执行验收。`docs/development/timeline.md`、`roadmap.md` 同步链接到新文档。
- **产品** 正式评审确认 `PHASE-04` PRD：分配 `REQ-015`（等级范围开放，取代 `REQ-002` 的等级限制）、`REQ-016`（等级相关数值计算范围：生命值/熟练加值/ASI）、`REQ-017`（法术环阶与法术位扩展，含游侠/圣骑士从 2 级起纳入施法职业）、`REQ-018`（职业特性计算范围：自动数值型接入计算，选择型延期登记缺陷），登记到[需求与验收追踪表](traceability.md)（新增 `AC-021`~`AC-024`，状态"待验收"）。范围限定 2~5 级、单一职业模型，不做多重职业和专长替代 ASI。PRD 状态保持"已确认"（版本 4.0）。详见 [PRD](PRD.md#phase-04-已确认的评审结论)。
- **产品** `PHASE-03`（完整法术机制）正式验收通过：用户复核 `TASK-026` 的 Agent 自测证据（三个样例职业在真实浏览器里走完建卡→核对流程的截图）后确认，`AC-018`~`AC-020` 状态改为"已验收"，`PHASE-03` 文档状态改为"已验收"，`docs/development/roadmap.md`、`docs/development/timeline.md` 同步更新。`PHASE-00`~`PHASE-03` 全部验收完成，下一步是规划后续 Phase 方向。详见 [Phase 03](development/phase-03-full-spellcasting.md)、[Roadmap](development/roadmap.md) 和 [开发进度](development/timeline.md)。

### 2026-12-18

- **开发** 执行 `TASK-026`（`AC-018`~`AC-020` 验收）：用样例 D/E/F（法师/吟游诗人/牧师）在真实浏览器（Playwright 驱动的无头浏览器）里各自走完建卡→核对完整流程，三项验收的功能均符合预期。过程中发现并当场修复一处真实 CSS 缺陷：法术筛选弹窗里当前选中的筛选按钮文字不可见（`.filterRow button` 选择器优先级覆盖了 `.filterActive`，背景和边框被重置成透明/默认色，只剩白色文字叠在浅色背景上）。三项验收结果已记录到 Phase 文档，状态暂标"待验收"，等待用户/维护角色复核后正式确认。详见 [Phase 03 验收场景和验证方法](development/phase-03-full-spellcasting.md#验收场景和验证方法)。
- **产品** 修订 `REQ-014`：`TASK-023` 的法术选择浮层人工核对后，从参考 Daggerheart 社区车卡器做的贴底部抽屉改成居中弹窗（筛选按钮 + 勾选列表的交互机制不变，只改外层容器定位和动画）。PRD 对应小节文字同步更新（版本 3.0 → 3.1），不新增 `REQ-NNN` 编号。详见 [PRD](PRD.md#phase-03-已确认的评审结论) 和 [Phase 03 计划偏差](development/phase-03-full-spellcasting.md#计划偏差与延期事项)。
- **开发** 完成 `TASK-025`（确定并实现代表性验收样例）：确定 3 个覆盖 `REQ-013` 三种法术池子机制的样例（精灵法师/法术书型、龙裔吟游诗人/已知型、矮人牧师/全清单型），与 `PHASE-02` 用过的组合不重复，新增对应单元测试逐项核对计算结果，并把样例写入 `AC-018`/`AC-019`/`AC-020` 的验收场景定义。详见 [Phase 03 验收场景和验证方法](development/phase-03-full-spellcasting.md#验收场景和验证方法)。
- **开发** 完成 `TASK-024`（核对页面展示已选法术）：`deriveCharacterSheet` 的 `spellcasting` 字段新增 `cantrips`/`level1Spells`，把已选法术 id 解析成完整记录，并入核对页面已有的"施法"区块纯文字展示，对应 `REQ-013`/`REQ-014` 的讨论结论（具体位置不强制，留到后续 UI 重新设计时再调整）。详见 [Phase 03 实际交付](development/phase-03-full-spellcasting.md#实际交付)。
- **开发** 完成 `TASK-023`（实现法术选择的抽屉浮层交互）的代码部分：新增 `SpellDrawer` 组件（筛选按钮 + 勾选列表），`CharacterCreationForm.tsx` 为施法类职业渲染戏法/1 环法术两个抽屉，`CharacterDraft` 新增 `chosenCantrips`/`chosenLevel1Spells`，`validateDraft` 扩展法术数量校验，对应 `REQ-014`。新增 71 条法术名称和 8 个法术学派的中文翻译。状态标记"待验收"：本环境没有无头浏览器工具，浮层的真实视觉效果留给 `TASK-026` 执行 `AC-020` 验收时在浏览器里实际检查。详见 [Phase 03 已知缺陷](development/phase-03-full-spellcasting.md#已知缺陷与后续工作)。
- **开发** 完成 `TASK-022`（扩展职业数据支持法术池与选择数量）：`CharacterClass` 新增 `spellSelection` 字段（`SpellPoolRule`：池子 + 数量，数量支持固定值或按施法属性调整值缩放），把 SRD 法术书/已知/全清单三种机制统一成"选 N 个"，对应 `REQ-013`。新增 `resolveSpellCount` 帮助函数处理缩放计算。6 个 1 级施法职业的法术池对照官方 SRD 每职业法术数量核对。详见 [Phase 03 实际交付](development/phase-03-full-spellcasting.md#实际交付)。
- **开发** 完成 `TASK-021`（整理 1 环法术数据）：新增 47 条去重后的 1 环法术数据（`src/rules/spells/level1.ts`），对照官方 SRD 5.1 PDF 原文核实字段，对应 `REQ-012`。详见 [Phase 03 实际交付](development/phase-03-full-spellcasting.md#实际交付)。
- **开发** 完成 `TASK-020`（设计法术数据类型并整理戏法数据）：新增 `Spell` 类型（`src/rules/types.ts`），整理 24 条戏法数据（`src/rules/spells/cantrips.ts`），对照官方 SRD 5.1 PDF 原文核实字段，对应 `REQ-012`。法术数据改按"戏法/1 环"分文件存数组，不沿用种族/职业/背景"一个内容一个文件"的组织方式（法术数量大、字段结构统一，更接近 `skills.ts` 的组织方式）。`PHASE-03` 状态改为"进行中"。详见 [Phase 03 实际交付](development/phase-03-full-spellcasting.md#实际交付)。
- **产品** 建立 `PHASE-03` 文档（[Phase 03](development/phase-03-full-spellcasting.md)），拆解 `TASK-020`~`TASK-026`：设计法术数据类型并整理戏法数据、整理 1 环法术数据、扩展职业数据支持法术池与选择数量、实现法术选择的抽屉浮层交互、核对页面展示已选法术、确定代表性验收样例、执行 `AC-018`~`AC-020` 验收。`docs/development/timeline.md`、`roadmap.md` 同步链接到新文档。
- **产品** 正式评审确认 `PHASE-03` PRD：分配 `REQ-012`（法术清单范围）、`REQ-013`（施法机制与法术位范围）、`REQ-014`（法术选择填卡交互），登记到[需求与验收追踪表](traceability.md)（新增 `AC-018`~`AC-020`，状态"待验收"）。法术清单对照官方 SRD 5.1 原文核实为 71 条（24 戏法 + 47 条 1 环法术）；施法机制统一简化成"从法术池子选 N 个"；法术选择用抽屉浮层交互（参考 Daggerheart 社区车卡器 `RidRisR/DaggerHeart-CharacterSheet` 的"领域卡抽屉"设计）；验收样例选定法师、吟游诗人、牧师。PRD 状态改为"已确认"（版本 3.0）。详见 [PRD](PRD.md#phase-03-已确认的评审结论)。
- **产品** 建立 `PHASE-03` 的 PRD 草稿：在 `PHASE-02` 已有的"会施法"标记基础上，开放完整的法术选择，范围限定 1 级（戏法 + 1 环法术，覆盖全部 6 个 1 级施法职业）。讨论结论：收录 SRD 1 级法术全集（不做精简清单）；施法方式参考 Foundry VTT `dnd5e` 系统的建模思路，统一简化成"从法术池子选 N 个"，复用 `SkillChoice` 模式，不照搬法术书/已知/全清单三套机制；法术位只做静态展示，不做动态消耗/重置追踪；验收样例挑 3 个代表覆盖三种法术池子来源。`docs/development/roadmap.md` 登记 `PHASE-03`（状态"待做"）。详见 [PRD](PRD.md#phase-03-已确认的评审结论) 和 [Roadmap](development/roadmap.md)。
- **开发** 登记 [`BUG-001`](development/buglist.md#bug-001)（`Deferred`，P1）：半精灵（Half-Elf）"任选两项不同属性各 +1"和"任选两项技能熟练"这两项选择类加成未计入自动计算，`TASK-012` 期间已发现，讨论后决定延期到后续 Phase 集中扩展规则数据模型时一并处理，当前通过房规手动覆盖功能（`REQ-007`）兜底。`PHASE-02` 文档同步补充链接（版本 1.1）。详见 [`docs/development/buglist.md`](development/buglist.md)。

### 2026-12-17

- **技术** 修复 `develop`→`main` 发布合并的历史冲突问题：`v0.1.0` 发布时用 squash merge 把 `develop` 的历史压成了 `main` 上的一个提交，导致两条分支的祖先关系断开；`v0.2.0` 发布时再次合并 `develop` 触发了 18+ 个文件的虚假 add/add 冲突。处理方式：关闭 `main` 分支的"线性历史"限制、开启仓库级"允许 merge commit"，发布 PR 改用普通 merge commit 保留祖先关系（`develop` 自身的分支保护规则未改动）；用一次性的 `release/v0.2.0` 分支解决冲突，验证合并后的文件树和 `develop` 实际内容逐字节一致。第一次合并（PR #35）实际落地的还是单亲提交——仓库设置开放了 merge commit 选项后，网页合并按钮默认选中的仍是 squash，没有达到保留祖先关系的目的；发现后又提交了一个内容无变化、只接血缘关系的 merge commit（PR #36，合并时在命令行显式指定 `--merge` 而不是用网页按钮），确认 `develop` 当前提交已经成为 `main` 的祖先。更新 [`docs/development/git-workflow.md`](development/git-workflow.md) 的合并策略：feature/fix/docs 分支合并进 `develop` 继续用 squash merge，`develop` 合并进 `main` 的发布 PR 改用普通 merge commit，且要在命令行里明确选择合并方式，不依赖网页按钮的默认选项。此后的发布不再需要这个一次性分支。
- **产品** `PHASE-02`（扩大种族/职业范围）正式验收通过：`TASK-012`~`TASK-019` 全部完成，`AC-014`~`AC-017` 全部已验收。`PHASE-02` 文档状态改为"已验收"（版本 1.0），`docs/development/roadmap.md`、`docs/development/timeline.md` 同步更新。下一步：规划后续 Phase 方向（完整法术机制、等级范围等待评审问题）。详见 [Phase 02](development/phase-02-expand-race-class.md)、[Roadmap](development/roadmap.md) 和 [开发进度](development/timeline.md)。
- **产品** 完成 `TASK-019`（执行验收场景并记录证据）：用 3 个代表性样例（龙裔+术士+贵族、精灵+游侠+信徒、半身人+法师+贵族）在浏览器里实际走完建卡→核对→打印流程，`AC-014`~`AC-017` 全部"已验收"。`PHASE-02` 的 `TASK-012`~`TASK-019` 全部完成，Phase 状态改为"待验收"，等待维护角色确认是否正式标记为"已验收"。详见 [Phase 02 验收场景和验证方法](development/phase-02-expand-race-class.md#验收场景和验证方法)。
- **开发** 人工核对 `TASK-017` 版式后发现并修复两处真实缺陷：（1）打印预览/导出 PDF 时技能检定表格整段跳到第 2 页、其余栏在第 1 页留出大片空白——CSS Grid 在打印分页时的已知缺陷，修复为打印时把分区容器降级成普通块级流式布局，屏幕核对仍保留网格分区；（2）核对页面（屏幕）"属性值"栏和"豁免检定"栏文字互相穿插——表格默认按内容自然宽度分配列宽，数值输入框+计算依据文字超出了窄列的网格轨道宽度导致横向溢出，修复为给表格加 `table-layout: fixed` 并给输入框限定固定宽度。两轮都是先经人工核对发现问题、确认修复后才算完成，延续 `PHASE-01` `TASK-009`"没有人工验证就不能认为'修好了'"的教训。`TASK-017` 状态改为"已完成"。详见 [Phase 02 实际交付](development/phase-02-expand-race-class.md#实际交付)。
- **开发** 完成 `TASK-018`（确定并实现代表性验收样例）：确定 3 个覆盖不同特性类型的样例（龙裔+术士+贵族、精灵+游侠+信徒、半身人+法师+贵族），不穷举全部 9×12 组合，新增对应单元测试逐项核对计算结果，并把样例写入 `AC-014`/`AC-015`/`AC-017` 的验收场景定义，替换掉原来的占位文字。详见 [Phase 02 验收场景和验证方法](development/phase-02-expand-race-class.md#验收场景和验证方法)。
- **开发** 完成 `TASK-017`（重做核对/交付页面版式）的代码部分：`CharacterReview.tsx` 从一长串纵向表格改成参照官方角色卡第一页的 4 个分区（CSS Grid），对应 `REQ-010`。状态标记"待验收"：本环境没有无头浏览器工具可以做打印预览截图人工核对，真实版式效果留给 `TASK-019` 执行 `AC-016` 验收时在浏览器里实际检查。详见 [Phase 02 已知缺陷](development/phase-02-expand-race-class.md#已知缺陷与后续工作)。
- **开发** 完成 `TASK-016`（实现施法标记与派生数值）：`CharacterClass` 新增 `spellcastingAbility` 字段，新增 `calculateSpellSaveDC`/`calculateSpellAttackBonus`，核对视图按职业显示"施法"区块（施法关键属性、施法豁免 DC、施法攻击加值），不做法术位管理，对应 `REQ-009`。实施前发现圣骑士、游侠的 Spellcasting 特性在 2014 规则里要到 2 级才获得，1 级角色实际不具备施法标记，与 `TASK-013` 的子职业时机问题同一类；本轮 1 级施法职业实际是牧师、德鲁伊、术士、邪术师、法师、吟游诗人 6 个，不是 PRD 文本里的 7 个，不算需求冲突，详见 [Phase 02 计划偏差](development/phase-02-expand-race-class.md#计划偏差与延期事项)。
- **开发** 完成 `TASK-015`（扩展计算引擎支持新特性）：属性加成、生命骰、豁免/技能熟练等数值类特性在 `TASK-014` 接入选中种族/职业后已自动生效；本任务补上种族速度（新增 `calculateSpeed`）进入计算依据结构，以及种族/职业特性作为纯文字列表展示（新增"种族与职业特性"栏目），对应 `REQ-011`。新增 54 条 `traitTexts` 中文翻译，并发现部分特性文案含英文句号会被 i18next 默认的 key 分隔符错误拆分，改为直接读取翻译资源对象而不经过 `t()` 的嵌套键解析。详见 [Phase 02 实际交付](development/phase-02-expand-race-class.md#实际交付)。
- **开发** 完成 `TASK-014`（扩展填卡表单支持种族/职业选择）：种族、职业、背景从固定文字展示改为 `<select>` 下拉选择，覆盖全部 9 种族/12 职业，对应 `REQ-008`、`REQ-010`。实施前发现一个遗留的文档-代码不一致：PRD 和 `ADR-0001` 都假设 Acolyte 背景数据已经存在，但 `PHASE-01` 实际只实现了 Noble，Acolyte 从未真正写过数据文件；顺带补上 `src/rules/backgrounds/acolyte.ts`（SRD 5.1，`CC-BY-4.0`），不算需求变化。`CharacterDraft` 新增 `ancestryId`/`classId`/`backgroundId` 字段并处理旧版本存档的兼容默认值。详见 [Phase 02 实际交付](development/phase-02-expand-race-class.md#实际交付)和[计划偏差](development/phase-02-expand-race-class.md#计划偏差与延期事项)。
- **开发** 完成 `TASK-013`（整理新增职业规则数据）：新增野蛮人、牧师、德鲁伊、战士、武僧、圣骑士、游侠、盗贼、术士、邪术师、法师 11 个职业数据（`src/rules/classes/`），对应 `REQ-008`。发现一个规则细节：2014 规则里大多数职业的子职业要到 2~3 级才选择，只有牧师、术士、邪术师在 1 级就选定子职业；因此 `REQ-008` 列出的"唯一子职业"在 1 级角色卡上只对这三个职业可见，其余职业的子职业效果本来就不会在 1 级出现，不算需求冲突，详见 [Phase 02 计划偏差](development/phase-02-expand-race-class.md#计划偏差与延期事项)。详见 [Phase 02](development/phase-02-expand-race-class.md)。
- **开发** 完成 `TASK-012`（整理新增种族规则数据）：新增龙裔、矮人（山地矮人）、精灵（高等精灵）、侏儒（石巧侏儒）、半精灵、半兽人、半身人（轻足半身人）、提夫林 8 个种族数据（`src/rules/ancestries/`），对应 `REQ-008`。发现一个数据模型缺口：半精灵"任选两项属性各 +1"和"任选两项技能熟练"是玩家选择项，当前数据模型无法表达，暂时只记保底加值，选择类加成留给玩家通过房规手动覆盖功能自行计入，详见 [Phase 02 已知缺陷与后续工作](development/phase-02-expand-race-class.md#已知缺陷与后续工作)。`PHASE-02` 状态改为"进行中"。详见 [Phase 02](development/phase-02-expand-race-class.md)。
- **产品** 建立 `PHASE-02` 文档（[Phase 02](development/phase-02-expand-race-class.md)），拆解 `TASK-012`~`TASK-019`：整理新增种族/职业规则数据、扩展填卡表单和计算引擎、实现施法标记、重做核对/交付页面版式、确定代表性验收样例、执行 `AC-014`~`AC-017` 验收。`docs/development/timeline.md`、`roadmap.md` 同步链接到新文档。
- **产品** 正式评审确认 `PHASE-02` PRD：分配 `REQ-008`（角色数据范围扩大）、`REQ-009`（法术系统范围）、`REQ-010`（核对与交付版式）、`REQ-011`（计算引擎扩展范围），登记到[需求与验收追踪表](traceability.md)（新增 `AC-014`~`AC-017`，状态"待验收"）。法术系统本轮只做"会施法"标记和派生数值，不做法术位管理；核对/交付页面版式参照官方角色卡第一页分区布局；计算引擎只覆盖数值类特性，非数值特性仅做文字展示（参考 Daggerheart 社区车卡器 `derive.ts` 的设计）。`REQ-002`（起始等级）延续适用于 `PHASE-02`，不新增编号。PRD 状态改为"已确认"（版本 2.0）。详见 [PRD](PRD.md#phase-02-已确认的评审结论)。
- **产品** 发布 `v0.1.0`：把 `develop` 合并到 `main` 并打 annotated tag，GitHub Release 锁定 `PHASE-00`（`AC-007`、`AC-008`）和 `PHASE-01`（PRD 版本 1.0，`AC-009`~`AC-013`）的验收快照。详见 [GitHub Release](https://github.com/fxy1699/dndsheet/releases/tag/v0.1.0)。
- **产品** 建立 `PHASE-02` 的 PRD 草稿：在首版固定组合基础上，开放 2014 规则 SRD 范围内的全部 9 个种族和 12 个职业（各限定 SRD 收录的唯一子职业），背景范围不扩大，继续只有 Acolyte 和 Noble。列出待评审问题，其中法术系统（本轮新增 7 个施法职业，`PHASE-01` 完全没有法术机制）是最大的未知项。`docs/development/roadmap.md` 登记 `PHASE-02`（状态"待做"）。详见 [PRD](PRD.md#phase-02-已确认的评审结论) 和 [Roadmap](development/roadmap.md)。
- **产品** `PHASE-01`（首版车卡）正式验收通过：`TASK-001`~`TASK-011` 全部完成，`AC-009`~`AC-013` 全部已验收，验收清单里"检查必填项缺失提示"的已知缺口已补上。`PHASE-01` 文档状态改为"已验收"（版本 1.0），`docs/development/roadmap.md` 同步更新。下一步：评估是否发布一个产品版本，以及规划后续 Phase 方向。详见 [`PHASE-01`](development/phase-01-character-sheet-mvp.md)、[Roadmap](development/roadmap.md) 和 [开发进度](development/timeline.md)。
- **产品** `PHASE-01` 任务全部完成：`TASK-001`~`TASK-011`，`AC-009`~`AC-013` 全部已验收（`AC-009`/`AC-010`/`AC-012`/`AC-013` 由维护角色在浏览器里按验收步骤实际核对，`AC-011` 另有人工打印预览和导出 PDF 的证据）。`PHASE-01` 状态改为"待验收"，等待维护角色确认 Phase 整体是否可以正式标记为"已验收"；已知缺口：文档规范验收清单里"检查必填项缺失提示"首版没有对应场景，记为后续事项。详见 [`PHASE-01`](development/phase-01-character-sheet-mvp.md)、[需求与验收追踪表](traceability.md) 和 [Roadmap](development/roadmap.md)。
- **开发** 补上验收清单里"检查必填项缺失提示"的缺口：新增 `src/features/character-creation/validation.ts`，校验六项基础属性值和吟游诗人技能选择（需选满 3 项）；不通过时展示提示文案，"去核对"按钮禁用。顺带修了一个潜在 bug：清空属性值输入框原本会被静默转成 0，现在判定为"缺失"。详见 [`PHASE-01`](development/phase-01-character-sheet-mvp.md)。
- **开发** 完成 `TASK-010`（Fan Content Policy 法律声明）：新增 `src/LegalNotice.tsx`，在填卡和核对页面常驻展示"本产品为非官方内容……未经 Wizards of the Coast 认可或赞助"，不随导航按钮一起在打印时隐藏（落实 [ADR-0001](architecture/decisions/0001-dnd-rule-content-sourcing.md)）。详见 [`PHASE-01`](development/phase-01-character-sheet-mvp.md)。

### 2026-12-16

- **开发** 完成 `TASK-009`（打印交付样式）的代码部分：新增 `@media print` 规则，打印时隐藏导航按钮、去掉宽度限制、避免表格行跨页断开；可编辑输入框打印时换成纯文本复制，避免浏览器打印 `<input>` 实时值不可靠的问题；补充"打印"按钮（落实 `REQ-005`）。人工打印预览检查发现中文在打印/导出 PDF 中完全空白、排版错位的真实缺陷：原因是 Chrome/WebKit 把系统字体打印成 PDF 时经常丢失中文字形，不是字体名单问题（第一次诊断猜错了，没验证就改代码，教训记入 Phase 文档）；改用 Web 字体（Noto Sans SC）并在打印前等待字体加载完成后解决，人工重新检查打印预览和导出的 PDF，中文正常显示、排版整齐，`TASK-009` 和 `AC-011` 均已验收。详见 [`PHASE-01`](development/phase-01-character-sheet-mvp.md)。
- **开发** 完成 `TASK-008`（房规手动覆盖与标记）：`CharacterDraft` 新增 `overrides` 字段并随自动保存持久化；核对视图每个数值可手动改写，改动后标记"（手动调整，系统计算为 X）"，不直接覆盖系统计算结果，改回原值自动清除标记（落实 `REQ-007`）。详见 [`PHASE-01`](development/phase-01-character-sheet-mvp.md)。

### 2026-12-15

- **技术** 补充代码风格约束：TypeScript 开启 `strict` 模式，新增 Prettier（`.prettierrc.json`，不处理 `docs/` 下的 Markdown）和 `.editorconfig`，CI 的 `build` 检查新增 `pnpm format:check`。详见 [Git 协作规范](development/git-workflow.md#当前阶段的简化)。
- **技术** 明确代码标识符和注释统一用英文，`docs/` 文档保持中文；页面上的用户文案保持中文，引入 i18next + react-i18next 作为国际化基础设施（`src/i18n/`），首版只提供 `zh-CN` 一种语言资源，不扩大 PRD 已确认的范围。详见 [ADR-0002 Amendment](architecture/decisions/0002-frontend-tech-stack.md#amendment)。
- **开发** 完成 `TASK-007`（核对视图）：新增 `src/features/character-review/`，展示属性值、豁免、技能（标出熟练）、生命值、护甲等级、先攻、被动感知，每项都带计算依据（落实 `REQ-004`）。顺带重构已合并的 `TASK-004` 计算引擎：`CalculationStep` 从拼好的英文字符串改成 `sourceKey`/`sourceParams`，由 UI 层用 i18next 翻译，不再在计算层硬编码英文展示文案。详见 [`PHASE-01`](development/phase-01-character-sheet-mvp.md)。
- **开发** 完成 `TASK-006`（本地自动保存与恢复）：新增 `src/storage/characterDraft.ts`，用固定 key 的 `localStorage` 保存一份进行中草稿（落实 `REQ-006`），表单变化时自动写入，页面重新打开时自动恢复；读取时校验数据形状，损坏或非法数据走默认值而不是崩溃。详见 [`PHASE-01`](development/phase-01-character-sheet-mvp.md)。
- **开发** 完成 `TASK-005`（填卡表单）：新增 `src/features/character-creation/`，规则版本选择（2024 可见但禁用，标注"待开放"，解决 `REQ-001`/`REQ-003` 在实现层面的矛盾）、等级/种族/职业/背景固定为首版样例、基础属性值输入、吟游诗人技能任选 3 项。页面文案通过 i18next 译成中文。替换 `TASK-001` 的占位页面；测试环境补上 `afterEach(cleanup)`。详见 [`PHASE-01`](development/phase-01-character-sheet-mvp.md)。
- **开发** 完成 `TASK-004`（计算引擎）：新增 `src/calculator/`（纯函数），覆盖属性值、属性调整值、熟练加值、豁免检定、技能检定、生命值、护甲等级、先攻、被动感知，每项结果都带计算依据分项（落实 `REQ-004`）；新增 `src/rules/skills.ts`（技能与属性映射表）。测试用首轮验收样例角色验证计算结果和依据。详见 [`PHASE-01`](development/phase-01-character-sheet-mvp.md)。
- **开发** 完成 `TASK-003`（首轮验收样例规则数据）：人类种族、吟游诗人 1 级职业数据、贵族背景数据，字段对照 SRD 5.1/2014 PHB 人工核对；贵族背景特性描述改写措辞，不照搬 PHB 原文。新增测试校验每条数据的 `license` 字段和关键字段正确性。详见 [`PHASE-01`](development/phase-01-character-sheet-mvp.md)。
- **技术** 调整规则数据目录组织方式：参考同类开源项目做法（Foundry VTT 官方系统只收 SRD 内容、5etools 用字段标注来源），放弃按授权来源分目录（`srd/`/`fan-content/`），改为按内容类型分目录（`ancestries/`/`classes/`/`backgrounds/`），靠每条数据的 `RuleSource` 字段标注授权来源。详见 [ADR-0001 Amendment](architecture/decisions/0001-dnd-rule-content-sourcing.md#amendment)。
- **开发** 完成 `TASK-002`（规则数据结构设计）：新增 `src/rules/types.ts`，定义 `RuleSource`、`Ancestry`、`CharacterClass`、`Background` 等类型，约定按授权来源分开存放目录（`src/rules/srd/`、`src/rules/fan-content/`），落实 [ADR-0001](architecture/decisions/0001-dnd-rule-content-sourcing.md)。详见 [`PHASE-01`](development/phase-01-character-sheet-mvp.md)。
- **开发** 完成 `TASK-001`（项目骨架）：按 [ADR-0002](architecture/decisions/0002-frontend-tech-stack.md) 用 `pnpm create vite` 搭建 Vite + React + TypeScript 项目，样式用 CSS Modules，新增根目录 `README.md`。同时引入 Vitest + React Testing Library 作为测试框架（骨架阶段就需要，不等到后续任务再补）。`PHASE-01` 状态由"待做"更新为"进行中"。CI 新增 `build` 检查（`pnpm install`/`lint`/`test`/`build`），详见 [Git 协作规范](development/git-workflow.md#当前阶段的简化) 和 [`PHASE-01`](development/phase-01-character-sheet-mvp.md)。
- **技术** 建立 [ADR-0002](architecture/decisions/0002-frontend-tech-stack.md)：前端技术栈选型为 Vite + React + TypeScript + pnpm + CSS Modules，纯前端无后端，不采用 Next.js（维护者倾向以后单独维护后端，不需要把后端能力并入同一个前端项目）。`PHASE-01` 的任务拆解（`TASK-001`~`TASK-011`）已完成，覆盖项目骨架、规则数据结构、计算引擎、填卡/核对/打印/房规覆盖/法律声明和验收执行。详见 [`PHASE-01`](development/phase-01-character-sheet-mvp.md)。
- **技术** 建立 [ADR-0001](architecture/decisions/0001-dnd-rule-content-sourcing.md)：D&D 规则资料来源与授权。调研发现 2014 规则 SRD 5.1 只收录 Acolyte 一个背景，2024 规则 SRD 5.2.1 只收录 Acolyte/Criminal/Sage/Soldier 四个背景，首轮验收样例使用的"贵族"（Noble）背景在两版 SRD 中都不存在。决策：保留"贵族"背景，依据 Wizards of the Coast 的 Fan Content Policy 使用（非商业、免费、标注未经 WotC 认可、许可可随时被收回）。影响：项目只要包含这部分内容就不能整体转为闭源或收费，规则数据需要按授权来源分开管理。详见 [`PHASE-01`](development/phase-01-character-sheet-mvp.md) 和 [`CONTRIBUTING.md`](../CONTRIBUTING.md#许可证)。

### 2026-12-14

- **产品** `PHASE-01` 的 PRD 评审结论正式确认（版本 1.0），形成可执行的需求和验收基线：登记 `REQ-001`~`REQ-007`（规则版本、起始等级、角色数据范围、计算范围、交付格式、草稿处理、房规处理）和 `AC-009`~`AC-013` 到[需求与验收追踪表](traceability.md)，建立 [`PHASE-01`](development/phase-01-character-sheet-mvp.md) 文档，并同步 [Roadmap](development/roadmap.md) 和 [开发进度](development/timeline.md)。下一步是 `PHASE-01` 的任务拆解，开始前需先确认 D&D 规则资料的来源、版本和授权细节。
- **流程** 确认项目代码使用 [GPL-3.0](../LICENSE)（新增 `LICENSE` 文件，使用 FSF 官方文本），D&D SRD 规则内容单独使用 CC BY 4.0（2014 规则 SRD 5.1 和 2024 规则 SRD 5.2 均可采用），两者互相独立。已知影响：当前只要求 DCO、不要求 CLA，接受外部贡献后若要整体转为闭源，需要征得每位贡献者同意。详见 [`CONTRIBUTING.md`](../CONTRIBUTING.md#许可证)。
- **流程** 明确项目开源许可证的选择依赖 D&D SRD 规则资料授权条款的调研结果，暂不单独确定许可证，避免和规则资料授权要求冲突。调研事项详见 [PRD](PRD.md) 和 [文档规范](documentation-guide.md)，贡献指南说明见 [`CONTRIBUTING.md`](../CONTRIBUTING.md#许可证)。
- **流程** 建立 [Git 协作规范](development/git-workflow.md)：简化版 Git-flow（`main` + `develop` + 短期 `feature/*`、`fix/*`、`docs/*` 分支，不单独设 release 或 hotfix 分支），所有贡献者统一走 Fork + Pull Request，commit 信息采用 Conventional Commits，合并统一使用 squash merge。个人开发阶段简化审核人数和 CI 要求，团队协作后再补充。详见 [文档规范](documentation-guide.md) 和 [AGENTS.md](../AGENTS.md)。
- **流程** 建立 [`CONTRIBUTING.md`](../CONTRIBUTING.md) 贡献指南，并在 [Git 协作规范](development/git-workflow.md#dco-签名) 和 PR 模板中要求每个提交带 DCO 签名（`git commit -s`）。项目开源许可证尚未确定，贡献指南中注明确定前提交 PR 视为同意按最终许可证授权。
- **流程** 明确暂不建立 `CODEOWNERS` 文件，等团队组建、出现多人分模块负责时再建立并补充到分支保护规则。详见 [Git 协作规范](development/git-workflow.md#当前阶段的简化)。
- **流程** 补充 [Git 协作规范](development/git-workflow.md#分支保护规则) 的分支保护规则：`main`/`develop` 都要求走 PR、通过文档检查状态检查、保持线性历史、禁止强推和删除，且不豁免管理员，呼应所有人统一走 Fork + PR 的约定；仓库合并方式设置为只允许 squash merge。个人阶段审核人数要求为 0，团队协作后提高。
- **流程** 建立 GitHub PR 模板（`.github/pull_request_template.md`）和三类 Issue 模板（Bug 报告、需求建议、文档问题，位于 `.github/ISSUE_TEMPLATE/`），并在 [Git 协作规范](development/git-workflow.md#pr-issue-模板) 中记录对应关系；Issue 模板按需求/缺陷/技术债/待办的区分分类，关闭空白 Issue。
- **流程** 明确 [Git 协作规范](development/git-workflow.md#与-prd-版本的关系) 中产品发布版本与 PRD 版本不做数字换算：release notes 需要锁定对应的 `PHASE-NN`、PRD 版本基线和当时已验收通过的 `AC-NNN` 列表作为发布时点的历史快照，PRD 后续修改不影响已发布版本的记录。
- **流程** 明确 [Git 协作规范](development/git-workflow.md#版本号管理范围) 的版本号管理范围：当前只管理产品发布版本（tag）和各文档自身版本；子仓库/子包版本和存档数据格式版本暂不引入，待项目拆分或数据结构需要迁移时再补充。
- **流程** 补充 [Git 协作规范](development/git-workflow.md#发布方式) 的 tag 管理规则：版本号使用 SemVer，合并到 `main` 和打 tag 是两个独立动作，由维护角色判断发布时机；tag 使用 annotated 形式并同步整理独立的发布说明，发布说明与 `changelog.md` 分工不同。
- **产品** 确认首版允许玩家或 DM 手动覆盖自动计算的数值，并要求在卡面上标记为手动调整，与系统计算结果区分。PRD 待评审问题已全部完成讨论，评审结论的正式确认仍需维护角色完成。该结论仍属于 PRD 草稿评审内容，尚未形成正式需求基线。详见 [PRD](PRD.md#房规处理-req-007)。
- **产品** 确认首版需要本地自动保存和恢复草稿：玩家填卡过程中自动保存到同一浏览器本地，中途关闭后再次打开自动恢复；首版只保留一份进行中的草稿，不做多存档管理。该结论仍属于 PRD 草稿评审内容，尚未形成正式需求基线。详见 [PRD](PRD.md#草稿处理-req-006)。
- **产品** 确认首版自动计算覆盖 1 级角色通用的所有常见数值项，不局限于首轮验收样例对应的种族、职业、背景组合，为后续扩展预留计算能力；核对环节需要展示关键数值的计算依据，不只展示最终结果。该结论仍属于 PRD 草稿评审内容，尚未形成正式需求基线。详见 [PRD](PRD.md#计算范围-req-004)。
- **产品** 确认首版角色数据范围只支持首轮验收样例对应的种族、职业、背景组合（人类、吟游诗人、贵族），不开放其他选项。该结论仍属于 PRD 草稿评审内容，尚未形成正式需求基线。详见 [PRD](PRD.md#角色数据范围-req-003)。
- **产品** 确认首版交付格式使用通用打印格式，由用户在浏览器中直接打印，不由应用生成固定版式的 PDF 文件。该结论仍属于 PRD 草稿评审内容，尚未形成正式需求基线。详见 [PRD](PRD.md#交付格式-req-005)。

### 2026-12-10

- **产品** 确认首轮验收样例为 2014 规则下的 1 级人类吟游诗人，背景为贵族。该结论仍属于 PRD 草稿评审内容，尚未形成正式需求基线。详见 [PRD](PRD.md#首轮验收样例)。
- **产品** 确认首版只支持创建 1 级角色，暂不处理升级过程和多等级角色创建。该结论仍属于 PRD 草稿评审内容，尚未形成正式需求基线。详见 [PRD](PRD.md#起始等级-req-002)。
- **产品** 确认首版支持 2014 和 2024 两种规则版本。用户在创建角色卡时选择规则版本，单张角色卡全程使用同一规则，暂不支持混用。该结论仍属于 PRD 草稿评审内容，尚未形成正式需求基线。详见 [PRD](PRD.md#已确认的评审结论)。
- **流程** 建立根目录 [`AGENTS.md`](../AGENTS.md) 作为 Agent 协作入口，引用现有文档规范并统一提交前检查命令。详见 [项目文档规范](documentation-guide.md)。
- **流程** 明确新阶段先形成 PRD 草稿，再建立并确认 Roadmap，随后进行当前 Phase 的 PRD 详细评审。详见 [文档规范](documentation-guide.md) 和 [Roadmap](development/roadmap.md)。
- **流程** Roadmap 已确认，`PHASE-00` 已完成验收，`AC-007` 和 `AC-008` 已通过。下一步开始 `PHASE-01` 的 PRD 评审。详见 [Roadmap](development/roadmap.md)、[Phase 00](development/phase-00-project-foundation.md) 和 [开发进度](development/timeline.md)。
- **产品** 建立首版 PRD 讨论稿，确定「填卡、核对、交付」三个首版环节。详见 [PRD](PRD.md)。
- **流程** 建立项目文档规范、Phase 进度总览和缺陷登记规则。详见 [文档规范](documentation-guide.md)、[开发进度](development/timeline.md) 和 [缺陷记录](development/buglist.md)。
- **流程** 补充从需求评审、Phase 立项、开发、验收到交付维护的生命周期规则。详见 [文档规范](documentation-guide.md)。
- **流程** 明确重复内容使用唯一事实来源，其他文档保留摘要和链接，冲突先修正事实来源再同步依赖文档。详见 [文档规范](documentation-guide.md#重复内容与冲突处理)。
- **流程** 确认当前阶段由维护角色负责文档更新和状态确认，启用稳定编号、版本和基线，增加文档维护角色、模板和质量检查规则。建立轻量 [产品路线图](development/roadmap.md)，与只记录当前状态的 `timeline.md` 分工。D&D 规则资料来源列为后续调研事项。详见 [文档规范](documentation-guide.md)。
- **流程** 将文档规范和项目基础单独纳入 `PHASE-00`，将首版车卡保留为 `PHASE-01`。Roadmap 在 PRD 细节评审前先确认阶段关系和进入条件。详见 [Roadmap](development/roadmap.md)、[Phase 00](development/phase-00-project-foundation.md) 和 [开发进度](development/timeline.md)。

- **流程** 建立 [需求与验收追踪表](traceability.md)，集中登记 `REQ-NNN`、`AC-NNN` 及其 Phase 和事实来源入口。编号保持全项目唯一，不表达阶段顺序。同步更新 [文档规范](documentation-guide.md) 和 [Phase 00](development/phase-00-project-foundation.md)。

- **流程** 明确未进入正式基线的 PRD 草稿可以直接删除或重写，不分配稳定需求和验收编号，不在追踪表中保留历史状态。历史草稿中误写过的编号不再复用，后续编号从历史最高编号继续递增。Git 历史负责保留草稿过程，追踪表只登记正式 Phase 或正式基线中的条目。详见 [PRD](PRD.md)、[文档规范](documentation-guide.md) 和 [需求与验收追踪表](traceability.md)。
- **流程** 将文档检查脚本纳入 `PHASE-00` 的剩余任务，脚本计划放在仓库根目录的 `scripts/` 下，负责检查文档结构和交叉引用。详见 [Phase 00](development/phase-00-project-foundation.md) 和 [文档规范](documentation-guide.md)。
- **流程** 完成 `TASK-007`，建立并通过 `scripts/check-docs.py` 文档检查脚本。脚本检查 Markdown 链接、锚点、元数据、稳定编号和需求与验收追踪关系，需求确认和文档状态仍由维护角色人工确认。详见 [Phase 00](development/phase-00-project-foundation.md) 和 [文档规范](documentation-guide.md)。
- **流程** 将文档检查从临时词语黑名单改为按文档、Phase、任务、验收、ADR 和 Bug 类型校验设计好的状态枚举，并补充实际使用的 `已完成` 任务状态。详见 [文档规范](documentation-guide.md#写法与命名) 和 [文档检查脚本](../scripts/check-docs.py)。
