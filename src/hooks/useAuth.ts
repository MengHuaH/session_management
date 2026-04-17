import { useState, useCallback } from "react";
import { message } from "antd";
import {
  AuthMemberDto,
  AuthCommunityStaffDto,
  AuthPlatformStaffDto,
  SendOtpDto,
  SubjectType,
} from "../api/api_client";
import { authApiClient } from "../api/auth_client";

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
  requiresMfa?: boolean;
}

export interface UseAuthReturn {
  loading: boolean;
  login: (params: LoginParams) => Promise<LoginResponse | null>;
  sendOtp: (params: SendOtpParams) => Promise<boolean>;
  logout: () => Promise<boolean>;
  isAuthenticated: boolean;
  token: string | null;
  userId: string | null;
  userType: SubjectType | null;
  checkTokenValidity: () => boolean;
  validateToken: () => Promise<boolean>;
  checkMfaStatus: () => Promise<boolean>;
}

export const useAuth = (): UseAuthReturn => {
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [userType, setUserType] = useState<SubjectType | null>(null);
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
        const userType = params.userType || SubjectType.Member;

        var response;
        console.log(userType);
        switch (userType) {
          case SubjectType.Community_staff:
            {
              const communityStaffData = new AuthCommunityStaffDto({
                phone: params.phone,
                password: params.password,
                otpCode: params.otpCode,
              });
              response =
                await authApiClient.authController_loginCommunityStaff(
                  communityStaffData,
                );
            }
            break;

          case SubjectType.Platform_staff:
            {
              const platformStaffData = new AuthPlatformStaffDto({
                phone: params.phone,
                password: params.password,
                otpCode: params.otpCode,
              });
              console.log(
                await authApiClient.authController_loginPlatformStaff(
                  platformStaffData,
                ),
              );
              response =
                await authApiClient.authController_loginPlatformStaff(
                  platformStaffData,
                );
            }
            break;

          default: {
            const memberData = new AuthMemberDto({
              phone: params.phone,
              password: params.password,
              otpCode: params.otpCode,
            });
            response =
              await authApiClient.authController_loginMember(memberData);
          }
        }
        if (response.code !== 200 && response.code !== 201) {
          console.error(response.message || "登录失败");
          throw new Error(response.message || "登录失败");
        }
        const userId = (response as any)?.data?.id || "";
        if (userId) {
          setUserId(userId);
          // 存储userId到localStorage
          localStorage.setItem("user_id", userId);
        }
        const userCredential =
          (response as any)?.data?.userCredential?.[0]?.subjectType ||
          SubjectType.Member;
        if (userCredential) {
          setUserType(userCredential);
          // 存储userType到localStorage
          localStorage.setItem("user_type", userCredential);
        } else {
          setUserType(null);
          localStorage.removeItem("user_type");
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
        message.error(error.message || "登录失败");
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

  const logout = useCallback(async (): Promise<boolean> => {
    try {
      await authApiClient.authController_logout();
      setToken(null);
      setIsAuthenticated(false);
      localStorage.removeItem("auth_token");
      // 清除userId和userType
      localStorage.removeItem("user_id");
      localStorage.removeItem("user_type");

      message.success("已退出登录");
      return true;
    } catch (error) {
      message.error("退出登录失败");
      return false;
    }
  }, []);

  const sendOtp = useCallback(
    async (params: SendOtpParams): Promise<boolean> => {
      try {
        const otpData = new SendOtpDto({
          phone: params.phone,
          subjectType: params.subjectType || "member",
          scenario: params.scenario || "login",
        });

        const response = await authApiClient.otpController_sendOtp(otpData);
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

  const checkMfaStatus = useCallback(async (): Promise<boolean> => {
    try {
      // 使用MfaController检查MFA状态

      // 调用获取MFA状态的API
      // 注意：这个API可能需要用户已登录才能调用
      // 当前API设计为获取当前登录用户的MFA状态
      // 如果需要根据用户信息查询，需要后端提供相应的接口
      const response = await authApiClient.mfaController_getMfaStatus();

      // 如果API调用成功，说明MFA已开启
      // 实际项目中需要根据API返回的数据判断MFA状态
      return response.data.enabled && response.data.forceMfa;
    } catch (error: any) {
      // 如果API调用失败，可能表示MFA未开启或用户未登录
      // 根据错误状态判断MFA状态
      if (error.status === 401 || error.status === 403) {
        // 用户未登录或权限不足，无法获取MFA状态
        console.warn("无法获取MFA状态，用户可能未登录");
        return false;
      }

      console.error("检查MFA状态失败:", error);
      return false;
    }
  }, []);

  return {
    loading,
    login,
    sendOtp,
    logout,
    isAuthenticated,
    token,
    checkTokenValidity,
    validateToken,
    userId,
    userType,
    checkMfaStatus,
  };
};
