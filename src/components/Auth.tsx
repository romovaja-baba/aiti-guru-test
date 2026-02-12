import { useEffect } from "react";
import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    CardHeader,
    Checkbox,
    Divider,
    FormControlLabel,
    FormHelperText,
    Input,
    InputLabel,
    Link,
    Typography,
} from "@mui/material";
import { useAuth } from "../modules/auth/query";
import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { tokenService } from "../config/axios";

interface AuthFormData {
    username: string;
    password: string;
    rememberMe: boolean;
}

export const Auth = () => {
    const navigate = useNavigate();
    const loginMutation = useAuth();

    useEffect(() => {
        if (tokenService.getToken()) {
            navigate("/", { replace: true });
        }
    }, [navigate]);

    const {
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<AuthFormData>({
        defaultValues: {
            username: "emilys", //emilys
            password: "emilyspass", //emilyspass
            rememberMe: false,
        },
    });

    const onSubmit = (data: AuthFormData) => {
        loginMutation.mutate(
            {
                username: data.username,
                password: data.password,
                // expiresInMins: data.rememberMe ? 60 * 24 * 7 : 60,
            },
            {
                onSuccess: (responseData) => {
                    tokenService.setTokens(
                        responseData.token,
                        responseData.refreshToken,
                        data.rememberMe,
                    );
                    navigate("/");
                },
                onError: (error) => {
                    console.error(error);
                },
            },
        );
    };

    return (
        <Card sx={{ maxWidth: 450, mx: "auto", mt: 8 }}>
            <CardHeader
                title="Добро пожаловать!"
                subheader="Пожалуйста, авторизуйтесь"
                slotProps={{
                    title: { variant: "h5", align: "center" },
                    subheader: { align: "center" },
                }}
                sx={{ pb: 0 }}
            />
            <CardContent>
                {loginMutation.isError && (
                    <Alert severity="error" sx={{ mb: 2 }}>
                        {loginMutation.error?.response?.data?.message ||
                            "Ошибка авторизации. Проверьте логин и пароль."}
                    </Alert>
                )}

                <form onSubmit={handleSubmit(onSubmit)}>
                    <Box sx={{ mb: 2 }}>
                        <InputLabel
                            htmlFor="username"
                            required
                            error={!!errors.username}
                        >
                            Логин
                        </InputLabel>
                        <Controller
                            name="username"
                            control={control}
                            rules={{
                                required: "Пожалуйста, введите логин",
                            }}
                            render={({ field }) => (
                                <Input
                                    {...field}
                                    id="username"
                                    placeholder="username"
                                    fullWidth
                                    error={!!errors.username}
                                    disabled={
                                        isSubmitting || loginMutation.isPending
                                    }
                                />
                            )}
                        />
                        {errors.username && (
                            <FormHelperText error>
                                {errors.username.message}
                            </FormHelperText>
                        )}
                    </Box>
                    <Box sx={{ mb: 2 }}>
                        <InputLabel
                            htmlFor="password"
                            required
                            error={!!errors.password}
                        >
                            Пароль
                        </InputLabel>
                        <Controller
                            name="password"
                            control={control}
                            rules={{
                                required: "Пожалуйста, введите пароль",
                                minLength: {
                                    value: 6,
                                    message:
                                        "Пароль должен быть не менее 6 символов",
                                },
                            }}
                            render={({ field }) => (
                                <Input
                                    {...field}
                                    id="password"
                                    type="password"
                                    placeholder="••••••••"
                                    fullWidth
                                    error={!!errors.password}
                                    disabled={
                                        isSubmitting || loginMutation.isPending
                                    }
                                />
                            )}
                        />
                        {errors.password && (
                            <FormHelperText error>
                                {errors.password.message}
                            </FormHelperText>
                        )}
                    </Box>
                    <Box sx={{ mb: 3 }}>
                        <Controller
                            name="rememberMe"
                            control={control}
                            render={({ field }) => (
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            {...field}
                                            checked={field.value}
                                            disabled={
                                                isSubmitting ||
                                                loginMutation.isPending
                                            }
                                        />
                                    }
                                    label="Запомнить меня"
                                />
                            )}
                        />
                    </Box>
                    <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                        size="large"
                        disabled={isSubmitting || loginMutation.isPending}
                        sx={{ mb: 2 }}
                    >
                        {loginMutation.isPending ? "Вход..." : "Войти"}
                    </Button>
                </form>
                <Divider sx={{ my: 2 }}>
                    <Typography color="text.secondary" variant="body2">
                        или
                    </Typography>
                </Divider>
                <Box sx={{ display: "flex", justifyContent: "center", gap: 1 }}>
                    <Typography variant="body2" color="text.secondary">
                        Нет аккаунта?
                    </Typography>
                    <Link
                        href="/register"
                        variant="body2"
                        sx={{ cursor: "pointer", textDecoration: "none" }}
                    >
                        Создать
                    </Link>
                </Box>
            </CardContent>
        </Card>
    );
};
