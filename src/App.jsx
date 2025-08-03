// src/App.jsx
import { Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Problems from './pages/Problems';
import ProblemDetail from './pages/ProblemDetail';
import Login from './pages/Login';
import Register from './pages/Register';

import MainLayout from './layout/MainLayout';

export default function App() {
  return (
    <Routes>
      {/* 首页独立渲染 */}
      <Route path="/" element={<Home />} />

      {/* 其余页面使用 MainLayout 包裹 */}
      <Route
        path="/problems"
        element={
          <MainLayout>
            <Problems />
          </MainLayout>
        }
      />
      <Route
        path="/problems/:id"
        element={
          <MainLayout>
            <ProblemDetail />
          </MainLayout>
        }
      />
      <Route
        path="/login"
        element={
          <MainLayout>
            <Login />
          </MainLayout>
        }
      />
      <Route
        path="/register"
        element={
          <MainLayout>
            <Register />
          </MainLayout>
        }
      />
    </Routes>
  );
}
