import { Button } from "antd";
import type { SubjectType } from "../../api/web_api_client";

interface DangerButtonProps {
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  type?: "primary" | "link" | "text" | "default" | "dashed";
  auth?: SubjectType[];
  children?: React.ReactNode;
  danger?: boolean;
}

const DangerButton: React.FC<DangerButtonProps> = ({
  onClick,
  disabled,
  loading,
  type,
  auth,
  children,
  danger,
}) => {
  const userType = localStorage.getItem("user_type") as SubjectType;
  return (
    <Button
      type={type}
      danger={danger}
      onClick={onClick}
      disabled={disabled}
      loading={loading}
      style={{ display: auth?.includes(userType) ? "block" : "none" }}
    >
      {children || "禁用"}
    </Button>
  );
};
export default DangerButton;
