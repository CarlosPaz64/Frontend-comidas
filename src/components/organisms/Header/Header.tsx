import { useNavigate } from "react-router-dom"
import "./Header.css"

export const Header = ()=>{

  const navigate = useNavigate()

  return(

    <header className="header">

      <h1>Comedor CEDIS</h1>

      <button
        onClick={()=>navigate("/login")}
      >
        Ingresar
      </button>

    </header>

  )

}