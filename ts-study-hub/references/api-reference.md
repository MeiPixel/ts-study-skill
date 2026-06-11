# TS-Study-Hub API Reference

Complete API documentation for the TS-Study-Hub learning platform server.

## Base URL

```
http://localhost:3000
```

## Content Types

All requests and responses use `Content-Type: application/json`.

## Authentication

No authentication required (development mode).

---

## Endpoints

### Health Check

Check if server is running.

**Endpoint:** `GET /health`

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

**Status Codes:**
- `200 OK`: Server is running

---

### Get Learning Outline

Retrieve the complete learning curriculum.

**Endpoint:** `GET /api/outline`

**Response:**
```json
{
  "meta": {
    "learnerLevel": "初学者",
    "goal": "工作需要",
    "duration": "1-2周",
    "style": "实践为主",
    "generatedAt": "2024-01-15T10:30:00Z"
  },
  "modules": [
    {
      "id": 1,
      "title": "基础类型",
      "topics": [/* topic objects */]
    }
  ]
}
```

**Status Codes:**
- `200 OK`: Outline retrieved successfully
- `500 Internal Server Error`: Failed to read outline file

**Note:** Returns empty outline (`{meta: {}, modules: []}`) if file doesn't exist.

---

### Save Learning Outline

Save or update the complete learning curriculum.

**Endpoint:** `POST /api/outline`

**Request Body:**
```json
{
  "outline": {
    "meta": { /* meta object */ },
    "modules": [ /* modules array */ ]
  }
}
```

**Response:**
```json
{
  "success": true,
  "message": "大纲保存成功",
  "outline": { /* saved outline */ }
}
```

**Status Codes:**
- `200 OK`: Outline saved successfully
- `400 Bad Request`: Invalid outline format
- `500 Internal Server Error`: Failed to write file

**Processing:**
- Ensures all topics have `status` field (defaults to "pending")
- Automatically updates progress.json after saving

---

### Get Specific Topic

Retrieve a single topic by ID.

**Endpoint:** `GET /api/current-topic?topicId={id}`

**Query Parameters:**
- `topicId` (string, required): Topic identifier (e.g., "101")

**Response:**
```json
{
  "id": "101",
  "title": "原始类型",
  "status": "pending",
  "explanation": "## 概念讲解...",
  "examples": ["// code..."],
  "exercise": {
    "title": "练习...",
    "description": "...",
    "starterCode": "// ...",
    "expectedOutput": "...",
    "hints": ["..."]
  }
}
```

**Status Codes:**
- `200 OK`: Topic retrieved successfully
- `400 Bad Request`: Missing topicId parameter
- `404 Not Found`: Topic or outline file doesn't exist
- `500 Internal Server Error`: Failed to read file

---

### Get Current Display Topic

Get the topic ID that should currently be displayed in the frontend.

**Endpoint:** `GET /api/current-topic-display`

**Response:**
```json
{
  "topicId": "101"
}
```

**Status Codes:**
- `200 OK`: Topic ID retrieved
- `500 Internal Server Error`: Failed to read file

**Note:** Returns `{"topicId": null}` if no current topic is set.

---

### Set Current Display Topic

Set which topic should be displayed in the frontend.

**Endpoint:** `POST /api/set-current-topic`

**Request Body:**
```json
{
  "topicId": "101"
}
```

**Response:**
```json
{
  "success": true,
  "message": "当前知识点已设置",
  "topicId": "101"
}
```

**Status Codes:**
- `200 OK`: Topic set successfully
- `400 Bad Request`: Missing topicId parameter
- `500 Internal Server Error`: Failed to write file

**Frontend Behavior:** Frontend polls this endpoint every 5 seconds and auto-loads new content when topicId changes.

---

### Get User Code

Retrieve the code currently written by the user.

**Endpoint:** `GET /api/user-code`

**Response:**
```json
{
  "code": "// User's TypeScript code here\nlet x: number = 42;"
}
```

**Status Codes:**
- `200 OK`: Code retrieved successfully
- `500 Internal Server Error`: Failed to read file

**Note:** Returns default template if file doesn't exist.

---

### Save User Code

Save code written by the user.

**Endpoint:** `POST /api/user-code`

**Request Body:**
```json
{
  "code": "let x: number = 42;"
}
```

**Response:**
```json
{
  "success": true,
  "message": "代码保存成功"
}
```

**Status Codes:**
- `200 OK`: Code saved successfully
- `400 Bad Request`: Code content missing or invalid
- `500 Internal Server Error`: Failed to write file

---

### Check Code (AI Use)

