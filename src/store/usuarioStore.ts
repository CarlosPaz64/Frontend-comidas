import { create } from "zustand"
import type { Usuario } from "../domain/entities/Usuario"
import { UsuarioRepository } from "../infrastructure/repositories/UsuarioRepository"

const repo = new UsuarioRepository()

interface UsuarioState{

  usuarios: Usuario[]
  cargarUsuarios: () => Promise<void>

}

export const useUsuarioStore = create<UsuarioState>((set)=>({

  usuarios: [],

  cargarUsuarios: async ()=>{

    const usuarios = await repo.obtenerAreas()

    set({usuarios})

  }

}))