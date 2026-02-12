import { Add, MoreHoriz } from "@mui/icons-material";
import { Box, Typography, IconButton } from "@mui/material";
import {
    DataGrid,
    type GridColDef,
    type GridPaginationModel,
} from "@mui/x-data-grid";
import { ruRU } from "@mui/x-data-grid/locales";
import type { ProductDto } from "../modules/products/types";

interface ProductsTableProps {
    loading: boolean;
    rows?: ProductDto[];
    total: number;
    paginationModel: GridPaginationModel;
    onPaginationModelChange: (model: GridPaginationModel) => void;
}

const centeredColumn = {
    align: "center" as const,
    headerAlign: "center" as const,
};

export const ProductsTable = ({
    rows,
    loading,
    total,
    onPaginationModelChange,
    paginationModel,
}: ProductsTableProps) => {
    const columns: GridColDef[] = [
        {
            field: "title",
            headerName: "Наименование",
            flex: 2,
            minWidth: 200,
            renderCell: ({ row }) => (
                <Box display="flex" alignItems="center" gap={1.5}>
                    <Box
                        component="img"
                        src={row.images?.[0]}
                        alt={row.title}
                        sx={{
                            width: 45,
                            height: 45,
                            objectFit: "cover",
                            borderRadius: 1,
                        }}
                    />
                    <Box>
                        <Typography fontWeight={600}>{row.title}</Typography>
                        <Typography variant="subtitle2" color="text.secondary">
                            {row.category}
                        </Typography>
                    </Box>
                </Box>
            ),
        },
        {
            field: "brand",
            headerName: "Вендор",
            flex: 1,
            minWidth: 100,
            ...centeredColumn,
            renderCell: ({ value }) => (
                <Typography fontWeight={500} color="text.secondary">
                    {value}
                </Typography>
            ),
        },
        {
            field: "sku",
            headerName: "Артикул",
            flex: 1,
            minWidth: 100,
            ...centeredColumn,
        },
        {
            field: "rating",
            headerName: "Оценка",
            flex: 1,
            minWidth: 80,
            ...centeredColumn,
            renderCell: ({ value }) => (
                <Typography>
                    <Box
                        component="span"
                        sx={{
                            color: value < 3 ? "error.main" : "text.primary",
                        }}
                    >
                        {value}
                    </Box>
                    <Box component="span" color="text.secondary">
                        /5
                    </Box>
                </Typography>
            ),
        },
        {
            field: "price",
            headerName: "Цена",
            flex: 1,
            minWidth: 80,
            ...centeredColumn,
            valueFormatter: (value) => `$${value}`,
        },
        {
            field: "stock",
            headerName: "Количество",
            flex: 1,
            minWidth: 100,
            ...centeredColumn,
        },
        {
            field: "add",
            headerName: "",
            width: 60,
            sortable: false,
            filterable: false,
            disableColumnMenu: true,
            ...centeredColumn,
            renderCell: () => (
                <IconButton size="small" color="primary">
                    <Add />
                </IconButton>
            ),
        },
        {
            field: "settings",
            headerName: "",
            width: 60,
            sortable: false,
            filterable: false,
            disableColumnMenu: true,
            ...centeredColumn,
            renderCell: () => (
                <IconButton size="small">
                    <MoreHoriz />
                </IconButton>
            ),
        },
    ];

    return (
        <DataGrid
            rows={rows ?? []}
            loading={loading}
            columns={columns}
            checkboxSelection
            disableRowSelectionOnClick
            paginationMode="server"
            rowCount={total}
            paginationModel={paginationModel}
            onPaginationModelChange={onPaginationModelChange}
            pageSizeOptions={[10, 30, 50, 100]}
            sx={{
                border: 0,
                "& .MuiDataGrid-cell": {
                    borderBottom: "1px solid #f0f0f0",
                },
                "& .MuiDataGrid-columnHeaders": {
                    backgroundColor: "#fafafa",
                    borderBottom: "2px solid #e0e0e0",
                },
                "& .MuiDataGrid-columnSeparator": {
                    display: "none",
                },
                "& .MuiDataGrid-row:hover": {
                    backgroundColor: "#f9f9f9",
                },
            }}
            localeText={ruRU.components.MuiDataGrid.defaultProps.localeText}
        />
    );
};
