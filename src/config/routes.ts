import UserCenter from "../pages/userCenter";
import Member from "../pages/login/member";
import CommunityStaff from "../pages/login/community-staff";
import PlatformStaff from "../pages/login/platform-staff";
import NotFound from "../layouts/Error/404";
import CommunityStaffPage from "../pages/community-staffs";
import MemberPage from "../pages/member";
import PlatformStaffPage from "../pages/platform-staffs";

import { SubjectType } from "../api/api_client";

export interface RouteConfig {
  key: string;
  path: string;
  label: string;
  iconName: string;
  component: React.ComponentType;
  isMenu: boolean;
  useLayout?: boolean;
  requiresAuth?: boolean;
  userTypes?: SubjectType[];
}

export const ROUTE_CONFIGS: RouteConfig[] = [
  {
    key: "user-center",
    path: "/",
    label: "用户中心",
    iconName: "UserOutlined",
    component: UserCenter,
    isMenu: true,
    requiresAuth: true,
    userTypes: [
      SubjectType.Member,
      SubjectType.Community_staff,
      SubjectType.Platform_staff,
    ],
  },
  {
    key: "member",
    path: "/member",
    label: "会员",
    iconName: "IdcardOutlined",
    component: MemberPage,
    isMenu: true,
    requiresAuth: true,
    userTypes: [SubjectType.Community_staff, SubjectType.Platform_staff],
  },
  {
    key: "community-staff-params",
    path: "/community-staff-params",
    label: "社区员工",
    iconName: "ClusterOutlined",
    component: CommunityStaffPage,
    isMenu: true,
    requiresAuth: true,
    userTypes: [SubjectType.Platform_staff],
  },
  {
    key: "platform-staff-params",
    path: "/platform-staff-params",
    label: "平台员工",
    iconName: "HomeOutlined",
    component: PlatformStaffPage,
    isMenu: true,
    requiresAuth: true,
    userTypes: [SubjectType.Platform_staff],
  },
  {
    key: "member-login",
    path: "/member-login",
    label: "会员登录",
    iconName: "UserOutlined",
    component: Member,
    isMenu: false,
    useLayout: false,
    requiresAuth: false,
  },
  {
    key: "community-staff-login",
    path: "/community-staff-login",
    label: "社区员工登录",
    iconName: "TeamOutlined",
    component: CommunityStaff,
    isMenu: false,
    useLayout: false,
    requiresAuth: false,
  },
  {
    key: "platform-staff-login",
    path: "/platform-staff-login",
    label: "平台员工登录",
    iconName: "UserOutlined",
    component: PlatformStaff,
    isMenu: false,
    useLayout: false,
    requiresAuth: false,
  },
  {
    key: "not-found",
    path: "*",
    label: "404 Not Found",
    iconName: "ErrorOutlined",
    component: NotFound,
    isMenu: false,
    useLayout: false,
    requiresAuth: false,
  },
];

export const getMenuItems = () => {
  return ROUTE_CONFIGS.map((route) => ({
    key: route.path,
    icon: null, // 图标将在导航组件中动态创建
    label: route.label,
  }));
};
