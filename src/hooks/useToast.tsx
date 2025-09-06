import Toast from "@/components/atoms/toast";
import { ToastProps } from "@/models/shared/utils.models";
import { toast as sonnerToast } from "sonner";

export const useToast = () => {
  function toast(toast: Omit<ToastProps, "id" | "onClick">) {
    return sonnerToast.custom(
      (id) => (
        <Toast
          onClick={() => sonnerToast.dismiss(id)}
          description={toast.description}
          type={toast.type}
          title={toast.title}
        />
      ),
      {
        duration: 5000,
        className: "z-[9999999]",
      }
    );
  }

  return toast;
};
