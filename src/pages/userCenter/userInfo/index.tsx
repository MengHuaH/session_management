import React, { useEffect, useState } from "react";
import { Card, Descriptions, Divider, Button, Space, message } from "antd";
import { BindPasskeyMemberDto, SubjectType } from "../../../api/api_client";
import {
  MembersControllerClientWrapper,
  PlatformStaffsControllerClientWrapper,
  CommunityStaffsControllerClientWrapper,
} from "../../../api/interceptor";
import { useAuth } from "../../../hooks/useAuth";
import { useNavigate } from "react-router-dom";

const UserInfo: React.FC = () => {
  const [userInfo, setUserInfo] = useState<any>({});
  const [userType, setUserType] = useState<SubjectType>();
  const [userId, setUserId] = useState<string>("");
  const { logout } = useAuth();
  const navigate = useNavigate();

  const fetchUserInfo = async () => {
    const memberResult = new MembersControllerClientWrapper().getClient();
    const platformStaffsResult =
      new PlatformStaffsControllerClientWrapper().getClient();
    const communityStaffsResult =
      new CommunityStaffsControllerClientWrapper().getClient();
    const userType = localStorage.getItem("user_type") as SubjectType;
    const userId = localStorage.getItem("user_id");
    console.log(userType, userId);
    if (!userType) {
      return;
    }
    if (!userId) {
      return;
    }
    setUserType(userType);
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

  const bindPassKey = async () => {
    const memberResult = new MembersControllerClientWrapper().getClient();
    const platformStaffsResult =
      new PlatformStaffsControllerClientWrapper().getClient();
    const communityStaffsResult =
      new CommunityStaffsControllerClientWrapper().getClient();
    const passkey = navigator.userAgent;
    console.log(passkey);
    switch (userType) {
      case SubjectType.Member:
        {
          const bindPasskeyMember = new BindPasskeyMemberDto();
          bindPasskeyMember.passkey = passkey;
          await memberResult
            .bindPasskey(userId, bindPasskeyMember)
            .then((res) => {
              if (res.code !== 200 && res.code !== 201) {
                message.error(res.message);
              } else {
                message.success(res.message);
              }
            });
        }
        break;
      case SubjectType.Community_staff:
        {
          const bindPasskeyMember = new BindPasskeyMemberDto();
          bindPasskeyMember.passkey = passkey;
          await communityStaffsResult
            .bindPasskey(userId, bindPasskeyMember)
            .then((res) => {
              if (res.code !== 200 && res.code !== 201) {
                message.error(res.message);
              } else {
                message.success(res.message);
              }
            });
        }
        break;
      case SubjectType.Platform_staff:
        {
          const bindPasskeyMember = new BindPasskeyMemberDto();
          bindPasskeyMember.passkey = passkey;
          await platformStaffsResult
            .bindPasskey(userId, bindPasskeyMember)
            .then((res) => {
              if (res.code !== 200 && res.code !== 201) {
                message.error(res.message);
              } else {
                message.success(res.message);
              }
            });
        }
        break;
      default:
        break;
    }
  };

  const handleLogout = async () => {
    const success = await logout();
    if (success) {
      navigate("/member-login");
    }
  };

  useEffect(() => {
    const userType = localStorage.getItem("user_type") as SubjectType;
    const userId = localStorage.getItem("user_id");
    console.log(userType, userId);
    if (!userType) {
      return;
    }
    if (!userId) {
      return;
    }
    setUserType(userType);
    setUserId(userId);
    fetchUserInfo();
  }, []);

  return (
    <Space>
      <Descriptions title="用户信息">
        <Descriptions.Item label="手机号">{userInfo.phone}</Descriptions.Item>
        <Descriptions.Item label="用户类型">
          {userType === SubjectType.Member
            ? "会员"
            : userInfo.userType === SubjectType.Community_staff
              ? "社区员工"
              : "平台员工"}
        </Descriptions.Item>
      </Descriptions>
      <Button onClick={() => bindPassKey()}>绑定PassKey</Button>
      <Button type="primary" onClick={() => handleLogout()}>
        退出登录
      </Button>
    </Space>
  );
};

export default UserInfo;
