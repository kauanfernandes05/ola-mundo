import Rodape from "componentes/Rodape";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Menu from "./componentes/Menu";
import PaginaPadrao from "./componentes/PaginaPadrao"
import Inicio from "./pagina/Inicio";
import SobreMim from "./pagina/sobreMim";
import Post from "./pagina/Post";
import NaoEncontrada from "pagina/NaoEncontrada";

function AppRoutes() {
 return (
  <BrowserRouter>
      <Menu />

      <Routes>
         <Route path="/" element={<PaginaPadrao />}>
            <Route path="/" element={<Inicio />}/>
            <Route path="/sobremim" element={<SobreMim />}/>
            <Route path="/posts/:id" element={<Post />} />
         </Route>
        
        <Route path="*" element={<NaoEncontrada />} />
      </Routes>

      <Rodape />
  </BrowserRouter>
 )
}

export default AppRoutes;
