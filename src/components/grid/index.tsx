import React, { useState, useEffect } from "react";
import { Col, Row, Space } from "antd";

interface props {
  list: React.ReactNode[];
  column: number;
}

const Grid = ({ list, column = 4 }: props) => {
  const [children, setChildren] = useState<Map<number, React.ReactNode[]>>(
    new Map(),
  );

  const handleChildren = () => {
    const row = Math.ceil(list.length / column);
    const newChildren = new Map<number, React.ReactNode[]>();
    for (let index = 0; index < row; index++) {
      newChildren.set(
        index,
        list.slice(index * column, index * column + column),
      );
    }
    setChildren(newChildren);
  };

  const renderChildren = (item: React.ReactNode[], index: number) => {
    return (
      <>
        <Row gutter={24} key={index}>
          {item.map((item, index) => (
            <Col key={index} span={24 / column}>
              {item}
            </Col>
          ))}
        </Row>
      </>
    );
  };

  useEffect(() => {
    handleChildren();
  }, [list, column]);

  return (
    <>
      <div
        style={{
          borderRadius: "12px",
          padding: "0 12px",
          width: "100%",
        }}
      >
        <Space direction="vertical" size={24} style={{ width: "100%" }}>
          {Array.from(children.values()).map((item, index) =>
            renderChildren(item, index),
          )}
        </Space>
      </div>
    </>
  );
};
export default Grid;
