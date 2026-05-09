import { X } from "lucide-react"

const CardTitle = ({funcState, title}) => {
  return (
    <div className="flex justify-between items-center mb-4">
        <b>{title}</b>
        <X onClick={() => funcState(null)} className="text-[#7E84A3]"/>
    </div>
  )
}

export default CardTitle

