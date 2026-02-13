import {
    DataGrid,
    type GridColDef,
    type GridPaginationModel,
} from "@mui/x-data-grid";
import { ruRU } from "@mui/x-data-grid/locales";
import type { ProductDto } from "../modules/products/types";
import { TABLE_STYLES } from "../constants/table";
import { getProductsTableColumns } from "../constants/columns";

interface ProductsTableProps {
    loading: boolean;
    rows?: ProductDto[];
    total: number;
    paginationModel: GridPaginationModel;
    onPaginationModelChange: (model: GridPaginationModel) => void;
}

export const ProductsTable = ({
    rows,
    loading,
    total,
    onPaginationModelChange,
    paginationModel,
}: ProductsTableProps) => {
    const columns: GridColDef[] = getProductsTableColumns();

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
            sx={TABLE_STYLES}
            localeText={ruRU.components.MuiDataGrid.defaultProps.localeText}
        />
    );
};
