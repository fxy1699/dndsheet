# 面团车卡器

状态：维护中
版本：0.1
基线日期：2026-12-15
维护角色：项目维护人

D&D 开团前角色卡创建工具：填卡 → 核对 → 交付。产品范围见 [`docs/PRD.md`](docs/PRD.md)，当前进度见 [`docs/development/timeline.md`](docs/development/timeline.md)。

首版（`PHASE-01`）只支持 2014 规则、1 级、人类、吟游诗人、贵族背景的组合，技术栈见 [ADR-0002](docs/architecture/decisions/0002-frontend-tech-stack.md)。

## 本地开发

```bash
pnpm install
pnpm dev      # 启动开发服务器
pnpm build    # 类型检查 + 生产构建
pnpm lint     # oxlint 检查
```

## 法律声明

本项目基于 Wizards of the Coast 的 D&D 5e 系统参考文档（SRD，CC BY 4.0）开发，部分内容（如背景）依据 Wizards of the Coast 的 Fan Content Policy 使用，详见 [ADR-0001](docs/architecture/decisions/0001-dnd-rule-content-sourcing.md)。本项目未经 Wizards of the Coast 认可或赞助。

代码遵循 [GPL-3.0](LICENSE) 开源协议，贡献指南见 [`CONTRIBUTING.md`](CONTRIBUTING.md)。

## 协作文档入口

- [`AGENTS.md`](AGENTS.md)：Agent 协作入口
- [`docs/documentation-guide.md`](docs/documentation-guide.md)：文档体系说明
- [`docs/development/git-workflow.md`](docs/development/git-workflow.md)：Git 协作规范
