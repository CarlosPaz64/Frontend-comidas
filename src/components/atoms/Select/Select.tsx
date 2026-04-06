import "./Select.css"

type Props = React.SelectHTMLAttributes<HTMLSelectElement>

export const Select = ({ children, ...props }: Props) => {

  return (

    <select
      className="select"
      {...props}
    >
      {children}
    </select>

  )

}