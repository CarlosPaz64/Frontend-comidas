import "./MenuDayCard.css";

interface Props{
  dia:string
  desayuno:string
  comida:string
}

export const MenuDayCard = ({dia,desayuno,comida}:Props)=>{

  return(

    <div className="menu-day">

      <h4>{dia}</h4>

      <p>
        <strong>Desayuno:</strong> {desayuno}
      </p>

      <p>
        <strong>Comida:</strong> {comida}
      </p>

    </div>

  )

}