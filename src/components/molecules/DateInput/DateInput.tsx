import type { UseFormRegister, FieldErrors } from "react-hook-form"

type Props<T> = {
  label: string
  name: keyof T
  register: UseFormRegister<T | any>
  errors: FieldErrors<T | any>
  required?: string
}

export const DateInput = <T extends Record<string, any>>({
  label,
  name,
  register,
  errors,
  required
}: Props<T>) => {

  return (
    <div className="date-input">

      <label>{label}</label>

      <input
        type="date"
        {...register(name as any, {
          required
        })}
      />

      {errors[name] && (
        <span className="error">
          {errors[name]?.message as string}
        </span>
      )}

    </div>
  )
}