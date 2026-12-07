// export default function ButtonComponent({children, functionForClick,isActive }) {

//     return (

//         <button onClick={functionForClick} className={`btn btn-primary ${isActive && 'active-btn'}`}>
//          {/* Clica aqui! */}  {/* Texto fixo */}
        

//          {/* texto Variavel */}
//          {children}
//         </button>
//     );
// }

import { Link } from "react-router-dom";

// Botão de opção
export default function ButtonComponent({ children, functionForClick, isActive }) {
  return (
    <button onClick={functionForClick} className={`btn btn-primary ${isActive && 'active-btn'}`}>
      {children}
    </button>
  );
}



// Botão Voltar reutilizavel em qualquer página e que volta há anterior
export function BackButton({ to = "/", children = "Voltar" }) {
  return (
    <div className="text-center my-3">
      <Link to={to} className="btn btn-danger">
        {children}
      </Link>
    </div>
  );
}