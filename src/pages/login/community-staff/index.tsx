import React, { useState, useEffect } from "react";
import {
  Form,
  Input,
  Button,
  Space,
  Alert,
  Switch,
  Row,
  Col,
  message,
} from "antd";
import {
  LockOutlined,
  PhoneOutlined,
  SafetyCertificateOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import { useAuth } from "../../../hooks/useAuth";
import { useNavigate, useLocation } from "react-router-dom";
import LoginTemplate from "../../../components/LoginTemplate";
import { SubjectType } from "../../../api/api_client";

const CommunityStaff: React.FC = () => {
  const [form] = Form.useForm();
  const [useOtp, setUseOtp] = useState(false);
  const { loading, login, sendOtp, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // 获取重定向路径和消息
  const from = (location.state as any)?.from?.pathname || "/";
  const redirectMessage = (location.state as any)?.message;

  // 如果已经登录，自动跳转到系统信息页面
  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  // 显示重定向消息
  useEffect(() => {
    if (redirectMessage) {
      message.info(redirectMessage);
    }
  }, [redirectMessage]);

  const onFinish = async (values: any) => {
    const loginParams = {
      phone: values.phone,
      password: useOtp ? undefined : values.password,
      otpCode: useOtp ? values.otpCode : undefined,
      userType: SubjectType.Community_staff,
    };

    const result = await login(loginParams);

    if (result?.success) {
      // 登录成功后的跳转逻辑
      setTimeout(() => {
        navigate(from, { replace: true });
      }, 1000);
    }
  };

  const handleOtpSwitch = (checked: boolean) => {
    setUseOtp(checked);
    form.setFieldsValue({ password: undefined, otpCode: undefined });
  };

  const sendOtpCode = async () => {
    const phone = form.getFieldValue("phone");
    if (!phone) {
      message.warning("请输入手机号");
      return;
    }

    if (!/^1[3-9]\d{9}$/.test(phone)) {
      message.warning("请输入正确的手机号");
      return;
    }

    // 使用真实的API发送验证码
    await sendOtp({
      phone,
      subjectType: SubjectType.Community_staff,
      scenario: "login",
    });
  };

  return (
    <LoginTemplate
      title="社区员工登录"
      subtitle="请输入您的社区员工登录信息"
      icon={<TeamOutlined />}
      iconColor="#1890ff"
      userType="community-staff"
    >
      <Alert
        message="社区员工登录"
        description="请使用社区员工账号登录系统"
        type="info"
        showIcon
        className="mb-6"
      />

      <Form
        form={form}
        name="community-staff-login"
        onFinish={onFinish}
        layout="vertical"
        autoComplete="off"
      >
        <Form.Item
          label="手机号"
          name="phone"
          rules={[
            { required: true, message: "请输入手机号" },
            { pattern: /^1[3-9]\d{9}$/, message: "请输入正确的手机号" },
          ]}
        >
          <Input
            prefix={<PhoneOutlined className="text-gray-400" />}
            placeholder="请输入手机号"
            size="large"
          />
        </Form.Item>

        <Row align="middle" className="mb-4">
          <Col flex="auto">
            <span>使用验证码登录</span>
          </Col>
          <Col>
            <Switch
              checked={useOtp}
              onChange={handleOtpSwitch}
              checkedChildren="验证码"
              unCheckedChildren="密码"
            />
          </Col>
        </Row>

        {!useOtp ? (
          <Form.Item
            label="密码"
            name="password"
            rules={[
              { required: true, message: "请输入密码" },
              { min: 6, message: "密码长度至少6位" },
            ]}
          >
            <Input.Password
              prefix={<LockOutlined className="text-gray-400" />}
              placeholder="请输入密码"
              size="large"
            />
          </Form.Item>
        ) : (
          <Form.Item
            label="验证码"
            name="otpCode"
            rules={[
              { required: true, message: "请输入验证码" },
              { len: 6, message: "验证码为6位数字" },
            ]}
          >
            <Input
              prefix={<SafetyCertificateOutlined className="text-gray-400" />}
              placeholder="请输入6位验证码"
              size="large"
              suffix={
                <Button
                  type="link"
                  size="small"
                  onClick={sendOtpCode}
                  className="p-0"
                >
                  发送验证码
                </Button>
              }
            />
          </Form.Item>
        )}

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            loading={loading}
            className="w-full"
          >
            登录
          </Button>
        </Form.Item>
      </Form>

      <Space direction="vertical" className="w-full">
        <Button type="link" className="w-full text-center p-0">
          忘记密码？请联系管理员
        </Button>
      </Space>
    </LoginTemplate>
  );
};

export default CommunityStaff;
