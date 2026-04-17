import React from "react";
import { Card, Space } from "antd";
import Params from "./params";
import Sessions from "./sessions";

const CommunityStaff: React.FC = () => {
  return (
    <Space direction="vertical">
      <Card>
        <Params />
      </Card>
      <Card>
        <Sessions />
      </Card>
    </Space>
  );
};

export default CommunityStaff;
