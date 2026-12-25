# `PHASE-08` 集中处理选择类加成缺陷与无甲防御

状态：进行中
版本：0.6
基线日期：2026-12-25
维护角色：阶段负责人
状态确认日期：待定

## 目标与范围

集中处理此前登记的三条"选择类加成"相关已知缺陷（`BUG-001`、`BUG-003`、`BUG-004`），以及 `PHASE-07` 新发现的武僧/野蛮人无甲防御缺口。`BUG-002`（法术数据组织方式，纯开发维护重构，不影响玩家可见行为）不在本轮范围，继续单独延期。本轮不引入新的通用"选择类加成引擎"：`REQ-025`/`REQ-026` 复用 `PHASE-04`/`06`/`07` 已经验证过的"计算函数接受可选修饰量参数、额外推一步计算依据"模式，不是新架构，经讨论确认不需要 ADR。

- 关联需求：`REQ-025`、`REQ-026`、`REQ-027`、`REQ-028`
- 关联验收：`AC-031`、`AC-032`、`AC-033`、`AC-034`
- 关联缺陷：[`BUG-001`](buglist.md#bug-001)、[`BUG-003`](buglist.md#bug-003)、[`BUG-004`](buglist.md#bug-004)
- PRD 基线：[`docs/PRD.md`](../PRD.md) 版本 8.0

## 原始需求和关联决策

- [`REQ-025` 种族选择类加成](../PRD.md#种族选择类加成-req-025)：`Ancestry` 类型扩展出选择类属性加成结构（半精灵任选 2 项不同属性各 +1，排除 CHA），技能熟练复用现有 `SkillChoice`；填卡表单新增对应选择交互，核对页面自动体现。
- [`REQ-026` 技能检定支持专精](../PRD.md#技能检定支持专精-req-026)：新增"从当前已熟练技能里任选 2 项"的选择交互（游荡者 1 级起、吟游诗人 3 级起），`calculateSkillCheck` 新增专精这一档（再叠加一次熟练加值）。
- [`REQ-027` 超魔法选择的文字展示](../PRD.md#超魔法选择的文字展示-req-027)：新增超魔法选项的选择交互（术士 3 级起），选中结果以文字展示，不接入计算依据。
- [`REQ-028` 武僧/野蛮人无甲防御](../PRD.md#武僧野蛮人无甲防御-req-028)：`calculateArmorClass` 新增两个特殊公式，只在未选择任何护甲时生效：武僧 10+DEX+WIS，野蛮人 10+DEX+CON（持盾仍生效）。
- [`PHASE-08` 本轮验收样例](../PRD.md#phase-08-本轮验收样例)：至少一个半精灵样例验证属性/技能选择类加成；至少一个 1 级游荡者和一个 3 级以上吟游诗人样例验证专精；至少一个 3 级以上术士样例验证超魔法展示；至少一个武僧和一个野蛮人样例验证无甲防御公式（野蛮人样例需覆盖持盾情况）。

### 本轮涉及的既有缺陷对照（用于任务拆解时核对实现是否符合缺陷登记的关闭条件，不是本文档重新定义需求）

| 缺陷 | 标题 | 关闭条件摘要 |
| --- | --- | --- |
| `BUG-001` | 半精灵的选择类属性加成和技能熟练未计入自动计算 | `Ancestry` 类型扩展出选择类加成结构，表单支持对应选择交互，半精灵核对视图能自动体现 |
| `BUG-003` | 游荡者 1 级、吟游诗人 3 级的"专精"未计入技能检定自动计算 | 新增"从已熟练技能里选 2 项"的交互，`calculateSkillCheck` 支持双倍熟练加值 |
| `BUG-004` | 术士 3 级"超魔法"的选择交互未实现 | 明确超魔法选择结果的呈现方式并实现对应选择交互 |

## 前置条件与阻塞项

- `PHASE-07` 已验收。
- PRD 评审已确认（见 `docs/PRD.md` 版本 8.0），`REQ-025`~`REQ-028` 不再阻塞实施。

## 任务拆解

| 编号 | 任务 | 产出 | 验证方法 | 状态 |
| --- | --- | --- | --- | --- |
| `TASK-048` | 种族选择类加成数据模型与填卡表单接入 | `Ancestry` 类型扩展出选择类属性加成结构，半精灵数据更新，填卡表单新增属性/技能选择交互，`deriveCharacterSheet` 接入计算依据，对应 `REQ-025`/`BUG-001` | 单元测试覆盖选择类加成的计算依据正确；人工测试核对半精灵的选择交互和核对页面展示 | 已完成 |
| `TASK-049` | 技能检定支持专精 | 新增"从已熟练技能里选 2 项"的选择交互（游荡者 1 级、吟游诗人 3 级），`calculateSkillCheck` 新增专精档位，对应 `REQ-026`/`BUG-003` | 单元测试覆盖专精技能的双倍熟练加值计算正确；人工测试核对选择交互和等级门槛 | 已完成 |
| `TASK-050` | 超魔法选择的文字展示 | 整理超魔法选项数据，新增选择交互，结果以文字展示在职业特性区块，对应 `REQ-027`/`BUG-004` | 单元测试覆盖展示内容正确；人工测试核对选择交互 | 已完成 |
| `TASK-051` | 武僧/野蛮人无甲防御 | `calculateArmorClass` 新增两个特殊公式（10+DEX+WIS / 10+DEX+CON），只在未选护甲时生效，对应 `REQ-028` | 单元测试覆盖两个职业选择护甲/无护甲/持盾各种组合下 AC 计算正确 | 已完成 |
| `TASK-052` | 确定并执行代表性验收样例 | `AC-031`~`AC-034` 的验收结果、证据和日期 | 按[验收场景和验证方法](#验收场景和验证方法)逐项执行 | 待做 |

## 验收场景和验证方法

具体样例清单在 `TASK-052` 执行时确定，覆盖要求：

- 至少一个半精灵样例验证属性/技能选择类加成。
- 至少一个 1 级游荡者和一个 3 级以上吟游诗人样例验证专精。
- 至少一个 3 级以上术士样例验证超魔法展示。
- 至少一个武僧样例和一个野蛮人样例验证无甲防御公式，野蛮人样例需覆盖持盾情况。

### `AC-031` 半精灵能选择属性/技能加成，并体现在核对页面计算依据

- 样例：待 `TASK-052` 确定
- 步骤：（待补充）
- 预期结果：（待补充）
- 实际结果：（任务执行后填写）
- 验收日期：（任务执行后填写）
- 验收角色：（任务执行后填写）
- 证据：（任务执行后填写）
- 状态：待验收

### `AC-032` 游荡者/吟游诗人专精选择后，对应技能检定计算依据体现双倍熟练加值

- 样例：待 `TASK-052` 确定
- 步骤：（待补充）
- 预期结果：（待补充）
- 实际结果：（任务执行后填写）
- 验收日期：（任务执行后填写）
- 验收角色：（任务执行后填写）
- 证据：（任务执行后填写）
- 状态：待验收

### `AC-033` 超魔法选项在职业特性区块正确展示已选内容

- 样例：待 `TASK-052` 确定
- 步骤：（待补充）
- 预期结果：（待补充）
- 实际结果：（任务执行后填写）
- 验收日期：（任务执行后填写）
- 验收角色：（任务执行后填写）
- 证据：（任务执行后填写）
- 状态：待验收

### `AC-034` 野蛮人/武僧选择无护甲时 AC 使用对应的特殊公式

- 样例：待 `TASK-052` 确定
- 步骤：（待补充）
- 预期结果：（待补充）
- 实际结果：（任务执行后填写）
- 验收日期：（任务执行后填写）
- 验收角色：（任务执行后填写）
- 证据：（任务执行后填写）
- 状态：待验收

## 实际交付

- `TASK-048`：完成种族选择类加成数据模型与填卡表单接入，关闭 `BUG-001`。`src/rules/types.ts` 的 `Ancestry` 类型新增 `choiceAbilityBonus`（`{ count, amount, excludeKeys? }`，通用字段，不是只为半精灵硬编码）和 `skillChoice`（复用现有 `SkillChoice` 结构）。`half-elf.ts` 更新为 `choiceAbilityBonus: { count: 2, amount: 1, excludeKeys: ['CHA'] }` 和 `skillChoice: { count: 2, options: ALL_SKILLS }`，原来只在 `traits` 文字里说明的两条选择类加成从此有了真正的数据结构；`traits` 里对应的说明文字已删除，避免信息重复。
  - `calculateAbilityScore` 新增可选的 `chosenAbilityBonuses` 参数（`(AbilityKey | null)[]`），只在 `ancestry.choiceAbilityBonus` 存在且该属性被选中时才推一步 `ancestryChoiceBonus` 计算依据，和已有的 `ancestryBonus`（固定加成）步骤并列、互不冲突（半精灵的 CHA 固定 +2 和选中的 STR/DEX 选择类 +1 可以同时出现）。
  - `CharacterDraft` 新增 `chosenAbilityBonuses`（沿用 `abilityScoreImprovement` 的 `null` 占位惯例）和 `chosenAncestrySkills` 字段，`storage/characterDraft.ts` 补上旧草稿默认值迁移。
  - 填卡表单新增两个区块（只在当前种族有对应字段时出现）：属性加成选择（两个下拉，互相排斥对方已选的选项，也排斥 `excludeKeys` 里的属性）、技能熟练选择（复用技能选择的勾选框样式，选项排除背景/职业已经给过的技能）。切换种族时重置这两项选择（新种族的选择形状可能不同或没有）；切换背景时，如果新背景正好包含了之前选的种族技能，顺带把这条选择剔除掉，避免残留一个不会再显示出来的选择。
  - `deriveCharacterSheet.ts` 把 `draft.chosenAbilityBonuses` 传给 `calculateAbilityScore`，`draft.chosenAncestrySkills` 并入技能熟练集合（同样用 `ancestry.skillChoice` 是否存在做门槛，和属性加成的门槛逻辑一致）。`validateDraft` 新增 `missingAncestryAbilityBonusCount`/`missingAncestrySkillCount`，接入整体 `isValid`。
  - 测试覆盖：半精灵数据结构、`calculateAbilityScore` 带/不带选择类加成的计算步骤（含"选了但种族没有这个字段""属性没被选中""占位未填"等边界情况）、`deriveCharacterSheet` 端到端核算、表单的选择交互（下拉互斥、技能数量上限、切换种族重置）、`validateDraft` 的缺失计数。另外用 Playwright 在真实浏览器里核对：选半精灵后出现两个属性加成下拉和技能勾选框，选完后能顺利建卡进入核对页面，计算依据正确显示"选择类种族加成"字样，无控制台报错。验证：build/lint/format/test 均通过（223 个用例）。

- `TASK-049`：完成技能检定支持专精，关闭 `BUG-003`。`CharacterClass` 类型新增 `expertise`（`{ fromLevel, count }`）字段，游荡者 `{ fromLevel: 1, count: 2 }`，吟游诗人 `{ fromLevel: 3, count: 2 }`；原来只在 `level1Features`/`higherLevelFeatures` 里以"Expertise"文字提及的特性，现在真正接入了计算。
  - `calculateSkillCheck` 新增可选的 `hasExpertise` 参数：只在 `proficient` 为真时才生效（专精的前提就是已经熟练，没有"专精但不熟练"这种状态），生效时额外推一步独立的 `expertise` 计算依据（数值等于熟练加值本身，效果上是"再叠加一次熟练加值"，不是单独设计一套倍率机制）。
  - `CharacterDraft` 新增 `chosenExpertiseSkills` 字段。填卡表单新增"专精"选择区块：只在当前职业的等级达到 `expertise.fromLevel` 时出现，可选项是角色当前实际熟练的技能（背景 + 职业技能选择 + 种族技能选择的并集），不是固定列表，和已有的"根据当前状态动态算选项范围"做法一致。
  - 新增 `pruneExpertiseSkills()` 辅助函数，在切换职业、切换等级、切换背景、取消勾选职业/种族技能这几个会改变"当前熟练技能"或"专精是否可用"的操作之后，把不再合法的专精选择清掉——避免一个技能从专精列表里消失了，但还悄悄占着一个选择名额的情况。
  - `validateDraft` 新增 `missingExpertiseCount`，接入整体 `isValid`。
  - 测试覆盖：`calculateSkillCheck` 带/不带专精的计算步骤（含"没熟练就不生效"的边界情况）、职业数据的 `expertise` 字段、`deriveCharacterSheet` 端到端核算（含等级门槛）、表单的选择交互（选项范围随已选技能变化、数量上限、取消技能后专精选择被清掉）、`validateDraft` 的缺失计数。另外用 Playwright 在真实浏览器里核对：选游荡者、勾选 4 项技能后"专精"区块正确出现，选 2 项专精后能顺利建卡进入核对页面，计算依据正确显示"专精（双倍熟练加值）"字样，无控制台报错。验证：build/lint/format/test 均通过（234 个用例）。

- `TASK-050`：完成超魔法选择的文字展示，关闭 `BUG-004`。`CharacterClass` 类型新增 `metamagic`（`{ fromLevel, count, options }`）字段，术士配置为 `{ fromLevel: 3, count: 2, options: [...8 个超魔法选项] }`，选项对照 2014 PHB 整理（小心法术、延伸法术、增幅法术、延时法术、高越法术、急速法术、低调法术、双生法术）。
  - `CharacterDraft` 新增 `chosenMetamagicOptions` 字段。填卡表单新增"超魔法"选择区块，只在术士等级达到 3 级时出现，选项是固定的 8 项（不像专精那样随当前状态动态变化）。切换职业或等级回退到 3 级以下时重置已选项。
  - `deriveCharacterSheet.ts` 的 `resolveClassFeatures()` 在达到 `metamagic.fromLevel` 时，把已选的超魔法选项名称直接并入 `classFeatures` 列表，和其他职业特性一样用 `translateTrait()` 翻译展示，不接入任何计算依据结构——这个特性本来就不改变任何已追踪的数值。
  - 顺带把 `CharacterReview.tsx` 里原本内联的 `translateTrait()` 辅助函数提取成共享模块 `src/i18n/translateTrait.ts`，填卡表单的超魔法选项勾选框标签也复用这个函数翻译，避免两处各自维护一份"查 `traitTexts` 字典"的逻辑。
  - `validateDraft` 新增 `missingMetamagicCount`，接入整体 `isValid`。
  - 修复过程中发现一个自己犯的翻译归档错误：8 条超魔法翻译最初被加进了 `calculationSource` 区块（而不是 `traitTexts`），导致填卡表单和核对页面都显示英文原文而不是翻译——用 Playwright 实际核对翻译显示时发现这个问题并改正，再次印证"没有人工核对就不能认为修好了"。
  - 测试覆盖：术士 `metamagic` 数据字段、`deriveCharacterSheet` 的 `classFeatures` 在达到等级门槛前后是否包含已选项、表单的选择交互（选项数量、数量上限、切换职业/等级重置）、`validateDraft` 的缺失计数。另外用 Playwright 在真实浏览器里核对：术士 3 级显示全部 8 个翻译后的超魔法选项，选 2 项后能顺利建卡进入核对页面，"职业特性"区块正确显示翻译后的超魔法选项文字，无控制台报错。验证：build/lint/format/test 均通过（244 个用例）。

- `TASK-051`：完成武僧/野蛮人无甲防御。`CharacterClass` 类型新增 `unarmoredDefenseAbility` 字段（武僧 `'WIS'`，野蛮人 `'CON'`）。`calculateArmorClass` 新增可选的 `unarmoredDefense` 参数（`{ ability, finalScore }`），只在没有选择任何护甲时才在 DEX 调整值的基础上再叠加一次第二属性的调整值（复用已有的 `abilityModifier` 计算依据步骤，不是单独设计一套新的展示格式）；一旦选了任意护甲，这个参数完全不生效，继续走护甲自己的公式——武僧/野蛮人选了护甲之后不会同时拿到两套加值。野蛮人选盾牌时无甲防御的加值继续生效（和 SRD 原文一致），武僧在本项目里本来就没有持盾选项（`armorProficiencies` 为空），"不持盾"这个前提天然满足，不需要额外判断。`deriveCharacterSheet.ts` 按 `characterClass.unarmoredDefenseAbility` 解析出对应的属性分数传入。测试覆盖了：`calculateArmorClass` 带无甲防御的计算步骤（含野蛮人+盾牌、选了护甲后完全不生效两种边界情况）、职业数据的 `unarmoredDefenseAbility` 字段、`deriveCharacterSheet` 的端到端核算（武僧无甲、野蛮人无甲+盾牌、野蛮人选护甲后回退普通公式、没有这个字段的职业不受影响）。另外用 Playwright 在真实浏览器里核对：武僧不选护甲时 AC 正确叠加 WIS 调整值，计算依据显示"WIS 调整值"；野蛮人不选护甲+持盾时 AC 正确叠加 CON 调整值和盾牌 +2；均无控制台报错。验证：build/lint/format/test 均通过（252 个用例）。

## 计划偏差与延期事项

（执行过程中如与本文档计划不一致，在此记录原计划、实际交付和偏差原因）

## 已知缺陷与后续工作

- [`BUG-002`](buglist.md#bug-002)（法术数据组织方式）不在本轮处理范围，继续按原计划延期。
