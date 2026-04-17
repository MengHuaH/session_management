import React, { useState } from "react";
import {
  Form,
  Input,
  Button,
  Space,
  DatePicker,
  Select,
  Row,
  Col,
  Card,
} from "antd";
import { SearchOutlined, ReloadOutlined } from "@ant-design/icons";
import { useFilter } from "../context/FilterContext";
import dayjs from "dayjs";

const { RangePicker } = DatePicker;
const { Option } = Select;

const Params: React.FC = () => {
  const [form] = Form.useForm();
  const { filterParams, setFilterParams, resetFilters } = useFilter();
  const [loading, setLoading] = useState(false);

  // 筛选选项（只针对社区员工，只查询活跃会话）

  // 处理筛选
  const handleSearch = async (values: any) => {
    setLoading(true);
    try {
      var params: any = {};

      params = {
        ...values,
      };

      if (params.isActive === null) {
        params.isActive = undefined;
      }

      if (params.isOnline === null) {
        params.isOnline = undefined;
      }

      if (params.userId === "") {
        params.userId = undefined;
      }

      if (params.phone === "") {
        params.phone = undefined;
      }
      // 更新筛选参数
      setFilterParams(params);
    } catch (error) {
      console.error("筛选失败:", error);
    } finally {
      setLoading(false);
    }
  };

  // 重置筛选
  const handleReset = () => {
    form.resetFields();
    resetFilters();
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleSearch}
      initialValues={{}}
    >
      <Row gutter={[16, 0]}>
        <Col xs={24} sm={12} md={6}>
          <Form.Item label="用户ID" name="userId">
            <Input placeholder="请输入用户ID" allowClear />
          </Form.Item>
        </Col>

        <Col xs={24} sm={12} md={6}>
          <Form.Item label="手机号" name="phone">
            <Input placeholder="请输入手机号" allowClear />
          </Form.Item>
        </Col>

        <Col xs={24} sm={24} md={6}>
          <Form.Item label="是否活跃" name="isActive">
            <Select>
              <Option value={undefined}>全部</Option>
              <Option value={true}>是</Option>
              <Option value={false}>否</Option>
            </Select>
          </Form.Item>
        </Col>

        <Col xs={24} sm={24} md={6}>
          <Form.Item label="是否在线会话" name="isOnline">
            <Select>
              <Option value={undefined}>全部</Option>
              <Option value={true}>是</Option>
              <Option value={false}>否</Option>
            </Select>
          </Form.Item>
        </Col>
      </Row>

      <Row justify="end">
        <Col>
          <Space>
            <Button
              variant="filled"
              color="cyan"
              icon={<ReloadOutlined />}
              onClick={handleReset}
            >
              重置
            </Button>
            <Button
              icon={<SearchOutlined />}
              htmlType="submit"
              loading={loading}
              variant="filled"
              color="green"
            >
              筛选
            </Button>
          </Space>
        </Col>
      </Row>
    </Form>
  );
};

export default Params;
