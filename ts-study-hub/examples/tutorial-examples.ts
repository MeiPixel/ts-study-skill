// TypeScript 教学示例集合
// 这些示例用于教学演示和练习

// ========== 第一章: 基础类型 ==========

// 示例 1.1: Hello World (101 - 环境搭建)
// 教学重点: TypeScript 的基本语法
const greeting: string = "Hello, TypeScript!";
console.log(greeting);

// 练习: 定义你自己的问候语
// __________

// 示例 1.2: 原始类型 (102)
// 教学重点: string, number, boolean 类型注解
let username: string = "Alice";
let userAge: number = 25;
let isStudent: boolean = true;
let nothing: null = null;
let notDefined: undefined = undefined;

// 练习: 定义你自己的变量
// let myName: _______ = "________"
// let myAge: _______ = ___

// 示例 1.3: 数组类型 (103)
// 教学重点: 数组的类型注解语法
let scores: number[] = [85, 90, 78, 92];
let names: string[] = ["Alice", "Bob", "Charlie"];

// 泛型写法 (另一种方式)
let scores2: Array<number> = [85, 90, 78, 92];

// 元组 - 固定长度和类型的数组
let person: [string, number] = ["Alice", 25];

// 练习: 定义一个包含你3门课程成绩的数组
// let myScores: _______ = [___, ___, ___]

// 示例 1.4: 枚举类型 (104)
// 教学重点: 枚举提供有意义的名称
enum Role {
    Admin,      // 0
    User,       // 1
    Guest       // 2
}

let currentUser: Role = Role.User;

// 可以自定义值
enum StatusCode {
    OK = 200,
    NotFound = 404,
    ServerError = 500
}

// 练习: 定义一个颜色枚举
// enum Color {
//     Red,
//     Green,
//     ___
// }

// ========== 第二章: 对象与接口 ==========

// 示例 2.1: Interface 基础 (201)
// 教学重点: 描述对象的形状
interface User {
    id: number;
    name: string;
    email: string;
}

// 使用接口定义对象
const alice: User = {
    id: 1,
    name: "Alice",
    email: "alice@example.com"
};

// 练习: 定义一个 Product 接口并使用它
// interface Product {
//     name: _______;
//     price: _______;
// }
// const myProduct: Product = {
//     name: "________",
//     price: ___
// };

// 示例 2.2: 可选属性 (202)
// 教学重点: ? 表示可选
interface User2 {
    id: number;
    name: string;
    age?: number;      // 可选 - 可能不存在
    address?: string;  // 可选
}

const bob: User2 = {
    id: 2,
    name: "Bob"
    // age 和 address 可以不提供
};

const charlie: User2 = {
    id: 3,
    name: "Charlie",
    age: 30
    // address 可以不提供
};

// 示例 2.3: 只读属性 (202)
// 教学重点: readonly 防止修改
interface ImmutableUser {
    readonly id: number;
    name: string;
}

const diana: ImmutableUser = {
    id: 4,
    name: "Diana"
};

// diana.id = 5;  // 错误! 不能修改只读属性
diana.name = "Diana Smith";  // OK - name 不是只读的

// 练习: 定义一个包含只读ID的接口
// interface Book {
//     readonly isbn: _______;
//     title: _______;
//     author?: _______;
// }

// 示例 2.4: 类型别名 (203)
// 教学重点: type 关键字创建类型别名
type ID = number | string;
type Status = "pending" | "success" | "error";

let userId: ID = 123;      // OK
let productId: ID = "abc"; // OK

let requestStatus: Status = "pending";

// ========== 第三章: 函数类型 ==========

// 示例 3.1: 函数参数与返回值类型 (301)
// 教学重点: 完整的函数类型注解
function add(a: number, b: number): number {
    return a + b;
}

function greet(name: string): string {
    return `Hello, ${name}!`;
}

// 练习: 编写一个 multiply 函数
// function multiply(x: _______, y: _______): _______ {
//     return ___ * ___;
// }

// 示例 3.2: 箭头函数类型 (302)
// 教学重点: 箭头函数的类型注解
const subtract = (a: number, b: number): number => {
    return a - b;
};

// 更简洁的写法
const divide = (a: number, b: number): number => a / b;

// 示例 3.3: 可选参数与默认参数 (303)
// 教学重点: ? 和 = 的区别
function greetUser(name: string, greeting?: string): string {
    return greeting ? `${greeting}, ${name}` : `Hi, ${name}`;
}

greetUser("Alice");                    // "Hi, Alice"
greetUser("Bob", "Hello");             // "Hello, Bob"

// 默认参数
function createGreeting(name: string, greeting: string = "Hello"): string {
    return `${greeting}, ${name}!`;
}

createGreeting("Alice");               // "Hello, Alice!"
createGreeting("Bob", "Hi");           // "Hi, Bob!"

// 示例 3.4: Rest 参数 (304)
// 教学重点: ...args 收集多个参数
function sum(...numbers: number[]): number {
    return numbers.reduce((total, n) => total + n, 0);
}

sum(1, 2, 3);           // 6
sum(1, 2, 3, 4, 5);     // 15

// 练习: 编写一个找到最大值的函数
// function findMax(...numbers: _______): _______ {
//     return Math.max(...numbers);
// }

// ========== 第四章: 高级类型 ==========

// 示例 4.1: 联合类型 (401)
// 教学重点: | 表示"或"的关系
type StringOrNumber = string | number;

let value: StringOrNumber;
value = "hello";  // OK
value = 42;       // OK
// value = true;  // 错误!

// 示例 4.2: 交叉类型 (402)
// 教学重点: & 表示"且"的关系
interface HasName {
    name: string;
}
interface HasAge {
    age: number;
}
type Person = HasName & HasAge;

const person: Person = {
    name: "Alice",
    age: 25
};

// 示例 4.3: 字面量类型 (403)
// 教学重点: 精确的值作为类型
type Direction = "up" | "down" | "left" | "right";

let move: Direction = "up";
// move = "diagonal";  // 错误!

// ========== 第五章: 泛型 ==========

// 示例 5.1: 泛型函数 (501)
// 教学重点: <T> 表示泛型类型参数
function identity<T>(arg: T): T {
    return arg;
}

const num = identity<number>(42);      // 42
const str = identity<string>("hello"); // "hello"

// 类型推断 - 可以省略类型参数
const num2 = identity(42);
const str2 = identity("hello");

// 示例 5.2: 泛型约束 (502)
// 教学重点: extends 限制泛型范围
interface Lengthwise {
    length: number;
}

function logLength<T extends Lengthwise>(arg: T): void {
    console.log(arg.length);
}

logLength("hello");   // OK - string 有 length
logLength([1, 2, 3]); // OK - array 有 length
// logLength(123);     // 错误! number 没有 length

// 练习: 编写一个泛型函数，获取数组的第一个元素
// function getFirst<T>(arr: _______): _______ {
//     return arr[0];
// }

// 示例 5.3: 泛型接口 (503)
// 教学重点: 接口也可以有泛型
interface Box<T> {
    value: T;
}

const stringBox: Box<string> = { value: "hello" };
const numberBox: Box<number> = { value: 42 };

// 练习: 定义一个泛型的 Result 接口
// interface Result<T> {
//     success: _______;
//     data: _______;
//     error?: _______;
// }
