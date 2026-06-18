import axios from "axios";
import type { AxiosInstance, AxiosError } from "axios";
import { ElMessage } from "element-plus";
import { useAuthStore } from "@/stores/authStore";
import type { UpdateToken } from "./interfaces/staffInterfaces";
import router from "@/router";

class BaseRequestClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: "http://127.0.0.1:8000",
      timeout: 10000,
    });
    this.initInterceptors();
  }

  private initInterceptors(): void {
    this.client.interceptors.request.use((config) => {
      let access_token: string | null = localStorage.getItem("ACCESS_TOKEN");
      if (access_token) {
        config.headers.Authorization = `Bearer ${access_token}`;
      }
      return config;
    });

    this.client.interceptors.response.use(
      (response) => response,
      async (error: AxiosError<{ detail: string }>) => {
        const detail = error.response?.data?.detail;
        console.log("error:", detail);
        const authStore = useAuthStore();
        console.log("authStore.refreshToken:", authStore.refreshToken);
        console.log(
          "localStorage refreshToken:",
          localStorage.getItem("REFRESH_TOKEN"),
        );
        switch (detail) {
          default:
            ElMessage.error("请求失败");
            return Promise.reject(error);
          case "Not authenticated":
            authStore.clear();
            ElMessage.error("登录过期，请重新登录！即将跳转登录页...");
            await new Promise((resolve) => setTimeout(resolve, 2000));
            router.push({ name: "login" });
            return Promise.reject(error);
          case "Access Token已过期":
          case "Access Token无效":
            try {
              const res = await this.client.post("/staff/update_token", {
                refresh_token: authStore.refreshToken,
              });
              authStore.setAccessToken(res.data.access_token);
            } catch (err) {
              authStore.clear();
              ElMessage.error("登录过期，请重新登录！即将跳转登录页…");
              await new Promise((resolve) => setTimeout(resolve, 2000));
              router.push({ name: "login" });
              return Promise.reject(error);
            }
            ElMessage.success("登录状态刷新成功！");
            return this.client.request(error.config!);
        }
      },
    );
  }

  public async get(path: string, params?: any) {
    try {
      const response = await this.client.get(path, { params });
      return response.data;
    } catch (err) {
      throw err;
    }
  }

  public async post(path: string, data: any) {
    try {
      const response = await this.client.post(path, data);
      return response.data;
    } catch (err) {
      throw err;
    }
  }

  public async put(path: string, data: any) {
    try {
      const response = await this.client.put(path, data);
      return response.data;
    } catch (err) {
      throw err;
    }
  }

  public async patch(path: string, data: any) {
    try {
      const response = await this.client.patch(path, data);
      return response.data;
    } catch (err) {
      throw err;
    }
  }

  public async delete(path: string, id: string) {
    try {
      path = `${path}/${id}`;
      await this.client.delete(path);
    } catch (err) {
      throw err;
    }
  }
}

const base: BaseRequestClient = new BaseRequestClient();

export default base;
