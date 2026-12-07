import ButtonComponent from "./ButtonComponent";

// primeiro componente
export default function FirstComponent() {
  return (
    <>
      <p>Primeiro componente de React!</p>
      {/* <p>Registo</p> */}

      <ButtonComponent functionForClick={() => alert('Registar clicked!')}> Registar </ButtonComponent>
       
    </>
  );
}