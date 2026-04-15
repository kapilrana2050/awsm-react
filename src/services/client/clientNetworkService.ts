import axios, { AxiosInstance } from "axios";
import Cookies from "js-cookie";
import { getBaseUrl } from "../../../utils/general";

const baseUrl = getBaseUrl()
if (!baseUrl) {
    throw new Error('Base url not updated')
}

const createClientAxiosInstance = (config?: {
  ignoreResponseError: boolean;
}): AxiosInstance => {
  const instance = axios.create({
    baseURL: baseUrl,
    headers: { "Content-Type": "application/json" },
  });

  instance.interceptors.request.use(
    (requestConfig) => {
      const token = Cookies.get("accessToken");
      if (token) {
        requestConfig.headers.Authorization = `Bearer ${token}`;
      }
      return requestConfig;
    },
    (error) => {
      console.log(new Error(error));
      return Promise.reject(error);
    },
  );

  instance.interceptors.response.use(
    (response) => response,
    (error) => {
      console.log(new Error(error));
      return Promise.reject(error);
    },
  );
  return instance;
};

export const clientAxiosInstance = createClientAxiosInstance();
