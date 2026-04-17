import React, { useState } from "react";
import { Card, Space } from "antd";
import Params from "./params";
import Table from "./Table";
import { FilterProvider } from "./context/FilterContext";
import { Button } from "antd";
import AddModal from "./addModal";

const CommunityStaffs: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const handleCancel = () => {
    setVisible(false);
  };
  const handleOk = () => {
    setVisible(false);
  };
  return (
    <FilterProvider>
      <Card
        title="社区员工列表"
        extra={
          <Button
            type="primary"
            onClick={() => {
              setVisible(true);
            }}
          >
            添加社区员工
          </Button>
        }
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <Params />
          <Table />
        </div>
      </Card>
      <AddModal visible={visible} onCancel={handleCancel} onOk={handleOk} />
    </FilterProvider>
  );
};

export default CommunityStaffs;
