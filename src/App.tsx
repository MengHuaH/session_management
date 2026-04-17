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

  // 默认使用布局，除非明确设置为false
  const shouldUseLayout = currentRoute?.useLayout !== false;

  if (
    ROUTE_CONFIGS.filter((route) => route.path === location.pathname).length ==
    0
  ) {
    return <AppRoutes />;
  }

  // 默认使用布局，除非明确设置为false
  if (shouldUseLayout) {
    return (
      <MainLayout>
        <AppRoutes />
      </MainLayout>
    );
  }

  // 对于不需要布局的页面，直接渲染路由
  return <AppRoutes />;
};

const App: React.FC = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;
