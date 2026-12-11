import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Divider from "@mui/material/Divider";

export default function PaginaDetalles() {
  // useParams recoge el id que viene en la dirección /show/:id.
  const { id } = useParams();
  const navigate = useNavigate();
  const [serie, setSerie] = useState(null);
  const [episodios, setEpisodios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // Se solicitan por separado los datos de la serie y sus episodios.
  // Así podemos mostrar la información general y también la lista de capítulos.
  useEffect(() => {
    async function obtenerDatos() {
      // Al entrar en el detalle mostramos el indicador y limpiamos errores anteriores.
      setCargando(true);
      setError("");
      try {
        // Primera petición: datos generales (sinopsis, idioma, estado, géneros...).
        const respuestaSerie = await fetch(`https://api.tvmaze.com/shows/${id}`);
        // Segunda petición: episodios de la serie usando el mismo identificador.
        const respuestaEpisodios = await fetch(`https://api.tvmaze.com/shows/${id}/episodes`);
        if (!respuestaSerie.ok || !respuestaEpisodios.ok) {
          throw new Error("No se ha encontrado la serie.");
        }
        // Convertimos las respuestas de la API de JSON a objetos de JavaScript.
        const datosSerie = await respuestaSerie.json();
        const datosEpisodios = await respuestaEpisodios.json();
        setSerie(datosSerie);
        setEpisodios(datosEpisodios);
      } catch {
        setError("No se ha podido cargar la información de esta serie.");
      } finally {
        setCargando(false);
      }
    }
    obtenerDatos();
  // Si cambia el id de la URL, se vuelve a pedir la información de esa serie.
  }, [id]);

  if (cargando) {
    return <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}><CircularProgress /></Box>;
  }

  if (error || !serie) {
    return (
      <Box sx={{ maxWidth: 900, mx: "auto", p: 3 }}>
        <Typography sx={{ mb: 2 }}>{error || "Serie no encontrada."}</Typography>
        <Button variant="contained" onClick={() => navigate("/series")}>Volver</Button>
      </Box>
    );
  }

  // TVMaze manda la sinopsis con etiquetas HTML. Esta expresión las quita
  // para que en la página se vea el texto normal y no las etiquetas.
  const resumen = serie.summary
    ? serie.summary.replace(/<[^>]*>/g, "")
    : "Sin sinopsis disponible.";

  return (
    <Box sx={{ maxWidth: 900, mx: "auto", p: { xs: 2, md: 3 } }}>
      <Button variant="outlined" size="small" onClick={() => navigate("/series")} sx={{ mb: 2 }}>
        ← VOLVER A LA BÚSQUEDA
      </Button>
      <Paper elevation={2} sx={{ p: { xs: 2, md: 3 } }}>
        <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: 2 }}>
          <Box
            component="img"
            src={serie.image?.original || serie.image?.medium || "https://placehold.co/300x450?text=Sin+imagen"}
            alt={serie.name}
            sx={{ width: { xs: "100%", sm: 205 }, maxHeight: 420, objectFit: "cover", objectPosition: "top", borderRadius: 1 }}
          />
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="h5" sx={{ color: "#203f88", fontWeight: 600, mb: 1 }}>{serie.name}</Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>{resumen}</Typography>
            <Typography variant="body2"><b>Idioma:</b> {serie.language || "No disponible"}</Typography>
            <Typography variant="body2"><b>Estado:</b> {serie.status || "No disponible"}</Typography>
            <Typography variant="body2"><b>Géneros:</b> {serie.genres?.join(", ") || "Sin géneros"}</Typography>
          </Box>
        </Box>
        <Divider sx={{ my: 2 }} />
        <Typography variant="subtitle2" sx={{ color: "#203f88", mb: 1 }}>Primeros Episodios</Typography>
        {episodios.length === 0 ? (
          <Typography variant="body2">No hay episodios disponibles.</Typography>
        ) : (
         
          episodios.slice(0, 10).map((episodio) => (
            <Box key={episodio.id} sx={{ py: 0.8, borderBottom: "1px solid #e5e5e5" }}>
              <Typography variant="body2">
                T{episodio.season} E{episodio.number}: {episodio.name}
              </Typography>
            </Box>
          ))
        )}
      </Paper>
    </Box>
  );
}
