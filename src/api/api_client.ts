// API客户端统一入口
import { AuthClient, authApiClient } from "./auth_client";

// 导出认证处理的客户端实例
export const apiClient = authApiClient;

// 导出原始的类型定义
export * from "./web_api_client";
