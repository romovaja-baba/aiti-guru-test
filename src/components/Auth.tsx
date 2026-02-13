import { useEffect, useState } from "react";
import {
    Alert,
    Box,
    Button,
    Checkbox,
    Divider,
    FormControlLabel,
    IconButton,
    InputAdornment,
    Link,
    TextField,
    Typography,
} from "@mui/material";
import {
    Close,
    Lock,
    Visibility,
    VisibilityOff,
    PersonOutline,
} from "@mui/icons-material";
import { useAuth } from "../modules/auth/query";
import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { tokenService } from "../config/axios";
import { Card } from "./Card";
import logo from "../assets/logo.svg";

interface AuthFormData {
    username: string;
    password: string;
    rememberMe: boolean;
}

export const Auth = () => {
    const navigate = useNavigate();
    const loginMutation = useAuth();
    const [showPassword, setShowPassword] = useState(false);

    useEffect(() => {
        if (tokenService.getToken()) {
            navigate("/", { replace: true });
        }
    }, [navigate]);

    const {
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
        setValue,
        watch,
    } = useForm<AuthFormData>({
        defaultValues: {
            username: "emilys",
            password: "emilyspass",
            rememberMe: false,
        },
    });

    const usernameValue = watch("username");

    const onSubmit = (data: AuthFormData) => {
        loginMutation.mutate(
            {
                username: data.username,
                password: data.password,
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

    const handleClearUsername = () => setValue("username", "");
    const handleTogglePassword = () => setShowPassword((prev) => !prev);

    return (
        <Card mx="auto" mt={16} maxWidth={510} borderRadius={40}>
            <Card
                display="flex"
                justifyContent="center"
                alignItems="center"
                borderRadius={9999}
                innerPadding="10px"
                alignSelf="center"
            >
                <Box
                    component="img"
                    src={logo}
                    alt="Logo"
                    sx={{
                        height: 35,
                        width: "auto",
                    }}
                />
            </Card>
            <Box>
                <Typography variant="h4" align="center" fontWeight={600}>
                    Добро пожаловать!
                </Typography>
                <Typography align="center" color="text.secondary">
                    Пожалуйста, авторизуйтесь
                </Typography>
            </Box>

            <form onSubmit={handleSubmit(onSubmit)}>
                <Box display="flex" flexDirection="column" gap={2}>
                    {loginMutation.isError && (
                        <Alert severity="error">
                            {loginMutation.error?.response?.data?.message ||
                                "Ошибка авторизации. Проверьте логин и пароль."}
                        </Alert>
                    )}

                    <Controller
                        name="username"
                        control={control}
                        rules={{ required: "Пожалуйста, введите логин" }}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="Логин"
                                placeholder="Введите логин"
                                required
                                fullWidth
                                error={!!errors.username}
                                helperText={errors.username?.message}
                                disabled={
                                    isSubmitting || loginMutation.isPending
                                }
                                slotProps={{
                                    input: {
                                        sx: { borderRadius: 1.5 },
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <PersonOutline color="action" />
                                            </InputAdornment>
                                        ),
                                        endAdornment: usernameValue && (
                                            <InputAdornment position="end">
                                                <IconButton
                                                    onClick={
                                                        handleClearUsername
                                                    }
                                                    edge="end"
                                                    size="small"
                                                    disabled={
                                                        isSubmitting ||
                                                        loginMutation.isPending
                                                    }
                                                >
                                                    <Close fontSize="small" />
                                                </IconButton>
                                            </InputAdornment>
                                        ),
                                    },
                                }}
                            />
                        )}
                    />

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
                            <TextField
                                {...field}
                                label="Пароль"
                                type={showPassword ? "text" : "password"}
                                required
                                placeholder="Введите пароль"
                                fullWidth
                                error={!!errors.password}
                                helperText={errors.password?.message}
                                disabled={
                                    isSubmitting || loginMutation.isPending
                                }
                                slotProps={{
                                    input: {
                                        sx: { borderRadius: 1.5 },
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                <Lock color="action" />
                                            </InputAdornment>
                                        ),
                                        endAdornment: (
                                            <InputAdornment position="end">
                                                <IconButton
                                                    onClick={
                                                        handleTogglePassword
                                                    }
                                                    edge="end"
                                                    size="small"
                                                    disabled={
                                                        isSubmitting ||
                                                        loginMutation.isPending
                                                    }
                                                >
                                                    {showPassword ? (
                                                        <VisibilityOff fontSize="small" />
                                                    ) : (
                                                        <Visibility fontSize="small" />
                                                    )}
                                                </IconButton>
                                            </InputAdornment>
                                        ),
                                    },
                                }}
                            />
                        )}
                    />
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
                                slotProps={{
                                    typography: {
                                        color: "text.secondary",
                                    },
                                }}
                            />
                        )}
                    />
                    <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                        size="large"
                        disabled={isSubmitting || loginMutation.isPending}
                    >
                        {loginMutation.isPending ? "Вход..." : "Войти"}
                    </Button>
                </Box>
            </form>
            <Divider>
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
                    fontWeight={600}
                    sx={{ cursor: "pointer" }}
                >
                    Создать
                </Link>
            </Box>
        </Card>
    );
};
