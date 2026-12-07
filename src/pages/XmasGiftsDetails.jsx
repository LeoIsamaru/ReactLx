import { useParams } from "react-router-dom";
import { gifts } from "../data/gifts";
import { BackButton } from "../components/ButtonComponent";

export default function XmasGiftsDetails() {
  const { id } = useParams();

  /* useParams devolve texto, exemplo "3", que é necessário converter para número: 3.
    De seguida procura-o na lista e devolve a prenda (se existir, senão null) */
  const gift = Array.isArray(gifts)
    ? gifts.find((g) => g.id === Number(id))
    : null;

    // Se não existir gift, apresenta a mensagem
  if (!gift) {
    return (
      <div className="container my-4" style={{ maxWidth: "500px" }}>
        <div className="alert alert-danger text-center">
          Prenda não encontrada.
        </div>
        <BackButton to="/xmasgiftsbuyer" />
      </div>
    );
  }

//  Tabela de valores: Produto / Comprador / Relação / Preço / Loja / Mensagem
  return (
    <div className="container my-4" style={{ maxWidth: "500px" }}>
      <div className="card shadow-sm">
        <div className="card-header text-center">
          <h2 className="h4 mb-0">{gift.produto}</h2>
        </div>

        <ul className="list-group list-group-flush">
          <li className="list-group-item d-flex justify-content-between">
            <span className="text-body-secondary">Comprador</span>
            <strong>{gift.comprador}</strong>
          </li>
          <li className="list-group-item d-flex justify-content-between">
            <span className="text-body-secondary">Para</span>
            <strong>{gift.para}</strong>
          </li>
          <li className="list-group-item d-flex justify-content-between">
            <span className="text-body-secondary">Relação</span>
            <span className="badge text-bg-secondary">{gift.relacao}</span>
          </li>
          <li className="list-group-item d-flex justify-content-between">
            <span className="text-body-secondary">Preço</span>
            <strong>{gift.preco.toFixed(2)} €</strong>
          </li>
          <li className="list-group-item d-flex justify-content-between">
            <span className="text-body-secondary">Loja</span>
            <strong>{gift.loja}</strong>
          </li>
        </ul>

        <div className="card-body text-center">
          <p className="card-text fst-italic mb-0">“{gift.mensagem}”</p>
        </div>
      </div>

      <BackButton to="/xmasgiftsbuyer" />
    </div>
  );
}