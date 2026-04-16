import { useState, useCallback } from "react";
import { message } from "antd";
import {
  AuthControllerClient,
  AuthMemberDto,
  AuthCommunityStaffDto,
  AuthPlatformStaffDto,
  OtpControllerClient,
  SendOtpDto,
  SubjectType,
} from "../api/api_client";

export interface LoginParams {
  phone: string;
  password?: string;
  otpCode?: string;
  userType?: SubjectType;
}

export interface SendOtpParams {
  phone: string;
  subjectType?: SubjectType;
  scenario?: string;
}

export interface LoginResponse {
  token: string;
  success: boolean;
}

export interface UseAuthReturn {
  loading: boolean;
  login: (params: LoginParams) => Promise<LoginResponse | null>;
  sendOtp: (params: SendOtpParams) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  token: string | null;
  checkTokenValidity: () => boolean;
  validateToken: () => Promise<boolean>;
}

export const useAuth = (): UseAuthReturn => {
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const checkTokenValidity = useCallback((): boolean => {
    if (!token) return false;

    try {
      // 简单的token有效性检查（可根据实际需求扩展）
      const storedToken = localStorage.getItem("auth_token");
      // 这里可以添加JWT解析、过期时间检查等逻辑
      return storedToken === token;
    } catch (error) {
      return false;
    }
  }, [token]);

  const validateToken = useCallback(async (): Promise<boolean> => {
    if (!token) return false;

    try {
      // 调用验证token的API（需要后端提供相应接口）
      // const authClient = new AuthControllerClient();
      // const isValid = await authClient.validateToken(token);
      // return isValid;

      // 暂时返回true，实际项目中需要调用API验证
      return true;
    } catch (error) {
      console.error("Token验证失败:", error);
      return false;
    }
  }, [token]);

  const login = useCallback(
    async (params: LoginParams): Promise<LoginResponse | null> => {
      setLoading(true);

      try {
        const authClient = new AuthControllerClient();
        const userType = params.userType || "member";

        let response;

        switch (userType) {
          case SubjectType.Community_staff:
            const communityStaffData = new AuthCommunityStaffDto({
              phone: params.phone,
              password: params.password,
              otpCode: params.otpCode,
            });
            response = await authClient.loginCommunityStaff(communityStaffData);
            break;

          case SubjectType.Platform_staff:
            const platformStaffData = new AuthPlatformStaffDto({
              phone: params.phone,
              password: params.password,
              otpCode: params.otpCode,
            });
            response = await authClient.loginPlatformStaff(platformStaffData);
            break;

          default:
            const memberData = new AuthMemberDto({
              phone: params.phone,
              password: params.password,
              otpCode: params.otpCode,
            });
            response = await authClient.loginMember(memberData);
        }

        // 从响应中提取token
        const responseToken =
          (response as any)?.data?.userSession?.[0]?.token || "";

        if (responseToken) {
          setToken(responseToken);
          setIsAuthenticated(true);

          // 存储token到localStorage
          localStorage.setItem("auth_token", responseToken);

          message.success("登录成功！");

          return {
            token: responseToken,
            success: true,
          };
        } else {
          throw new Error("登录失败：未获取到token");
        }
      } catch (error: any) {
        console.error("登录失败:", error);

        let errorMessage = "登录失败，请稍后重试";

        if (error.status === 404) {
          const userType = params.userType || "member";
          const userTypeName =
            userType === "member"
              ? "会员"
              : userType === SubjectType.Community_staff
                ? "社区员工"
                : "平台员工";
          errorMessage = `${userTypeName}不存在，请检查手机号是否正确`;
        } else if (error.status === 400) {
          errorMessage = "请求参数错误，请检查输入信息";
        }

        message.error(errorMessage);

        return {
          token: "",
          success: false,
        };
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const logout = useCallback(() => {
    setToken(null);
    setIsAuthenticated(false);
    localStorage.removeItem("auth_token");
    message.success("已退出登录");
  }, []);

  const sendOtp = useCallback(
    async (params: SendOtpParams): Promise<boolean> => {
      try {
        const otpClient = new OtpControllerClient();
        const otpData = new SendOtpDto({
          phone: params.phone,
          subjectType: params.subjectType || "member",
          scenario: params.scenario || "login",
        });

        const response = await otpClient.sendOtp(otpData);
        message.success(
          `验证码已发送到${params.phone},验证码为${response.data}`,
        );
        return true;
      } catch (error: any) {
        console.error("发送验证码失败:", error);

        let errorMessage = "发送验证码失败，请稍后重试";

        if (error.status === 400) {
          errorMessage = "请求参数错误，请检查手机号格式";
        } else if (error.status === 429) {
          errorMessage = "发送频率过高，请稍后再试";
        }

        message.error(errorMessage);
        return false;
      }
    },
    [],
  );

  // 初始化时检查localStorage中的token
  useState(() => {
    const storedToken = localStorage.getItem("auth_token");
    if (storedToken) {
      setToken(storedToken);
      setIsAuthenticated(true);
    }
  });

  return {
    loading,
    login,
    sendOtp,
    logout,
    isAuthenticated,
    token,
    checkTokenValidity,
    validateToken,
  };
};
