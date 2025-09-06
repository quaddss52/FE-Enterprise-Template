import axios, { AxiosError, AxiosResponse } from "axios";
import CookieManager from "@/lib/cookie_manager";
import { ApiError, ApiResponse } from "@/models/shared/api.model";
import { getJWT } from "../shared_utils";

const baseURL =
  process.env.NEXT_PUBLIC_BASE_URL || "http://203.161.56.177:8000/api/";
const instance = axios.create({
  baseURL: baseURL,
});

export async function handleAxiosError(error: AxiosError) {
  if (axios.isAxiosError(error)) {
    const statusCode = error.response?.status;
    const originalRequest = error.config as typeof error.config & {
      _retry?: boolean;
    };

    if (statusCode === 401 && originalRequest && !originalRequest._retry) {
      const refreshToken = CookieManager.getCookie("giveback_refresh_token");
      // if there is a refresh token, try to get a new access token
      if (refreshToken) {
        originalRequest._retry = true;

        try {
          const response = await axios.post(`${baseURL}auth/token/refresh`, {
            token: refreshToken,
          });

          const newAccessToken = response.data.access_token;
          const newRefreshToken = response.data.refresh_token;

          CookieManager.setCookie("giveback_token", newAccessToken);
          CookieManager.setCookie("giveback_refresh_token", newRefreshToken);

          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

          // Retry original request
          return axios(originalRequest);
        } catch (refreshError) {
          console.error("Refresh token failed:", refreshError);
          // Optionally, you can clear cookies or redirect to login here ....depending on our setup anywayy
        }
      }
    }

    // Generic error response structure
    const backendMessage = error.message as string | undefined;
    const message =
      backendMessage || error.message || "An unknown error occurred";

    return Promise.reject({
      statusCode,
      message,
      stack: error.stack,
    } satisfies ApiError);
  }

  const e = error as Error;
  return Promise.reject({
    message: e.message,
    stack: e.stack,
  } satisfies ApiError);
}

const handleResponse = <T>(response: AxiosResponse): ApiResponse<T> => {
  return {
    data: response.data,
  };
};
instance.interceptors.request.use(
  (config) => {
    const token = getJWT(); // always get fresh token
    if (token) {
      config.headers.Authorization = `${token}`;
    }
    return config;
  },
  (error: AxiosError) => Promise.reject(error)
);
instance.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    return handleAxiosError(error);
  }
);

// HTTPClient class using the Axios instance
class HTTPClient {
  static async get<T>(url: string, config?: object): Promise<ApiResponse<T>> {
    const res = await instance.get(url, config);
    return handleResponse<T>(res);
  }

  static async post<T>(url: string, data?: object, config?: object) {
    const res = await instance.post(url, data, config);
    return handleResponse<T>(res);
  }
  static async put<T>(url: string, data?: object, config?: object) {
    const res = await instance.put(url, data, config);
    return handleResponse<T>(res);
  }
  static async patch<T>(url: string, data?: object, config?: object) {
    const res = await instance.patch(url, data, config);
    return handleResponse<T>(res);
  }

  static async delete<T>(
    url: string,
    config?: object
  ): Promise<ApiResponse<T>> {
    const res = await instance.delete(url, config);
    return handleResponse<T>(res);
  }

  static async formDataPost<T>(url: string, data: unknown, config?: object) {
    return instance.postForm(url, data, config);
  }
  static async formDataPut<T>(url: string, data: unknown, config?: object) {
    return instance.putForm(url, data, config);
  }
  static async formDataPatch<T>(url: string, data: unknown, config?: object) {
    return instance.patchForm(url, data, config);
  }
}

export default HTTPClient;
