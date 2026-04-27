// 认证处理的API客户端包装器
import { message } from "antd";
import { Client } from "./web_api_client";

// 保存原始的fetch函数
const originalFetch = window.fetch;

/**
 * 带认证拦截的fetch封装
 */
const fetchWithAuth = async (
  input: RequestInfo,
  init?: RequestInit,
): Promise<Response> => {
  // 复制原始配置
  const modifiedInit: RequestInit = { ...init };

  // 获取请求方法
  const method = modifiedInit.method?.toUpperCase() || "GET";

  // 对于GET/HEAD请求，确保没有body
  if (method === "GET" || method === "HEAD") {
    delete modifiedInit.body;
  }

  // 设置请求头
  modifiedInit.headers = {
    ...modifiedInit.headers,
    Accept: "application/json",
    Authorization: "Bearer " + localStorage.getItem("auth_token") || "",
  };

  // 对于非GET/HEAD请求，添加Content-Type头
  if (method !== "GET" && method !== "HEAD") {
    modifiedInit.headers = {
      ...modifiedInit.headers,
      "Content-Type": "application/json",
    };
  }

  // 使用原始的fetch函数发起请求
  const response = await originalFetch(input, modifiedInit);

  // 状态码拦截：将所有200-300的状态码统一改为200
  if (response.status >= 200 && response.status < 300) {
    // 创建一个新的Response对象，状态码改为200
    const clonedResponse = response.clone();
    const responseBody = await clonedResponse.text();

    // 创建新的Response对象，确保所有必要属性都正确设置
    const newResponse = new Response(responseBody, {
      status: 200,
      statusText: "OK",
      headers: new Headers(response.headers),
    });
    // 处理认证错误 - 包括401/403和302重定向到登录页的情况
    const responseBodyObj = await response.json();
    if (responseBodyObj.code === 401 || responseBodyObj.code === 403) {
      console.log(
        "检测到认证错误或重定向到登录页，清除localStorage并重定向到登录页",
      );

      // 清除localStorage
      localStorage.clear();
      message.error("认证过期，请重新登录");
      // 重定向到登录页
      // window.location.href = "/";
    }

    return newResponse;
  }

  return response;
};

/**
 * 带认证处理的API客户端
 */
export class AuthClient extends Client {
  constructor(baseUrl?: string) {
    baseUrl = baseUrl ?? import.meta.env.VITE_API_URL.toString();
    // 传递自定义的fetch方法给父类
    super(baseUrl, { fetch: fetchWithAuth });
  }

  // 不需要重写processResponse方法，因为fetchWithAuth已经处理了认证错误
  // 自定义的fetch方法会在每个请求的响应中检查401/403状态码
  // 并自动清除localStorage
}

// 导出使用认证处理的客户端实例
export const authApiClient = new AuthClient();

// 为了向后兼容，也导出原始的Client
export { Client } from "./web_api_client";
