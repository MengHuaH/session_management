import React, { useEffect, useState } from "react";
import { Card, Descriptions, Divider } from "antd";
import {
  MembersControllerClient,
  PlatformStaffsControllerClient,
  CommunityStaffsControllerClient,
  SubjectType,
} from "../../../api/api_client";

const UserInfo: React.FC = () => {
  const [userInfo, setUserInfo] = useState<any>({});

  const fetchUserInfo = async () => {
    const memberResult = new MembersControllerClient();
    const platformStaffsResult = new PlatformStaffsControllerClient();
    const communityStaffsResult = new CommunityStaffsControllerClient();
    const userType = localStorage.getItem("user_type");
    const userId = localStorage.getItem("user_id");
    console.log(userType, userId);
    if (!userType) {
      return;
    }
    if (!userId) {
      return;
    }
    switch (userType) {
      case SubjectType.Member:
        {
          const result = await memberResult.findOne(userId);
          setUserInfo(result.data);
        }
        break;
      case SubjectType.Community_staff:
        {
          const result = await communityStaffsResult.findOne(userId);
          setUserInfo(result.data);
        }
        break;
      case SubjectType.Platform_staff:
        {
          const result = await platformStaffsResult.findOne(userId);
          setUserInfo(result.data);
        }
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    fetchUserInfo();
  }, []);

  return (
    <>
      <Descriptions title="用户信息">
        <Descriptions.Item label="手机号">{userInfo.phone}</Descriptions.Item>
      </Descriptions>
    </>
  );
};

export default UserInfo;
