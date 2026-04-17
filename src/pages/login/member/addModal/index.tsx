import { Modal, Form, Input, message } from "antd";
import { useEffect } from "react";
import { authApiClient } from "../../../../api/auth_client";
import { CreateCommunityStaffDto } from "../../../../api/api_client";
import { PhoneOutlined, LockOutlined } from "@ant-design/icons";

interface AddModalProps {
  visible: boolean;
  onCancel: () => void;
  onOk: () => void;
}

const AddModal: React.FC<AddModalProps> = ({ visible, onCancel, onOk }) => {
  const [form] = Form.useForm();
  const handleSubmit = async (values: CreateCommunityStaffDto) => {
    try {
      const res = await authApiClient.membersController_create(values);
      if (res.code !== 200 && res.code !== 201) {
        message.error(res.message);
        return;
      }
      message.success("会员注册成功");
      onOk();
    } catch (error) {
      console.error("添加会员失败:", error);
      message.error("添加会员失败");
    }
  };
  useEffect(() => {}, [visible]);
  return (
    <Modal
      title="添加会员"
      open={visible}
      onCancel={onCancel}
      onOk={form.submit}
      okText="注册"
      cancelText="取消"
    >
      <Form
        form={form}
        onFinish={handleSubmit}
        name="member"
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
      </Form>
    </Modal>
  );
};

export default AddModal;