Retrieve user code for AI verification (alias for GET /api/user-code).

**Endpoint:** `POST /api/check-code`

**Request Body:**
```json
{
  "topicId": "101"
}
```

**Response:**
```json
{
  "success": true,
  "code": "// User's code",
  "file": "/path/to/user-code.ts"
}
```

**Status Codes:**
- `200 OK`: Code retrieved successfully
- `400 Bad Request`: Missing topicId parameter
- `404 Not Found`: User code file doesn't exist
- `500 Internal Server Error`: Failed to read file

**Use Case:** Called by AI when user says "检查代码" to retrieve code for verification.

---

### Complete Topic

Update topic status (mark as done or add note).

**Endpoint:** `POST /api/complete-topic`

**Request Body:**
```json
{
  "topicId": "101",
  "status": "done"
}
```

Or with note:

```json
{
  "topicId": "101",
  "status": "note",
  "note": "需要复习"
}
```

**Response:**
```json
{
  "success": true,
  "message": "知识点 101 状态已更新",
  "summary": {
    "total": 18,
    "completed": 5
  },
  "progress": 28
}
```

**Status Codes:**
- `200 OK`: Topic status updated successfully
- `400 Bad Request`: Missing topicId parameter
- `404 Not Found`: Topic or outline file doesn't exist
- `500 Internal Server Error`: Failed to update file

**Status Values:**
- `done`: Mark topic as completed
- `note`: Add custom note to topic
- (no status field): Defaults to "done"

**Processing:**
- Updates topic.status in outline
- Regenerates progress.json
- Returns updated summary

---

### Get Progress

Retrieve learning progress summary.

**Endpoint:** `GET /api/progress`

**Response:**
```json
{
  "summary": {
    "total": 18,
    "completed": 5
  },
  "modules": [
    {
      "name": "第一章：基础类型",
      "items": [
        {
          "id": "101",
          "title": "环境搭建 & Hello World",
          "status": "done",
          "statusText": "已完成"
        },
        {
          "id": "102",
          "title": "原始类型",
          "status": "pending",
          "statusText": "未学习"
        }
      ]
    }
  ]
}
```

**Status Codes:**
- `200 OK`: Progress retrieved successfully
- `500 Internal Server Error`: Failed to read file

**Note:** Returns empty progress (`{summary: {total: 0, completed: 0}, modules: []}`) if file doesn't exist.

---

## Deprecated Endpoints

### Update Progress (Deprecated)

**Endpoint:** `POST /update-progress`

**Status:** `400 Bad Request` with message:
```json
{
  "error": "此接口已废弃，请使用 /api/complete-topic 接口",
  "note": "知识点状态由 AI 管理，前端不可修改"
}
```

**Reason:** Topic status is now managed exclusively by AI through `/api/complete-topic`.

---

## File Structure Reference

API endpoints interact with these files:

```
playground/
├── learning-outline.json      # Main curriculum (GET/POST /api/outline)
├── progress.json               # Progress summary (auto-generated)
├── current-topic-display.json  # Current active topic (GET/POST /api/set-current-topic)
└── user-code.ts                # User's code (GET/POST /api/user-code)
```

---

## Error Response Format

All error responses follow this format:

```json
{
  "error": "Error message description"
}
```

**Common Error Messages:**
- "大纲格式无效" - Outline structure invalid
- "缺少 topicId 参数" - Missing required parameter
- "大纲文件不存在" - Outline file not found
- "读取大纲失败" - Failed to read outline file
- "保存大纲失败" - Failed to write outline file

---

## CORS Configuration

Server enables CORS for all origins:

```
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
```

---

## Usage Patterns

### Initial Learning Session

1. `GET /api/outline` - Check if curriculum exists
2. `POST /api/outline` - Save generated curriculum (AI)
3. `POST /api/set-current-topic` - Set first topic active (AI)
4. `GET /api/current-topic?topicId=101` - Load topic (Frontend)
5. `GET /api/current-topic-display` - Poll for changes (Frontend, every 5s)

### Code Check Flow

1. `POST /api/check-code` - Get user code (AI)
2. (AI verifies code)
3. `POST /api/complete-topic` - Mark topic done (AI)
4. `POST /api/set-current-topic` - Set next topic (AI)
5. Frontend auto-detects change via polling

### User Interaction Flow

1. `GET /api/current-topic-display` - Frontend polls every 5s
2. `GET /api/current-topic?topicId=X` - Load topic when change detected
3. `POST /api/user-code` - Save code on editor changes
4. User requests "检查代码" → AI checks and updates status
5. `GET /api/progress` - Display updated progress
