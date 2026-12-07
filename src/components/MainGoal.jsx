//Main Goal base
// function MainGoal() {
//   //variável que no futuro virá de uma API
//   let firstReactVar = 'C#';
//   firstReactVar = 'React';
 
 
//   return (
//     <p>o meu objetivo é aprender {firstReactVar} e construir aplicações incríveis!</p>
//   );
// }

// const language = {language:'C#'}

// //maingoal com props
// function MainGoal(props) {
//   return (
//     <p>o meu objetivo é aprender {props.language} e construir aplicações incríveis!</p>
//   );
// }


//maingoal com props
export default function MainGoal(props) {
    return <p>{props.goal}</p>;
}
