# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

TS-Study-Hub 是一个 Claude Code 技能（skill），用于通过 AI 生成个性化 TypeScript 学习大纲，配合浏览器端交互式编程环境进行教学。项目本身**不是一个独立应用**——它依赖 Claude Code 作为"AI 导师"来生成学习内容、检查代码和管理学习进度。

## 常用命令

```bash
# 安装依赖（首次使用）
cd ts-study-hub/project && npm install

# 启动开发服务器（热加载，修改代码自动重启）
npm run dev

# 启动生产服务器
npm start

# 检查服务器是否运行
curl -s http://localhost:3000/health
```

服务器运行在 **端口 3000**，浏览器访问 `http://localhost:3000`。

## 架构

### 三层结构

```
SKILL.md (Claude Code 技能定义)
    ↓ 控制 AI 行为，定义多阶段工作流
project/server.js (Express 后端)
    ↓ 提供 REST API，管理 JSON 文件持久化
project/public/index.html (前端 SPA)
    ↓ Monaco Editor + TypeScript 浏览器端编译执行
```

### 后端 (server.js)

单个 Express 服务器文件，无路由拆分。API 端点通过 `/api/` 前缀区分：

- **大纲管理**: `GET/POST /api/outline` — 读写 `playground/learning-outline.json`
- **知识点切换**: `GET /api/current-topic-display` + `POST /api/set-current-topic` — AI 通过写入 `playground/current-topic-display.json` 控制前端显示哪个知识点
- **代码存取**: `GET/POST /api/user-code` — 读写 `playground/user-code.ts`
- **进度管理**: `POST /api/complete-topic` + `GET /api/progress` — AI 标记知识点完成状态，自动更新 `progress.json`

所有数据持久化在 `playground/` 目录的 JSON 文件中，无数据库。

### 前端 (index.html)

单文件 SPA，使用 CDN 加载：
- **Monaco Editor** — 代码编辑，语言设置为 TypeScript
- **TypeScript 编译器** (CDN) — 浏览器端编译，通过 `ts.transpileModule()` 编译后 `new Function()` 执行
- **marked** — Markdown 渲染学习资料

**关键通信模式**: 前端每 5 秒轮询 `/api/current-topic-display`，检测 `topicId` 变化后自动加载新知识点内容。AI 不直接操作前端，而是通过 API 写入文件，前端轮询发现变化后自己更新。

### Skill 工作流 (SKILL.md)

1. **学习者画像** — 收集用户 TypeScript 水平、学习目标、时间投入等
2. **大纲框架设计** — 生成模块/知识点框架，等待用户确认
3. **完整内容生成** — 确认后一次性生成所有知识点的 explanation + examples + exercise，保存到 `learning-outline.json`
4. **学习会话** — 引导用户打开浏览器开始学习

学习过程中，AI 通过 API 管理状态：用户说"检查代码"→ AI 读取用户代码比对预期输出 → 标记完成 → 切换到下一知识点。

### 数据格式

`learning-outline.json` 结构：
```json
{
  "meta": { "learnerLevel", "goal", "duration", "style", "generatedAt" },
  "modules": [{
    "id": 1, "title": "模块名",
    "topics": [{
      "id": "101", "title": "知识点名", "status": "pending|done|note",
      "explanation": "Markdown 讲解",
      "examples": ["代码示例..."],
      "exercise": { "title", "description", "starterCode", "expectedOutput", "hints": [...] }
    }]
  }]
}
```

知识点 ID 约定：首位数字 = 模块编号，后两位 = 模块内序号（如 "301" = 模块 3 第 1 个知识点）。

### 前端状态管理

知识点有三种状态，仅由 AI 通过 `/api/complete-topic` 修改：
- `pending` — 未学习（灰色）
- `done` — 已完成（绿色）
- `note` — 带备注（黄色）

前端不可直接修改知识点状态，旧接口 `/update-progress` 已废弃。

### 参考文件

- `references/outline-schema.md` — 大纲 JSON schema 完整定义
- `references/api-reference.md` — API 详细文档
- `references/teaching-methods.md` — 教学方法论（苏格拉底式提问、渐进式复杂度等）
- `references/learning-path.md` — 标准 TypeScript 学习路径（5 周计划）
- `examples/complete-outline.json` — 完整大纲示例
