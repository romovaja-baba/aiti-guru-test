import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    Box,
    Snackbar,
    Alert,
    type DialogProps,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { useState } from "react";

interface ProductFormData {
    title: string;
    price: number | string;
    brand: string;
    sku: string;
}

interface AddProductModalProps extends DialogProps {
    onClose: () => void;
}

export const AddProductModal = ({ open, onClose, ...props }: AddProductModalProps) => {
    const [snackbarOpen, setSnackbarOpen] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ProductFormData>({
        defaultValues: {
            title: "",
            price: "",
            brand: "",
            sku: "",
        },
    });

    const handleClose = () => {
        reset();
        onClose();
    };

    const onSubmit = (data: ProductFormData) => {
        console.log(data);
        setSnackbarOpen(true);
        handleClose();
    };

    return (
        <>
            <Dialog 
                open={open} 
                onClose={handleClose} 
                fullWidth 
                maxWidth="xs"
                {...props}
            >
                <form onSubmit={handleSubmit(onSubmit)}>
                    <DialogTitle>Добавить новый товар</DialogTitle>
                    
                    <DialogContent dividers>
                        <Box display="flex" flexDirection="column" gap={2} pt={1}>
                            <TextField
                                label="Наименование товара"
                                fullWidth
                                {...register("title", { required: "Введите название" })}
                                error={!!errors.title}
                                helperText={errors.title?.message}
                            />
                            
                            <TextField
                                label="Цена"
                                type="number"
                                fullWidth
                                {...register("price", { 
                                    required: "Укажите цену",
                                    min: { value: 0, message: "Цена не может быть отрицательной" }
                                })}
                                error={!!errors.price}
                                helperText={errors.price?.message}
                            />
                            
                            <TextField
                                label="Вендор"
                                fullWidth
                                {...register("brand", { required: "Укажите производителя" })}
                                error={!!errors.brand}
                                helperText={errors.brand?.message}
                            />
                            
                            <TextField
                                label="Артикул"
                                fullWidth
                                {...register("sku", { required: "Введите артикул" })}
                                error={!!errors.sku}
                                helperText={errors.sku?.message}
                            />
                        </Box>
                    </DialogContent>

                    <DialogActions sx={{ p: 2 }}>
                        <Button onClick={handleClose} color="inherit">
                            Отмена
                        </Button>
                        <Button type="submit" variant="contained">
                            Сохранить
                        </Button>
                    </DialogActions>
                </form>
            </Dialog>
            <Snackbar
                open={snackbarOpen}
                autoHideDuration={4000}
                onClose={() => setSnackbarOpen(false)}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            >
                <Alert 
                    onClose={() => setSnackbarOpen(false)} 
                    severity="success" 
                    variant="filled"
                    sx={{ width: "100%" }}
                >
                    Товар успешно сохранен!
                </Alert>
            </Snackbar>
        </>
    );
};