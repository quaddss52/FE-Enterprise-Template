import { shopType } from "../shared/shop.model";

export interface User {
  id: string;
  name: string;
  email: string;
}
export interface RegisterUserDto {
  email: string;
  password: string;
}

export interface OnboardingStepsFormData {
  businessName: string;
  businessLogo: File | null;
  businessLogoPreview: string;
  shopType: shopType;
  address: string; // might change this to an object later
  staffSize: string;
  servicesOffered: string[];
}
