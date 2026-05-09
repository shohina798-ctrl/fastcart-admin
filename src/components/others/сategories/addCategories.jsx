import { X } from "lucide-react"
import { useDispatch } from "react-redux"
import { postCategories } from "../../../api/categoriesApi";
import CardTitle from "../../global/cardTitle";

const AddCategories = ({setAddModal}) => {
  let dispatch = useDispatch();
  const handleSubmit = (e) => {
    e.preventDefault()
    const obj = Object.fromEntries(new FormData(e.target).entries())  
    dispatch(postCategories(obj));
    setAddModal(false)
  }
  return (
    <div className="w-[100%] items-center flex justify-center">
      <form onSubmit={handleSubmit} className="fixed top-1/3 w-[30%] rounded-2xl bg-white z-1 shadow-2xl p-5"> 
        <CardTitle funcState={setAddModal} title="Add category"/>
        <input name="name" required placeholder="Category name" className="p-3 rounded-xl border-2 w-full border-[#E5E5E5] my-4"/>
        <input name="description" placeholder="Category description" className="p-3 rounded-xl border-2 w-full border-[#E5E5E5] my-4"/>
        <div className="flex justify-end gap-3">
          <button type="button" onClick={() => setAddModal(false)} className="p-2 w-[30%] border-2 border-[#E2E8F0] rounded-xl text-blue-600">Cancel</button>
          <button onClick={() => handleSubmit()} className="p-2 w-[30%] rounded-xl bg-blue-600 text-white">Create</button>
        </div>
      </form>
    </div>
  )
}

export default AddCategories
