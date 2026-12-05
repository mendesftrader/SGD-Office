"use client"
// componentes
import Footer from '@/components/footer/footer';
import { ThemeProvider } from '@mui/material/styles';
import theme from '../../../theme/layout'
// layout
import { TextField, Button, Box, Typography, Paper } from "@mui/material";
import Image from 'next/image';

export default function Cadastro () {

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
                     <Image src='/logo.svg' alt="Logo" width={1500}  height={250}/> 
                     <Box component="form" sx={{width: 600}}>
                        <Paper
                            elevation={3}
                            sx={{
                            backgroundColor: "#272726",
                            maxWidth: 500,
                            width: "100%",
                            p: 2,
                            mx: "auto",
                            display: "flex",
                            flexDirection: "column",
                            border: 2,
                            borderColor: "Black", 
                            "&:hover": { // efeito hover para melhor vizualização
                                color: "#f3dc0c",
                                textDecorationColor: "black",
                                fontSize:"20px"
                            },
                        }}
                        >
                            <Typography sx={{justifyContent:"center", display: "flex"}}> Cadastro de Usuário </Typography>
                            <TextField
                                label="Nome"
                                type="text"
                                fullWidth
                                margin="normal"
                                variant="outlined" //necessário para mudar a borda
                                sx={{
                                    "& .MuiOutlinedInput-root":{
                                        "&.Mui-focused fieldset":{
                                        borderColor: "black", //cor da borda quando clicado
                                        },
                                    },
                                    "& label.Mui-focused":{
                                        color:"yellow", // label quando clicado
                                    },
                                }}
                            />
                            <TextField
                                label="Posto/Graduação"
                                type="text"
                                fullWidth
                                margin="normal"
                                variant="outlined" //necessário para mudar a borda
                                sx={{
                                    "& .MuiOutlinedInput-root":{
                                        "&.Mui-focused fieldset":{
                                        borderColor: "black", //cor da borda quando clicado
                                        },
                                    },
                                    "& label.Mui-focused":{
                                        color:"yellow", // label quando clicado
                                    },
                                }}
                            />
                            <TextField
                                label="Identidade"
                                type="text"
                                fullWidth
                                margin="normal"
                                variant="outlined" //necessário para mudar a borda
                                sx={{
                                    "& .MuiOutlinedInput-root":{
                                        "&.Mui-focused fieldset":{
                                        borderColor: "black", //cor da borda quando clicado
                                        },
                                    },
                                    "& label.Mui-focused":{
                                        color:"yellow", // label quando clicado
                                    },
                                }}
                            />
                            <TextField
                                label="CPF"
                                type="text"
                                fullWidth
                                margin="normal"
                                variant="outlined" //necessário para mudar a borda
                                sx={{
                                    "& .MuiOutlinedInput-root":{
                                        "&.Mui-focused fieldset":{
                                        borderColor: "black", //cor da borda quando clicado
                                        },
                                    },
                                    "& label.Mui-focused":{
                                        color:"yellow", // label quando clicado
                                    },
                                }}
                            />
                            <TextField
                                label="Senha"
                                type="password"
                                fullWidth
                                margin="normal"
                                variant="outlined" //necessário para mudar a borda
                                sx={{
                                    "& .MuiOutlinedInput-root":{
                                        "&.Mui-focused fieldset":{
                                        borderColor: "black", //cor da borda quando clicado
                                        },
                                    },
                                    "& label.Mui-focused":{
                                        color:"yellow", // label quando clicado
                                    },
                                }}
                            />
                        </Paper>
                        <Box sx={{ mt: 2, display:"flex", justifyContent: "center", alignItems:"center"}}>
                            <Button 
                            type="submit" 
                            variant="contained" 
                            color="primary" 
                            sx={{
                                marginTop: 2,
                                width:200, 
                                border: '2px solid',
                                "&:hover": {
                                    backgroundColor: "#606660", // efeito hover
                                },
                            }} 
                            >
                               Cadastrar
                            </Button>
                        </Box>
                    </Box>
                </Box>
                <Footer /> 
            </Box>
        </ThemeProvider>
    )
}