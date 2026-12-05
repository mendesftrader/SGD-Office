"use client";

import {useState} from 'react'// cria e controla estados, estado é uma informação que fica salva e pode mudar durante a execução do código
//Layout MUI
import { TextField, Button, Box, Typography, Paper } from "@mui/material";
import Image from 'next/image';
//API
import axios from "axios"; //permite a comunicação entre front e back via req http
//componentes
import Footer from '@/components/footer/footer';
import { ThemeProvider } from '@mui/material/styles';
import theme from '../../../theme/layout'

export default function Login (){

    const[identidade, setIdentidade]=useState(" ") //salva o valor digitado pelo usuário e o atualiza
    const[senha, setSenha]=useState(" ")//salva o valor digitado pelo usuário e o atualiza


    //LÓGICA DE AUTENTICAÇÃO:
    const handleLogin = async (e: React.FormEvent)=>{
        e.preventDefault() //impede o envio do formúlario que passa a ser controlado pelo JS.
        
        //impede o envio de requisições com o campo vazio
        if(!identidade || !senha){
            alert("Preencha todos os campos")
            return;
        }

     
        try{ const res=await axios.post("/api/login",{identidade, senha})

        }catch(error: unknown){
            if(axios.isAxiosError(error)){
                alert(error.response?.data?.error || "Erro ao fazer login");
            } else {
                alert("Erro inespedao");
            }
        }
    }
    //INTERFACE
    return(
        <ThemeProvider theme={theme}> {/*importa o theme criado*/}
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
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems:"center",
                            height: "35vh",
                            marginTop: 6
                        }}
                    >
                        
                        <Image src='/logo.svg' alt="Logo" width={3000}  height={600}/>     
                    </Box>
                    <Box component="form" /*componet form cria um box com característica de formulário HTML*/ onSubmit={handleLogin} sx={{width: 600, marginTop: 3}}>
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
                                color: "#111113",
                                textDecorationColor: "black",
                                fontSize:"20px"
                            },
                        }}
                        >
                            <TextField
                                label="Identidade"
                                type="text"
                                fullWidth
                                margin="normal"
                                value={identidade}
                                onChange={(e) => setIdentidade(e.target.value)}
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
                                value={senha}
                                onChange={(e) => setSenha(e.target.value)}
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
                                Entrar
                            </Button>
                        </Box>
                    </Box>
                </Box>
                <Footer />
            </Box>
        </ThemeProvider>

    )
}
