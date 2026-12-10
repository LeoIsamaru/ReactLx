import { Link } from "react-router-dom";

export default function Homepage(){
    return <div>
        <h6>As minhas funcionalidades</h6>
        <Link to="/content">Conteúdo</Link> <br />
        <Link to="/courses">Cursos</Link> <br />
        <Link to="/xmasgiftsbuyer">Prendas de Natal</Link><br/>
        <Link to="/rickandmorty">Rick and Morty</Link><br/>
        <Link to="/holidays">Holidays</Link><br/>

        {/* <Link to="/value@path">nome</Link> <br /> */}


    </div>
}