# TS-Study-Hub

AI 驱动的 TypeScript 交互式学习系统——以 TRAE SOLO 为决策中枢，以浏览器前端为产品界面，三者构成一个完整的 Skill 产品。

## 这是什么

TS-Study-Hub 是一个 TRAE Skill，但它不是一段 prompt，而是一个完整的三层系统：

- **TRAE SOLO（AI 决策层）**：学习者画像分析、教学大纲生成、代码检查、进度管理
- **Express 服务器（数据管道层）**：REST API + JSON 文件持久化，桥接 AI 与前端
- **浏览器前端（产品 UI 层）**：Monaco Editor 在线编码 + TypeScript 浏览器端编译 + 进度仪表盘

AI 输出 JSON 数据驱动前端，前端 5 秒轮询自动刷新——AI 不生成一行前端代码，前端保持确定性。

## 快速开始

```bash
# 1. 安装依赖
cd ts-study-hub/project
npm install

# 2. 启动开发服务器（热加载）
npm run dev

# 3. 验证
curl http://localhost:3000/health
# → {"status":"ok"}
```

浏览器打开 `http://localhost:3000`，在 TRAE 中说：

> "学习 TypeScript"

AI 会自动启动四阶段教学流程：采集画像 → 设计大纲 → 生成教材 → 开始学习。

## 使用流程

### 第一阶段：学习者画像

在 TRAE 中输入 `学习 TypeScript`，AI 会通过 5 个问题了解你：

- TypeScript 水平（零基础 / 有 JS 经验 / 想深入 / 想系统化）
- 学习目标（工作需要 / 个人兴趣 / 面试准备）
- 时间投入（快速速成 / 稳步学习 / 深入系统）
- 感兴趣的方向（基础类型 / 泛型 / 工程化等）
- 学习风格（大量练习 / 理论讲解 / 均衡 / 项目实战）

### 第二阶段：大纲确认

AI 根据画像生成模块框架，展示给你确认。你可以增删模块、调整顺序、修改时长——确认后才进入内容生成。

### 第三阶段：内容生成

确认后 AI 一次性生成全部知识点，每个知识点包含：

- **explanation**：Markdown 格式概念讲解
- **examples**：2-3 个渐进式代码示例
- **exercise**：练习题（题目 + 起始代码 + 预期输出 + 渐进提示）

### 第四阶段：交互学习

浏览器左侧显示学习资料（Markdown 渲染），右侧 Monaco Editor 在线编码。写完代码点运行，浏览器端直接编译执行。完成后在 TRAE 中说"检查代码"，AI 读取你的代码比对预期输出，给出反馈。通过后自动标记完成、推进下一课。

## 学习指令

| 指令 | 功能 |
|------|------|
| `学习 TypeScript` / `开始学习` | 启动学习流程 |
| `检查代码` / `Review` | AI 读取你的代码并给出反馈 |
| `下一个` / `继续` | 切换到下一个知识点 |
| `给我提示` | 显示当前练习的渐进式提示 |
| `跳过这个` | 跳过当前知识点 |
| `我的进度` | 展示学习进度报告 |

## 项目结构

```
ts-study-hub/
├── SKILL.md                         # Skill 行为定义（AI 工作流规范）
├── project/
│   ├── package.json
│   ├── server.js                    # Express 后端（11 个 API 端点）
│   ├── public/
│   │   └── index.html               # 前端 SPA（Monaco + TS 编译）
│   ├── playground/                  # 运行时数据（JSON 文件持久化）
│   │   ├── learning-outline.json    # AI 生成的教学大纲
│   │   ├── progress.json            # 学习进度（自动生成）
│   │   ├── current-topic-display.json
│   │   └── user-code.ts             # 用户当前代码
│   └── tutorials/                   # 教程文件
├── references/                      # 参考文档
│   ├── outline-schema.md            # 大纲 JSON Schema 定义
│   ├── api-reference.md             # API 接口文档
│   ├── teaching-methods.md          # 教学方法论
│   └── learning-path.md             # 标准 TypeScript 学习路径
└── examples/                        # 示例文件
    ├── complete-outline.json        # 完整大纲示例
    ├── good-code.ts                 # 优秀代码示例
    └── common-mistakes.ts           # 常见错误示例
```

## API 端点

| 方法 | 端点 | 说明 |
|------|------|------|
| GET | `/health` | 健康检查 |
| GET | `/api/outline` | 获取完整教学大纲 |
| POST | `/api/outline` | 保存教学大纲 |
| GET | `/api/current-topic?topicId=ID` | 获取指定知识点 |
| GET | `/api/current-topic-display` | 获取当前显示的知识点 ID（前端轮询） |
| POST | `/api/set-current-topic` | 设置当前知识点（AI 调用） |
| GET | `/api/user-code` | 获取用户代码 |
| POST | `/api/user-code` | 保存用户代码 |
| POST | `/api/check-code` | 获取用户代码供 AI 检查 |
| POST | `/api/complete-topic` | 更新知识点状态（AI 调用） |
| GET | `/api/progress` | 获取学习进度 |

详细文档见 [API 参考](ts-study-hub/references/api-reference.md)。

## 数据格式

`learning-outline.json` 结构：

```json
{
  "meta": {
    "learnerLevel": "初学者",
    "goal": "工作需要",
    "duration": "1-2周",
    "style": "理论+实践均衡",
    "generatedAt": "2024-01-15T10:30:00Z"
  },
  "modules": [{
    "id": 1,
    "title": "模块名",
    "topics": [{
      "id": "101",
      "title": "知识点名",
      "status": "pending",
      "content": {
        "explanation": "Markdown 格式讲解...",
        "examples": ["// 代码示例..."],
        "exercise": {
          "title": "练习题标题",
          "description": "题目描述",
          "starterCode": "// 起始代码",
          "expectedOutput": "预期输出",
          "hints": ["提示1", "提示2", "提示3"]
        }
      }
    }]
  }]
}
```

**知识点 ID 约定**：首位数字 = 模块编号，后两位 = 模块内序号（如 "301" = 模块 3 第 1 个知识点）。

**状态值**：`pending`（未学习）、`done`（已完成）、`note`（备注）。状态仅 AI 可通过 API 修改，前端不可越权。

完整 Schema 见 [大纲 Schema 文档](ts-study-hub/references/outline-schema.md)。

## 设计原则

- **AI 写数据，不写代码**——AI 输出 JSON，确定性前端消费 JSON，前端代码零 AI 生成
- **三层解耦**——AI 决策、数据管道、前端 UI 各自独立演进
- **JSON 即数据库**——无需数据库依赖，数据文件可 git diff、可备份
- **轮询优于推送**——5 秒轮询替代 WebSocket，简单可靠，学习场景下延迟可接受
- **AI 拥有判断权**——知识点进度仅 AI 可修改，杜绝刷进度
- **零配置启动**——`npm install && npm run dev`，浏览器打开即用

## 技术栈

- [Express.js](https://expressjs.com/) — 后端服务器
- [Monaco Editor](https://microsoft.github.io/monaco-editor/) — 代码编辑器（VS Code 内核）
- [TypeScript Compiler](https://www.typescriptlang.org/) — 浏览器端编译（CDN 加载）
- [marked](https://marked.js.org/) — Markdown 渲染

## License

MIT
