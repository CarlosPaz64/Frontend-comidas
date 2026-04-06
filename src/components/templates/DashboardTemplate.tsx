import type { ReactNode } from "react";
import "./DashboardTemplate.css";

interface Props{
  children: ReactNode
}

export const DashboardTemplate = ({children}:Props)=>{

  return(

    <div className="dashboard">

      <header className="dashboard-header">
        <h1>Panel de Administración</h1>
      </header>

      <main className="dashboard-content">
        {children}
      </main>

    </div>

  )

}