import React, { type ReactNode } from "react";
import { Layout } from "antd";
import Navigation from "./Menu/Navigation";

const { Header, Content } = Layout;

interface MainLayoutProps {
  children: ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <Layout className="min-h-screen">
      <Header className="!bg-white shadow-sm">
        <div className="flex items-center h-full justify-between">
          <h1 className="m-0 mr-10 text-blue-500 text-xl font-semibold">
            Session Management
          </h1>
          <Navigation />
        </div>
      </Header>

      <Content className="bg-gray-50">
        <div
          className="p-12"
          style={{
            height: `calc(100vh - var(--ant-layout-header-height))`,
            overflowY: "auto",
          }}
        >
          {children}
        </div>
      </Content>
    </Layout>
  );
};

export default MainLayout;
