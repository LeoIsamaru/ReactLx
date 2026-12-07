import { Link } from "react-router-dom";
import { BackButton } from "../components/ButtonComponent";

export default function CoursesList(){
    return(
    <>
    <p>Lista de Cursos</p>
    <ul>
        <li><Link to='/course-detail/sd'>Software Developer</Link></li>
        <li><Link to='/course-detail/da'>Data Analyst</Link></li>
    </ul>
    {/* <Link to="/">Voltar</Link> */}
    <BackButton to="/" />

    </>
    );
}
