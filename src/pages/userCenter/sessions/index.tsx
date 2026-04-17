import React, { useEffect, useReducer, useState } from "react";
import { Table, message } from "antd";
import {
  SubjectType,
  GetSessionsDto,
  GetSessionsDtoSubjectType,
} from "../../../api/api_client";
import { authApiClient } from "../../../api/auth_client";
import type { IOption, IPageMeta } from "../../../common/type";

enum ActionKind {
  isLoading,
  dataSource,
  fetchData,
  pageChange,
  params,
  init,
}
interface IState {
  isLoading: boolean;
  params: any;
  dataSource: any[] | undefined;
  pageMeta: IPageMeta;
}
type IReducerAction = {
  type: ActionKind;
  payload: any;
};

const Sessions: React.FC = () => {
  const [userId, setUserId] = useState<string>();
  const [userType, setUserType] = useState<GetSessionsDtoSubjectType>();
  const [sessions, setSessions] = useState<any>([]);

  const initialState: IState = {
    isLoading: false,
    params: {
      hideStatus: "CaseServiceStatus|case_service_status_cancel",
      orderBy: "creDt",
      isOrderByAsc: false,
      pageNumber: 1,
      pageSize: 10,
    },
    dataSource: [],
    pageMeta: { page: 1, total: 0, pageSize: 10 },
  };

  const reducer = (
    state: IState,
    { type, payload }: IReducerAction,
  ): IState => {
    switch (type) {
      case ActionKind.isLoading:
        return {
          ...state,
          isLoading: payload,
        };
      case ActionKind.fetchData:
        return {
          ...state,
          isLoading: false,
          dataSource: payload?.items,
          pageMeta: {
            page: payload?.pageNumber,
            total: payload?.totalCount,
            pageSize: state.params.pageSize,
          },
        };
      case ActionKind.params:
        return {
          ...state,
          params: {
            ...initialState.params,
            ...payload,
          },
        };
      case ActionKind.pageChange:
        return {
          ...state,
          params: {
            ...state.params,
            ...payload,
          },
        };
      case ActionKind.init:
        return initialState;
      default:
        return state;
    }
  };

  const [{ isLoading, dataSource, params, pageMeta }, dispatch] = useReducer(
    reducer,
    initialState,
  );

  const columns = [
    {
      title: "繳費單編號",
      dataIndex: "debitNoteNo",
      key: "debitNoteNo",
    },
    {
      title: "個案編號",
      dataIndex: "caseNo",
      key: "caseNo",
      render: (value: any) => (value ? value : "-"),
    },
    {
      title: "會員編號",
      dataIndex: "memberNo",
      key: "memberNo",
      render: (value: any) => (value ? value : "-"),
    },
    {
      title: "姓名",
      dataIndex: "caseName",
      key: "caseName",
    },
    {
      title: "收款金額",
      dataIndex: "receivedAmount",
      key: "receivedAmount",
      render: (value: any) => "$" + value,
    },
  ];

  const fetchSessions = async () => {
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
    const userType = localStorage.getItem(
      "user_type",
    ) as GetSessionsDtoSubjectType;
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
  }, []);
  useEffect(() => {
    fetchSessions();
  }, [userType, userId]);

  return (
    <Table
      dataSource={dataSource}
      columns={columns}
      pagination={{
        current: pageMeta.page,
        pageSize: pageMeta.pageSize,
        total: pageMeta.total,
      }}
      loading={isLoading}
    />
  );
};

export default Sessions;
