import NavBar from "./componentes/Navbar.jsx";
import PaginaPrincipal from "./paginas/PaginaPrincipal.jsx";
import "./App.css";

// Esta página muestra el buscador dentro de la ruta /series.
export default function PaginaSeries() {
  return (
    <>
      <NavBar />
      <PaginaPrincipal />
    </>
  );
}
