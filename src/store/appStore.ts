import { create } from "zustand"
import { api } from "../infrastructure/api/axiosClient"

export const useAppStore = create((set)=>({

  bloqueada:false,

  cargarEstado: async ()=>{

    const { data } =
      await api.get("/admin/estado")

    set({bloqueada:data.bloqueada})

  }

}))