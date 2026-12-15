import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import ModeToggle from "./components/ModeToggle";
import Catalog from "./pages/Catalog";
import Home from "./pages/Home";
import LightCurveExplorer from "./pages/LightCurveExplorer";
import Learn from "./pages/Learn";
import ObjectDetail from "./pages/ObjectDetail";

export default function App() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <>
      {!isHome && (
        <header className="top">
          <Link to="/" className="brand">Little Universe</Link>
          <nav>
            <NavLink to="/objetos">Objetos</NavLink>
            <NavLink to="/aprender">Aprender</NavLink>
          </nav>
          <ModeToggle />
        </header>
      )}
      <main className={isHome ? "main-home" : ""}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/objetos" element={<Catalog />} />
          <Route path="/objetos/:tic" element={<ObjectDetail />} />
          <Route path="/objetos/:tic/curva" element={<LightCurveExplorer />} />
          <Route path="/aprender" element={<Learn />} />
        </Routes>
      </main>
    </>
  );
}
