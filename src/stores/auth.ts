import { User } from "@/models/rest/auth.model";
import { AuthStore, ToastState } from "@/models/shared/stores.model";
import { create } from "zustand";

export const useAuthStore = create<AuthStore>((set) => ({
  isAuthenticated: false,
  user: null,
  toast: {
    title: "",
    message: "",
    status: "error",
  },
  setIsAuthenticated: (isAuthenticated: boolean) => set({ isAuthenticated }),
  setUser: (user: User | null) => set({ user }),
  setToast: (toast: ToastState | null) => set({ toast }),
}));
