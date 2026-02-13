export const CENTERED_COLUMN_CONFIG = {
    align: "center" as const,
    headerAlign: "center" as const,
};

export const CENTERED_CELL_CONFIG = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
};

export const TABLE_STYLES = {
    border: 0,
    "& .MuiDataGrid-cell": {
        borderBottom: "1px solid #f0f0f0",
        display: "flex",
        alignItems: "center",
    },
    "& .MuiDataGrid-cell:focus": {
        outline: "none",
    },
    "& .MuiDataGrid-cell:focus-within": {
        outline: "none",
    },
    "& .MuiDataGrid-columnHeader:focus": {
        outline: "none",
    },
    "& .MuiDataGrid-columnHeader:focus-within": {
        outline: "none",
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
};
