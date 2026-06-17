import axios from "axios";
import type { AxiosInstance } from "axios";
import { ElMessage } from "element-plus";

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
        access_token = JSON.parse(access_token);
      }
      config.headers.Authorization = `Bearer ${access_token}`;
      return config;
    });
  }

  public async get(path: string, params?: any) {
    try {
      const response = await this.client.get(path, { params });
      return response.data;
    } catch (err) {
      ElMessage.error("内部错误！");
      throw err;
    }
  }

  public async post(path: string, data: any) {
    try {
      const response = await this.client.post(path, data);
      return response.data;
    } catch (err) {
      ElMessage.error("内部错误！");
      throw err;
    }
  }

  public async put(path: string, data: any) {
    try {
      const response = await this.client.put(path, data);
      return response.data;
    } catch (err) {
      ElMessage.error("内部错误！");
      throw err;
    }
  }

  public async patch(path: string, data: any) {
    try {
      const response = await this.client.patch(path, data);
      return response.data;
    } catch (err) {
      ElMessage.error("内部错误！");
      throw err;
    }
  }

  public async delete(path: string, id: string) {
    try {
      path = `${path}/${id}`;
      await this.client.delete(path);
    } catch (err) {
      ElMessage.error("内部错误！");
      throw err;
    }
  }
}

const base: BaseRequestClient = new BaseRequestClient();

export default base;
