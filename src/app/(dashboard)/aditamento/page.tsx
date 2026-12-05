"use client"
// componentes
import Footer from '@/components/footer/footer';
import { ThemeProvider } from '@mui/material/styles';
import theme from '../../../theme/layout'
// layout
import { TextField, Button, Box, Typography, Paper } from "@mui/material";

export default function Aditamento () {

    return(
        <ThemeProvider theme={theme}>
            <Box 
                sx={{
                    minHeight: "100vh",
                    display: "flex",
                    flexDirection: "column",
                }}
            >
                <Box
                     sx={{
                        flex:1,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "flex-start",
                        height: "100vh",
                        background: "linear-gradient(10deg, #d3c125, #96948d)",
                    }}
                
                >

                </Box>

                <Footer /> 
            </Box>
        </ThemeProvider>




    )


}