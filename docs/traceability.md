# 需求与验收追踪表

状态：维护中
版本：3.6
基线日期：2026-12-30
维护角色：需求与验收追踪维护人
状态确认日期：待定

本文只登记已经进入正式产品基线或正式 Phase 的 `REQ-NNN` 和 `AC-NNN`，维护需求、验收场景、Phase 和验收证据之间的追踪关系。完整定义仍以对应事实来源为准，本文不复制正文。

## 使用规则

- PRD 草稿中的讨论内容不分配稳定编号，也不登记在本表中。
- 需求经过评审并进入正式产品基线，或被正式 Phase 引用时，才分配 `REQ-NNN`。
- 验收口径经过确认并进入正式产品基线，或被正式 Phase 使用时，才分配 `AC-NNN`。
- 已登记并被正式文档引用的编号保持唯一，不因后续修改、延期或关闭而复用。
- 尚未进入正式基线的草稿条目可以直接从 PRD 删除或重写，不需要在本表中保留历史状态。
- 历史草稿中误写过的编号不进入本表，但后续编号继续从历史最高编号递增，避免同一编号在 Git 历史中对应多个含义。
- 已登记的正式编号如果从当前产品范围中删除，不再分配给其他条目。删除原因在 Changelog 中保留摘要，当前表只保留仍然有效的正式条目。
- 需求的完整描述、范围和用户行为以 PRD 或已确认的产品需求文档为准。
- 验收场景的完整步骤和预期结果以 PRD 或对应的 Phase 文档为准。
- 实际验收结果、验证证据和偏差记录在对应 Phase 文档中。
- 本表只维护编号、简要名称、状态、阶段归属和文档入口。发生冲突时，先修正事实来源，再同步本表。

## 需求登记

