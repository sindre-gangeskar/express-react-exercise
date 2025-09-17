export interface APIResponse {
  status: 200 | 500
  message?: string
}

export interface ButtonProps {
  children?: React.ReactNode;
  id?: string;
  onClick?: React.MouseEventHandler;
  loading?: boolean;
  color?: Color;
  disabled?: boolean;
  type?: HTMLButtonElement[ "type" ];
}

export type Color = "primary" | "secondary" | "success" | "danger" | "neutral";
