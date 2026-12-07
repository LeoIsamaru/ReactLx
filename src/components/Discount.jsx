import { useState } from "react";
import ButtonComponent from "./ButtonComponent";

export default function Discount() {

    const [price, setPrice]=useState('100');


    function handleClick(price){
        setPrice(price);
    }

    return (
    <div>
    <p data-testid="price">{price}€</p>

{/* correcção da Sara, mas fica apenas com o valor 75*/}
<ButtonComponent functionForClick={()=>setPrice(75)} >Apply Discount</ButtonComponent>

    {/* meu botão a funcionar */}
    <button type="button"
          className="counter"
          onClick={() => setPrice((price) => price - 25)}>Apply Discount</button>

    </div>
);
}
