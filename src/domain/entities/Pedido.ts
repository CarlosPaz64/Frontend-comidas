export class Pedido{

  id:number
  idUsuario:number
  area:string
  fecha:string
  desayunos:number | string
  comidas:number | string
  estado:string

  constructor(
    id:number,
    idUsuario:number,
    area:string,
    fecha:string,
    desayunos:number,
    comidas:number,
    estado:string
  ){
    this.id = id
    this.idUsuario = idUsuario
    this.area = area
    this.fecha = fecha
    this.desayunos = desayunos
    this.comidas = comidas
    this.estado = estado
  }

}