import React from "react";
import { BrowserRouter as Router, useLocation } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import AppRoutes from "./routes/AppRoutes";
import { ROUTE_CONFIGS } from "./config/routes";

const AppContent: React.FC = () => {
  const location = useLocation();

  // 查找当前路由的配置
  const currentRoute = ROUTE_CONFIGS.find(
    (route) => route.path === location.pathname,
  );

  // 检查是否为404页面（路径不在路由配置中）
  const isNotFound = !currentRoute;

  // 默认使用布局，除非明确设置为false
  const shouldUseLayout = currentRoute?.useLayout !== false;

  // 如果是404页面，直接渲染路由（不包含布局）
  if (isNotFound) {
    return <AppRoutes />;
  }

  // 对于需要布局的页面
  if (shouldUseLayout) {
    return (
      <MainLayout>
        <AppRoutes />
      </MainLayout>
    );
  } else {
    // 对于不需要布局的页面，直接渲染路由
    return <AppRoutes />;
  }
};

const App: React.FC = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;
