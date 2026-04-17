import React from "react";
import { Result, Button, Space } from "antd";
import { useNavigate } from "react-router-dom";
import { HomeOutlined } from "@ant-design/icons";

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Result
        status="404"
        title="404"
        subTitle="抱歉，您访问的页面不存在。"
        extra={
          <Space size="middle">
            <Button
              type="primary"
              icon={<HomeOutlined />}
              onClick={handleGoHome}
              size="large"
            >
              返回首页
            </Button>
          </Space>
        }
      />
    </div>
  );
};

export default NotFound;
