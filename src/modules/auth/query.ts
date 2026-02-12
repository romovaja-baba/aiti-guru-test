import { useMutation } from "@tanstack/react-query";
import { api, type ApiError, type UseMutate } from "../../config/axios";
import type { LoginParams, LoginResponse } from "./types";
import type { AxiosError } from "axios";

const AuthService = {
    login: (data: LoginParams): Promise<LoginResponse> =>
        api.post("/auth/login", data),
};

export const useAuth = (): UseMutate<LoginParams, LoginResponse, AxiosError<ApiError>> =>
    useMutation({
        mutationKey: ["/auth/login"],
        mutationFn: (data: LoginParams) => AuthService.login(data),
    });