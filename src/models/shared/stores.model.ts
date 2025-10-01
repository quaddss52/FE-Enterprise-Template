import { OnboardingStepsFormData, User } from "../rest/auth.model";
import { ToastStatusEnum } from "./utils.models";

export interface MainStore {
  isAuthenticated: boolean;
  user: User | null;
  toast: ToastState | null;
  setIsAuthenticated: (isAuthenticated: boolean) => void;
  setUser: (user: User | null) => void;
  setToast: (toast: ToastState | null) => void;
}
export interface AuthSlice {
  isAuthenticated: boolean;
  user: User | null;
  toast: ToastState | null;
  onboardingStepsFormData: Partial<OnboardingStepsFormData>;
  setOnboardingStepsFormData: (data: Partial<OnboardingStepsFormData>) => void;
  setIsAuthenticated: (isAuthenticated: boolean) => void;
  setUser: (user: User | null) => void;
  setToast: (toast: ToastState | null) => void;
}
export interface ToastState {
  title: string;
  message: string;
  status: ToastStatusEnum;
}
