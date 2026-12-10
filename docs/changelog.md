# 文档与项目变更记录

状态：维护中
版本：0.3
基线日期：2026-12-10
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

### 2026-12-10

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
