import { AddCircleOutline, Refresh, Search } from "@mui/icons-material";
import {
    Box,
    Button,
    IconButton,
    Input,
    InputAdornment,
    Typography,
} from "@mui/material";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { queryClient, tokenService } from "../config/axios";
import { useProducts } from "../modules/products/query";
import type { GetProductsParams } from "../modules/products/types";
import { AddProductModal } from "./AddProductModal";
import { ProductsTable } from "./ProductsTable";

const CARD_STYLES = {
    bgcolor: "#FFF",
    borderRadius: 4,
    p: "30px",
} as const;

const DEFAULT_PAGE_SIZE = 30;

export const Products = () => {
    const navigate = useNavigate();
    const [searchValue, setSearchValue] = useState("");
    const [paginationModel, setPaginationModel] = useState({
        page: 0,
        pageSize: DEFAULT_PAGE_SIZE,
    });
    const [debouncedSearch, setDebouncedSearch] = useState("");

    const [isAddProductModal, setIsAddProductModal] = useState(false);

    const params: GetProductsParams = {
        q: debouncedSearch || undefined,
        limit: paginationModel.pageSize,
        skip: paginationModel.page * paginationModel.pageSize,
    };

    const { data, refetch, isLoading } = useProducts(params);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(searchValue);
            setPaginationModel((prev) => ({ ...prev, page: 0 }));
        }, 500);

        return () => clearTimeout(timer);
    }, [searchValue]);

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchValue(e.target.value);
    };

    const handlePaginationModelChange = (model: {
        page: number;
        pageSize: number;
    }) => {
        setPaginationModel(model);
    };

    const handleLogout = () => {
        tokenService.clearTokens();
        queryClient.clear();
        navigate("/login", { replace: true });
    };

    const toggleAddProductModal = () => {
        setIsAddProductModal((prev) => !prev);
    };

    return (
        <Box width="100%" display="flex" flexDirection="column" gap={4}>
            <Box
                display="flex"
                alignItems="center"
                justifyContent="space-between"
                gap={3}
                {...CARD_STYLES}
            >
                <Typography variant="h5" fontWeight={600}>
                    Товары
                </Typography>

                <Input
                    value={searchValue}
                    onChange={handleSearchChange}
                    placeholder="Найти"
                    startAdornment={
                        <InputAdornment position="start">
                            <Search sx={{ color: "text.secondary" }} />
                        </InputAdornment>
                    }
                    disableUnderline
                    sx={{
                        flex: 1,
                        maxWidth: "70%",
                        bgcolor: "#F3F3F3",
                        px: 2,
                        py: 1,
                        borderRadius: 2,
                        "&:before, &:after": {
                            display: "none",
                        },
                    }}
                />

                <Button
                    variant="outlined"
                    color="error"
                    onClick={handleLogout}
                    sx={{ whiteSpace: "nowrap" }}
                >
                    Выйти
                </Button>
            </Box>
            <Box {...CARD_STYLES}>
                <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    mb={3}
                >
                    <Typography variant="h6" fontWeight={600}>
                        Все позиции
                    </Typography>

                    <Box display="flex" gap={1}>
                        <IconButton onClick={() => refetch()} color="default">
                            <Refresh />
                        </IconButton>
                        <Button
                            variant="contained"
                            startIcon={<AddCircleOutline />}
                            onClick={toggleAddProductModal}
                        >
                            Добавить
                        </Button>
                    </Box>
                </Box>

                <ProductsTable
                    loading={isLoading}
                    rows={data?.products}
                    total={data?.total ?? 0}
                    paginationModel={paginationModel}
                    onPaginationModelChange={handlePaginationModelChange}
                />
            </Box>
            <AddProductModal
                open={isAddProductModal}
                onClose={toggleAddProductModal}
            />
        </Box>
    );
};
