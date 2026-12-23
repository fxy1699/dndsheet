# `PHASE-06` 开放子职业选择

状态：进行中
版本：0.1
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
- 任务拆解尚未开始，`TASK-NNN` 编号、具体任务清单和验收样例清单待下一步确定。

## 任务拆解

（任务拆解待进行，完成后在此登记 `TASK-NNN` 编号、产出、验证方法和状态）

## 验收场景和验证方法

（验收样例清单待任务拆解时确定，需覆盖：12 个职业每个至少一个新增子职业样例；至少一个牵涉法术的子职业样例）

## 实际交付

（任务执行后填写）

## 计划偏差与延期事项

（执行过程中如与本文档计划不一致，在此记录原计划、实际交付和偏差原因）

## 已知缺陷与后续工作

- [`BUG-001`](buglist.md#bug-001)（半精灵选择类加成缺口）、[`BUG-002`](buglist.md#bug-002)（法术数据组织方式）、[`BUG-003`](buglist.md#bug-003)（游荡者/吟游诗人专精）、[`BUG-004`](buglist.md#bug-004)（术士超魔法）均不在本轮处理范围，继续按原计划延期。
