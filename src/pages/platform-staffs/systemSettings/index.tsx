import React, { useEffect, useState } from "react";
import { Space, message } from "antd";
import {
  SubjectType,
  BindPasskeyMemberDto,
  EnableMfaDto,
} from "../../../api/api_client";
import { authApiClient } from "../../../api/auth_client";
import { useAuth } from "../../../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { Descriptions, Button } from "antd";

const SystemSettings: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [systemSettings, setSystemSettings] = useState<any>({});

  const fetchSystemSettings = async () => {
    const res = await authApiClient.mfaController_getMfaStatus();
    setSystemSettings(res?.data || {});
  };

  const handleToggleMfa = async () => {
    try {
      setIsLoading(true);
      const isEnabled = systemSettings.enabled && systemSettings.forceMfa;
      const req = new EnableMfaDto({
        mfaType: "otp",
        forceMfa: !isEnabled,
      });
      const res = isEnabled
        ? await authApiClient.mfaController_disableMfa()
        : await authApiClient.mfaController_enableMfa(req);
      if (res?.code === 200) {
        message.success("操作成功");
        fetchSystemSettings();
      } else {
        message.error(res?.message || "操作失败");
      }
    } catch (error) {
      console.error("操作失败:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSystemSettings();
  }, []);

  return (
    <Space>
      <Descriptions>
        <Descriptions.Item label="MFA状态">
          {systemSettings.enabled && systemSettings.forceMfa
            ? "已开启"
            : "未开启"}
        </Descriptions.Item>
      </Descriptions>
      <Button
        type="primary"
        danger={systemSettings.enabled && systemSettings.forceMfa}
        onClick={() => handleToggleMfa()}
        loading={isLoading}
      >
        {systemSettings.enabled && systemSettings.forceMfa
          ? "关闭MFA"
          : "开启MFA"}
      </Button>
    </Space>
  );
};

export default SystemSettings;
