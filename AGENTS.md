# Agent 协作说明

本文是仓库级协作入口，面向 Codex 和其他参与项目工作的开发 Agent。产品需求、阶段计划、验收结果和文档规则以 `docs/` 下的对应事实来源为准。

## 开始工作前

- 先阅读 [`docs/documentation-guide.md`](docs/documentation-guide.md)。
- 根据任务读取对应的 PRD、Roadmap、Phase、Timeline、Traceability、Buglist 和 ADR。
- 先确认当前任务所属的事实来源，再修改其他文档中的摘要或索引。
- 用户已经确认的产品范围、验收口径和阶段状态需要保留稳定编号和版本关系。

## 文档协作规则

- 产品需求以 [`docs/PRD.md`](docs/PRD.md) 或已经确认的产品需求文档为准。
- 阶段顺序、目标、依赖和出口以 [`docs/development/roadmap.md`](docs/development/roadmap.md) 为准。
- 阶段任务、实际交付和验收结果以对应 Phase 文档为准。
- 当前状态、阻塞项和下一步同步到 [`docs/development/timeline.md`](docs/development/timeline.md)。
- `REQ-NNN`、`AC-NNN` 的编号和追踪入口同步到 [`docs/traceability.md`](docs/traceability.md)。
- 重要变化记录到 [`docs/changelog.md`](docs/changelog.md)。
- 分支命名、commit 规范和 PR/合并流程以 [`docs/development/git-workflow.md`](docs/development/git-workflow.md) 为准，提交代码或文档改动前按该规范建分支和写提交信息。
- 文档状态的正式确认由维护角色完成。Agent 可以整理内容和提出状态变更，只有在用户或维护角色明确确认后才将状态写成已确认、已验收或其他正式状态。
- 未进入正式基线的 PRD 草稿可以直接修改、删除或重写。已经登记的稳定编号不复用。
- 讨论当前问题时如需参考其他项目，只读取与当前问题直接相关的内容；如果无法判断是否需要额外信息，先向用户提问确认，再扩大参考范围。

## 当前项目阶段

`PHASE-00` 已验收。`PHASE-01` 的 PRD 已确认（版本 1.0），`REQ-001`~`REQ-007`、`AC-009`~`AC-013` 已登记到 [`docs/traceability.md`](docs/traceability.md)，详见 [`PHASE-01`](docs/development/phase-01-character-sheet-mvp.md)。当前工作重点是 `PHASE-01` 的任务拆解；开始前需先确认 D&D 规则资料的来源、版本和授权细节（见 `PHASE-01` 的前置条件与阻塞项）。

## 提交前检查

在完成文档变更后执行：

```bash
python3 -B scripts/check-docs.py
git diff --check
```

文档检查脚本负责结构和一致性校验。需求确认、验收判断和文档状态确认仍由维护角色完成。

## Git 操作确认

任何改变已提交或共享状态的 git/GitHub 操作——`git commit`、`git push`、`git merge`、`gh pr merge`、创建或删除分支、打 tag，以及修改 GitHub 仓库设置（分支保护规则、合并方式、默认分支等）——执行前必须先说明具体要执行的命令或改动，等待用户明确同意后才能执行。不得在未获逐次确认的情况下连续执行多个这类操作。
