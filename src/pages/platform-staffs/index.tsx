import React, { useState } from "react";
import { Card, Space } from "antd";
import Params from "./params";
import Table from "./Table";
import { FilterProvider } from "./context/FilterContext";
import { Button } from "antd";
import SystemSettings from "./systemSettings";
import AddModal from "./addModal";

const PlatformStaffs: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const handleCancel = () => {
    setVisible(false);
  };
  const handleOk = () => {
    setVisible(false);
  };
  return (
    <FilterProvider>
      <Space orientation="vertical">
        <Card title="系统设置">
          <SystemSettings />
        </Card>
        <Card
          title="平台员工列表"
          extra={
            <Button
              type="primary"
              onClick={() => {
                setVisible(true);
              }}
            >
              添加平台员工
            </Button>
          }
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <Params />
            <Table />
          </div>
        </Card>
      </Space>

      <AddModal visible={visible} onCancel={handleCancel} onOk={handleOk} />
    </FilterProvider>
  );
};

export default PlatformStaffs;
