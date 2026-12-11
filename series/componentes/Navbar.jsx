import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import TvIcon from "@mui/icons-material/Tv";
import { Link } from "react-router-dom";

// Barra superior reutilizable que se muestra en todas las páginas.
// Usamos Link de React Router para volver al inicio sin recargar la web.
export default function NavBar() {
  return (
    <AppBar position="static" sx={{ backgroundColor: "#203f88" }}>
      <Toolbar sx={{ minHeight: "54px !important", px: { xs: 2, md: 4 } }}>
        <TvIcon sx={{ mr: 1.5 }} />
        <Typography variant="subtitle1" component="div" sx={{ flexGrow: 1, fontWeight: 600 }}>
          TVMaze Series Finder
        </Typography>
        <Box component={Link} to="/series" sx={{ color: "white", textDecoration: "none", fontSize: 13 }}>
          INICIO
        </Box>
      </Toolbar>
    </AppBar>
  );
}
