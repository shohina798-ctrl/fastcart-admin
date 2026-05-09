import { Check, X } from "lucide-react"
import { useNavigate } from "react-router-dom"


const SuccessfullyAdd = ({setSuccessfully}) => {
    let navigate = useNavigate()
  return (
    <div className='flex justify-center'>
        <div className='fixed top-1/3 p-8 bg-white rounded-xl shadow-2xl w-1/3'>
            <div className="relative">
                <Check className="bg-[#ECF2FF] rounded-[50%] p-3 w-14 h-14 text-[#1E5EFF] m-auto"/>
                <X onClick={() => setSuccessfully(false)} className="text-[#7E84A3] absolute top-1 right-1 z-10"/>
            </div>
            <b className="flex justify-center text-[20px] py-3">Successfully add</b>
            <p className="flex justify-center text-[#00000099]" >Do you want to add new product to your store?</p>
            <div className="flex justify-center gap-3 pt-3">
                <button onClick={() => navigate('/products')} className="text-blue-600 px-5 py-2 border-1 border-[#E2E8F0] rounded-xl">Go to products</button>
                <button onClick={() => {setSuccessfully(false); document.querySelector("form").reset()}} className="bg-blue-600 text-white px-5 py-2 rounded-xl ">+ Add new</button>
            </div>
        </div>
    </div>
  )
}

export default SuccessfullyAdd
