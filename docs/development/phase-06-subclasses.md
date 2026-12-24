# `PHASE-06` 开放子职业选择

状态：进行中
版本：0.3
基线日期：2026-12-23
维护角色：阶段负责人
状态确认日期：待定

## 目标与范围

在 `PHASE-01`~`PHASE-05` 已经把种族、职业、背景都扩大到 2014 规则范围的基础上，开放子职业选择：12 个职业一次性全部开放，和前几轮"全种族/全职业/全背景"的尺度保持一致。收录 2014 Player's Handbook 全部子职业（约 38 个），新增子职业走 Fan Content Policy 授权，和 `PHASE-05` 新增背景的处理方式一致。只收录角色 5 级以内解锁的子职业特性。子职业特性接入计算的范围沿用 `REQ-018` 的分级原则，牵涉法术的子职业全部纳入本轮。

- 关联需求：`REQ-021`、`REQ-022`
- 关联验收：`AC-027`、`AC-028`
- 关联 ADR：[ADR-0001](../architecture/decisions/0001-dnd-rule-content-sourcing.md)（2014 SRD 5.1 每个职业只收录一个子职业，其余子职业走 Fan Content Policy 的授权依据）
- PRD 基线：[`docs/PRD.md`](../PRD.md) 版本 6.0

## 原始需求和关联决策

