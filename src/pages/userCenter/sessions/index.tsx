import React, { useEffect, useState } from "react";
import { Space, message } from "antd";
import {
  SubjectType,
  GetSessionsDto,
  GetSessionsDtoSubjectType,
} from "../../../api/api_client";
import { authApiClient } from "../../../api/auth_client";

const Sessions: React.FC = () => {
  const [userId, setUserId] = useState<string>();
  const [userType, setUserType] = useState<SubjectType>();
  const [sessions, setSessions] = useState<any>([]);

  const fetchSessions = async () => {
    const userType = localStorage.getItem(
      "user_type",
    ) as GetSessionsDtoSubjectType;
    const userId = localStorage.getItem("user_id");
    const req = new GetSessionsDto({
      userId: userId || "",
      subjectType: userType || GetSessionsDtoSubjectType.Member,
      page: 1,
      pageSize: 10,
    });
    const result = (await authApiClient.sessionsController_getMySessions(
      req,
    )) as any;
    console.log(result?.data);
    setSessions(result?.data || []);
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
