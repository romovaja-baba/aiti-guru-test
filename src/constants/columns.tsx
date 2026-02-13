import { Box, Button, IconButton, Typography } from "@mui/material";
import type { GridColDef } from "@mui/x-data-grid";
import { CENTERED_CELL_CONFIG, CENTERED_COLUMN_CONFIG } from "./table";
import { Add, MoreHoriz } from "@mui/icons-material";

export const getProductsTableColumns = (): GridColDef[] => [
    {
        field: "title",
        headerName: "Наименование",
        flex: 2,
        minWidth: 200,
        renderCell: ({ row }) => (
            <Box display="flex" alignItems="center" gap={1.5} height="100%">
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
                    <Typography fontWeight={700}>{row.title}</Typography>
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
        ...CENTERED_COLUMN_CONFIG,
        renderCell: ({ value }) => (
            <Box sx={CENTERED_CELL_CONFIG}>
                <Typography fontWeight={700} color="text.secondary">
                    {value}
                </Typography>
            </Box>
        ),
    },
    {
        field: "sku",
        headerName: "Артикул",
        flex: 1,
        minWidth: 100,
        ...CENTERED_COLUMN_CONFIG,
        renderCell: ({ value }) => (
            <Box sx={CENTERED_CELL_CONFIG}>
                <Typography>{value}</Typography>
            </Box>
        ),
    },
    {
        field: "rating",
        headerName: "Оценка",
        flex: 1,
        minWidth: 80,
        ...CENTERED_COLUMN_CONFIG,
        renderCell: ({ value }) => (
            <Box sx={CENTERED_CELL_CONFIG}>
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
            </Box>
        ),
    },
    {
        field: "price",
        headerName: "Цена",
        flex: 1,
        minWidth: 80,
        ...CENTERED_COLUMN_CONFIG,
        renderCell: ({ value }) => (
            <Box sx={CENTERED_CELL_CONFIG}>
                <Typography>${value}</Typography>
            </Box>
        ),
    },
    {
        field: "add",
        headerName: "",
        width: 60,
        sortable: false,
        filterable: false,
        disableColumnMenu: true,
        ...CENTERED_COLUMN_CONFIG,
        renderCell: () => (
            <Box sx={CENTERED_CELL_CONFIG}>
                <Button
                    variant="contained"
                    sx={{
                        minWidth: "auto",
                        px: 1.5,
                        py: 1,
                        height: "25px",
                        borderRadius: 2,
                    }}
                >
                    <Add fontSize="small" />
                </Button>
            </Box>
        ),
    },
    {
        field: "settings",
        headerName: "",
        width: 60,
        sortable: false,
        filterable: false,
        disableColumnMenu: true,
        ...CENTERED_COLUMN_CONFIG,
        renderCell: () => (
            <Box sx={CENTERED_CELL_CONFIG}>
                <IconButton size="small">
                    <MoreHoriz />
                </IconButton>
            </Box>
        ),
    },
];
