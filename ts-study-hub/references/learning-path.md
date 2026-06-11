# TypeScript 完整学习路径

## 学习路线图

```
┌─────────────────────────────────────────────────────┐
│                    TypeScript 入门                    │
├─────────────────────────────────────────────────────┤
│                                                      │
│  Day 1-2: 基础类型                                    │
│  ├─ 原始类型 (string, number, boolean)               │
│  ├─ 数组与元组                                       │
│  └─ 枚举类型                                         │
│                                                      │
│  Day 3-4: 对象与接口                                  │
│  ├─ Interface 定义                                   │
│  ├─ 可选属性与只读属性                                │
│  └─ 类型别名                                         │
│                                                      │
│  Day 5-6: 函数类型                                    │
│  ├─ 参数与返回值类型                                  │
│  ├─ 箭头函数                                         │
│  └─ 可选参数与 rest 参数                              │
│                                                      │
│  Day 7-8: 高级类型                                    │
│  ├─ 联合类型                                         │
│  ├─ 交叉类型                                         │
│  └─ 字面量类型                                       │
│                                                      │
│  Day 9-10: 泛型                                       │
│  ├─ 泛型函数                                         │
│  ├─ 泛型约束                                         │
│  └─ 泛型接口                                         │
│                                                      │
└─────────────────────────────────────────────────────┘
```

## 第一周: 类型基础

### Day 1: 环境与原始类型

**目标**: 搭建环境，理解基本类型

**知识点**:
- [101] 环境搭建 & Hello World
- [102] 原始类型 (string, number, boolean)

**练习**:
```typescript
// 练习: 定义三个变量
let message: string = "Hello TypeScript";
let count: number = 42;
let isActive: boolean = true;
```

**验收标准**:
- 能正确安装 TypeScript
- 理解类型注解语法
- 能使用 tsc 编译代码

### Day 2: 数组与枚举

**目标**: 掌握集合类型

**知识点**:
- [103] 数组与元组
- [104] 枚举类型

**练习**:
```typescript
// 练习: 定义数组和枚举
let numbers: number[] = [1, 2, 3];
let user: [string, number] = ["Alice", 25];

enum Color { Red, Green, Blue }
let favorite: Color = Color.Blue;
```

**验收标准**:
- 区分数组类型和元组类型
- 理解枚举的作用
- 能正确使用泛型数组语法

## 第二周: 对象与接口

### Day 3: Interface 基础

**目标**: 描述对象形状

**知识点**:
- [201] Interface 基础
- [202] 可选属性与只读属性

**练习**:
```typescript
interface User {
    id: number;
    name: string;
    email?: string;      // 可选
    readonly createdAt: Date;  // 只读
}
```

**验收标准**:
- 理解 interface 的作用
- 区分可选和必需属性
- 知道 readonly 的含义

### Day 4: 类型别名

**目标**: 灵活组织类型

**知识点**:
- [203] 类型别名
- [204] 联合类型入门

**练习**:
```typescript
type ID = number | string;
type Status = "pending" | "success" | "error";
```

**验收标准**:
- 会使用 type 定义别名
- 理解联合类型的基本用法
- 知道何时用 type vs interface

## 第三周: 函数类型

### Day 5: 函数类型注解

**目标**: 类型化函数

**知识点**:
- [301] 函数参数类型
- [302] 箭头函数类型

**练习**:
```typescript
function add(a: number, b: number): number {
    return a + b;
}

const multiply = (x: number, y: number): number => x * y;
```

**验收标准**:
- 能正确标注参数类型
- 理解返回值类型推断
- 掌握箭头函数类型

### Day 6: 高级函数特性

**目标**: 掌握函数灵活性

**知识点**:
- [303] 可选参数与默认参数
- [304] rest 参数

**练习**:
```typescript
function greet(name: string, greeting?: string): string {
    return greeting ? `${greeting}, ${name}` : `Hi, ${name}`;
}

function sum(...numbers: number[]): number {
    return numbers.reduce((a, b) => a + b, 0);
}
```

**验收标准**:
- 理解可选参数的语法
- 会使用默认参数
- 掌握 rest 参数

## 第四周: 高级类型

### Day 7: 联合与交叉

**目标**: 组合类型

**知识点**:
- [401] 联合类型
- [402] 交叉类型
- [403] 字面量类型

**练习**:
```typescript
// 联合
type StringOrNumber = string | number;

// 交叉
interface HasName { name: string; }
interface HasAge { age: number; }
type Person = HasName & HasAge;

// 字面量
type Direction = "up" | "down" | "left" | "right";
```

**验收标准**:
- 理解联合和交叉的区别
- 会使用字面量类型
- 知道类型收窄

### Day 8: 类型断言与守卫

**目标**: 精细控制类型

**知识点**:
- [404] 类型断言
- [405] 类型守卫

**练习**:
```typescript
// 类型守卫
function isString(value: unknown): value is string {
    return typeof value === "string";
}

if (isString(input)) {
    console.log(input.toUpperCase());
}
```

**验收标准**:
- 理解类型断言的风险
- 会使用 typeof 和 instanceof
- 掌握类型谓词

## 第五周: 泛型

### Day 9: 泛型基础

**目标**: 编写可复用类型

**知识点**:
- [501] 泛型函数
- [502] 泛型约束

**练习**:
```typescript
function identity<T>(arg: T): T {
    return arg;
}

interface Lengthwise {
    length: number;
}
function logLength<T extends Lengthwise>(arg: T) {
    console.log(arg.length);
}
```

**验收标准**:
- 理解泛型的作用
- 会定义泛型函数
- 掌握泛型约束

### Day 10: 泛型接口与工具类型

**目标**: 实战泛型

**知识点**:
- [503] 泛型接口
- [504] 工具类型 (Partial, Required, Pick)

**练习**:
```typescript
interface Box<T> {
    value: T;
}

interface Todo {
    title: string;
    completed: boolean;
}
type PartialTodo = Partial<Todo>;
```

**验收标准**:
- 会定义泛型接口
- 理解常用工具类型
- 能阅读复杂泛型代码

## 学习建议

### 每日学习流程

1. **回顾** (5分钟)
   - 复习昨天的知识点

2. **学习** (15分钟)
   - 阅读教程
   - 理解概念

3. **练习** (20分钟)
   - 完成练习题
   - 运行代码

4. **总结** (5分钟)
   - 记录笔记
   - 标记疑问

### 学习检查点

| 检查点 | 内容 | 标准 |
|--------|------|------|
| Day 2 | 能定义基本类型并编译 | 3个练习全对 |
| Day 4 | 能定义并使用接口 | 独立完成User接口 |
| Day 6 | 能类型化函数 | 正确标注3个函数 |
| Day 8 | 理解联合类型 | 能解释union vs intersection |
| Day 10 | 能使用泛型 | 写出泛型函数 |

### 进阶学习资源

完成基础路径后，可以学习：

- **类型体操** - 高级类型操作
- **声明合并** - interface 合并
- **装饰器** - 类装饰与元数据
- **模块系统** - import/export
- **配置深入** - tsconfig 高级选项
