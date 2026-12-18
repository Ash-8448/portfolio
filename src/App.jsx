import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import ProjectDetail from "./pages/ProjectDetail.jsx";

export default function App() {
  return (
    <>
      <header className="site-header">
        <div className="site-header-inner">
          <a href="/" className="brand">Ash Candelaria</a>
          <nav>
            <a href="/#about">About</a>
            <a href="/#skills">Skills</a>
            <a href="/#projects">Projects</a>
            <a href="/#certifications">Certifications</a>
            <a href="/#contact">Contact</a>
          </nav>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />
      </Routes>

      <footer>© {new Date().getFullYear()} Jane Ashley R. Candelaria</footer>
    </>
  );
}