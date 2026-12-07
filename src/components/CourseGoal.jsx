import { useState } from 'react';
import ButtonComponent from './ButtonComponent';
import './CourseGoal.css';
import { EXAMPLES } from '../data/CoreConcepts';

export default function CourseGoal({title='Software Engineering', description}) {
    


    //HOOKS DO REACT: USESTATE
    // const [myCourse, setMyCourse]=useState("components");
        const [myCourse, setMyCourse]=useState();

    // update aos 2 let myCourse abaixo   
    // let myCourse = 'texto aleatório';
    // let myCourse = 'Seleccione uma opção:';
 
    // console.log(EXAMPLES);
    
    



    function handleClick(message){
        // alert(message);
        // myCourse=message;
        setMyCourse(message);
    }


    return (
    <div className="course-goal">
        <h2>Title: {title}</h2>
        <p>Description: {description}</p>
        {/* <ButtonComponent/> */}
        {/* <ButtonComponent> Login </ButtonComponent> */}

        {/* <ButtonComponent functionForClick={() => alert('Login clicked!')}> Login </ButtonComponent> */}

        <menu>
            {/* <ButtonComponent functionForClick={() =>handleClick('css')}> CSS </ButtonComponent> */}
            <ButtonComponent isActive={myCourse == 'jsx'} functionForClick={() =>handleClick('jsx')}> JSX </ButtonComponent>
            <ButtonComponent isActive={myCourse == 'props'} functionForClick={() =>handleClick('props')}> Props </ButtonComponent>
            <ButtonComponent isActive={myCourse == 'state'} functionForClick={() => handleClick('state')}> State </ButtonComponent>
        </menu>
        <div>
        {!myCourse ? (
          <p>Selecciona uma opção:</p>
        ) : (
          <div>
            <p>{EXAMPLES[myCourse].title}</p>
            <p>{EXAMPLES[myCourse].description}</p>
                        {/* <p>{EXAMPLES[myCourse].code}</p> */}

          </div>
        )}
 

        </div>
    </div>
);
}


// import './CourseGoal.css';
// import ButtonComponent from './ButtonComponent';
 
// export default function CourseGoal({ title = 'Software Engineering', description }) {
 
 
 
//     return (
//     <div className="course-goal">
//         <h2>{title}</h2>
//         <p>{description}</p>
//         <menu>
//             <ButtonComponent functionForClick={() => alert('Login clicked!')}> CSS </ButtonComponent>
//             <ButtonComponent functionForClick={() => alert('Login clicked!')}> JS </ButtonComponent>
//         </menu>
//     </div>
// );
// }
 