# `PHASE-05` 扩大背景范围

状态：进行中
版本：0.3
基线日期：2026-12-22
维护角色：阶段负责人
状态确认日期：待定

## 目标与范围

在 `PHASE-01` 固定的 Acolyte、Noble 两个背景基础上，开放 2014 Player's Handbook 全部 13 个标准背景，和 `PHASE-02` 开放全部种族/职业的尺度保持一致。新增的 11 个背景和已有的 Noble 一样走 Fan Content Policy 授权，因为 2014 规则的 SRD 5.1 只收录了 Acolyte 一个背景。顺带修复一个从 `PHASE-01` 就存在的展示缺口：背景的工具熟练、语言数、起始装备、背景特性从未在核对页面展示过，本轮一并补上，覆盖新老背景，不新增计算逻辑或选择交互。

- 关联需求：`REQ-019`、`REQ-020`
- 关联验收：`AC-025`、`AC-026`
- 关联 ADR：[ADR-0001](../architecture/decisions/0001-dnd-rule-content-sourcing.md)（2014 SRD 5.1 只收录 Acolyte 一个背景，新背景走 Fan Content Policy 的授权依据）
- PRD 基线：[`docs/PRD.md`](../PRD.md) 版本 5.0

## 原始需求和关联决策

- [`REQ-019` 背景范围扩大](../PRD.md#背景范围扩大-req-019)：新增 Charlatan、Criminal、Entertainer、Folk Hero、Guild Artisan、Hermit、Outlander、Sage、Sailor、Soldier、Urchin 共 11 个 2014 PHB 标准背景，取代 `REQ-008`"背景范围不扩大"的限制（`REQ-008` 原文保留，不回改）；新背景沿用现有 `Background` 类型，不扩展字段形状；不新增语言/工具的选择交互。
- [`REQ-020` 背景详情展示](../PRD.md#背景详情展示-req-020)：核对页面新增"背景详情"区块，展示工具熟练、语言数、起始装备、背景特性，纯文字展示，不接入计算依据结构；覆盖全部 13 个背景（含已有的 Acolyte、Noble），不是只给新背景加展示。
- [`PHASE-05` 本轮验收样例](../PRD.md#phase-05-本轮验收样例)：至少选 3~4 个新背景（覆盖不同技能/工具组合）走完整建卡流程，核对背景详情展示正确；复用已有的 Acolyte 或 Noble 样例之一，确认老背景的详情展示也正常补上。

### 13 个背景的技能熟练对照表（2014 PHB，用于任务拆解时核对实现是否符合规则，不是本文档重新定义需求）

| 背景 | 技能熟练 | 备注 |
| --- | --- | --- |
| Acolyte（已有） | Insight, Religion | SRD 5.1 开放内容 |
| Charlatan | Deception, Sleight of Hand | |
| Criminal | Deception, Stealth | |
| Entertainer | Acrobatics, Performance | |
| Folk Hero | Animal Handling, Survival | |
| Guild Artisan | Insight, Persuasion | |
| Hermit | Medicine, Religion | |
| Noble（已有） | History, Persuasion | Fan Content Policy |
| Outlander | Athletics, Survival | |
| Sage | Arcana, History | |
| Sailor | Athletics, Perception | |
| Soldier | Athletics, Intimidation | |
| Urchin | Sleight of Hand, Stealth | |

## 前置条件与阻塞项

- `PHASE-04` 已验收。
- PRD 评审已确认（见 `docs/PRD.md` 版本 5.0），`REQ-019`~`REQ-020` 不再阻塞实施。
- 规则资料来源与授权沿用 [ADR-0001](../architecture/decisions/0001-dnd-rule-content-sourcing.md) 已确定的方式，新背景的特性文字需要对照 2014 PHB 改写为自己的措辞（不逐字引用），和现有 Noble 背景的处理方式一致。

## 任务拆解

| 编号 | 任务 | 产出 | 验证方法 | 状态 |
| --- | --- | --- | --- | --- |
| `TASK-035` | 整理 11 个新背景数据 | 新增 11 个 `Background` 数据文件（Fan Content Policy 授权，特性文字改写），对应 `REQ-019` | 单元测试覆盖技能熟练与 2014 PHB 一致、必填字段非空、唯一 id | 已完成 |
| `TASK-036` | 核对页面接入背景详情展示 | 核对视图新增"背景详情"区块，展示工具熟练/语言数/起始装备/背景特性，覆盖全部 13 个背景，对应 `REQ-020` | 单元测试覆盖展示内容正确；人工测试核对新老背景均正常展示 | 已完成 |
| `TASK-037` | 确定并执行代表性验收样例 | `AC-025`~`AC-026` 的验收结果、证据和日期 | 按[验收场景和验证方法](#验收场景和验证方法)逐项执行 | 待做 |

## 验收场景和验证方法

（样例和具体步骤在 `TASK-037` 确定后补充，格式参照 [`PHASE-04`](phase-04-level-range-2-5.md#验收场景和验证方法)）

### `AC-025` 代表性新背景能完成建卡，技能熟练计算正确

- 样例：（`TASK-037` 执行后填写）
- 步骤：（任务执行后填写）
- 预期结果：选择新背景后能正常完成建卡，技能熟练检定计算正确体现背景授予的技能
- 实际结果：（任务执行后填写）
- 验收日期：（任务执行后填写）
- 验收角色：（任务执行后填写）
- 证据：（任务执行后填写）
- 状态：待验收

### `AC-026` 核对页面正确展示背景详情（工具熟练/语言数/起始装备/背景特性），覆盖新老背景

- 样例：（`TASK-037` 执行后填写）
- 步骤：（任务执行后填写）
- 预期结果：核对页面的"背景详情"区块正确展示当前背景的工具熟练、语言数、起始装备、背景特性；新背景和已有的 Acolyte、Noble 都能正常展示，不是只有新背景有
- 实际结果：（任务执行后填写）
- 验收日期：（任务执行后填写）
- 验收角色：（任务执行后填写）
- 证据：（任务执行后填写）
- 状态：待验收

## 实际交付

- `TASK-035`：完成 11 个新背景数据整理。新增 `src/rules/backgrounds/{charlatan,criminal,entertainer,folk-hero,guild-artisan,hermit,outlander,sage,sailor,soldier,urchin}.ts` 共 11 个文件。每个文件都标注 `license: 'FAN-CONTENT-POLICY'`、`reference: "2014 Player's Handbook (used under the Fan Content Policy)"`，授权标注方式和现有 Noble 背景一致。各字段（技能熟练、工具熟练、语言数、起始装备、背景特性）均对照 2014 PHB 整理。index.ts 的聚合导出同步包含全部 13 个背景，新增了 11 条背景名称的中文翻译。测试覆盖了唯一 id、授权标注、必填字段非空、技能熟练与原表一致。验证：build/lint/format/test 均通过。

- `TASK-036`：完成核对页面的背景详情展示。`CharacterSheetCalculations` 新增 `backgroundDetails` 字段，包含工具熟练、语言数、起始装备、背景特性，和 `ancestryTraits`/`classFeatures` 一样是纯文字展示，不接入计算依据结构。核对页面新增"背景详情"表格，语言数为 0 时显示"无"，工具熟练为空时也显示"无"。这个展示覆盖全部 13 个背景，包含已有的 Acolyte 和 Noble，不是只给新背景加展示。新增了 79 条背景起始装备、工具熟练、背景特性文字的中文翻译。新增/调整测试覆盖 Noble、Urchin、Sage 三个样例的展示内容。另外用 Playwright 在真实浏览器里核对了 Noble、Urchin、Sage 三个背景的详情展示，内容正确，无控制台报错。验证：build/lint/format/test 均通过（159 个用例）。

## 计划偏差与延期事项

（执行过程中如与本文档计划不一致，在此记录原计划、实际交付和偏差原因）

## 已知缺陷与后续工作

- [`BUG-001`](buglist.md#bug-001)（半精灵选择类加成缺口）、[`BUG-002`](buglist.md#bug-002)（法术数据组织方式）、[`BUG-003`](buglist.md#bug-003)（游荡者/吟游诗人专精）、[`BUG-004`](buglist.md#bug-004)（术士超魔法）均不在本轮处理范围，继续按原计划延期。
