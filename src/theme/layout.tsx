// LAYOUTE LOCAL PRECISA SER IMPORTADO
import {createTheme} from "@mui/material/styles";

const theme =  createTheme({
    palette: {
        mode: "dark",
        primary: {main: "#ffffff"},
        secondary: {main: "#888888"}, 
    },
    typography:{
        fontFamily: "Roboto, sans-serif",
    },
})

export default theme;