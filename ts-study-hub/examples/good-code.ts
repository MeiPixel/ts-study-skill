// TypeScript 优秀代码示例集合

// ========== 基础类型 ==========
// 示例 1: 原始类型
let username: string = "Alice";
let age: number = 25;
let isActive: boolean = true;
let nothing: null = null;
let notDefined: undefined = undefined;

// 示例 2: 数组与元组
let numbers: number[] = [1, 2, 3, 4, 5];
let mixed: (string | number)[] = [1, "two", 3, "four"];
let tuple: [string, number] = ["Alice", 25];

// 示例 3: 枚举
enum Role {
    Admin,
    User,
    Guest
}
let currentRole: Role = Role.User;

// ========== 对象与接口 ==========
// 示例 4: Interface 定义
interface User {
    id: number;
    name: string;
    email: string;
    age?: number;  // 可选属性
    readonly createdAt: Date;  // 只读属性
}

const user: User = {
    id: 1,
    name: "Alice",
    email: "alice@example.com",
    createdAt: new Date()
};

// 示例 5: 类型别名
type ID = number | string;
type UserStatus = "active" | "inactive" | "pending";

let userId: ID = 123;
let status: UserStatus = "active";

// ========== 函数类型 ==========
// 示例 6: 函数类型注解
function add(a: number, b: number): number {
    return a + b;
}

// 示例 7: 箭头函数
const multiply = (x: number, y: number): number => x * y;

// 示例 8: 可选参数与默认参数
function greet(name: string, greeting?: string): string {
    return greeting ? `${greeting}, ${name}` : `Hello, ${name}`;
}

function createFullName(
    first: string,
    last: string,
    middle: string = ""
): string {
    return middle ? `${first} ${middle} ${last}` : `${first} ${last}`;
}

// 示例 9: Rest 参数
function sum(...numbers: number[]): number {
    return numbers.reduce((acc, n) => acc + n, 0);
}

// 示例 10: 函数类型
type MathOperation = (a: number, b: number) => number;

const divide: MathOperation = (a, b) => {
    if (b === 0) throw new Error("Division by zero");
    return a / b;
};

// ========== 高级类型 ==========
// 示例 11: 联合类型
type StringOrNumber = string | number;
let value: StringOrNumber = "hello";
value = 42;  // OK

// 示例 12: 交叉类型
interface HasName {
    name: string;
}
interface HasAge {
    age: number;
}
type Person = HasName & HasAge;

const person: Person = {
    name: "Bob",
    age: 30
};

// 示例 13: 字面量类型
type Direction = "up" | "down" | "left" | "right";
let move: Direction = "up";

// 示例 14: 类型断言 (谨慎使用)
const input = document.getElementById("input") as HTMLInputElement;
const value2: string = input.value;

// ========== 泛型 ==========
// 示例 15: 泛型函数
function identity<T>(arg: T): T {
    return arg;
}

const num = identity<number>(42);
const str = identity("hello");

// 示例 16: 泛型约束
interface Lengthwise {
    length: number;
}
function logLength<T extends Lengthwise>(arg: T): void {
    console.log(arg.length);
}

// 示例 17: 泛型接口
interface Box<T> {
    value: T;
}
const stringBox: Box<string> = { value: "hello" };
const numberBox: Box<number> = { value: 42 };

// ========== 实用类型 ==========
// 示例 18: Partial (所有属性可选)
interface Todo {
    title: string;
    description: string;
    completed: boolean;
}
function updateTodo(todo: Todo, updates: Partial<Todo>): Todo {
    return { ...todo, ...updates };
}

// 示例 19: Required (所有属性必需)
interface PartialTodo {
    title?: string;
    description?: string;
}
type FullTodo = Required<PartialTodo>;

// 示例 20: Pick (选取部分属性)
type TodoPreview = Pick<Todo, "title" | "completed">;
