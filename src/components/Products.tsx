import { AddCircleOutline, Refresh } from "@mui/icons-material";
import { Box, Button, Input, Paper, Typography } from "@mui/material";
import { useProducts } from "../modules/products/query";
import { useState } from "react";
import type { GetProductsParams } from "../modules/products/types";
import { queryClient, tokenService } from "../config/axios";
import { useNavigate } from "react-router-dom";
import { ProductsTable } from "./ProductsTable";
import { AddProductModal } from "./AddProductModal";

export const Products = () => {
    const navigate = useNavigate();
    const [params, setParams] = useState<GetProductsParams>();
    const { data, refetch, isLoading } = useProducts(params);
    const [isAddProductModal, setIsAddProductModal] = useState(false);

    const handleSearchChange = (e: { target: { value: string } }) => {
        setParams({ ...params, q: e.target.value });
    };

    const handleLogout = () => {
        tokenService.clearTokens();
        queryClient.clear();
        navigate("/login", { replace: true });
    };

    const handleAddProduct = () => {
        setIsAddProductModal(true);
    };

    return (
        <Box width="100%">
            <Paper>
                <Box
                    display="flex"
                    alignItems="center"
                    justifyContent="space-between"
                >
                    <Typography variant="h3">Товары</Typography>
                    <Input onChange={handleSearchChange} value={params?.q} />
                    <Button
                        variant="outlined"
                        color="error"
                        onClick={handleLogout}
                    >
                        Выйти
                    </Button>
                </Box>
            </Paper>
            <Paper>
                <Box display="flex" justifyContent="space-between">
                    <Typography variant="h6">Все позиции</Typography>
                    <Box>
                        <Button onClick={() => refetch()}>
                            <Refresh />
                        </Button>
                        <Button
                            startIcon={<AddCircleOutline />}
                            variant="contained"
                            onClick={handleAddProduct}
                        >
                            Добавить
                        </Button>
                    </Box>
                </Box>
                <ProductsTable isLoading={isLoading} rows={data?.products} />
            </Paper>
            <AddProductModal
                open={isAddProductModal}
                onClose={() => setIsAddProductModal(false)}
            />
        </Box>
    );
};
