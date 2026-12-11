import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Box from "@mui/material/Box";
import StarIcon from "@mui/icons-material/Star";
import { useNavigate } from "react-router-dom";

// Recibe los datos de una serie desde la página principal mediante la prop show.
export default function Tarjeta({ show }) {
  const navigate = useNavigate();

  // Al pulsar el botón se abre el detalle de esta serie usando su ID.
  function irADetalles() {
    navigate(`/series/show/${show.id}`);
  }

  if (!show) return null;

  // Algunas series no tienen imagen. Con este valor alternativo evitamos que se vea rota.
  // El ?. comprueba que image exista antes de intentar leer medium.
  const imagenUrl = show.image?.medium || "https://placehold.co/300x420?text=Sin+imagen";

  return (
    <Card sx={{ width: 230, display: "flex", flexDirection: "column", borderRadius: 2 }}>
      <CardMedia
        component="img"
        height="155"
        image={imagenUrl}
        alt={show.name}
        sx={{ objectFit: "cover", objectPosition: "top" }}
      />
      <CardContent sx={{ p: 1.25, pb: 0.5, flexGrow: 1 }}>
        <Typography variant="subtitle2" noWrap sx={{ mb: 0.7 }}>
          {show.name}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.7, mb: 0.7 }}>
          <Chip label={show.type || "Serie"} size="small" variant="outlined" sx={{ height: 19, fontSize: 10 }} />
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.2 }}>
            <StarIcon sx={{ color: "#f4b400", fontSize: 15 }} />
            <Typography variant="caption" sx={{ fontSize: 11 }}>
              {show.rating?.average ?? "N/D"}
            </Typography>
          </Box>
        </Box>
        {/* join convierte el array de géneros en un texto separado por comas. */}
        <Typography variant="caption" display="block" sx={{ fontSize: 10, lineHeight: 1.35 }}>
          Géneros: {show.genres?.length ? show.genres.join(", ") : "Sin géneros"}
        </Typography>
      </CardContent>
      <CardActions sx={{ p: 1, pt: 0.8 }}>
        <Button fullWidth size="small" variant="contained" onClick={irADetalles} sx={{ fontSize: 10, py: 0.55 }}>
          VER DETALLE
        </Button>
      </CardActions>
    </Card>
  );
}
