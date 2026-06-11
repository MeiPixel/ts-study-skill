// TypeScript 常见错误示例集合
// 用于学习识别和修复类型错误

// ========== 错误 1: 使用 any 类型 ==========
// ❌ 错误
function processData(data: any) {
    return data.value;
}

// ✅ 正确
interface Data {
    value: string;
}
function processData2(data: Data) {
    return data.value;
}

// ========== 错误 2: 缺少类型注解 ==========
// ❌ 错误
function add(a, b) {
    return a + b;
}

// ✅ 正确
function add2(a: number, b: number): number {
    return a + b;
}

// ========== 错误 3: 数组类型不明确 ==========
// ❌ 错误
let items = [];

// ✅ 正确
let items2: string[] = [];
// 或
let items3: Array<number> = [];

// ========== 错误 4: 可选属性处理不当 ==========
// ❌ 错误 - 可选属性可能为 undefined
interface User {
    name: string;
    age?: number;
}
function getAge(user: User): number {
    return user.age;  // 可能返回 undefined
}

// ✅ 正确
function getAge2(user: User): number {
    return user.age ?? 0;  // 提供默认值
}

// ========== 错误 5: 类型断言滥用 ==========
// ❌ 错误 - 使用 as any
const value: unknown = "hello";
const length = (value as any).length;

// ✅ 正确 - 使用类型守卫
const length2 = typeof value === "string" ? value.length : 0;

// ========== 错误 6: 联合类型未区分 ==========
// ❌ 错误
function printId(id: string | number) {
    console.log(id.toUpperCase());  // number 没有 toUpperCase
}

// ✅ 正确
function printId2(id: string | number) {
    if (typeof id === "string") {
        console.log(id.toUpperCase());
    } else {
        console.log(id);
    }
}

// ========== 错误 7: 忽略 null 检查 ==========
// ❌ 错误
function getLength(str: string | null) {
    return str.length;  // str 可能为 null
}

// ✅ 正确
function getLength2(str: string | null) {
    return str?.length ?? 0;
}

// ========== 错误 8: 对象字面量多余属性 ==========
// ❌ 错误
interface Point {
    x: number;
    y: number;
}
const point: Point = { x: 1, y: 2, z: 3 };  // z 不在接口中

// ✅ 正确
// 方案 1: 删除多余属性
const point2: Point = { x: 1, y: 2 };

// 方案 2: 使用索引签名
interface Point3D {
    x: number;
    y: number;
    [key: string]: number;
}
const point3: Point3D = { x: 1, y: 2, z: 3 };

// ========== 错误 9: 函数返回类型不匹配 ==========
// ❌ 错误
function getRandomNumber(): number {
    return Math.random() > 0.5 ? 42 : "not a number";
}

// ✅ 正确
function getRandomNumber2(): number {
    return Math.random() > 0.5 ? 42 : 0;
}

// ========== 错误 10: 泛型约束缺失 ==========
// ❌ 错误
function logLength<T>(arg: T) {
    console.log(arg.length);  // T 不一定有 length 属性
}

// ✅ 正确
interface Lengthwise {
    length: number;
}
function logLength2<T extends Lengthwise>(arg: T) {
    console.log(arg.length);
}
