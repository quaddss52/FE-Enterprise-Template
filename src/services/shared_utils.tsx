import CookieManager from "@/lib/cookie_manager";

export function getJWT() {
  if (typeof window !== "undefined") {
    let token = CookieManager.getCookie("token");
    if (token?.charAt(0) === '"' && token?.charAt(token?.length - 1) === '"') {
      token = token?.substring(1, token?.length - 2);
    }
    return "Bearer " + token;
  }
  return "";
}
