import { Link } from "react-router-dom";
import { useState } from 'react';
import ButtonComponent,{ BackButton} from '../components/ButtonComponent';
import { gifts, compradores } from "../data/gifts";

// Base de teste com link hardcoded
// export default function XmasGiftsBuyer(){
//     return(
//     <>
//     <p>Prendas de Natal</p>
//     <ul>
//         <li>
//             <Link to='/XmasGiftsBuyer-detail/Leo'>Leo</Link>
//         </li>
//         <li>
//             <Link to='/XmasGiftsBuyer-detail/Mai'>Mai</Link>
//         </li>
//     </ul>
//     </>
//     );
// }

// Update para usar os nomes dos compradores existentes em gifts.js
export default function XmasGiftsBuyer() {
  // Mostra/devolve sem repetir os nomes dos compradores existentes em gifts.js
//   const compradores = [...new Set(gifts.map((g) => g.comprador))];
// Linha acima comentada para atualização após tirar duvidas, porque o gifts não podia ter um responsavel sem prendas, de modo a obter essa mensagem

// Links funcionais do nome para toda a lista de prendas
//   return (
//     <>
//       <p>Prendas de Natal</p>
//       <ul>
//         {compradores.map((nome) => (
//           <li key={nome}>
//             <Link to={`/XmasGiftsBuyer-detail/${nome}`}>{nome}</Link>
//           </li>
//         ))}
//       </ul>
//             <Link to="/">Voltar</Link>
//     </>
//   );


  // inicia como null = nenhum comprador escolhido, por isso não mostra nenhuma lista ao carregar
  const [activeBuyer, setActiveBuyer] = useState(null);

  // se os dados não carregarem bem, mostra erro em vez de rebentar
  if (!Array.isArray(gifts) || !Array.isArray(compradores)) {
    return <p>Erro: não foi possível carregar os dados das prendas.</p>;
  }

  // prendas só do comprador ativo (lista vazia se não houver nenhum ativo)
  const buyerGifts = gifts.filter((g) => g.comprador === activeBuyer);


  return (
    <>
      <p>Prendas de Natal</p>
      {/* mostra um botão para cada comprador definido como constantes em gifts.js */}
    <div  className="d-flex gap-2 my-3 justify-content-center">
      {compradores.map((nome) => (
        <ButtonComponent
          key={nome} isActive={activeBuyer === nome}
          functionForClick={() => setActiveBuyer(nome)}>{nome}
        </ButtonComponent>
      ))}
    </div>


  {/* Separador que só aparece depois de clicar num botão(de quem oferece), mostra todos os que vão receber daquela pessoa e a relação entre ambas as partes. 
  Depois ao escolher/clickar no destinatario, muda de url (XmasGiftsDetails) e apresenta outros valores do presente.
   */}
{activeBuyer && (
  <section className="mx-auto" style={{ maxWidth: "500px" }}>
    <h3 className="text-center mb-3">{activeBuyer} vai comprar prenda para: </h3>

{/* ternário # condição ? se verdadeiro : se falso. */}
{/* Condição - lista de prendas do comprador está vazia ?*/}
    {buyerGifts.length === 0 
    // se verdadeiro (não há prendas)
    ? (
      <div className="alert alert-info text-center">{activeBuyer} ainda não tem prendas atribuídas.</div> ) 
      // se falso (há prendas)
      : (
      <div className="list-group">
        {buyerGifts.map((g) => (

          // cada linha é também um link
          <Link key={g.id} to={`/xmasgifts-detail/${g.id}`} className="list-group-item list-group-item-action d-flex justify-content-between align-items-center">
            
            {/* lado esquerdo da linha - quem recebe a prenda */}
            <span>{g.para}</span>

            {/* lado direito da linha - quem recebe a prenda */}
            <span className="badge text-bg-secondary">{g.relacao}</span>
          </Link>
        ))}
      </div>
    )}
  </section>
)}
<BackButton to="/" />
    </>
  );











}