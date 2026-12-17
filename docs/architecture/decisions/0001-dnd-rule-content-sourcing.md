# ADR-0001 D&D 规则资料来源与授权

日期：2026-12-15
状态：Accepted
版本：1.1
基线日期：2026-12-15
维护角色：技术负责人
状态确认日期：2026-12-15

## 背景

`PHASE-01` 实施前需要确定 D&D 规则资料的来源和授权方式。调研发现：

- 2014 规则的 SRD 5.1（CC BY 4.0 / OGL 1.0a）只收录了一个背景——Acolyte。
- 2024 规则的 SRD 5.2.1（CC BY 4.0）收录了四个背景——Acolyte、Criminal、Sage、Soldier。
- 首轮验收样例（见 [PRD](../../PRD.md#首轮验收样例)）使用的"贵族"（Noble）背景，在 2014 和 2024 规则的 SRD 中都不存在，只存在于需要购买的官方玩家手册（PHB）中。
- Wizards of the Coast 的 Fan Content Policy 允许非商业、免费使用 PHB 内容，但要求标注"未经 Wizards of the Coast 认可或赞助"，禁止付费墙/订阅/注册门槛，且许可随时可被收回。这与 SRD 的 CC BY 4.0 / OGL 1.0a 是两种不同性质的授权。
- 结构化数据来源上，社区数据集分两类：Open5e 等明确只收录开放授权内容（没有"贵族"），5etools 等收录全部官方内容（含"贵族"，但基于 Fan Content Policy 而非开放授权）。换用哪类数据集不改变授权边界本身。

## 备选方案

### 方案 A：把首轮验收样例背景换成 SRD 收录的背景

把 PRD 中的"贵族"背景换成 Acolyte（2014、2024 均可用）或 2024 独有的 Criminal/Sage/Soldier。优点：项目内容全部统一在 CC BY 4.0 / OGL 1.0a 开放授权下，没有额外限制，和代码 GPL-3.0、规则内容 CC BY 4.0 的授权结构完全一致。缺点：需要回到 PRD 重新评审已确认的首轮验收样例。

### 方案 B：保留"贵族"背景，依据 Fan Content Policy 使用

保留首轮验收样例的"贵族"背景，其内容依据 WotC 的 Fan Content Policy 使用，和项目其他内容使用不同的授权来源。

### 方案 C：先用 SRD 背景占位，后续再评估

用 Acolyte 占位推进 `PHASE-01` 开发，"贵族"背景作为后续独立事项评估。

## 决策

采用方案 B：保留首轮验收样例的"贵族"背景，其内容依据 Fan Content Policy 使用。

## 影响

- 项目内容授权分三层，必须分开维护，不能混同：
  - 代码：GPL-3.0（见 [`LICENSE`](../../../LICENSE)）。
  - 规则内容中属于 SRD 范围的部分（如人类、吟游诗人、Acolyte 等）：CC BY 4.0。
  - 规则内容中不属于 SRD、依据 Fan Content Policy 使用的部分（目前已知为"贵族"背景）：非商业、免费访问，标注未经 WotC 认可，许可随时可能被收回。
- **商业化限制**：只要项目仍然包含 Fan Content Policy 来源的内容，就不能整体转为闭源或收费（包括订阅、会员墙、付费下载等）。如果以后要商业化，必须先移除或替换掉所有 Fan Content Policy 来源的内容（例如把"贵族"背景换成 SRD 背景），不能在保留这部分内容的同时商业化。这一点和 [`CONTRIBUTING.md`](../../../CONTRIBUTING.md#许可证) 中关于 GPL-3.0 本身已有的商业化限制是分开的、叠加的两层约束。
- **许可可撤销**：Fan Content Policy 是 WotC 单方面授予、随时可撤销的许可。如果未来被要求下架，需要有能够单独替换"贵族"背景数据而不影响其他内容的实现方式（规则数据按来源/授权类型分类管理，不要把 SRD 内容和 Fan Content Policy 内容混在同一个不可拆分的数据结构里）。
- **必要的法律声明**：产品中需要包含"本产品是非官方内容，未经 Wizards of the Coast 认可或赞助"一类的标准声明。具体文案位置和展示方式在 `PHASE-01` 任务拆解时确定。
- **数据来源**：SRD 范围内的内容优先复用社区已结构化的开放数据集（如 Open5e）；Fan Content Policy 范围的内容（目前仅"贵族"背景）需要单独整理和标注来源，不依赖收录全部官方内容的数据集（如 5etools），避免引入该数据集本身未经核实的其他内容。

## 关联文档

- PRD：[`REQ-003` 角色数据范围](../../PRD.md#角色数据范围-req-003)、[首轮验收样例](../../PRD.md#首轮验收样例)
- Phase：[`PHASE-01`](../../development/phase-01-character-sheet-mvp.md)
- [`CONTRIBUTING.md`](../../../CONTRIBUTING.md#许可证)

## Amendment

### 2026-12-15：规则数据的目录组织方式

`TASK-002`/`TASK-003` 实施时，原计划按授权来源分目录存放（`src/rules/srd/`、`src/rules/fan-content/`）。调研了同类开源项目的实际做法后调整：

- 官方 Foundry VTT `dnd5e` 系统的做法是只收录 SRD 内容，不收录任何非 SRD 内容，从而完全避开这个问题。
- 5etools 收录全部官方内容（含非 SRD），不按授权分文件夹，而是给每条数据单独打 `source`/`srd` 这类字段标签。

咱们保留"贵族"背景（依据 Fan Content Policy 使用）这个决策本身不变，但目录组织方式改为参考 5etools：**按内容类型分目录**（`src/rules/ancestries/`、`src/rules/classes/`、`src/rules/backgrounds/`），不再按授权分目录；每条数据仍然通过 `RuleSource`（`license` + `reference` 字段）标注授权来源，靠字段而不是目录位置做区分。

影响：如果未来 Fan Content Policy 内容真的需要整体下架，不能再用"删一个目录"一键完成，需要按 `license` 字段遍历筛选。这是相比原方案更高的操作成本，换来和内容类型组织一致、更贴近业内常见做法（5etools）的目录结构。当前项目体量小（3 条数据），这个成本可以接受；原目录结构的设计记录仍保留在上面的正文中，不删除，体现决策变化过程。
