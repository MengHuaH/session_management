import React from "react";
import { Card, Space } from "antd";
import UserInfo from "./userInfo";
import Sessions from "./sessions";

const UserCenter: React.FC = () => {
  return (
    <Space direction="vertical">
      <Card>
        <UserInfo />
      </Card>
      <Card title="会话列表">
        <Sessions />
      </Card>
    </Space>
  );
};

export default UserCenter;
