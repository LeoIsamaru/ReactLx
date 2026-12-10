import Places from "../components/places/Places"
import { useState,useEffect } from "react";
import { addPlace,updatePlaces } from "../http";

export default function Holidays(){


    const [availablePlaces, setAvailablePlaces] =useState([]);
    const [userPlaces, setUserPlaces] = useState([]);


async function registPlace(event) {
  event.preventDefault();
  const form = event.target;
  const formData = new FormData(form);

  const newPlace = {
    id: crypto.randomUUID(),
    title: formData.get("title"),
    image: {
      src: "no_photo_15484675.png",
      alt: formData.get("title"),
    },
    lat: formData.get("lat"),
    lon: formData.get("lon"),
  };

  try {
    await addPlace(newPlace);
    setAvailablePlaces((prev) => [newPlace, ...prev]); // aparece logo, sem refresh
    form.reset();
  // } catch (err) {
  //   console.warn(err.message);
  // }
    setMessage({ text: resMessage, type: "success" });
  } catch (err) {
    setMessage({ text: err.message, type: "danger" });
  }
}


        //carregamento dos lugares disponíveis
useEffect(() => {
fetch("http://localhost:3000/places")
.then((response) => {
if (!response.ok) {
throw new Error(`Erro HTTP ${response.status}`);
}
return response.json();
})
.then((resData) => {
setAvailablePlaces(resData.places);
})
.catch((err) => {
console.warning(err.message);
});
}, []);



//carrega os dados que o user escolheu da api, guardados em backend>data>user-places.json
 useEffect(() => {
    fetch("http://localhost:3000/user-places")
      .then((response) => response.json())
      .then((resData) => {
        setUserPlaces(resData.places);
      });
  }, []);



//atualizar dados visualmente de acordo com o que o user seleccionou
function updateVisualUserPlaces(selectedPlace){
//  console.log(selectedPlace)

    const prevPlaces = userPlaces || [];
    
    if (prevPlaces.some((place) => place.id === selectedPlace.id)) {
    return;
    }

    const updatedPlaces = [selectedPlace, ...prevPlaces];

    setUserPlaces(updatedPlaces);



    //actualizar dados no servidor, para que quando eu faça refresh ele carregue os dados 'guardados'
    updatePlaces(updatedPlaces)


}

//função que remove o lugar
    function removePlace(placeToDelete){

    // O filter() percorre o arraye devolve uma lista nova APENAS com os lugares cujo 'id' seja diferente do lugar em que acabaste de clicar.
    const updatedPlaces = userPlaces.filter((place) => place.id !== placeToDelete.id);

    //Atualiza o para remover a imagem imediatamente visualmente
    setUserPlaces(updatedPlaces);

    // Manda a lista atualizada  para a API
    updatePlaces(updatedPlaces);
}



    return(
    <div>
        <h6>Vamos de férias</h6>

<form onSubmit={registPlace} className="mb-4">
  <h6>Adicionar novo lugar</h6>

  <div className="mb-3">
    <label htmlFor="title" className="form-label">Nome</label>
    <input id="title" name="title" type="text" className="form-control" required />
  </div>

  <div className="mb-3">
    <label htmlFor="lat" className="form-label">Latitude</label>
    <input id="lat" name="lat" type="text" className="form-control" required />
  </div>

  <div className="mb-3">
    <label htmlFor="lon" className="form-label">Longitude</label>
    <input id="lon" name="lon" type="text" className="form-control" required />
  </div>

  <button type="submit" className="btn btn-primary">Adicionar</button>
</form>



        <Places
        title="Lugares Escolhidos"
        fallbackText="Ainda não existem lugares escolhidos pelo user"
        places={userPlaces}
        onSelectPlace={removePlace}
        />

        <Places places={availablePlaces}
        title="Lugares disponíveis para visitar"
        fallbackText="Não existem lugares disponíveis!"
        onSelectPlace={updateVisualUserPlaces}/>
    </div>)
}
 