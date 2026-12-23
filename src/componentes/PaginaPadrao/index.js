import Banner from "componentes/Banner";
import { Outlet } from "react-router";

export default function PaginaPagina(){
    return(
        <main>
            <Banner />
            
            <Outlet />
        </main>
    )
}