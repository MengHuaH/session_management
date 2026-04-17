import React from "react";
import { Routes, Route } from "react-router-dom";
import { ROUTE_CONFIGS } from "../config/routes";
import AuthGuard from "../components/AuthGuard";

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {ROUTE_CONFIGS.map((route) => (
        <Route
          key={route.key}
          path={route.path}
          element={
            <AuthGuard
              requiresAuth={route.requiresAuth}
              userTypes={route.userTypes}
            >
              <route.component />
            </AuthGuard>
          }
        />
      ))}
    </Routes>
  );
};

export default AppRoutes;
