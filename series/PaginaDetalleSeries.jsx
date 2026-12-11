import NavBar from "./componentes/Navbar.jsx";
import PaginaDetalles from "./paginas/PaginaDetalles.jsx";
import "./App.css";

// Muestra la misma barra superior también cuando entramos al detalle.
export default function PaginaDetalleSeries() {
  return (
    <>
      <NavBar />
      <PaginaDetalles />
    </>
  );
}
