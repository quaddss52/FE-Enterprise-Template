export interface ToastProps {
  type: ToastStatusEnum;
  title: string;
  description?: string;
  onClick: () => void;
}
export type ToastStatusEnum =
  | "error"
  | "info"
  | "warning"
  | "success"
  | "loading";
