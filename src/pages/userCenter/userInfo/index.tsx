import React, { useEffect, useState } from "react";
import { Space, message } from "antd";
import { SubjectType, BindPasskeyMemberDto } from "../../../api/api_client";
import { authApiClient } from "../../../api/auth_client";
import { useAuth } from "../../../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { Descriptions, Button } from "antd";

const UserInfo: React.FC = () => {
  const [userInfo, setUserInfo] = useState<any>({});
  const [userType, setUserType] = useState<SubjectType>();
  const [userId, setUserId] = useState<string>("");
  const { logout } = useAuth();
  const navigate = useNavigate();

  const fetchUserInfo = async () => {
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
          const res = await authApiClient.membersController_findOne(
            userId || "",
          );
          setUserInfo(res?.data || {});
        }
        break;
      case SubjectType.Platform_staff:
        {
          const res = await authApiClient.platformStaffsController_findOne(
            userId || "",
          );
          setUserInfo(res?.data || {});
        }
        break;
      case SubjectType.Community_staff:
        {
          const res = await authApiClient.communityStaffsController_findOne(
            userId || "",
          );
          setUserInfo(res?.data || {});
        }
        break;
      default:
        break;
    }
  };

  const bindPassKey = async () => {
    const passkey = navigator.userAgent;
    switch (userType) {
      case SubjectType.Member:
        {
          const bindPasskeyMember = new BindPasskeyMemberDto();
          bindPasskeyMember.passkey = passkey;
          await authApiClient
            .membersController_bindPasskey(userId || "", bindPasskeyMember)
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
          await authApiClient
            .communityStaffsController_bindPasskey(
              userId || "",
              bindPasskeyMember,
            )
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
          await authApiClient
            .platformStaffsController_bindPasskey(
              userId || "",
              bindPasskeyMember,
            )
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
