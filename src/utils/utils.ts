import type { NavigateOptions } from "react-router-dom";
import { queryClient, tokenService } from "../config/axios";

export const logout = (navigate: (path: string, options?: NavigateOptions) => void) => {
    tokenService.clearTokens();
    queryClient.clear();
    navigate("/login", { replace: true });
};