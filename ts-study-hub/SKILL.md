---
name: ts-study-hub
description: This skill should be used when the user asks to "learn TypeScript", "start learning", "TypeScript tutorial", "create learning plan", "学习TypeScript", "开始学习", "制定学习计划", or needs personalized TypeScript learning with AI-customized curriculum and interactive coding practice.
version: 1.0.0
allowed-tools:
  - AskUserQuestion
  - Read
  - Write
  - Bash(npm:*)
  - Bash(node:${CLAUDE_PLUGIN_ROOT}/ts-study-hub/project/server.js)
---

# TS-Study-Hub: AI-Powered TypeScript Learning System

## Overview

TS-Study-Hub is an interactive learning platform that combines AI-generated curriculum with a browser-based coding environment. It provides personalized TypeScript learning paths with real-time code execution and progress tracking.

**Key Features:**
- AI-customized learning curriculum based on user profile
- Interactive browser-based TypeScript playground
- Automatic progress tracking and state management
- Real-time code compilation and execution
- Polling-based content updates

**System Architecture:**
- **Backend**: Express.js server serving APIs and static files
- **Frontend**: Single-page application with Monaco Editor
- **Storage**: JSON-based persistence in `playground/` directory
- **Communication**: RESTful APIs with 5-second polling for updates

## Prerequisites

Verify the server is running before executing any workflow:

**Server Status Check:**
!`curl -s http://localhost:3000/health | grep -o '"status":"ok"' || echo "NOT_RUNNING"`

If server is not running:
1. Start the server: `cd ${CLAUDE_PLUGIN_ROOT}/ts-study-hub/project && npm start`
2. Wait for startup message: "Server is running on port 3000"
3. Verify health endpoint returns: `{"status":"ok"}`
4. Open browser: `http://localhost:3000`

**Required Dependencies:**
- Node.js and npm installed
- Dependencies installed: `npm install` (run once in project directory)

## Core Workflow

### Phase 1: Learner Profiling

When skill is triggered, gather learner profile using `AskUserQuestion` tool.

Ask these questions in a single multi-question prompt:

```
Please configure your learning profile:

1. TypeScript 水平: 零基础 / 有JS经验 / 学过一点TS / 有基础想深入 / 有经验想系统化
2. 学习目的: 工作需要 / 个人兴趣 / 准备面试 / 解决特定问题
3. 时间投入: 快速速成(1-3天) / 稳步学习(1-2周) / 深入系统(1个月+)
4. 感兴趣内容: 基础类型 / 面向对象 / 泛型高级类型 / 工程化 / 框架集成
5. 学习方式: 大量练习 / 理论讲解 / 理论+实践均衡 / 项目实战
```

**Store responses** for curriculum generation in Phase 3.

### Phase 2: Curriculum Framework Design

Based on learner profile, design a **concise curriculum framework** without detailed content.

**Output format:**

```
【Learning Curriculum】

📊 Learner Profile: [Level] | [Goal] | [Duration]

📚 Module 1: [Module Name]
  - [ID]: [Topic Name]
  - [ID]: [Topic Name]
  ...

📚 Module 2: [Module Name]
  - [ID]: [Topic Name]
  ...

Estimated Duration: [X] days
Total Topics: [Y]

Does this framework meet your expectations?
```

**Wait for user confirmation** before proceeding. Allow modifications:
- Add/remove modules
- Reorder topics
- Adjust duration

**Only proceed to Phase 3** when user explicitly confirms ("可以", "确认", "开始", "Yes").

### Phase 3: Full Content Generation

After confirmation, **generate complete content for all topics** and save to `playground/learning-outline.json`.

**Content Structure Requirements:**

Each topic must include a `content` object containing the following fields:

```
topic: {
  id, title, status,
  content: {
    explanation,
    examples,
    exercise
  }
}
```

1. **content.explanation** (string, Markdown format)
   - Concept explanation in plain language
   - Key points as bullet lists
   - Subheadings for organization

2. **content.examples** (array of strings)
   - 2-3 code examples
   - Progress from simple to complex
   - Each example has explanatory comments

3. **content.exercise** (object)
   - `title`: Exercise title
   - `description`: Detailed task description
   - `starterCode`: Code template loaded into editor
   - `expectedOutput`: Expected output for verification
   - `hints`: Array of progressive hints (3-5 items)

**Complete JSON Structure:**

For detailed schema, see `references/outline-schema.md`.

