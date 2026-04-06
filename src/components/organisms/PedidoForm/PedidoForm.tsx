import { useEffect } from "react"
import { useForm } from "react-hook-form"

import { Input } from "../../atoms/Input/Input"
import { Button } from "../../atoms/Button/Button"
import { DateInput } from "../../molecules/DateInput/DateInput"
import { Select } from "../../atoms/Select/Select"

import { api } from "../../../infrastructure/api/axiosClient"
import { useUsuarioStore } from "../../../store/usuarioStore"

import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "./PedidoForm.css"


type PedidoFormData = {
  idUsuario: number
  fecha: string
  desayunos: number
  comidas: number
}

interface PedidoCreado {
  id: number;
  desayunos: number;
  comidas: number;
}

interface PedidoFormProps {
  onPedidoCreado?: (pedido: PedidoCreado) => void;
  onAreaChange?: (idUsuario: number | null) => void;
  onFechaChange?: (fecha: string | null) => void; // ← nuevo
}

export const PedidoForm = ({ onPedidoCreado, onAreaChange, onFechaChange }: PedidoFormProps) => {

  const { usuarios, cargarUsuarios } = useUsuarioStore()

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch
  } = useForm<PedidoFormData>({
    defaultValues: {
      desayunos: 0,
      comidas: 0
    }
  })
  const idUsuarioWatched = watch("idUsuario"); // necesitas agregar watch al useForm
  const fechaWatched     = watch("fecha");
 useEffect(() => {
    const id = Number(idUsuarioWatched);
    onAreaChange?.(id > 0 ? id : null);
  }, [idUsuarioWatched]);

  useEffect(() => {
    onFechaChange?.(fechaWatched || null);
  }, [fechaWatched]);

  useEffect(() => {
    cargarUsuarios()
  }, [cargarUsuarios])


  const onSubmit = async (data: PedidoFormData) => {
    try {
      const payload = {
        idUsuario: data.idUsuario,
        fecha: data.fecha,
        desayunos: data.desayunos,
        comidas: data.comidas
      };
      const res = await api.post('/pedidos', payload);

      // Notifica al padre con id + cantidades
      onPedidoCreado?.({
        id: res.data.id,
        desayunos: payload.desayunos,
        comidas: payload.comidas,
      });

      toast.success('✅ Pedido enviado correctamente', {
        position: 'top-right', autoClose: 3000,
      });
      reset();
    } catch (error) {
      console.error('Error al enviar pedido', error);
      toast.error('❌ Error al enviar el pedido. Inténtalo de nuevo.', {
        position: 'top-right', autoClose: 4000,
      });
    }
  };

  return (

    <form
      className="pedido-form"
      onSubmit={handleSubmit(onSubmit)}
    >

      <h2>Solicitar comida</h2>


      {/* Área */}

      <label>Área</label>

      <Select
        {...register("idUsuario", {
          required: "Selecciona un área",
          valueAsNumber: true
        })}
      >

        <option value="">
          Selecciona un área
        </option>

        {usuarios.map((u) => (

          <option
            key={u.idUsuario}
            value={u.idUsuario}
          >
            {u.area}
          </option>

        ))}

      </Select>

      {errors.idUsuario && (
        <span className="error">
          {errors.idUsuario.message}
        </span>
      )}


      {/* Fecha */}

      <DateInput<PedidoFormData>
        label="Fecha"
        name="fecha"
        register={register}
        errors={errors}
        required="Selecciona una fecha"
      />

      {errors.fecha && (
        <span className="error">
          {errors.fecha.message}
        </span>
      )}


      {/* Desayunos */}

      <label>Desayunos</label>

      <Input
        type="number"
        min="0"
        {...register("desayunos", {
          valueAsNumber: true,
          min: {
            value: 0,
            message: "No puede ser negativo"
          }
        })}
      />

      {errors.desayunos && (
        <span className="error">
          {errors.desayunos.message}
        </span>
      )}


      {/* Comidas */}

      <label>Comidas</label>

      <Input
        type="number"
        min="0"
        {...register("comidas", {
          valueAsNumber: true,
          min: {
            value: 0,
            message: "No puede ser negativo"
          }
        })}
      />

      {errors.comidas && (
        <span className="error">
          {errors.comidas.message}
        </span>
      )}


      <Button
        label="Solicitar"
        type="submit"
      />

    </form>

  )

}