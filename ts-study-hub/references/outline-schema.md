# Learning Outline JSON Schema

Complete structure for the `learning-outline.json` file.

## Root Structure

```json
{
  "meta": { /* Meta Object */ },
  "modules": [ /* Module Array */ ]
}
```

## Meta Object

Contains learner profile and generation metadata.

```json
{
  "meta": {
    "learnerLevel": "初学者|有JS经验|有基础想深入|有经验想系统化",
    "goal": "工作需要|个人兴趣|准备面试|解决特定问题",
    "duration": "1-3天|1-2周|1个月+",
    "style": "大量练习|理论讲解|理论+实践均衡|项目实战",
    "generatedAt": "2024-01-15T10:30:00Z"
  }
}
```

**Field Descriptions:**
- `learnerLevel`: Current TypeScript proficiency level
- `goal`: Primary learning objective
- `duration`: Expected learning duration
- `style`: Preferred learning approach
- `generatedAt`: ISO 8601 timestamp of generation

## Modules Array

Array of learning modules, each containing multiple topics.

```json
{
  "modules": [
    {
      "id": 1,
      "title": "基础类型",
      "topics": [ /* Topic Array */ ]
    }
  ]
}
```

**Module Fields:**
- `id` (number, required): Sequential module identifier
- `title` (string, required): Module display name
- `topics` (array, required): Array of topic objects

## Topic Object

Individual learning topic with complete content.

```json
{
  "id": "101",
  "title": "原始类型 (string, number, boolean)",
  "status": "pending",
  "content": {
    "explanation": "## 概念讲解\n\n详细的概念解释...",
    "examples": [
      "// 示例1：基本用法\nlet name: string = 'TypeScript';",
      "// 示例2：实际应用\nfunction greet(name: string): string { return `Hello, ${name}`; }"
    ],
    "exercise": {
      "title": "练习：声明基本类型变量",
      "description": "请声明三个变量...",
      "starterCode": "// 在下方声明变量\n\n\n// 打印变量\nconsole.log(name, age, isStudent);",
      "expectedOutput": "TypeScript 18 true",
      "hints": [
        "使用 let 或 const 声明变量",
        "类型注解格式：变量名: 类型 = 值"
      ]
    }
  }
}
```

### Topic Field Specifications

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | Yes | Unique topic identifier (e.g., "101", "201") |
| `title` | string | Yes | Topic display name |
| `status` | string | Yes | "pending", "done", or "note" |
| `content` | object | Yes | Content object containing explanation, examples, exercise |
| `content.explanation` | string | Yes | Markdown-formatted concept explanation |
| `content.examples` | array | Yes | Array of 2-3 code examples |
| `content.exercise` | object | Yes | Exercise object (see below) |

### Status Values

- `pending`: Topic not yet started
- `done`: Topic completed successfully
- `note`: Topic has custom note (requires `note` field)

### Explanation Guidelines

The `explanation` field should:

- Use Markdown formatting for structure
- Start with `##` heading for main concept
- Include `###` subheadings for key points
- Use bullet lists for important information
- Keep language accessible and clear
- Avoid overly technical jargon

**Example explanation:**

```markdown
## 原始类型

TypeScript 有三种最基本的原始类型：string、number 和 boolean。

### string 类型

用于文本数据，必须使用引号（单引号或双引号）。

### number 类型

用于数值，包括整数和浮点数。

### boolean 类型

表示逻辑值，只能是 true 或 false。
```

### Examples Guidelines

The `examples` array should:

- Contain 2-3 examples
- Progress from simple to complex
- Each example is a complete code snippet
- Include explanatory comments
- Demonstrate practical usage

**Example structure:**

```json
"examples": [
  "// 示例1：基本用法\nlet name: string = 'TypeScript';\nconsole.log(name);",
  "// 示例2：类型推断\nlet age = 25; // TypeScript 推断为 number 类型\n",
  "// 示例3：实际应用\nfunction greet(name: string): string {\n  return `Hello, ${name}!`;\n}\nconsole.log(greet('World'));"
]
```

### Exercise Object

```json
{
  "title": "练习标题",
  "description": "详细的题目描述，说明要完成什么任务",
  "starterCode": "// 起始代码模板\n// 会自动加载到编辑器中\n",
  "expectedOutput": "预期的输出结果",
  "hints": [
    "第一条提示 - 最模糊",
    "第二条提示 - 更具体",
    "第三条提示 - 接近答案"
  ]
}
```

#### Exercise Field Specifications

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `title` | string | Yes | Exercise title shown to user |
| `description` | string | Yes | Detailed task description |
| `starterCode` | string | Yes | Code template loaded into editor |
| `expectedOutput` | string | Yes | Expected output for verification |
| `hints` | array | Yes | Progressive hints (3-5 items) |

#### Exercise Design Guidelines

**Description:**
- Clearly state what to accomplish
- Explain requirements explicitly
- Mention any constraints

**Starter Code:**
- Provide helpful scaffolding
- Include comments indicating where to write code
- Don't solve the entire problem

**Expected Output:**
- Exact string or value to match
- For multiple outputs, describe format

**Hints:**
- Progress from vague to specific
- First hint: General direction
- Middle hints: More specific guidance
- Final hint: Nearly gives answer
- 3-5 hints is optimal

## Complete Example

See `examples/complete-outline.json` for a full working example of all topics in a curriculum.

## Validation Rules

1. **ID Format**: Topic IDs must be unique strings (typically 3-digit numbers)
2. **Required Fields**: All fields marked "required" must be present
3. **Status Values**: Must be one of "pending", "done", or "note"
4. **Examples**: Must have at least 2 examples per topic
5. **Exercise**: All exercise subfields are required
6. **Markdown**: Explanation field must be valid Markdown

## Common Patterns

### Progressive Difficulty

```
Module 1 (101-105): Basic concepts
Module 2 (201-204): Intermediate
Module 3 (301-305): Advanced
```

### Topic ID Convention

- First digit: Module number (1, 2, 3...)
- Remaining digits: Sequence within module (01, 02, 03...)

Example: "301" = Module 3, Topic 01
