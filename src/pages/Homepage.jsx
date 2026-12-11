import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function Homepage(){
const location=useLocation();
const message=location.state?.message;
const {logout, user}=useAuth();

console.log(message);


    return (

    <div>
        {message && <div>{message}</div>}

        <h6>As minhas funcionalidades</h6>
        {/* <Link to="/content">Conteúdo</Link> <br /> */}
        <Link to="/courses">Cursos</Link> <br />
        <Link to="/xmasgiftsbuyer">Prendas de Natal</Link><br/>
        <Link to="/rickandmorty">Rick and Morty API</Link><br/>
        <Link to="/holidays">Holidays</Link><br/>
        <Link to="/registo">Registo</Link><br/>
        {!user ? (
        <div>
            <Link to="/login">Login</Link> <br />
        </div>
        ) : (
            <div>
        <button onClick={logout}>Logout</button>
        {user.role == 'student' &&
            <div>
                <Link to="/content">Conteúdo</Link> <br />
            </div>
        }
            </div>  
    )}
        {/* <Link to="/value@path">nome</Link> <br /> */}


    </div>)
}