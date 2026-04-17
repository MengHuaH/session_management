import React from "react";
import { Card, Space } from "antd";
import UserInfo from "./userInfo";

const UserCenter: React.FC = () => {
  return (
    <Space>
      <Card>
        <UserInfo />
      </Card>
    </Space>
  );
};

export default UserCenter;
