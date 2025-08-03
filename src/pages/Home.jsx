import { Link } from "react-router-dom";
import logo from "../assets/logo.png"; // 确保你有这张图，否则可注释掉

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-6 shadow">
        <div className="flex items-center space-x-3">
          <img src={logo} alt="Logo" className="h-10 w-10 object-contain" />
          <h1 className="text-xl font-bold text-blue-800">Leetcode Clone</h1>
        </div>
        <nav className="space-x-4">
          <Link to="/login" className="text-blue-700 hover:underline">
            登录
          </Link>
          <Link to="/register" className="bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800">
            注册
          </Link>
        </nav>
      </header>

      {/* Main Content */}
      <main className="text-center mt-32">
        <h2 className="text-4xl font-semibold mb-4">刷题，从这里开始。</h2>
        <p className="text-lg text-gray-600 mb-8">
          一个专为留学生打造的免费刷题平台，涵盖 TOEFL / IELTS / SAT / AP 等全部真题。
        </p>
        <div>
          <Link to="/problems" className="bg-blue-700 text-white px-6 py-3 rounded text-lg hover:bg-blue-800">
            开始练习
          </Link>
        </div>
      </main>
    </div>
  );
}
