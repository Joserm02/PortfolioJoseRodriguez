import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import ProyectoUno from "./proyecto1/App.jsx";
import PaginaSeries from "./series/PaginaSeries.jsx";
import PaginaDetalleSeries from "./series/PaginaDetalleSeries.jsx";
import PaginaNoEncontrada from "./series/paginas/PaginaNoEncontrada.jsx";
import "./index.css";

// Página inicial para elegir cuál de los dos trabajos queremos abrir.
function Inicio() {
  return (
    <main className="inicio">
      <h1>Mis proyectos</h1>
      <p>Desarrollo de Aplicaciones Web · 2.º DAW</p>
      <div className="tarjetas-inicio">
        <section className="proyecto">
          <h2>Proyecto 1</h2>
          <p>Registro e inicio de sesión</p>
          <Link className="boton-inicio" to="/proyecto1">ENTRAR</Link>
        </section>
        <section className="proyecto">
          <h2>Proyecto 2</h2>
          <p>Buscador de series TVMaze</p>
          <Link className="boton-inicio" to="/series">ENTRAR</Link>
        </section>
      </div>
    </main>
  );
}

// Un único BrowserRouter controla las direcciones de las dos aplicaciones.
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/proyecto1/*" element={<ProyectoUno />} />
        <Route path="/series" element={<PaginaSeries />} />
        <Route path="/series/show/:id" element={<PaginaDetalleSeries />} />
        <Route path="/series/*" element={<PaginaNoEncontrada />} />
        <Route path="*" element={<Inicio />} />
      </Routes>
    </BrowserRouter>
  );
}
