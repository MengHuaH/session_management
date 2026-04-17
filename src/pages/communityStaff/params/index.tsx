import React, { useEffect, useState } from "react";
import { Space, message } from "antd";
import { SubjectType, BindPasskeyMemberDto } from "../../../api/api_client";
import { authApiClient } from "../../../api/auth_client";
import { useAuth } from "../../../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { Descriptions, Button } from "antd";

const UserInfo: React.FC = () => {
  return <Space></Space>;
};

export default UserInfo;
