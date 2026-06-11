# TypeScript 代码评分标准

## 评分等级

### A+ (优秀) - 自动更新进度

- 代码语法完全正确
- 类型注解完整且准确
- 没有使用 any 类型
- 代码风格良好
- 满足所有题目要求

### A (良好) - 自动更新进度

- 代码语法正确
- 类型注解基本完整
- 没有使用 any 类型
- 满足题目核心要求

### B (合格) - 需要小改进

- 代码语法正确
- 类型注解有少量遗漏
- 功能完整但可优化

### C (需改进) - 不更新进度

- 存在类型错误
- 使用了 any 类型
- 代码逻辑有误

## 常见问题检查

### 类型安全

❌ **不通过**: 使用 `any`
```typescript
let data: any = fetchSomething();
```

✅ **通过**: 使用具体类型或 `unknown`
```typescript
let data: unknown = fetchSomething();
// 或
interface DataType { field: string; }
let data: DataType = fetchSomething();
```

### 类型注解

❌ **不通过**: 缺少类型
```typescript
function add(a, b) {
    return a + b;
}
```

✅ **通过**: 完整注解
```typescript
function add(a: number, b: number): number {
    return a + b;
}
```

### 数组类型

❌ **不通过**: 类型不明确
```typescript
let items = [];
```

✅ **通过**: 明确数组类型
```typescript
let items: string[] = [];
// 或
let items: Array<number> = [];
```

### 接口使用

❌ **不通过**: 直接使用对象字面量
```typescript
let user = {
    name: "Alice",
    age: 25
};
```

✅ **通过**: 定义接口
```typescript
interface User {
    name: string;
    age: number;
}
let user: User = {
    name: "Alice",
    age: 25
};
```

## 自动更新条件

只有满足以下全部条件时，才自动更新 `progress.json`：

1. 评分等级为 A 或 A+
2. 没有 TypeScript 编译错误
3. 没有使用 `any` 类型
4. 没有使用 `as any` 断言

## 反馈模板

### 优秀代码反馈
```markdown
✅ 代码检查通过！

你的代码完美实现了题目要求：
- 正确使用了 [具体类型]
- 类型注解完整准确
- 代码风格清晰

📊 进度已自动更新！
```

### 需要改进反馈
```markdown
⚠️ 代码需要改进

发现以下问题：

1. [问题1描述]
   建议修改：[具体修改建议]

2. [问题2描述]

修改后请再次提交检查。
```

### 部分正确反馈
```markdown
📝 代码基本正确，但可以优化

当前实现：
- ✅ [正确点1]
- ✅ [正确点2]
- 💡 [可优化点]

优化建议：[具体建议]
```
