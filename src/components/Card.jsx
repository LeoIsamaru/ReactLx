
// card base
// function Card(){
//   return(    
//     <div id="social">
//       <svg className="icon" role="presentation" aria-hidden="true">
//           <use href="/icons.svg#social-icon"></use>
//       </svg>
//           <p>{userData.firstName} {userData.lastName}</p>
//           <p>{userData.title}</p>
//     </div>)
// }



// card com props
export default function Card(props){
  return(    
    <div id="social">
      <svg className="icon" role="presentation" aria-hidden="true">
          <use href="/icons.svg#social-icon"></use>
      </svg>
          <p>{props.firstName} {props.lastName}</p>
          <p>{props.title}</p><p>{props.age}</p>
    </div>)
}