**CRITICAL**: `explanation`, `examples`, `exercise` must be nested inside the `content` object. Do NOT place them directly on the topic.

**Save the outline:**

```
Write tool → ${CLAUDE_PLUGIN_ROOT}/ts-study-hub/project/playground/learning-outline.json
```

**After saving**, set the first topic as current:

```
POST http://localhost:3000/api/set-current-topic
Body: { "topicId": "[FIRST_TOPIC_ID]" }
```

### Phase 4: Learning Session Start

Inform user that learning content is ready:

```
✅ Learning materials generated!

📚 [X] modules, [Y] topics

Open browser: http://localhost:3000

Current topic: [ID] - [Title]

Complete the exercise and say "检查代码" when done!
```

## Ongoing Interactions

### Check Code

When user says "检查代码", "Review", "检查", "check code":

1. Read user code: `GET /api/user-code`
2. Compare with current topic's `expectedOutput`
3. Provide feedback:
   - ✅ **Correct**: Call `/api/complete-topic` to mark done, proceed to next
   - ❌ **Incorrect**: Point out issues, provide hints
   - 💡 **Optimizable**: Affirm correctness, suggest improvements

### Next Topic

When user says "下一个", "继续", "next":

1. Find next `pending` status topic in outline
2. Call `/api/set-current-topic` with new topic ID
3. Inform user to wait for auto-refresh (5-second polling)

### Mark Topic Status

Use `/api/complete-topic` endpoint to update topic status:

```json
// Mark as done
POST /api/complete-topic
Body: { "topicId": "101", "status": "done" }

// Add note
POST /api/complete-topic
Body: { "topicId": "101", "status": "note", "note": "需要复习" }
```

## API Quick Reference

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/outline` | Retrieve full curriculum |
| POST | `/api/outline` | Save curriculum |
| GET | `/api/current-topic?topicId=ID` | Get specific topic |
| GET | `/api/current-topic-display` | Get current active topic ID |
| POST | `/api/set-current-topic` | Set active topic |
| GET | `/api/user-code` | Get user's code |
| POST | `/api/user-code` | Save user's code |
| POST | `/api/complete-topic` | Update topic status |
| GET | `/api/progress` | Get learning progress |

For detailed API documentation, see `references/api-reference.md`.

## Frontend Behavior

**Automatic Polling:**
- Frontend polls `/api/current-topic-display` every 5 seconds
- Content auto-loads when new topic detected
- No manual refresh required

**Loading States:**
- No content: Shows "🤖 AI 正在编写教材..." with animation
- Content loaded: Auto-switches to learning materials

**Exercise Display:**
- Exercise shown in dedicated panel above editor
- Starter code auto-loads into Monaco Editor
- Hint button reveals progressive hints

## Command Triggers

**Initial Activation:**
- "学习 TypeScript" / "开始学习" / "教我 TypeScript" / "制定学习计划"

**During Learning:**
- "下一个" / "继续" → Next topic
- "检查代码" / "Review" → Check current code
- "给我提示" → Show hints for current exercise
- "跳过这个" → Skip current topic

**Progress Management:**
- "我的进度" → Display learning progress
- "重新开始" → Reset learning progress

## Best Practices

1. **Generate Once** – Create all content after user confirmation, never in batches
2. **Complete Content** – Every topic must have explanation, examples, AND exercise
3. **Clear Exercises** – Exercise must have clear description and expected output
4. **Immediate Updates** – Call API immediately after completing a topic
5. **Encourage First** – When checking code, affirm correct parts before suggesting improvements
6. **Verify Server** – Always check server health before starting workflow
7. **Use Imperative Form** – Write instructions as commands to Claude, not descriptions to user

## Additional Resources

### Reference Files

For detailed specifications and examples, consult:

- **`references/outline-schema.md`** – Complete JSON structure for curriculum
- **`references/api-reference.md`** – Detailed API endpoint documentation
- **`references/teaching-methods.md`** – Pedagogical guidelines for content generation
- **`references/learning-path.md`** – Standard TypeScript learning progression
- **`examples/complete-outline.json`** – Full example of generated curriculum

### Server Management

The Express server runs on port 3000 and serves:
- Static files from `public/` directory
- API endpoints prefixed with `/api/`
- Health check at `/health`

**Logs:** Server logs all API calls to console for debugging.

**Persistence:** All data stored in `playground/` directory as JSON files.
