# 贡献指南

感谢你愿意为面团车卡器贡献代码或文档。提交前请先花几分钟了解下面的流程，能减少来回修改的次数。

## 项目现状

项目当前处于 `PHASE-01` 的 PRD 详细评审阶段，首版车卡功能尚未开始实现。产品需求以 [`docs/PRD.md`](docs/PRD.md) 为准，文档体系说明见 [`AGENTS.md`](AGENTS.md) 和 [`docs/documentation-guide.md`](docs/documentation-guide.md)。提交和这两份文档冲突的改动前，建议先开一个 Issue 讨论。

## 提交流程

没有主仓库写权限的贡献者使用 Fork + Pull Request 流程；有写权限的维护者直接在主仓库建分支开 PR，不需要 fork（GitHub 不支持 fork 到仓库所有者自己的账号）。完整规则见 [`docs/development/git-workflow.md`](docs/development/git-workflow.md)。简要步骤：

1. 没有写权限的贡献者，先 Fork 本仓库到自己的账号；有写权限的维护者跳过这一步。
2. 从主仓库的 `develop` 分支切出 `feature/<topic>`、`fix/<topic>` 或 `docs/<topic>` 分支（有写权限的直接在主仓库切，没有写权限的在自己的 fork 里切）。
3. 完成改动，提交信息使用 [Conventional Commits](https://www.conventionalcommits.org/) 格式（`<type>(<scope>): <subject>`）。
4. 每个提交需要 DCO 签名，见下方说明。
5. 向主仓库的 `develop` 分支发起 Pull Request，并按 PR 模板填写关联编号、变更说明和验证方式。
6. 改动涉及 `docs/` 时，提交前本地执行：

   ```bash
   python3 -B scripts/check-docs.py
   git diff --check
   ```

## DCO 签名

提交时使用 `-s` 参数：

```bash
git commit -s -m "fix(calc): 修正技能加值计算"
```

这会在提交信息末尾加上 `Signed-off-by: <姓名> <邮箱>`，表示你声明自己有权提交这段内容，并同意按本项目的 [GPL-3.0](LICENSE) 授权。完整文本见 [DCO 官方说明](https://developercertificate.org/)。漏签的提交可以用以下命令补签后再推送：

```bash
git commit --amend -s --no-edit
```

## 许可证

- **代码**：本项目代码使用 [GPL-3.0](LICENSE)。提交 Pull Request 即表示你同意按 GPL-3.0 授权你贡献的代码；衍生作品也必须以 GPL-3.0（或其后续版本，视上游选择）开源。
- **D&D 规则内容（SRD 范围）**：引用的 D&D SRD 规则资料使用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)（2014 规则的 SRD 5.1 和 2024 规则的 SRD 5.2 均可用 CC BY 4.0 授权，统一使用这一条款，避免维护两套归属声明），不是 GPL-3.0；代码许可证和规则内容许可证相互独立，互不影响。
- **D&D 规则内容（超出 SRD 范围，依据 Fan Content Policy 使用）**：部分内容（目前已知为首轮验收样例的"贵族"背景）不在 SRD 范围内，依据 Wizards of the Coast 的 Fan Content Policy 使用：必须免费、非商业，标注未经 WotC 认可，且许可随时可能被收回。只要项目包含这部分内容，就不能整体转为闭源或收费。调研过程和影响见 [ADR-0001](docs/architecture/decisions/0001-dnd-rule-content-sourcing.md)。

因为项目目前只要求贡献者签署 DCO（而不是 CLA），所有贡献代码会永久以 GPL-3.0 授权留在项目历史中；如果以后需要把项目整体或部分改为闭源，需要征得每一位贡献者的同意，或只闭源不含外部贡献的部分。这是经过讨论后的明确选择，细节见 [Git 协作规范](docs/development/git-workflow.md)。

## 提问和需求讨论

- Bug、需求建议、文档问题请使用对应的 Issue 模板（`.github/ISSUE_TEMPLATE/`）。
- 需求和验收口径的讨论以 PRD 评审流程为准，不在代码评审中直接扩大产品范围。
