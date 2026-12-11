import { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import Tarjeta from "./../componentes/Tarjeta";

export default function PaginaPrincipal() {
  const [palabra, setPalabra] = useState("batman");
  const [shows, setShows] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  // useRef guarda una referencia al input para poder poner el cursor ahí cuando limpiamos.
  const campoBusqueda = useRef(null);

  // Busca las series en TVMaze y controla la carga y los posibles errores.
  // Esta función consulta la API de TVMaze. Al ser async podemos esperar la respuesta
  // con await sin bloquear el resto de la página.
  async function buscarSeries(termino) {
    // trim quita espacios al principio y al final. Así evitamos hacer búsquedas vacías.
    if (!termino.trim()) {
      setError("Escribe el nombre de una serie para buscar.");
      setShows([]);
      campoBusqueda.current?.focus();
      return;
    }

    setCargando(true);
    setError("");

    try {
      // encodeURIComponent adapta el texto para que pueda ir dentro de la URL,
      // por ejemplo si el nombre tiene espacios o caracteres especiales.
      const respuesta = await fetch(
        `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(termino)}`
      );
      if (!respuesta.ok) throw new Error("No se han podido cargar las series.");

      // La API devuelve cada resultado dentro de la propiedad "show".
      // Con map recorremos la respuesta y nos quedamos solo con los datos de cada serie.
      const data = await respuesta.json();
      const listasShow = data.map((item) => item.show);
      setShows(listasShow);
      if (listasShow.length === 0) setError("No se han encontrado series.");
    } catch {
      setError("Ha ocurrido un error al conectar con TVMaze. Inténtalo de nuevo.");
      setShows([]);
    } finally {
      // finally se ejecuta tanto si todo ha ido bien como si ha ocurrido un error.
      // Por eso quitamos aquí el indicador de carga.
      setCargando(false);
    }
  }

  // Al entrar por primera vez se realiza la búsqueda inicial de Batman.
  useEffect(() => {
    // useEffect ejecuta esta búsqueda cuando se carga por primera vez la página.
    // La búsqueda inicial se ejecuta al entrar en la página.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    buscarSeries("batman");
  }, []);

  function eventoBuscar() {
    buscarSeries(palabra);
  }

  // Limpia el buscador y devuelve el cursor al campo de texto.
  function eventoLimpiar() {
    // Además de vaciar los estados, focus() devuelve el cursor al campo de búsqueda.
    // El ?. evita un error si por algún motivo el input todavía no está disponible.
    setPalabra("");
    setShows([]);
    setError("");
    campoBusqueda.current?.focus();
  }

  return (
    <Box sx={{ maxWidth: 1050, width: "100%", mx: "auto", p: { xs: 2, md: 3 } }}>
      <Paper elevation={2} sx={{ p: 2, mb: 3 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, color: "#203f88", mb: 1.5 }}>
          Buscador de Series y Televisión
        </Typography>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
          <TextField
            inputRef={campoBusqueda}
            fullWidth
            size="small"
            label="Escribe el nombre de una serie..."
            value={palabra}
            onChange={(e) => setPalabra(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") eventoBuscar(); }}
          />
          <Button variant="contained" onClick={eventoBuscar} startIcon={<SearchIcon />}>
            Buscar
          </Button>
          <Button variant="outlined" color="secondary" onClick={eventoLimpiar} startIcon={<CloseIcon />}>
            Limpiar
          </Button>
        </Stack>
      </Paper>

      {cargando && (
        <Box sx={{ display: "flex", justifyContent: "center", my: 4 }}>
          <CircularProgress />
        </Box>
      )}

      {error && !cargando && (
        <Typography color={shows.length === 0 ? "text.secondary" : "error"} sx={{ textAlign: "center", mb: 2 }}>
          {error}
        </Typography>
      )}

      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, justifyContent: "center" }}>
        {!cargando && shows.map((show) => (
          <Tarjeta key={show.id} show={show} />
        ))}
      </Box>
    </Box>
  );
}