| 编号 | 简要名称 | 所属阶段 | 完整定义入口 |
| --- | --- | --- | --- |
| `REQ-001` | 规则版本：支持 2014/2024，单卡全程同一规则 | `PHASE-01` | [PRD](PRD.md#规则版本-req-001) |
| `REQ-002` | 起始等级：仅支持 1 级 | `PHASE-01`、`PHASE-02` | [PRD](PRD.md#起始等级-req-002) |
| `REQ-003` | 角色数据范围：仅首轮验收样例组合 | `PHASE-01` | [PRD](PRD.md#角色数据范围-req-003) |
| `REQ-004` | 计算范围：覆盖 1 级角色通用计算项并展示依据 | `PHASE-01` | [PRD](PRD.md#计算范围-req-004) |
| `REQ-005` | 交付格式：通用打印格式 | `PHASE-01` | [PRD](PRD.md#交付格式-req-005) |
| `REQ-006` | 草稿处理：本地自动保存与恢复 | `PHASE-01` | [PRD](PRD.md#草稿处理-req-006) |
| `REQ-007` | 房规处理：允许手动覆盖并标记 | `PHASE-01` | [PRD](PRD.md#房规处理-req-007) |
| `REQ-008` | 角色数据范围扩大：开放 SRD 全部种族/职业，背景不扩大 | `PHASE-02` | [PRD](PRD.md#角色数据范围扩大-req-008) |
| `REQ-009` | 法术系统范围：施法类职业仅展示标记与派生数值 | `PHASE-02` | [PRD](PRD.md#法术系统范围-req-009) |
| `REQ-010` | 核对与交付版式：参照官方角色卡分区布局 | `PHASE-02` | [PRD](PRD.md#核对与交付版式-req-010) |
| `REQ-011` | 计算引擎扩展范围：仅数值类特性纳入计算依据 | `PHASE-02` | [PRD](PRD.md#计算引擎扩展范围-req-011) |
| `REQ-012` | 法术清单范围：收录 SRD 1 级法术全集，覆盖 6 个 1 级施法职业 | `PHASE-03` | [PRD](PRD.md#法术清单范围-req-012) |
| `REQ-013` | 施法机制与法术位范围：统一"选 N 个"机制，法术位仅静态展示 | `PHASE-03` | [PRD](PRD.md#施法机制与法术位范围-req-013) |
| `REQ-014` | 法术选择填卡交互：抽屉浮层 + 筛选按钮 | `PHASE-03` | [PRD](PRD.md#法术选择填卡交互-req-014) |
| `REQ-015` | 等级范围开放：2~5 级，单一职业，取代 `REQ-002` 的等级限制 | `PHASE-04` | [PRD](PRD.md#等级范围开放-req-015) |
| `REQ-016` | 等级相关数值计算范围：生命值/熟练加值/ASI | `PHASE-04` | [PRD](PRD.md#等级相关数值计算范围-req-016) |
| `REQ-017` | 法术环阶与法术位扩展：2/3 环法术数据，法术位随等级增长 | `PHASE-04` | [PRD](PRD.md#法术环阶与法术位扩展-req-017) |
| `REQ-018` | 职业特性计算范围：自动数值型接入计算，选择型延期登记缺陷 | `PHASE-04` | [PRD](PRD.md#职业特性计算范围-req-018) |
| `REQ-019` | 背景范围扩大：新增 11 个 2014 PHB 标准背景，走 Fan Content Policy 授权 | `PHASE-05` | [PRD](PRD.md#背景范围扩大-req-019) |
| `REQ-020` | 背景详情展示：工具熟练/语言数/起始装备/背景特性接入核对页面展示 | `PHASE-05` | [PRD](PRD.md#背景详情展示-req-020) |
| `REQ-021` | 子职业选择范围：12 个职业全部开放 2014 PHB 全部子职业选择，走 Fan Content Policy 授权，只收录 5 级以内特性 | `PHASE-06` | [PRD](PRD.md#子职业选择范围-req-021) |
| `REQ-022` | 子职业特性计算范围：沿用 `REQ-018` 分级原则，法术类子职业全部纳入 | `PHASE-06` | [PRD](PRD.md#子职业特性计算范围-req-022) |
| `REQ-023` | 护甲/盾牌数据范围：收录 SRD 全部护甲/盾牌，按职业熟练过滤可选项 | `PHASE-07` | [PRD](PRD.md#护甲盾牌数据范围-req-023) |
| `REQ-024` | AC 计算接入护甲/盾牌：按真实护甲公式计算，无甲防御特殊公式延期 | `PHASE-07` | [PRD](PRD.md#ac-计算接入护甲盾牌-req-024) |
| `REQ-025` | 种族选择类加成：半精灵任选属性/技能加成接入计算（`BUG-001`） | `PHASE-08` | [PRD](PRD.md#种族选择类加成-req-025) |
| `REQ-026` | 技能检定支持专精：游荡者/吟游诗人双倍熟练加值（`BUG-003`） | `PHASE-08` | [PRD](PRD.md#技能检定支持专精-req-026) |
| `REQ-027` | 超魔法选择的文字展示（`BUG-004`） | `PHASE-08` | [PRD](PRD.md#超魔法选择的文字展示-req-027) |
| `REQ-028` | 武僧/野蛮人无甲防御特殊 AC 公式 | `PHASE-08` | [PRD](PRD.md#武僧野蛮人无甲防御-req-028) |
| `REQ-029` | 核对/交付页面视觉复刻 2014 PHB 官方角色卡第一页 | `PHASE-09` | [PRD](PRD.md#页面区块复刻范围-req-029) |
| `REQ-030` | 核对/交付流程合并：取消独立核对步骤，交付改为页面内模式切换 | `PHASE-10` | [PRD](PRD.md#核对交付流程合并-req-030) |
| `REQ-031` | 计算依据与手动覆盖内嵌到输入控件，不再是核对页面专属 | `PHASE-10` | [PRD](PRD.md#计算依据与手动覆盖内嵌到输入控件-req-031) |
| `REQ-032` | 完整性提示不再阻断操作，基础值缺失时显示占位符而非 NaN | `PHASE-10` | [PRD](PRD.md#完整性提示不再阻断操作-req-032) |
| `REQ-033` | 响应式布局与移动端适配：桌面/平板/手机三档断点，最小支持宽度 360px | `PHASE-12` | [PRD](PRD.md#响应式布局与移动端适配-req-033) |
| `REQ-034` | 官方角色卡视觉质感深化：修复打印拉伸缺陷、盾形属性方框、配色字体贴近官方、装饰纹样 | `PHASE-13` | [PRD](PRD.md#官方角色卡视觉质感深化-req-034) |

## 验收登记

| 编号 | 简要名称 | 当前状态 | 所属阶段 | 关联需求 | 完整定义与证据 |
| --- | --- | --- | --- | --- | --- |
| `AC-007` | 从需求到交付的文档流程可执行 | 已验收 | `PHASE-00` | 项目文档规范 | [Phase 00 验收](development/phase-00-project-foundation.md#验收场景与证据) |
| `AC-008` | 文档内容可以追踪到唯一事实来源 | 已验收 | `PHASE-00` | 项目文档规范 | [Phase 00 验收](development/phase-00-project-foundation.md#验收场景与证据) |
| `AC-009` | 用首轮验收样例完成建卡，规则版本/等级/数据范围符合要求 | 已验收 | `PHASE-01` | `REQ-001`、`REQ-002`、`REQ-003` | [Phase 01 验收](development/phase-01-character-sheet-mvp.md#验收场景与证据) |
| `AC-010` | 核对环节展示计算依据，计算覆盖通用计算项 | 已验收 | `PHASE-01` | `REQ-004` | [Phase 01 验收](development/phase-01-character-sheet-mvp.md#验收场景与证据) |
| `AC-011` | 通过浏览器打印完成交付 | 已验收 | `PHASE-01` | `REQ-005` | [Phase 01 验收](development/phase-01-character-sheet-mvp.md#验收场景与证据) |
| `AC-012` | 中途关闭页面后自动恢复未完成草稿 | 已验收 | `PHASE-01` | `REQ-006` | [Phase 01 验收](development/phase-01-character-sheet-mvp.md#验收场景与证据) |
| `AC-013` | 手动覆盖计算数值后标记为手动调整 | 已验收 | `PHASE-01` | `REQ-007` | [Phase 01 验收](development/phase-01-character-sheet-mvp.md#验收场景与证据) |
| `AC-014` | 用代表性种族/职业组合完成建卡，覆盖新开放的种族/职业数据范围 | 已验收 | `PHASE-02` | `REQ-008` | [Phase 02 验收](development/phase-02-expand-race-class.md#验收场景和验证方法) |
| `AC-015` | 施法类职业展示法术标记与派生数值，不含法术位管理交互 | 已验收 | `PHASE-02` | `REQ-009` | [Phase 02 验收](development/phase-02-expand-race-class.md#验收场景和验证方法) |
| `AC-016` | 核对/交付页面版式按官方角色卡分区布局重做 | 已验收 | `PHASE-02` | `REQ-010` | [Phase 02 验收](development/phase-02-expand-race-class.md#验收场景和验证方法) |
| `AC-017` | 代表性组合的数值类特性计算依据正确，非数值特性以文字展示 | 已验收 | `PHASE-02` | `REQ-011` | [Phase 02 验收](development/phase-02-expand-race-class.md#验收场景和验证方法) |
| `AC-018` | 代表性施法职业能从 SRD 1 级法术全集中选出法术 | 已验收 | `PHASE-03` | `REQ-012` | [Phase 03 验收](development/phase-03-full-spellcasting.md#验收场景和验证方法) |
| `AC-019` | 法术选择统一按"选 N 个"机制实现，法术位仅静态展示 | 已验收 | `PHASE-03` | `REQ-013` | [Phase 03 验收](development/phase-03-full-spellcasting.md#验收场景和验证方法) |
| `AC-020` | 法术选择的居中弹窗交互符合设计，不同池子大小的职业均可正常选择 | 已验收 | `PHASE-03` | `REQ-014` | [Phase 03 验收](development/phase-03-full-spellcasting.md#验收场景和验证方法) |
| `AC-021` | 角色能创建到 2~5 级，单一职业模型 | 已验收 | `PHASE-04` | `REQ-015` | [Phase 04 验收](development/phase-04-level-range-2-5.md#验收场景和验证方法) |
| `AC-022` | 生命值/熟练加值随等级正确增长，4 级 ASI 两种分配方式均可用且不超过属性上限 | 已验收 | `PHASE-04` | `REQ-016` | [Phase 04 验收](development/phase-04-level-range-2-5.md#验收场景和验证方法) |
| `AC-023` | 施法职业的法术位、2/3 环法术选择随等级正确展开 | 已验收 | `PHASE-04` | `REQ-017` | [Phase 04 验收](development/phase-04-level-range-2-5.md#验收场景和验证方法) |
| `AC-024` | 自动数值型职业特性计算正确，选择型特性登记为已知缺陷 | 已验收 | `PHASE-04` | `REQ-018` | [Phase 04 验收](development/phase-04-level-range-2-5.md#验收场景和验证方法) |
| `AC-025` | 代表性新背景能完成建卡，技能熟练计算正确 | 已验收 | `PHASE-05` | `REQ-019` | [Phase 05 验收](development/phase-05-expand-backgrounds.md#验收场景和验证方法) |
| `AC-026` | 核对页面正确展示背景详情（工具熟练/语言数/起始装备/背景特性），覆盖新老背景 | 已验收 | `PHASE-05` | `REQ-020` | [Phase 05 验收](development/phase-05-expand-backgrounds.md#验收场景和验证方法) |
| `AC-027` | 12 个职业都能选到子职业并完成建卡，覆盖至少一个法术类子职业样例 | 已验收 | `PHASE-06` | `REQ-021` | [Phase 06 验收](development/phase-06-subclasses.md#验收场景和验证方法) |
| `AC-028` | 自动数值型子职业特性计算正确，选择型特性登记为已知缺陷 | 已验收 | `PHASE-06` | `REQ-022` | [Phase 06 验收](development/phase-06-subclasses.md#验收场景和验证方法) |
| `AC-029` | 代表性职业能选到符合自己熟练范围的护甲/盾牌并正确计算 AC，覆盖轻/中/重甲和无护甲 | 已验收 | `PHASE-07` | `REQ-023`、`REQ-024` | [Phase 07 验收](development/phase-07-armor-shield.md#验收场景和验证方法) |
| `AC-030` | 职业不熟练的护甲种类不出现在可选项里，没有护甲熟练的职业只能选无护甲 | 已验收 | `PHASE-07` | `REQ-023` | [Phase 07 验收](development/phase-07-armor-shield.md#验收场景和验证方法) |
| `AC-031` | 半精灵能选择属性/技能加成，并体现在核对页面计算依据 | 已验收 | `PHASE-08` | `REQ-025` | [Phase 08 验收](development/phase-08-choice-bonuses-and-unarmored-defense.md#验收场景和验证方法) |
| `AC-032` | 游荡者/吟游诗人专精选择后，对应技能检定计算依据体现双倍熟练加值 | 已验收 | `PHASE-08` | `REQ-026` | [Phase 08 验收](development/phase-08-choice-bonuses-and-unarmored-defense.md#验收场景和验证方法) |
| `AC-033` | 超魔法选项在职业特性区块正确展示已选内容 | 已验收 | `PHASE-08` | `REQ-027` | [Phase 08 验收](development/phase-08-choice-bonuses-and-unarmored-defense.md#验收场景和验证方法) |
| `AC-034` | 野蛮人/武僧选择无护甲时 AC 使用对应的特殊公式 | 已验收 | `PHASE-08` | `REQ-028` | [Phase 08 验收](development/phase-08-choice-bonuses-and-unarmored-defense.md#验收场景和验证方法) |
| `AC-035` | 核对/交付页面按官方角色卡第一页视觉还原，有数据区块取值正确，新增文本区块可填写并展示 | 已验收 | `PHASE-09` | `REQ-029` | [Phase 09 验收](development/phase-09-review-page-visual-replication.md#验收场景和验证方法) |
| `AC-036` | 填卡页面合并了原核对步骤，交付通过页面内模式切换触发，不跳转独立页面 | 已验收 | `PHASE-10` | `REQ-030` | [Phase 10 验收](development/phase-10-merge-review-into-creation.md#ac-036-核对交付流程合并填卡页面本身即最终卡面交付通过页面内模式切换触发) |
| `AC-037` | 填卡页面每个字段旁实时展示计算依据，支持手动覆盖，不需要进入核对才能看到 | 已验收 | `PHASE-10` | `REQ-031` | [Phase 10 验收](development/phase-10-merge-review-into-creation.md#ac-037-填卡页面每个字段旁实时展示计算依据支持手动覆盖不需要进入核对才能看到) |
| `AC-038` | 必填项未填完时仍可查看结果/触发交付，基础值缺失时计算结果显示占位符而非 NaN | 已验收 | `PHASE-10` | `REQ-032` | [Phase 10 验收](development/phase-10-merge-review-into-creation.md#ac-038-必填项未填完时仍可查看结果触发交付基础值缺失时计算结果显示占位符而非-nan) |
| `AC-039` | 桌面/平板/手机三档断点均可正常查看和操作，360px 最小宽度下无横向滚动、文字不截断，打印版式固定按桌面宽度渲染 | 已验收 | `PHASE-12` | `REQ-033` | [Phase 12 验收](development/phase-12-responsive-layout.md#ac-039-桌面平板手机三档断点均可正常查看和操作360px-最小宽度下无横向滚动文字不截断打印版式固定按桌面宽度渲染) |
| `AC-040` | 打印模式下属性方框不再拉伸变形，方框改为盾形图形且内容可读可编辑，配色/字体/装饰纹样贴近官方卡 | 待验收 | `PHASE-13` | `REQ-034` | [Phase 13 验收](development/phase-13-visual-fidelity-deepening.md#验收场景和验证方法) |

## 更新时机

发生以下变化时同步更新本表和对应事实来源。

- PRD 草稿内容被删除或重写，但尚未进入正式基线时，只更新 PRD，不更新本表。
- 新需求或验收口径进入正式基线时，分配编号并更新 PRD、本表和 Changelog。
- 已登记条目的正式定义、阶段归属或验收证据发生变化时，更新事实来源、本表和必要的 Changelog 摘要。
- Phase 归属或验收证据发生变化时，更新 Phase 文档、本表和 `timeline.md`。
- 只修正链接、排版或简要名称时，可以直接更新本表，不需要增加文档版本。
