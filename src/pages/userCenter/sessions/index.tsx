import React, { useEffect, useReducer, useState, useCallback } from "react";
import { Table, Typography } from "antd";
import { SubjectType, GetSessionsDto } from "../../../api/api_client";
import { authApiClient } from "../../../api/auth_client";
import type { IOption, IPageMeta } from "../../../common/type";
import dayjs from "dayjs";

const { Title } = Typography;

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
  const initialState: IState = {
    isLoading: false,
    params: {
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
          dataSource: payload?.sessions || [],
          pageMeta: {
            page: payload?.page || 1,
            total: payload?.total || 0,
            pageSize: state.params.pageSize || 10,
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
      title: "UserId",
      dataIndex: "userId",
      key: "userId",
      render: (value: any, record: any) => {
        switch (record.subjectType) {
          case SubjectType.Member:
            return record.member?.id || "-";
          case SubjectType.Community_staff:
            return record.communityStaff?.id || "-";
          case SubjectType.Platform_staff:
            return record.platformStaff?.id || "-";
          default:
            return "-";
        }
      },
    },
    {
      title: "手机号",
      dataIndex: "phone",
      key: "phone",
      render: (value: any, record: any) => {
        switch (record.subjectType) {
          case SubjectType.Member:
            return record.member?.phone || "-";
          case SubjectType.Community_staff:
            return record.communityStaff?.phone || "-";
          case SubjectType.Platform_staff:
            return record.platformStaff?.phone || "-";
          default:
            return "-";
        }
      },
    },
    {
      title: "设备ID",
      dataIndex: "deviceId",
      key: "deviceId",
      render: (value: any) => (value ? value : "-"),
    },
    {
      title: "登录时间",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (value: any) =>
        value ? dayjs(value).format("YYYY-MM-DD HH:mm:ss") : "-",
    },
  ];

  const fetchSessions = useCallback(async () => {
    try {
      dispatch({ type: ActionKind.isLoading, payload: true });
      const req = new GetSessionsDto({
        page: params.pageNumber,
        pageSize: params.pageSize,
      });
      const result = (await authApiClient.sessionsController_getMySessions(
        req,
      )) as any;
      dispatch({
        type: ActionKind.fetchData,
        payload: result?.data || {},
      });
    } catch (error) {
      console.error("获取会话列表失败:", error);
    } finally {
      dispatch({ type: ActionKind.isLoading, payload: false });
    }
  }, [params.pageNumber, params.pageSize]);

  useEffect(() => {
    fetchSessions();
  }, [fetchSessions]);

  return (
    <div>
      <Title level={2}>会话列表</Title>
      <Table
        rowKey={(record: any) => record.id}
        dataSource={dataSource}
        columns={columns}
        pagination={{
          current: pageMeta.page,
          pageSize: pageMeta.pageSize,
          total: pageMeta.total,
        }}
        loading={isLoading}
        onChange={(page) => {
          dispatch({
            type: ActionKind.pageChange,
            payload: { pageNumber: page.current, pageSize: page.pageSize },
          });
        }}
      />
    </div>
  );
};

export default Sessions;
