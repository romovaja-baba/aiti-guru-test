import { Box, type BoxProps } from "@mui/material";

interface CardProps extends Omit<BoxProps, "borderRadius"> {
    borderRadius?: number; // в пикселях
    outerPadding?: number; // в spacing units (1 = 8px)
    innerPadding?: string;
    children: React.ReactNode;
}

export const Card = ({
    borderRadius = 40,
    outerPadding = 0.5,
    innerPadding = "48px",
    children,
    sx,
    ...props
}: CardProps) => {
    const outerPaddingPx = outerPadding * 8;
    const innerBorderRadius = borderRadius - outerPaddingPx;

    return (
        <Box
            p={outerPadding}
            bgcolor="#FFF"
            borderRadius={`${borderRadius}px`}
            sx={{
                boxShadow: "0px 28px 30px rgba(0, 0, 0, 0.05)",
                ...sx,
            }}
            {...props}
        >
            <Box
                p={innerPadding}
                borderRadius={`${innerBorderRadius}px`}
                display="flex"
                flexDirection="column"
                gap="36px"
                sx={{
                    background:
                        "linear-gradient(180deg, #F7F7F7 0%, #FFFFFF 100%)",
                }}
            >
                {children}
            </Box>
        </Box>
    );
};