- [`REQ-021` 子职业选择范围](../PRD.md#子职业选择范围-req-021)：12 个职业全部开放子职业选择，收录 2014 PHB 全部子职业，新增子职业走 Fan Content Policy 授权；已有的牧师生命领域、术士龙裔血脉、邪术师邪魔三个 SRD 子职业保留为选项之一，不重做；只收录 5 级以内解锁的子职业特性。
- [`REQ-022` 子职业特性计算范围](../PRD.md#子职业特性计算范围-req-022)：沿用 `REQ-018` 的分级原则——自动数值型特性接入计算，选择型数值特性延期登记为已知缺陷；牵涉法术的子职业（领域/恩惠/誓言额外法术、骑士/魔法盗贼等新增独立施法位的子职业）全部纳入本轮，在现有"选 N 个"法术选择机制基础上扩展。
- [`PHASE-06` 本轮验收样例](../PRD.md#phase-06-本轮验收样例)：12 个职业每个至少覆盖一个新增子职业的代表性样例；至少包含一个牵涉法术的子职业样例。

### 12 个职业的子职业范围对照表（2014 PHB，用于任务拆解时核对实现是否符合规则，不是本文档重新定义需求）

| 职业 | 已有 SRD 子职业（保留为选项之一） | 本轮新增子职业（2014 PHB，Fan Content Policy） | 备注 |
| --- | --- | --- | --- |
| 野蛮人 | Path of the Berserker（狂战士之路） | Path of the Totem Warrior（图腾战士之路） | 均在 3 级选定 |
| 吟游诗人 | College of Lore（博学院） | College of Valor（勇气学院） | 均在 3 级选定 |
| 牧师 | Life Domain（生命领域） | Knowledge/Light/Nature/Tempest/Trickery/War Domain（知识/光明/自然/风暴/诡术/战争领域） | 均在 1 级选定；领域法术牵涉法术机制 |
| 德鲁伊 | Circle of the Land（大地结界） | Circle of the Moon（月环） | 均在 2 级选定 |
| 战士 | Champion（冠军） | Battle Master（战斗大师）、Eldritch Knight（魔导骑士） | 均在 3 级选定；魔导骑士牵涉法术机制（新增独立施法位） |
| 武僧 | Way of the Open Hand（开掌之道） | Way of Shadow（暗影之道）、Way of the Four Elements（四象之道） | 均在 3 级选定；四象之道的"法术式"技能牵涉法术机制 |
| 圣骑士 | Oath of Devotion（虔诚誓言） | Oath of the Ancients（远古誓言）、Oath of Vengeance（复仇誓言） | 均在 3 级选定；誓言法术牵涉法术机制 |
| 游侠 | Hunter（猎人） | Beast Master（兽群守护者） | 均在 3 级选定 |
| 盗贼 | Thief（盗贼公会） | Assassin（刺客）、Arcane Trickster（魔法盗贼） | 均在 3 级选定；魔法盗贼牵涉法术机制（新增独立施法位） |
| 术士 | Draconic Bloodline（龙裔血脉） | Wild Magic（狂野魔法） | 均在 1 级选定 |
| 邪术师 | The Fiend（邪魔） | The Archfey（魔仙）、The Great Old One（远古者） | 均在 1 级选定；恩惠法术牵涉法术机制 |
| 法师 | Evocation（塑能学派） | Abjuration/Conjuration/Divination/Enchantment/Illusion/Necromancy/Transmutation（防护/咒法/预言/惑控/幻术/死灵/塑形学派） | 均在 2 级选定 |

## 前置条件与阻塞项

- `PHASE-05` 已验收。
- PRD 评审已确认（见 `docs/PRD.md` 版本 6.0），`REQ-021`~`REQ-022` 不再阻塞实施。
- 规则资料来源与授权沿用 [ADR-0001](../architecture/decisions/0001-dnd-rule-content-sourcing.md) 已确定的方式，新子职业的特性文字需要对照 2014 PHB 改写为自己的措辞（不逐字引用），和现有新背景的处理方式一致。

## 任务拆解

| 编号 | 任务 | 产出 | 验证方法 | 状态 |
| --- | --- | --- | --- | --- |
| `TASK-038` | 子职业数据模型与选择交互基础设施 | 新增 `Subclass` 类型、`CharacterClass` 关联子职业的字段，填卡表单新增子职业下拉选择控件（职业选定后出现），对应 `REQ-021` | 单元测试覆盖类型/选择交互，人工测试核对下拉控件在 12 个职业下均正常出现 | 已完成 |
| `TASK-039` | 整理不牵涉法术的子职业数据 | 野蛮人图腾战士、吟游诗人勇气学院、德鲁伊月环、战士战斗大师、武僧暗影之道、圣骑士远古誓言、圣骑士复仇誓言、游侠兽群守护者、盗贼刺客、术士狂野魔法、法师防护/咒法/预言/惑控/幻术/死灵/塑形学派，共 16 个子职业，Fan Content Policy 授权，特性文字改写，对应 `REQ-021` | 单元测试覆盖唯一 id、授权标注、必填字段非空、特性等级不超过 5 | 待做 |
| `TASK-040` | 整理牵涉法术的子职业数据与法术机制扩展 | 牧师知识/光明/自然/风暴/诡术/战争领域（领域法术）、邪术师魔仙/远古者（恩惠法术）、圣骑士 3 誓言法术、武僧四象之道法术式、战士魔导骑士、盗贼魔法盗贼（后两者新增独立施法位），共 10 个子职业，在现有"选 N 个"法术选择机制（`REQ-013`）基础上扩展，对应 `REQ-021`、`REQ-022` | 单元测试覆盖领域/恩惠/誓言法术池正确合并到既有选择机制、魔导骑士/魔法盗贼的独立施法位与既有施法职业互不冲突 | 待做 |
| `TASK-041` | 自动数值型子职业特性接入计算 | 沿用 `REQ-018` 分级原则，筛出各子职业里能自动算出数值的特性接入计算；需要玩家二次选择才能定数值的特性登记到 `docs/development/buglist.md`，对应 `REQ-022` | 单元测试覆盖已接入计算的子职业特性数值正确 | 待做 |
| `TASK-042` | 核对页面接入子职业特性展示 | "种族与职业特性"区块按选定子职业展示对应特性文字，覆盖全部 38 个子职业，对应 `REQ-022` | 单元测试覆盖展示内容正确；人工测试核对代表性子职业的展示 | 待做 |
| `TASK-043` | 确定并执行代表性验收样例 | `AC-027`~`AC-028` 的验收结果、证据和日期 | 按[验收场景和验证方法](#验收场景和验证方法)逐项执行 | 待做 |

## 验收场景和验证方法

具体样例清单在 `TASK-043` 执行时确定，覆盖要求：

- 12 个职业每个至少覆盖一个本轮新增子职业（不是只验收已有的 3 个 SRD 子职业）。
- 至少包含一个牵涉法术的子职业样例（领域/恩惠/誓言额外法术，或魔导骑士/魔法盗贼这类新增独立施法位的子职业）。
- 不需要穷举全部约 38 个子职业逐一走完整验收，计算引擎和展示逻辑的通用规则保障其余子职业。

### `AC-027` 12 个职业都能选到子职业并完成建卡，覆盖至少一个法术类子职业样例

- 样例：待 `TASK-043` 确定
- 步骤：（待补充）
- 预期结果：（待补充）
- 实际结果：（任务执行后填写）
- 验收日期：（任务执行后填写）
- 验收角色：（任务执行后填写）
- 证据：（任务执行后填写）
- 状态：待验收

### `AC-028` 自动数值型子职业特性计算正确，选择型特性登记为已知缺陷

- 样例：待 `TASK-043` 确定
- 步骤：（待补充）
- 预期结果：（待补充）
- 实际结果：（任务执行后填写）
- 验收日期：（任务执行后填写）
- 验收角色：（任务执行后填写）
- 证据：（任务执行后填写）
- 状态：待验收

## 实际交付

- `TASK-038`：完成子职业数据模型和选择交互基础设施。`src/rules/types.ts` 新增 `Subclass` 类型（`id`/`name`/`classId`/`chosenAtLevel`/`featuresByLevel`，`featuresByLevel` 只收录到 5 级）。把原来硬编码进 Cleric/Sorcerer/Warlock 这三个职业 `level1Features`/`higherLevelFeatures` 里的子职业文字（生命领域、龙裔血脉、邪魔）迁移成独立的 `Subclass` 数据文件（`src/rules/subclasses/{life-domain,draconic-bloodline,the-fiend}.ts`），`src/rules/index.ts` 新增 `SUBCLASSES`/`SUBCLASS_BY_ID`/`subclassesForClass()` 聚合导出，和现有种族/职业/背景的聚合方式一致。`CharacterDraft` 新增 `subclassId` 字段（`src/features/character-creation/types.ts`），`storage/characterDraft.ts` 补上旧草稿的默认值迁移。填卡表单（`CharacterCreationForm.tsx`）新增子职业下拉框，只在当前职业有子职业选项、且角色等级达到该子职业的选定等级时出现；切换职业或等级回退到选定等级以下时重置已选子职业。`validateDraft` 新增 `missingSubclass` 校验，子职业有可选项但未选时视为未完成。`deriveCharacterSheet.ts` 的 `resolveClassFeatures()` 把选定子职业按等级过滤后的特性合并进 `classFeatures`，和职业自身的 `higherLevelFeatures` 合并方式一致，使子职业特性能正常显示在核对页面（TASK-042 再做展示层面的进一步核对）。补充/调整了 `src/rules/rules.test.ts`、`deriveCharacterSheet.test.ts`、`CharacterCreationForm.test.tsx`、`validation.test.ts` 的测试覆盖（170 个用例全部通过）。新增翻译：`contentNames` 补上 Life Domain/Draconic Bloodline/The Fiend 三个子职业名称，`characterCreation` 补上子职业相关的标签/占位符/提示文案，`traitTexts` 把去掉"（来自 XX）"后缀的新特性文字（如 `Disciple of Life`、`Dragon Ancestor`）改成独立翻译条目。另外用 Playwright 在真实浏览器里核对：默认吟游诗人不显示子职业下拉框；切换到牧师后下拉框出现且选项为"未选择"/"生命领域"；选定后"请选择子职业"提示消失。验证：build/lint/format/test 均通过（170 个用例）。

## 计划偏差与延期事项

（执行过程中如与本文档计划不一致，在此记录原计划、实际交付和偏差原因）

## 已知缺陷与后续工作

- [`BUG-001`](buglist.md#bug-001)（半精灵选择类加成缺口）、[`BUG-002`](buglist.md#bug-002)（法术数据组织方式）、[`BUG-003`](buglist.md#bug-003)（游荡者/吟游诗人专精）、[`BUG-004`](buglist.md#bug-004)（术士超魔法）均不在本轮处理范围，继续按原计划延期。
