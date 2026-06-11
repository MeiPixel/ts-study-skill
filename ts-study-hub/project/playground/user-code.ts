// 定义 User 接口
interface User {
  name: string;
  age: number;
}

// 可选：使用 nullable 类型
type NullableUser = User | null;

// 转换以下 Python 函数
// def format_user(user):
//     if user is None:
//         return "No user"
//     return f"{user['name']} is {user['age']} years old"

function formatUser(user: NullableUser): string {
  // 在这里添加你的实现
  return "";
}

// 测试用例
const user1: User = { name: "Alice", age: 30 };
const user2: NullableUser = null;

console.log(formatUser(user1));
console.log(formatUser(user2));