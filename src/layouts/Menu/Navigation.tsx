import React from "react";
import { Menu } from "antd";
import { useNavigate, useLocation } from "react-router-dom";
import { ROUTE_CONFIGS } from "../../config/routes";
import {
  MonitorOutlined,
  SettingOutlined,
  VideoCameraOutlined,
  UserOutlined,
  IdcardOutlined,
  ClusterOutlined,
  HomeOutlined,
} from "@ant-design/icons";
import { SubjectType } from "../../api/api_client";

const Navigation: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const iconMap = {
    SettingOutlined: <SettingOutlined />,
    MonitorOutlined: <MonitorOutlined />,
    VideoCameraOutlined: <VideoCameraOutlined />,
    UserOutlined: <UserOutlined />,
    IdcardOutlined: <IdcardOutlined />,
    ClusterOutlined: <ClusterOutlined />,
    HomeOutlined: <HomeOutlined />,
  };

  const userType = localStorage.getItem("user_type") as SubjectType;

  const menuItems = ROUTE_CONFIGS.filter(
    (route) => route.isMenu && route.userTypes?.includes(userType),
  ).map((route) => ({
    key: route.path,
    icon: iconMap[route.iconName as keyof typeof iconMap],
    label: route.label,
  }));

  const handleMenuClick = ({ key }: { key: string }) => {
    navigate(key);
  };

  return (
    <Menu
      mode="horizontal"
      selectedKeys={[location.pathname]}
      items={menuItems}
      onClick={handleMenuClick}
      className="justify-center border-b-0"
    />
  );
};

export default Navigation;
