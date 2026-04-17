import React, { useEffect, useReducer, useState, useCallback } from "react";
import { Table as AntdTable, Typography } from "antd";
import { SubjectType, SearchCommunityStaffsDto } from "../../../api/api_client";
import { authApiClient } from "../../../api/auth_client";
import type { IOption, IPageMeta } from "../../../common/type";
import { useFilter } from "../context/FilterContext";
import dayjs from "dayjs";
import { Button, Space, message } from "antd";
import { DangerButton } from "../../../components";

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

const Table: React.FC = () => {
  const { filterParams } = useFilter();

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
          dataSource: payload?.communityStaffs || [],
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
      dataIndex: "id",
      key: "id",
      render: (value: any) => value || "-",
    },
    {
      title: "phone",
      dataIndex: "phone",
      key: "phone",
      render: (value: any) => (value ? value : "-"),
    },
    {
      title: "注册时间",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (value: any) =>
        value ? dayjs(value).format("YYYY-MM-DD HH:mm:ss") : "-",
    },
    {
      title: "是否活跃",
      dataIndex: "isActive",
      key: "isActive",
      render: (value: any) => (value ? "是" : "否"),
    },
    {
      title: "在线会话数",
      dataIndex: "onlineSessionCount",
      key: "onlineSessionCount",
      render: (value: any, record: any) => record.userSession?.length || "-",
    },
    {
      title: "操作",
      dataIndex: "action",
      key: "action",
      width: 200,
      render: (value: any, record: any) => (
        <Space>
          <Button
            type="link"
            disabled={record.userSession?.length === 0}
            onClick={() => handleLogout(record)}
          >
            强制下线
          </Button>
          <DangerButton
            type="link"
            danger={record.isActive}
            onClick={() => handleActive(record)}
            auth={[SubjectType.Platform_staff]}
          >
            {record.isActive ? "禁用" : "启用"}
          </DangerButton>
        </Space>
      ),
    },
  ];

  const fetchMembers = useCallback(async () => {
    try {
      dispatch({ type: ActionKind.isLoading, payload: true });

      // 合并分页参数和筛选参数
      const requestParams = {
        page: params.pageNumber,
        pageSize: params.pageSize,
        ...filterParams, // 添加筛选参数
      };

      const req = new SearchCommunityStaffsDto(requestParams);
      const result = (await authApiClient.communityStaffsController_search(
        req,
      )) as any;
      dispatch({
        type: ActionKind.fetchData,
        payload: result?.data || {},
      });
    } catch (error) {
      console.error("获取社区员工列表失败:", error);
    } finally {
      dispatch({ type: ActionKind.isLoading, payload: false });
    }
  }, [params.pageNumber, params.pageSize, filterParams]);

  const handleLogout = useCallback(
    async (record: any) => {
      try {
        const result =
          await authApiClient.adminSessionsController_adminLogoutAllUserSessions(
            record.id,
            SubjectType.Community_staff,
          );
        if (result?.code === 200) {
          message.success("强制下线成功");
        } else {
          message.error(result?.message || "强制下线失败");
        }
        fetchMembers();
      } catch (error) {
        message.error("强制下线失败");
        console.error("强制下线失败:", error);
      }
    },
    [fetchMembers],
  );

  const handleActive = useCallback(
    async (record: any) => {
      try {
        const isActive = record.isActive;
        if (isActive) {
          const result =
            await authApiClient.adminSessionsController_adminDisableUserAccount(
              record.id,
              SubjectType.Community_staff,
            );
          if (result?.code === 200) {
            message.success("操作成功");
            fetchMembers();
          } else {
            message.error(result?.message || "操作失败");
          }
          return;
        } else {
          const result = await authApiClient.communityStaffsController_enable(
            record.id,
          );
          if (result?.code === 200) {
            message.success("操作成功");
            fetchMembers();
          } else {
            message.error(result?.message || "操作失败");
          }
        }
      } catch (error) {
        message.error("操作失败");
        console.error("操作失败:", error);
      }
    },
    [fetchMembers],
  );

  useEffect(() => {
    fetchMembers();
  }, [fetchMembers, filterParams]);

  return (
    <div>
      <AntdTable
        rowKey={(record: any) => record.userId}
        dataSource={dataSource}
        columns={columns}
        pagination={{
          current: pageMeta.page,
          pageSize: pageMeta.pageSize,
          total: pageMeta.total,
        }}
        scroll={{ x: "auto", y: 1000 }}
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

export default Table;
