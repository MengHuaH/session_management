import React from "react";
import { Card, Space } from "antd";
import Params from "./params";
import Table from "./Table";
import { FilterProvider } from "./context/FilterContext";

const Member: React.FC = () => {
  return (
    <FilterProvider>
      <Space orientation="vertical">
        <Card title="会员列表" style={{ width: "100vh" }}>
          <Space orientation="vertical" size={50}>
            <Params />
            <Table />
          </Space>
        </Card>
      </Space>
    </FilterProvider>
  );
};

export default Member;
