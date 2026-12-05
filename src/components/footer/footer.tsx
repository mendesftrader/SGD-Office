
"use client";

import { AppBar, Toolbar, Box, Typography } from "@mui/material";

export default function Footer() {
    return (
        <AppBar
            position="relative"
            sx={{
            top: "auto",
            bottom: 0,
            height: 100
            }}
        >
            <Toolbar sx={{ display:"flex", justifyContent: "center", alignItems:"center", height:"100%" }}>
            <Box >
                <Typography color="secondary"> © 2026 SGD-Office - Todos os direitos reservados. </Typography>
            </Box>

            </Toolbar>
        </AppBar>
    );
}