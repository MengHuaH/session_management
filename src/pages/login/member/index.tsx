import React, { useState, useEffect } from "react";
import {
  Card,
  Form,
  Input,
  Button,
  Space,
  Divider,
  Typography,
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
} from "@ant-design/icons";
import { useAuth } from "../../../hooks/useAuth";
import { useNavigate, useLocation } from "react-router-dom";

const { Title, Text } = Typography;

const Member: React.FC = () => {
  const [form] = Form.useForm();
  const [useOtp, setUseOtp] = useState(false);
  const { loading, login, isAuthenticated } = useAuth();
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

    // 模拟发送验证码
    message.success("验证码已发送到您的手机");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <Title level={2} className="text-gray-900">
            会员登录
          </Title>
          <Text type="secondary">请输入您的登录信息</Text>
        </div>

        <Card className="shadow-lg">
          <Alert
            message="登录方式选择"
            description="您可以选择密码登录或验证码登录"
            type="info"
            showIcon
            className="mb-6"
          />

          <Form
            form={form}
            name="member-login"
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
                <Text>使用验证码登录</Text>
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
                  prefix={
                    <SafetyCertificateOutlined className="text-gray-400" />
                  }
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

          <Divider plain>其他选项</Divider>

          <Space direction="vertical" className="w-full">
            <Button type="link" className="w-full text-center p-0">
              忘记密码？
            </Button>
            <Button type="link" className="w-full text-center p-0">
              注册新会员
            </Button>
          </Space>
        </Card>
      </div>
    </div>
  );
};

export default Member;
