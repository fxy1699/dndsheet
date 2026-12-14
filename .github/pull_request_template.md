<!--
提交前请先阅读 AGENTS.md 和 docs/development/git-workflow.md。
仅文档改动也要走这个模板，不要清空直接提交。
-->

## 关联条目

<!-- 填写本次 PR 关联的编号，没有的留空或写"无"。一个 PR 尽量只对应一类改动。 -->

- `PHASE-NN`:
- `REQ-NNN` / `AC-NNN`:
- `BUG-NNN`:

## 变更说明

<!-- 改了什么、为什么改。引用相关的 PRD/Phase/ADR 章节或链接。 -->

## 变更类型

<!-- 勾选一项，和 commit type 对应，见 docs/development/git-workflow.md#commit-规范 -->

- [ ] feat 新功能
- [ ] fix 缺陷修复
- [ ] docs 仅文档
- [ ] refactor 重构（不改变行为）
- [ ] test 测试
- [ ] chore 构建/依赖/工具
- [ ] style 格式调整
- [ ] perf 性能优化

## 验证方式

<!-- 写清楚怎么验证这次改动，命令、步骤或人工检查结果。 -->

- [ ] 改动涉及 `docs/`，已执行 `python3 -B scripts/check-docs.py` 并通过
- [ ] 已执行 `git diff --check`
- [ ] 所有提交都带 DCO 签名（`git commit -s`），见 [CONTRIBUTING.md](../CONTRIBUTING.md)
- [ ] 其他验证：

## 文档同步检查

<!-- 只在改动影响对应事实来源时勾选，不涉及的留空。 -->

- [ ] 更新了 PRD / Phase 文档正文
- [ ] 同步了 `docs/development/timeline.md`
- [ ] 同步了 `docs/traceability.md`
- [ ] 记录到 `docs/changelog.md`
- [ ] 更新了 `docs/development/buglist.md`

## 是否破坏兼容性

- [ ] 是，说明影响：
- [ ] 否
