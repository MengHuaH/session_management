/**
 * API拦截器工具
 * 用于在不修改OpenAPI生成代码的情况下实现token拦截
 */

/**
 * 创建带token拦截器的fetch函数
 */
export const createFetchWithToken = (): ((
  url: RequestInfo,
  init?: RequestInit,
) => Promise<Response>) => {
  return async (url: RequestInfo, init?: RequestInit): Promise<Response> => {
    // 获取当前token
    const token = localStorage.getItem("auth_token");

    // 复制原始配置
    const modifiedInit: RequestInit = { ...init };

    // 添加Authorization头（如果存在token且不是登录请求）
    if (token && !url.toString().includes("/api/auth/")) {
      modifiedInit.headers = {
        ...modifiedInit.headers,
        Authorization: `Bearer ${token}`,
      };
    }

    // 使用默认的fetch
    return fetch(url, modifiedInit);
  };
};

/**
 * API客户端包装器基类
 */
export class ApiClientWrapper<T> {
  protected client: T;
  protected fetchWithToken: (
    url: RequestInfo,
    init?: RequestInit,
  ) => Promise<Response>;

  constructor(client: T) {
    this.client = client;
    this.fetchWithToken = createFetchWithToken();
  }

  /**
   * 获取包装后的客户端实例
   */
  getClient(): T {
    return this.client;
  }
}

/**
 * AuthControllerClient包装器
 */
export class AuthControllerClientWrapper extends ApiClientWrapper<AuthControllerClient> {
  constructor(baseUrl?: string) {
    super(new AuthControllerClient(baseUrl, { fetch: createFetchWithToken() }));
  }

  /**
   * 重写需要token的方法
   */
  // 这里可以根据需要重写特定方法
}

/**
 * MfaControllerClient包装器
 */
export class MfaControllerClientWrapper extends ApiClientWrapper<MfaControllerClient> {
  constructor(baseUrl?: string) {
    super(new MfaControllerClient(baseUrl, { fetch: createFetchWithToken() }));
  }
}

/**
 * OtpControllerClient包装器
 */
export class OtpControllerClientWrapper extends ApiClientWrapper<OtpControllerClient> {
  constructor(baseUrl?: string) {
    super(new OtpControllerClient(baseUrl, { fetch: createFetchWithToken() }));
  }
}

/**
 * MembersControllerClient包装器
 */
export class MembersControllerClientWrapper extends ApiClientWrapper<MembersControllerClient> {
  constructor(baseUrl?: string) {
    super(
      new MembersControllerClient(baseUrl, { fetch: createFetchWithToken() }),
    );
  }
}

/**
 * PlatformStaffsControllerClient包装器
 */
export class PlatformStaffsControllerClientWrapper extends ApiClientWrapper<PlatformStaffsControllerClient> {
  constructor(baseUrl?: string) {
    super(
      new PlatformStaffsControllerClient(baseUrl, {
        fetch: createFetchWithToken(),
      }),
    );
  }
}

/**
 * CommunityStaffsControllerClient包装器
 */
export class CommunityStaffsControllerClientWrapper extends ApiClientWrapper<CommunityStaffsControllerClient> {
  constructor(baseUrl?: string) {
    super(
      new CommunityStaffsControllerClient(baseUrl, {
        fetch: createFetchWithToken(),
      }),
    );
  }
}

/**
 * SessionsControllerClient包装器
 */
export class SessionsControllerClientWrapper extends ApiClientWrapper<SessionsControllerClient> {
  constructor(baseUrl?: string) {
    super(
      new SessionsControllerClient(baseUrl, {
        fetch: createFetchWithToken(),
      }),
    );
  }
}

// 导入OpenAPI生成的类型
import {
  AuthControllerClient,
  MfaControllerClient,
  OtpControllerClient,
  MembersControllerClient,
  PlatformStaffsControllerClient,
  CommunityStaffsControllerClient,
  SessionsControllerClient,
} from "./api_client";
