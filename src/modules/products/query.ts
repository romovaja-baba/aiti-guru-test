import { useQuery } from "@tanstack/react-query";
import { api, type UseQuery } from "../../config/axios";
import type { GetProductsParams, GetProductsResult } from "./types";

const Service = {
    getProducts: (): Promise<GetProductsResult> => api.get("/products"),
    searchProducts: (q: string): Promise<GetProductsResult> =>
        api.get("/products/search", { params: { q } }),
};

export const useProducts = (
    params?: GetProductsParams,
): UseQuery<GetProductsResult> =>
    useQuery({
        queryKey: params?.q ? ["products", "search", params.q] : ["products"],
        queryFn: () =>
            params?.q
                ? Service.searchProducts(params.q)
                : Service.getProducts(),
    });
