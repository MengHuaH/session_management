import React, { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { Spin, message } from "antd";
import { useAuth } from "../hooks/useAuth";
import { SubjectType } from "../api/api_client";
import { useNavigate } from "react-router-dom";

interface AuthGuardProps {
  children: React.ReactNode;
  requiresAuth?: boolean;
}

const AuthGuard: React.FC<AuthGuardProps & { userTypes?: SubjectType[] }> = ({
  children,
  requiresAuth = false,
  userTypes,
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, checkTokenValidity, validateToken, token } =
    useAuth();
  const [isChecking, setIsChecking] = useState(true);
  const [isValidToken, setIsValidToken] = useState(false);

  const userType = localStorage.getItem("user_type") as SubjectType;

  useEffect(() => {
    const checkAuthentication = async () => {
      setIsChecking(true);

      try {
        // 如果不需要认证，直接通过
        if (!requiresAuth) {
          setIsValidToken(true);
          return;
        }

        // 检查本地token有效性
        const isTokenValid = checkTokenValidity();

        if (!isTokenValid) {
          setIsValidToken(false);
          return;
        }

        // 如果需要认证且已认证，验证token
        if (requiresAuth && isAuthenticated && token) {
          const isValid = await validateToken();
          setIsValidToken(isValid);

          if (!isValid) {
            message.warning("登录已过期，请重新登录");
          }
        } else {
          setIsValidToken(false);
        }
      } catch (error) {
        console.error("认证检查失败:", error);
        setIsValidToken(false);
      } finally {
        setIsChecking(false);
      }
    };

    checkAuthentication();
  }, [
    requiresAuth,
    isAuthenticated,
    checkTokenValidity,
    validateToken,
    token,
    location,
  ]);

  useEffect(() => {
    const init = () => {
      if (!userTypes || !userTypes.includes(userType)) {
        return navigate("/not-found");
      }
    };
    if (requiresAuth) {
      init();
    }
  }, [userTypes, userType, requiresAuth]);

  // 显示加载状态
  if (isChecking) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Spin size="large" tip="检查登录状态..." />
      </div>
    );
  }

  // 如果不需要认证，直接渲染子组件
  if (!requiresAuth) {
    return <>{children}</>;
  }

  // 如果需要认证但token无效，跳转到登录页
  if (requiresAuth && !isValidToken) {
    return (
      <Navigate
        to="/member-login"
        replace
        state={{
          from: location,
          message: "请先登录以访问此页面",
        }}
      />
    );
  }

  // 认证通过，渲染子组件
  return <>{children}</>;
};

export default AuthGuard;
