import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { api, type UseQuery } from "../../config/axios";
import type { GetProductsParams, GetProductsResult } from "./types";

const Service = {
    getProducts: (params?: GetProductsParams): Promise<GetProductsResult> =>
        api.get("/products", { params }),
    searchProducts: (params: GetProductsParams): Promise<GetProductsResult> =>
        api.get("/products/search", { params }),
};

export const useProducts = (
    params?: GetProductsParams,
): UseQuery<GetProductsResult> => {
    const { q, limit = 30, skip = 0 } = params ?? {};

    return useQuery({
        queryKey: q
            ? ["products", "search", q, limit, skip]
            : ["products", limit, skip],
        queryFn: () =>
            q
                ? Service.searchProducts({ q, limit, skip })
                : Service.getProducts({ limit, skip }),
        staleTime: 60 * 1000,
        placeholderData: keepPreviousData,
    });
};
