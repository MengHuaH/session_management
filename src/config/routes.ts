import SystemInfo from "../pages/SystemInfo";
import PerformanceMonitor from "../pages/PerformanceMonitor";
import Member from "../pages/login/member";
import CommunityStaff from "../pages/login/community-staff";
import PlatformStaff from "../pages/login/platform-staff";

export interface RouteConfig {
  key: string;
  path: string;
  label: string;
  iconName: string;
  component: React.ComponentType;
  isMenu: boolean;
  useLayout?: boolean;
  requiresAuth?: boolean;
}

export const ROUTE_CONFIGS: RouteConfig[] = [
  {
    key: "system-info",
    path: "/",
    label: "系统信息",
    iconName: "SettingOutlined",
    component: SystemInfo,
    isMenu: true,
    requiresAuth: true,
  },
  {
    key: "performance-monitor",
    path: "/performance-monitor",
    label: "性能监控",
    iconName: "MonitorOutlined",
    component: PerformanceMonitor,
    isMenu: true,
    requiresAuth: true,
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
];

export const getMenuItems = () => {
  return ROUTE_CONFIGS.map((route) => ({
    key: route.path,
    icon: null, // 图标将在导航组件中动态创建
    label: route.label,
  }));
};
