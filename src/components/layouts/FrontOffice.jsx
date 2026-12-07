import { Outlet } from "react-router-dom";

// elementos a expandir para todas as rotas
export default function FrontOffice(){

    return <>
    <p>Menu</p>

        <Outlet/> 

    <p>Rodapé</p>
    </>
}