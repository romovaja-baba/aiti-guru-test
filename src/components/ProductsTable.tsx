import { Add, MoreHoriz } from "@mui/icons-material";
import { Box, Typography, Button } from "@mui/material";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import type { ProductDto } from "../modules/products/types";

interface ProductsTableProps {
    isLoading: boolean;
    rows?: ProductDto[];
}

export const ProductsTable = ({ rows, isLoading }: ProductsTableProps) => {
    const columns: GridColDef[] = [
        {
            field: "title",
            headerName: "Наименование",
            renderCell: ({ row }) => (
                <Box display="flex" alignItems="center" gap={1}>
                    <img width={45} height={45} src={row.images?.[0]} />
                    <Typography>{row.title}</Typography>
                </Box>
            ),
        },
        {
            field: "brand",
            headerName: "Вендор",
            align: "center",
            headerAlign: "center",
        },
        {
            field: "sku",
            headerName: "Артикул",
            align: "center",
            headerAlign: "center",
        },
        {
            field: "rating",
            headerName: "Оценка",
            align: "center",
            headerAlign: "center",
            renderCell: ({ row }) => {
                const rating = row.rating;

                return (
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        <Box
                            component="span"
                            sx={{
                                color:
                                    rating < 3 ? "error.main" : "text.primary",
                            }}
                        >
                            {rating}
                        </Box>
                        <Box component="span" sx={{ color: "text.primary" }}>
                            /5
                        </Box>
                    </Typography>
                );
            },
        },
        {
            field: "price",
            headerName: "Цена",
            align: "center",
            headerAlign: "center",
        },
        {
            field: "stock",
            headerName: "Количество",
            align: "center",
            headerAlign: "center",
        },
        {
            field: "add",
            headerName: "",
            align: "center",
            renderCell: () => (
                <Box>
                    <Button size="small" variant="contained">
                        <Add />
                    </Button>
                </Box>
            ),
        },
        {
            field: "settings",
            headerName: "",
            align: "center",
            renderCell: () => (
                <Box>
                    <Button size="small">
                        <MoreHoriz />
                    </Button>
                </Box>
            ),
        },
    ];

    console.log(isLoading);

    return (
        <DataGrid
            rows={rows}
            loading={isLoading}
            columns={columns.map((col) => ({
                ...col,
                flex: 1,
                minWidth: 100,
            }))}
            checkboxSelection
            sx={{
                width: "100%",
            }}
        />
    );
};
