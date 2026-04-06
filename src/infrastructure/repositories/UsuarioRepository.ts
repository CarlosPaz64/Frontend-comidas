import { api } from "../api/axiosClient"
import type { Usuario } from "../../domain/entities/Usuario"

export class UsuarioRepository {

  async obtenerAreas(): Promise<Usuario[]> {

    const { data } = await api.get("/usuarios")

    return data

  }

}