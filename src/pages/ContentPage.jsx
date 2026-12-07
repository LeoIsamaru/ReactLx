import { useState } from "react";

import heroImg from "../assets/hero.png";
import reactLogo from "../assets/react.svg";
import viteLogo from "../assets/vite.svg";

import "../App.css";

import FirstComponent from "../components/FirstComponent";
import Card from "../components/Card";
import MainGoal from "../components/MainGoal";

import {goals,userData,cGoalsData} from "../data/ourData"; // {} usados  quando são mais de um objeto a importar
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import CourseGoal from "../components/CourseGoal";
import Login from "../components/auth/Login";
import Discount from "../components/Discount";
import Delete from "../components/Delete";
import CardBox from "../components/cards/CardBox";
import { Link } from "react-router-dom";
import { BackButton } from "../components/ButtonComponent";
import ShoppingItem from "../components/shoppingList/shoppingList";


export default function ContentPage(){


  const [count, setCount] = useState(0);


    return(
    <>
    <BackButton to="/" />

    {/* //  <div> */}
        <h6>Conteúdos</h6>

       <Login/>
       <FirstComponent />

       <MainGoal goal={goals[0]}/>
       <MainGoal goal={goals[1]}/>
       <MainGoal goal={goals[2]}/>

 {/* versão mais direta */}
       {/* <CourseGoal title="Web Development" description="Learn the fundamentals of web development with HTML, CSS, and JavaScript." /> */}

 {/* versão que vai usar os valores presentes em ourData */}
       <CourseGoal{...cGoalsData}/>
 <br /><br />

     <h4>exercicio pagina 10 - aplicar desconto</h4>
       <Discount/>
 <br /><br />

     <h4>exercicio pagina 17 - Aviso de apagar</h4>
       <Delete/>

 <br /><br />

 <h4>Cards Listas</h4>
       <CardBox/>

 <br /><br />
     <h4>exercicio pagina 24 - Lista de compras</h4>
     <ShoppingItem/>

       <section id="center">
         {/* <button className='btn btn-success'>cucu</button> */}
 
         <div className="hero">
           <img src={heroImg} className="base" width="170" height="179" alt="" />
           <img src={reactLogo} className="framework" alt="React logo" />
           <img src={viteLogo} className="vite" alt="Vite logo" />
         </div>
         <div>
           <h1>Vamos começar React em SD</h1>
           <p>
             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
           </p>
         </div>
         <button
           type="button"
           className="counter"
           onClick={() => setCount((prev) => prev + 1)}
         >
           Count is {count}
         </button>
       </section>
 
       <div className="ticks"></div>
 
       <section id="next-steps">
        {/* marca de docs */}
         {/* <Card firstName={userData.firstName} lastName={userData.lastName} title={userData.title} /> */}

         <Card {...userData} age='35'/>

         <Card firstName="Sara" title="Formadora"/>
         <Card firstName="Bruno" title="Coordenador" />
       </section>

       <div className="ticks"></div>
       <section id="spacer"></section>
    <BackButton to="/" />
     </>
   );
    {/* // </div> */}
}