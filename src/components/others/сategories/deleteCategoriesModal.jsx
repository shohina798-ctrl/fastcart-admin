import { deleteCategories } from "../../../api/categoriesApi";
import { useDispatch } from "react-redux";
import CardTitle from "../../global/cardTitle";

const DeleteCategories = ({setDeleteModal, name, id}) => {
    let dispatch = useDispatch();
     const handleSubmit = () => {
        dispatch(deleteCategories(id))
        setDeleteModal(null)
    }
  return (
    <div className="items-center flex justify-center fixed">
      <div className="fixed left-[40%] top-1/3 w-[30%] rounded-2xl bg-white z-1 shadow-2xl p-5"> 
        <CardTitle funcState={setDeleteModal} title="Delete category"/>
        <p>Are you sure you want to delete this item? This cannot be recovered<b className="flex my-3 pl-5">{name}</b></p>
        <div className="flex justify-end gap-3">
          <button type="button" onClick={() => setDeleteModal(null)} className="p-2 w-[30%] rounded-xl bg-blue-600 text-white">Cancel</button>
          <button onClick={() => handleSubmit()} className="p-2 w-[30%] rounded-xl border-1 border-red-500 text-red-500">Delete</button>
        </div>
      </div>
    </div>
  )
}

export default DeleteCategories