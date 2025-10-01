import { OnboardingStepsFormData, User } from "@/models/rest/auth.model";
import { shopType } from "@/models/shared/shop.model";
import { AuthSlice, ToastState } from "@/models/shared/stores.model";
import { StateCreator } from "zustand";

export const createAuthSlice: StateCreator<AuthSlice, [], [], AuthSlice> = (
  set
) => ({
  isAuthenticated: false,
  user: null,
  toast: {
    title: "",
    message: "",
    status: "error",
  },
  onboardingStepsFormData: {
    shopType: shopType.SINGLE,
  },
  setOnboardingStepsFormData: (data: Partial<OnboardingStepsFormData>) =>
    set({ onboardingStepsFormData: data }),
  setIsAuthenticated: (isAuthenticated: boolean) => set({ isAuthenticated }),
  setUser: (user: User | null) => set({ user }),
  setToast: (toast: ToastState | null) => set({ toast }),
});
