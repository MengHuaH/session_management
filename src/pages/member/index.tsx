import React from "react";
import { Card, Space } from "antd";
import Params from "./params";
import Table from "./Table";
import { FilterProvider } from "./context/FilterContext";

const Member: React.FC = () => {
  return (
    <FilterProvider>
      <Card title="会员列表">
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <Params />
          <Table />
        </div>
      </Card>
    </FilterProvider>
  );
};

export default Member;
