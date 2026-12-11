import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { useNavigate } from "react-router-dom";

// Esta página se muestra cuando el usuario escribe una ruta que no existe.
export default function PaginaNoEncontrada() {
  const navigate = useNavigate();

  return (
    <Box sx={{ textAlign: "center", mt: 8, p: 3 }}>
      <Typography variant="h2" sx={{ color: "#203f88", fontWeight: 700 }}>404</Typography>
      <Typography sx={{ mb: 2 }}>Página no encontrada</Typography>
      <Button variant="contained" onClick={() => navigate("/series")}>VOLVER AL INICIO</Button>
    </Box>
  );
}
