---
name: commit-and-push
description: 用于提交和推送代码。当用户说"提交代码"、"推送代码"、"push"、"commit"、"提交并推送"、"发布代码"时触发。自动完成代码审查、简化、提交并推送到 GitHub。
---

# 提交并推送代码

提交代码的标准化流程，确保每次都经过质量检查并推送到 GitHub。

## 触发条件

当用户提出以下任一意图时使用此 skill：
- 提交代码、commit、提交
- 推送代码、push、推送
- 提交并推送
- 发布代码

## 远程仓库

本项目只推送到 GitHub：

| 远程名 | 地址 |
|--------|------|
| `origin` | `https://github.com/xiaoqiu1219/vue3-Ts--BLOG.git`（GitHub） |

主分支为 `master`。该仓库关联了 GitHub Actions（`.github/workflows/`）自动部署到 GitHub Pages。
**不要**再添加或推送到 Gitee 等其他远程。

推送前先确认远端配置：

```bash
git remote -v
```

如果 `origin` 不是上面的 GitHub 地址，先停下来告知用户，不要擅自修改远端配置。

## 提交流程

### 第 1 步：查看工作区状态

```bash
git status
```

了解当前有哪些文件被修改、暂存或未跟踪。如果没有任何改动，告知用户并结束。

### 第 2 步：代码审查

**必须先审查再提交**，审查范围仅限本次改动：`git diff HEAD` 加 `git status` 中的未跟踪新文件，不扫描无关文件。顺序如下：

1. **/code-review** — 检查 diff 中的正确性 bug 和可复用/简化/效率问题
2. 修复 code-review 发现的问题
3. **/simplify** — 仅检查代码复用、简化、效率、架构层面（不找 bug）
4. 应用 simplify 的建议

> 注：纯二进制文件（如 favicon.ico、图片等）可跳过两项审查；若同批还有代码文件，仍需审查代码部分。

### 第 3 步：暂存并提交

将改动暂存并创建提交：

```bash
git add <files>
git commit -m "type(scope): 中文描述"
```

**提交信息要求**：
- 使用**中文**描述
- 遵循 conventional commits 格式：`type(scope): 中文描述`
- 常用 type：`feat`（新功能）、`fix`（修复）、`chore`（杂项）、`style`（样式）、`refactor`（重构）、`docs`（文档）、`ci`（CI/CD）、`build`（构建/webpack 配置）
- 不知道该写什么 scope 时可以直接省略：`type: 中文描述`
- 也可以交互式生成：`npm run commit`（Commitizen + cz-customizable）

提交时有两个 husky 钩子生效：

- `commit-msg` — commitlint 按 `.commitlintrc.json` 校验提交信息，不合规范直接拒绝提交
- `pre-commit` — 只对**暂存区里有改动的代码文件**执行 ESLint（仅校验，不自动修复）；项目未安装 ESLint 时自动跳过

涉及 `webpack.config.js`、`package.json`、`tailwind.config.js`、`postcss.config.js` 等配置改动时，手动执行一次 `npm run build` 做全量校验。

### 第 4 步：推送到 GitHub

```bash
git push origin master
```

如果推送失败（网络、认证等），报告错误并保留本地提交，不要自动改用其他远程。

### 第 5 步：确认结果

汇总提交和推送结果，告知用户：
- 提交的 hash 和 message
- origin（GitHub）推送状态
- `ci.yml` 构建检查与 `deploy.yml` 部署到 GitHub Pages 通常需要 1-2 分钟
