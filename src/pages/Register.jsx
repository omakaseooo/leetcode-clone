// src/pages/Register.jsx

import React from 'react';

export default function Register() {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="w-full max-w-md bg-white p-6 rounded shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-center">注册</h2>
        <form>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">用户名</label>
            <input
              type="text"
              className="w-full border rounded px-3 py-2"
              placeholder="请输入用户名"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">邮箱</label>
            <input
              type="email"
              className="w-full border rounded px-3 py-2"
              placeholder="请输入邮箱"
            />
          </div>
          <div className="mb-6">
            <label className="block text-sm font-medium mb-1">密码</label>
            <input
              type="password"
              className="w-full border rounded px-3 py-2"
              placeholder="请输入密码"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            创建账户
          </button>
        </form>
      </div>
    </div>
  );
}
