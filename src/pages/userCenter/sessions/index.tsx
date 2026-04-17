import React, { useEffect, useState } from "react";
import { Card, Descriptions, Divider, Button, Space, message } from "antd";
import { BindPasskeyMemberDto, SubjectType } from "../../../api/api_client";
import { SessionsControllerClientWrapper } from "../../../api/interceptor";

const Sessions: React.FC = () => {
  const [userId, setUserId] = useState<string>();
  const [userType, setUserType] = useState<SubjectType>();
  const [sessions, setSessions] = useState<any>([]);

  const fetchSessions = async () => {
    const sessionsResult = new SessionsControllerClientWrapper().getClient();
    const result = (await sessionsResult.getMySessions()) as any;
    console.log(result?.data);
    setSessions(result);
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
    fetchSessions();
  }, []);

  return <Space></Space>;
};

export default Sessions;
