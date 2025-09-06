import { RegisterUserDto } from "@/models/rest/auth.model";
import HTTPClient from "../config";

export default class OnboardingServices {
  // specify the type of the response before the call method
  static async createAdminUser(data: RegisterUserDto) {
    const response = await HTTPClient.post("admin/invite-admin", data);
    return response.data;
  }
}
