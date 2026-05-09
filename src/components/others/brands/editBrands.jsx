import { useDispatch } from "react-redux"
import { putBrands } from "../../../api/brandsApi";
import CardTitle from "../../global/cardTitle";

const EditBrands = ({setEditModal, elem}) => {
  let dispatch = useDispatch();
  const handleSubmit = (e) => {
    e.preventDefault()
    const obj = Object.fromEntries(new FormData(e.target).entries())
    obj.id = elem.id;
    dispatch(putBrands(obj));
    setEditModal(null)
  }
  return (
    <div className="items-center flex justify-center fixed z-10">
      <form onSubmit={handleSubmit} className="fixed left-[40%] top-1/3 w-[30%] rounded-2xl bg-white z-1 shadow-2xl p-5"> 
        <CardTitle funcState={setEditModal} title="Edit brand"/>
        <input defaultValue={elem.name} name="name" required placeholder="Category name" className="p-3 rounded-xl border-2 w-full border-[#E5E5E5] my-4"/>
        <div className="flex justify-end gap-3">
          <button type="button" onClick={() => setEditModal(null)} className="p-2 w-[30%] border-2 border-[#E2E8F0] rounded-xl text-blue-600">Cancel</button>
          <button type = "submit" className="p-2 w-[30%] rounded-xl bg-blue-600 text-white">Edit</button>
        </div>
      </form>
    </div>
  )
}

export default EditBrands
