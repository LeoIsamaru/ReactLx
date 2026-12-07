export default function ShoppingItem({qt, item,imagem}){


return(
     <div className="c-card m-2 p-3 rounded d-flex flex-column align-items-center text-center h-100">
        <h5 className="fw-bold">{qt}</h5>
        <h6>{item}</h6>   
        <img src={imagem} alt=""/>     
    </div>
)
}


