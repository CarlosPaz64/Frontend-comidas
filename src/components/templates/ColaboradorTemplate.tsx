import type { ReactNode } from "react";
import "./ColaboradorTemplate.css";

export const ColaboradorTemplate = ({children}:{children:ReactNode})=>{

  return(

    <div className="colaborador-layout">

      <main>
        {children}
      </main>

    </div>

  )

}