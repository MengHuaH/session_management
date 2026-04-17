import React, { useState, useEffect } from "react";
import { Form, Input, Button, Space, Switch, Row, Col, message } from "antd";
import {
  LockOutlined,
  PhoneOutlined,
  SafetyCertificateOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { useAuth } from "../../../hooks/useAuth";
import { useNavigate, useLocation } from "react-router-dom";
import LoginTemplate from "../../../components/LoginTemplate";
import { SubjectType } from "../../../api/api_client";
import AddModal from "./addModal";

const Member: React.FC = () => {
  const [form] = Form.useForm();
  const [useOtp, setUseOtp] = useState(false);
  const [isMfaEnabled, setIsMfaEnabled] = useState(false);

  const [visible, setVisible] = useState(false);

  const { loading, login, sendOtp, isAuthenticated, checkMfaStatus } =
    useAuth();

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
      password: values.password,
      otpCode: values.otpCode,
      passKey: values.passKey,
      userType: SubjectType.Member,
    };
    const result = await login(loginParams);

    if (result?.success) {
      // 登录成功后的跳转逻辑
      setTimeout(() => {
        navigate(from, { replace: true });
      }, 2000);
    } else if (result?.requiresMfa) {
      // 如果检测到MFA开启，强制要求验证码
      setUseOtp(true);
      message.warning("该账户已开启MFA验证，请输入验证码");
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
    await sendOtp({ phone });
  };

  const handleCancel = () => {
    setVisible(false);
  };
  const handleOk = () => {
    setVisible(false);
  };

  const handlePassKeyLogin = () => {
    const passkey = navigator.userAgent;
    const loginParams = {
      ...form.getFieldsValue(),
      passKey: passkey,
    };
    onFinish(loginParams);
  };

  useEffect(() => {
    const init = async () => {
      try {
        const isMfaEnabled = await checkMfaStatus();
        setIsMfaEnabled(isMfaEnabled);
      } catch (error) {
        console.error("检查MFA状态失败:", error);
      }
    };
    init();
  }, []);

  return (
    <LoginTemplate
      title="会员登录"
      subtitle="请输入您的会员登录信息"
      icon={<UserOutlined />}
      iconColor="#1890ff"
      userType="member"
    >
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

        {!isMfaEnabled && (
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
        )}

        {!useOtp && (
          <Form.Item
            label="密码"
            name="password"
            rules={[
              { required: isMfaEnabled, message: "请输入密码" },
              { min: 6, message: "密码长度至少6位" },
            ]}
          >
            <Input.Password
              prefix={<LockOutlined className="text-gray-400" />}
              placeholder="请输入密码"
              size="large"
            />
          </Form.Item>
        )}

        {(useOtp || isMfaEnabled) && (
          <Form.Item
            label="验证码"
            name="otpCode"
            rules={[
              { required: isMfaEnabled, message: "请输入验证码" },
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
        <Form.Item>
          <Button
            type="primary"
            size="large"
            loading={loading}
            onClick={() => handlePassKeyLogin()}
            className="w-full"
          >
            PassKey登录
          </Button>
        </Form.Item>
      </Form>

      <Space direction="vertical" className="w-full">
        <Button
          type="link"
          className="w-full text-center p-0"
          onClick={() => setVisible(true)}
        >
          注册新会员
        </Button>
      </Space>
      <AddModal visible={visible} onCancel={handleCancel} onOk={handleOk} />
    </LoginTemplate>
  );
};

export default Member;
