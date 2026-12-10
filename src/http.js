export async function updatePlaces(userPlaces) {
  const response = await fetch("http://localhost:3000/user-places", {
    method: "PUT",
    body: JSON.stringify({ places: userPlaces }),
    headers: {
      "Content-Type": "application/json",
    },
  });
 
  const data = await response.json();
 
  if (!response.ok) {
    throw new Error(data.message || "Falha ao atualizar os lugares.");
  }
 
  return data.message;
}


export async function addPlace(place) {
  const response = await fetch("http://localhost:3000/create-place", {
    method: "POST",
    body: JSON.stringify(place),
    headers: { "Content-Type": "application/json" },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Falha ao adicionar o lugar.");
  }

  return data.message;
}