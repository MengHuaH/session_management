import React from "react";
import { Card, Space, Button, Divider, Typography } from "antd";
import {
  UserOutlined,
  TeamOutlined,
  SafetyOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const { Title, Text } = Typography;

interface LoginTemplateProps {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  iconColor: string;
  userType: "member" | "community-staff" | "platform-staff";
  children: React.ReactNode;
}

const LoginTemplate: React.FC<LoginTemplateProps> = ({
  title,
  subtitle,
  icon,
  iconColor,
  userType,
  children,
}) => {
  const navigate = useNavigate();

  const userTypes = [
    {
      key: "member",
      label: "会员登录",
      icon: <UserOutlined />,
      path: "/member-login",
    },
    {
      key: "community-staff",
      label: "社区员工",
      icon: <TeamOutlined />,
      path: "/community-staff-login",
    },
    {
      key: "platform-staff",
      label: "平台员工",
      icon: <SafetyOutlined />,
      path: "/platform-staff-login",
    },
  ];

  const handleUserTypeSwitch = (targetType: string) => {
    const targetPath = userTypes.find((type) => type.key === targetType)?.path;
    if (targetPath) {
      navigate(targetPath);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <Space>
        {/* 用户类型切换器 */}
        <Card className="shadow-lg">
          <div className="text-center mb-6">
            <Title level={4} className="text-gray-700 mb-2">
              选择登录类型
            </Title>
            <Text type="secondary">请选择您的用户类型进行登录</Text>
          </div>

          <Space direction="vertical" className="w-full" size="middle">
            {userTypes.map((type) => (
              <Button
                key={type.key}
                type={userType === type.key ? "primary" : "default"}
                icon={type.icon}
                size="large"
                className="w-full justify-start h-14"
                onClick={() => handleUserTypeSwitch(type.key)}
              >
                <div className="flex items-center justify-between w-full">
                  <div className="text-left">
                    <div className="font-medium">{type.label}</div>
                  </div>
                  {userType === type.key && (
                    <ArrowRightOutlined className="text-green-500" />
                  )}
                </div>
              </Button>
            ))}
          </Space>
        </Card>

        {/* 当前登录表单 */}
        <Card className="shadow-lg max-w-md w-full">
          <div className="text-center mb-6">
            <div
              className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4"
              style={{ backgroundColor: `${iconColor}20`, color: iconColor }}
            >
              {icon}
            </div>
            <Title level={2} className="text-gray-900">
              {title}
            </Title>
            <Text type="secondary">{subtitle}</Text>
          </div>

          <Divider />

          {children}
        </Card>
      </Space>
    </div>
  );
};

export default LoginTemplate;
