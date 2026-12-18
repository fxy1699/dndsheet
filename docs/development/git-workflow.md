# Git 协作规范

状态：维护中
版本：0.14
基线日期：2026-12-14
维护角色：Git 协作规范维护人
状态确认日期：待定

本文定义本项目的分支模型、提交信息格式和合并流程，供个人开发阶段遵循，并为后续团队协作预留扩展空间。本文只覆盖工程协作方式，不涉及产品需求、阶段验收或文档状态确认，这些仍以[文档规范](../documentation-guide.md)为准。

## 版本号管理范围

项目当前只用单仓库交付，版本号管理范围限定为以下两类，职责不互相替代：

| 版本类型 | 管理范围 | 事实来源 |
| --- | --- | --- |
| 产品发布版本 | 软件整体对外发布的版本，使用 SemVer，通过 `main` 上的 tag 体现 | 本文[发布方式](#发布方式) |
| 文档版本 | PRD、Phase、ADR 等单份文档各自的内容基线，和产品发布版本不要求同步 | [文档规范](../documentation-guide.md#编号版本与基线) |

以下两类版本号目前不纳入管理范围，原因和触发条件记录如下，避免后续重复讨论同一问题：

- **子仓库/子包版本**：项目当前和可预见范围内只用单仓库交付，没有需要独立版本化的子包（例如规则数据包、组件库）。如果以后拆分出独立仓库或子包，再补充子包版本号规则和与产品发布版本的对应关系。
- **存档/数据格式版本**：玩家本地保存的角色卡数据暂不引入 schema 版本号。首版数据结构仍在变化中，提前引入版本字段的收益有限。等数据结构出现需要兼容迁移的变化时，再补充版本号和迁移方案，并记录在对应的 ADR 中（数据结构属于技术决策，不属于本文范围）。

## 分支模型

采用简化版 Git-flow：保留 `main` 和 `develop` 两条长期分支，不单独设置 `release/*` 分支，也不单独区分 `hotfix/*`。

| 分支 | 用途 | 生命周期 |
| --- | --- | --- |
| `main` | 只包含已发布内容，始终可发布 | 长期 |
| `develop` | 日常集成分支，功能合并到这里 | 长期 |
| `feature/<topic>` | 新功能或需求开发 | 短期，完成后合并即删除 |
| `fix/<topic>` | 缺陷修复，不区分紧急程度 | 短期，完成后合并即删除 |
| `docs/<topic>` | 仅文档改动 | 短期，完成后合并即删除 |

`<topic>` 使用小写英文和连字符，简要描述改动内容，例如 `feature/character-sheet-form`、`fix/ac-calc-rounding`、`docs/phase-01-prd-review`。

修复类分支默认从 `main` 和 `develop` 中较新的提交切出；如果某个修复必须立刻上线且暂时来不及走完整评审，从 `main` 切出后需要同时合回 `main` 和 `develop`，避免遗漏。

GitHub 仓库的默认分支设置为 `develop`（而不是 `main`），因为贡献者发起 Pull Request 时，GitHub 默认把目标定位到仓库的默认分支；默认分支设为 `develop` 可以让日常的 `feature/*`、`fix/*`、`docs/*` 分支默认 PR 到正确的目标，减少手动改目标分支的情况。

## 发布方式

不单独设置 `release/*` 分支：发布时直接发起 `develop` → `main` 的 Pull Request（合并方式见[合并策略](#合并策略)），`develop` 可以多次合并到 `main` 而不立即发布，`main` 的 HEAD 不要求始终等于最新 tag：合并和发布是两个独立的动作，由维护角色判断什么时候积累了足够有意义的内容再发布。

`v0.2.0` 发布时例外地建立过一次性的 `release/v0.2.0` 分支，只是为了在本地解决 `main`/`develop` 历史不对齐导致的合并冲突（见[合并策略](#合并策略)），不是标准流程的一部分；修复后的发布不再需要这个分支。

### 版本号规则

版本标签使用语义化版本（[SemVer](https://semver.org/lang/zh-CN/)），格式为 `vMAJOR.MINOR.PATCH`：

- `MAJOR`：不兼容的破坏性变化，例如存档格式不兼容旧版本。
- `MINOR`：新增功能，且向下兼容。
- `PATCH`：仅修复缺陷，不新增功能，不破坏兼容性。

该版本号表示软件发布版本，与 [文档版本](../documentation-guide.md#编号版本与基线) 分开维护，两者不要求同步变化。

### 打 tag 的流程

1. 确认 `main` 上累积的内容已经构成一次有意义的发布，判断依据由维护角色把握，不要求每次合并都发布。
2. 按 SemVer 规则确定本次版本号。
3. 在 `main` 上打 annotated tag（带说明信息，而不是只指向提交的 lightweight tag）：

   ```bash
   git tag -a v0.3.0 -m "发布 v0.3.0：完成角色卡填写与核对流程"
   ```

4. 整理独立的发布说明（release notes），内容基于这次发布累计的 Conventional Commits 记录归类整理（按 `feat`、`fix` 等分组），发布说明随 tag 一起发布（例如作为仓库托管平台的 Release 页面）。
5. 发布说明必须锁定这次发布对应的 `PHASE-NN`、该 Phase 建立时记录的 PRD 版本基线，以及本次发布中实际已验收通过的 `AC-NNN` 列表（从 [`docs/traceability.md`](../traceability.md) 摘录当时的状态）。
6. 发布说明只汇总这次发布的变化摘要，不替代 [`docs/changelog.md`](../changelog.md)；`changelog.md` 继续记录影响产品范围、阶段状态或文档规则的变化，两者分工不同。

### 与 PRD 版本的关系

产品发布版本不与 PRD 版本做数字换算，两者变化节奏不同：PRD 版本按评审节奏频繁变化，产品发布版本按"攒够有意义的内容"的节奏变化，一次发布可能只覆盖 PRD 的一部分已确认内容，也可能跨越 PRD 的多次修订。

两者的对应关系通过第 5 步锁定的 `PHASE-NN`、PRD 版本基线和 `AC-NNN` 列表追溯，而不是通过版本号本身推算。这份记录是发布时点的历史快照：PRD 之后如何修改、`AC-NNN` 之后如何变化，都不影响已发布版本的 release notes，就像 Accepted 的 ADR 是历史快照、修改需要新增 Amendment 一样。

## Fork + Pull Request 流程

GitHub 不支持把仓库 fork 到仓库所有者自己的同一个账号下，因此"所有人都 fork"在只有一个人、且仓库挂在个人账号下时无法实际执行。按是否有主仓库写权限区分：

- **有主仓库写权限的维护者**：直接在主仓库建 `feature/*`、`fix/*` 或 `docs/*` 分支，不需要 fork。
- **没有写权限的外部贡献者**：使用 fork 流程。

两者都必须通过 Pull Request 合并，不能直接推送到 `main` 或 `develop`，这一点由[分支保护规则](#分支保护规则)强制执行，不豁免管理员。

维护者流程：

1. 从主仓库的 `develop`（紧急修复场景从 `main`）切出 `feature/*`、`fix/*` 或 `docs/*` 分支。
2. 开发完成后，向主仓库对应的目标分支（通常是 `develop`）发起 Pull Request。
3. PR 通过检查和必要的 review 后，合并进主仓库。个人开发阶段可以自行合并；团队协作开始后，补充最少审核人数等要求。
4. 合并后删除对应的功能分支。

外部贡献者流程：

1. 将主仓库 fork 到自己的账号下。
2. 在自己的 fork 中，从主仓库的 `develop`（紧急修复场景从 `main`）切出 `feature/*`、`fix/*` 或 `docs/*` 分支。
3. 开发完成后，从自己 fork 的分支向主仓库对应的目标分支（通常是 `develop`）发起 Pull Request。
4. PR 通过检查和必要的 review 后，合并进主仓库。
5. 合并后删除对应的功能分支，保持 fork 的分支列表整洁。

### DCO 签名

每个提交需要附带 [DCO（Developer Certificate of Origin）](https://developercertificate.org/) 签名，声明提交者有权提交这段内容，并同意按项目最终采用的开源许可证授权。签名方式是在提交时加 `-s`：

```bash
git commit -s -m "feat(sheet): 新增属性调整值计算"
```

会在提交信息末尾自动加上 `Signed-off-by: <姓名> <邮箱>`。缺少签名的提交需要用 `git commit --amend -s` 补签后再推送。贡献指南见 [`CONTRIBUTING.md`](../../CONTRIBUTING.md)。

## PR / Issue 模板

仓库托管在 GitHub，使用以下模板引导提交者填写必要信息：

| 模板 | 路径 | 用途 |
| --- | --- | --- |
| Pull Request | [`.github/pull_request_template.md`](../../.github/pull_request_template.md) | 要求关联编号、变更类型、验证方式和文档同步检查 |
| Bug 报告 | [`.github/ISSUE_TEMPLATE/bug_report.yml`](../../.github/ISSUE_TEMPLATE/bug_report.yml) | 对应 [`buglist.md`](../development/buglist.md) 的缺陷登记流程 |
| 需求建议 | [`.github/ISSUE_TEMPLATE/feature_request.yml`](../../.github/ISSUE_TEMPLATE/feature_request.yml) | 对应 PRD 的新需求/需求变更评审流程 |
| 文档问题 | [`.github/ISSUE_TEMPLATE/doc_issue.yml`](../../.github/ISSUE_TEMPLATE/doc_issue.yml) | 文档错误、过时或矛盾，不涉及产品需求变化 |

Issue 模板按[需求、缺陷、技术债和待办的区分](../documentation-guide.md#需求缺陷技术债和待办的区分)分类，关闭了空白 Issue，强制提交者先判断类型。模板本身不改变文档规范定义的事实来源和确认流程，只是收集信息入口。

## Commit 规范

提交信息使用 [Conventional Commits](https://www.conventionalcommits.org/) 格式：

```text
<type>(<scope>): <subject>
```

常用 `type` 取值：

| type | 含义 |
| --- | --- |
| `feat` | 新功能 |
| `fix` | 缺陷修复 |
| `docs` | 仅文档变更 |
| `refactor` | 不改变行为的代码重构 |
| `test` | 测试相关 |
| `chore` | 构建、依赖、工具等杂项 |
| `style` | 不影响逻辑的格式调整 |
| `perf` | 性能优化 |

`scope` 是可选的改动范围（例如模块名、文档类型），`subject` 用简洁的中文或英文描述改动内容和原因。

## 合并策略

按目标分支区分合并方式，两条规则不是同一回事，不能套用同一种合并方式：

- **合并到 `develop`**（feature/fix/docs 等短期分支）：统一使用 **squash merge**，一个 PR 压缩成一条提交，提交信息遵循 Conventional Commits 格式，内容基于 PR 标题和描述整理。这些分支合并完就会被删除，不会再被合并第二次，squash 不会造成后续问题，还能保持 `develop` 的历史干净、便于按 `type` 生成变更摘要。
- **合并到 `main`**（`develop` → `main` 的发布 PR）：必须使用 **Create a merge commit**（普通 merge，不 squash）。`develop` 和 `main` 是两条长期分支，发布会反复把 `develop` 合并进 `main`；squash merge 会把 `develop` 的提交历史压缩成 `main` 上的一个新提交（新 hash），导致两条分支的祖先关系被切断——下一次发布再合并时，git 会把上次已经发布过的内容也当成"双方各自独立新增的文件"，在大量文件上产生虚假的 add/add 冲突。这个问题在 `v0.2.0` 发布时真实出现过（`v0.1.0` 发布时把 `develop` squash 成了 `main` 上的一个提交，`v0.2.0` 再次合并 `develop` 时在 18+ 个文件上冲突，修复方式见 [changelog](../changelog.md) 2026-12-17 记录）。普通 merge commit 能保留两条分支的祖先关系，此后的发布才能持续走干净的 `develop` → `main` 合并。

对应在 GitHub 仓库设置（Settings → General → Pull Requests）中：

- 开启 **Allow squash merging**（给合并到 `develop` 的 PR 用）和 **Allow merge commits**（给合并到 `main` 的发布 PR 用），关闭 **Allow rebase merging**。
- 开启 **Automatically delete head branches**，PR 合并后自动清理分支；发布 PR 如果需要保留 `develop` 供后续核对，合并时可以取消勾选"删除分支"覆盖这一次的默认行为。

同时允许多种合并方式后，GitHub 网页合并按钮的下拉框默认选中哪一种不受这里的设置控制，且可能和期望的不一致。合并 `develop` → `main` 的发布 PR 时，必须手动确认选的是 **Create a merge commit**，或者用命令行明确指定（`gh pr merge --merge`），不要直接点网页按钮的默认选项——`v0.2.0` 发布时就因为点了默认选项实际落成了 squash，没达到保留祖先关系的目的，发现后又补了一次修复。

## 分支保护规则

在 GitHub 仓库设置（Settings → Branches）中，对 `main` 和 `develop` 分别建立保护规则：

| 规则 | `main` | `develop` |
| --- | --- | --- |
| Require a pull request before merging | 开启 | 开启 |
| Require approvals | 当前 0（个人阶段），团队协作后按需提高 | 当前 0，团队协作后按需提高 |
| Require status checks to pass before merging | 开启，勾选 `check-docs`、`build`、`dco` | 开启，勾选 `check-docs`、`build`、`dco` |
| Require branches to be up to date before merging | 开启 | 开启 |
| Require linear history | 关闭（发布 PR 需要用普通 merge commit，见[合并策略](#合并策略)） | 开启（配合只允许 squash merge） |
| Require conversation resolution before merging | 开启 | 开启 |
| Allow force pushes | 关闭 | 关闭 |
| Allow deletions | 关闭 | 关闭 |
| Do not allow bypassing the above settings | 开启，不豁免管理员 | 开启，不豁免管理员 |

"不豁免管理员"是因为[Fork + Pull Request 流程](#fork-pull-request-流程)要求所有人（包括项目维护者）都走 PR，不直接推送到 `main` 或 `develop`。

`main` 的 Require linear history 在 `v0.2.0` 发布时关闭，原因见[合并策略](#合并策略)：`develop` 合并进 `main` 必须保留普通 merge commit 才能让两条分支的祖先关系对得上，而"线性历史"规则恰好会禁止任何 merge commit（只允许 squash/rebase）。`develop` 自身的 Require linear history 保持不变，feature 分支继续用 squash merge。

状态检查当前只包含 `scripts/check-docs.py` 对应的文档检查工作流；代码相关的测试、类型检查、构建验证待进入实现阶段补充后，一并加入必需状态检查列表。

来自 fork 的 Pull Request 默认不应共享仓库的 CI secrets。后续配置 CI 工作流时，涉及密钥的步骤只在合并到 `main`/`develop` 后触发（例如用 `pull_request` 而不是 `pull_request_target` 事件），具体规则待 CI 工作流建立时在本文补充。

## 当前阶段的简化

项目目前处于个人开发阶段，以下要求可以从简，团队正式协作后再补充：

- PR 不强制要求指定数量的审核人，作者可以自行合并。
- CI 新增 `build` 检查（`pnpm install`、`pnpm lint`、`pnpm format:check`、`pnpm test`、`pnpm build`），覆盖 oxlint 检查、Prettier 格式检查、Vitest 单元测试和 TypeScript 构建（`strict` 模式）。代码格式化用 Prettier（配置见 `.prettierrc.json`），编辑器基础风格用 `.editorconfig`；两者都不处理 `docs/` 下的 Markdown，文档格式仍由 `scripts/check-docs.py` 校验。
- 代码标识符和注释统一使用英文；`docs/` 下的文档保持中文。页面上展示给用户的文案属于产品内容，保持中文，统一放进 i18next 的翻译资源文件（`src/i18n/locales/`），不在代码里硬编码，详见 [ADR-0002](../architecture/decisions/0002-frontend-tech-stack.md#amendment)。
- `main`/`develop` 的分支保护规则已在[分支保护规则](#分支保护规则)中定义，当前只用默认的 0 审核人数，团队协作后提高。
- 暂不建立 `CODEOWNERS` 文件：个人开发阶段只有一个贡献者，按路径分配审核人没有实际意义。团队组建、出现多人分模块负责时再建立，并在[分支保护规则](#分支保护规则)中补充"Require review from Code Owners"。

## 关联文档

- [项目文档规范](../documentation-guide.md)
- [AGENTS.md](../../AGENTS.md)
- [贡献指南](../../CONTRIBUTING.md)
