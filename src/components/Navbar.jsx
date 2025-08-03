import { Link } from 'react-router-dom';

export default function Navbar({ toggleSidebar }) {
  const token = localStorage.getItem('token'); // 从 localStorage 获取 token

  const handleLogout = () => {
    localStorage.removeItem('token'); // 清除 token
    window.location.reload(); // 重新加载页面，更新导航栏状态
  };

  return (
    <header className="flex items-center justify-between px-8 py-6 shadow">
      {/* 左侧：菜单按钮 */}
      <button
        onClick={toggleSidebar}
        className="text-gray-600 hover:text-gray-900 focus:outline-none text-xl"
      >
        ☰
      </button>

      {/* 右侧：导航链接 */}
      <nav className="space-x-4">
        <Link to="/" className="px-3 py-2 hover:bg-gray-200 rounded">
          Home
        </Link>
        <Link to="/problems" className="px-3 py-2 hover:bg-gray-200 rounded">
          Problems
        </Link>
        <Link to="/categories" className="px-3 py-2 hover:bg-gray-200 rounded">
          Categories
        </Link>
        <Link to="/profile" className="px-3 py-2 hover:bg-gray-200 rounded">
          Profile
        </Link>

        {token ? (
          <>
            <span className="text-blue-700">欢迎回来，用户</span>
            <button
              onClick={handleLogout}
              className="bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800"
            >
              退出
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-blue-700 hover:underline">
              登录
            </Link>
            <Link
              to="/register"
              className="bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800"
            >
              注册
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}
