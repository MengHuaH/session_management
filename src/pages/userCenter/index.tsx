import React from "react";
import { Card } from "antd";
import UserInfo from "./userInfo";
import { Grid } from "../../components";

const UserCenter: React.FC = () => {
  return (
    <div className="w-6/12">
      <Grid
        list={[
          <Card>
            <UserInfo />
          </Card>,
          <Card></Card>,
          <Card></Card>,
          <Card></Card>,
        ]}
        column={2}
      />
    </div>
  );
};

export default UserCenter;
