import { useDispatch } from "react-redux"
import { putCategories } from "../../../api/categoriesApi";
import Buttons from "../../global/buttons";
import CardTitle from "../../global/cardTitle";

const EditCategories = ({setEditModal, elem}) => {
  let dispatch = useDispatch();
  const handleSubmit = (e) => {
    e.preventDefault()
    const obj = Object.fromEntries(new FormData(e.target).entries())
    obj.id = elem.id;
    dispatch(putCategories(obj));
    setEditModal(null)
  }
  return (
    <div className="items-center flex justify-center fixed">
      <form onSubmit={handleSubmit} className="fixed left-[40%] top-1/3 w-[30%] rounded-2xl bg-white z-1 shadow-2xl p-5"> 
        <CardTitle funcState={setEditModal} title="Edit category"/>
        <input defaultValue={elem.name} name="name" required placeholder="Category name" className="p-3 rounded-xl border-2 w-full border-[#E5E5E5] my-4"/>
        <input defaultValue={elem.description} name="description" placeholder="Category description" className="p-3 rounded-xl border-2 w-full border-[#E5E5E5] my-4"/>
        <Buttons funcState={setEditModal} text="Edit"/>
      </form>
    </div>
  )
}

export default EditCategories
