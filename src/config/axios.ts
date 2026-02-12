import {
    QueryClient,
    type UseMutationResult,
    type UseQueryResult,
} from "@tanstack/react-query";
import axios, { AxiosError, type AxiosInstance } from "axios";

const BASE_URL = "https://dummyjson.com";

export const tokenService = {
    getToken: () => {
        return sessionStorage.getItem("token") || localStorage.getItem("token");
    },
    getRefreshToken: () => {
        return sessionStorage.getItem("refreshToken") || localStorage.getItem("refreshToken");
    },
    setTokens: (token: string, refreshToken: string, rememberMe: boolean) => {
        if (rememberMe) {
            localStorage.setItem("token", token);
            localStorage.setItem("refreshToken", refreshToken);
            sessionStorage.removeItem("token");
            sessionStorage.removeItem("refreshToken");
        } else {
            sessionStorage.setItem("token", token);
            sessionStorage.setItem("refreshToken", refreshToken);
            localStorage.removeItem("token");
            localStorage.removeItem("refreshToken");
        }
    },
    updateTokens: (token: string, refreshToken: string) => {
        if (localStorage.getItem("refreshToken")) {
            localStorage.setItem("token", token);
            localStorage.setItem("refreshToken", refreshToken);
        } else {
            sessionStorage.setItem("token", token);
            sessionStorage.setItem("refreshToken", refreshToken);
        }
    },
    clearTokens: () => {
        localStorage.clear();
        sessionStorage.clear();
    }
};

const createService = (): AxiosInstance => {
    const service = axios.create({
        baseURL: BASE_URL,
        headers: {
            "Content-Type": "application/json",
        },
    });

    service.interceptors.request.use((config) => {
        const token = tokenService.getToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    });

    service.interceptors.response.use(
        (r) => r.data,
        async (e) => {
            const req = e.config;
            if (e.response?.status === 401 && !req._retry) {
                req._retry = true;
                try {
                    const refreshToken = tokenService.getRefreshToken();
                    const res = await axios.post(`${BASE_URL}/auth/refresh`, {
                        refreshToken,
                    });
                    
                    tokenService.updateTokens(res.data.token, res.data.refreshToken);
                    
                    req.headers.Authorization = `Bearer ${res.data.token}`;
                    return axios(req).then(r => r.data);
                } catch (error) {
                    tokenService.clearTokens();
                    if (window.location.pathname !== '/login') {
                         window.location.href = "/login";
                    }
                    return Promise.reject(error);
                }
            }
            return Promise.reject(e);
        }
    );

    return service;
};

export const api = createService();

export interface ApiError {
    message: string;
}

export type UseQuery<T> = UseQueryResult<T, Error>;
export type UseMutate<
    TVariables,
    TData = unknown,
    TError = AxiosError,
    TContext = unknown,
> = UseMutationResult<TData, TError, TVariables, TContext>;

export const queryClient = new QueryClient();