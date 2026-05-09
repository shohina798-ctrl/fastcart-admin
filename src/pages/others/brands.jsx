import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux"
import { getBrands, postBrands } from "../../api/brandsApi";
import Loader from "../../ui/loading";
import Error from "../../ui/error";
import { PenLine, Trash } from "lucide-react";
import DeleteBrads from "../../components/others/brands/deleteBrads";
import EditBrands from "../../components/others/brands/editBrands";

const Brands = () => {
  let dispatch = useDispatch();
  let {data, loading, error} = useSelector(state => state.BrandsSlice)
  let [editModal, setEditModal] = useState(null);
  let [deleteModal, setDeleteModal] = useState(null);
  useEffect(() => {
    dispatch(getBrands())
  }, [dispatch])
  const handleSubmit = (e) => {
    e.preventDefault();
    let obj = Object.fromEntries(new FormData(e.target).entries())
    obj.id = new Date().getTime();
    dispatch(postBrands(obj))
    e.target.reset();
  }
  return (
    <div className="flex justify-between items-start">
      <div className="">
        {loading && (
            <Loader/>
          )}
          {error && (
            <Error error={error} func={getBrands}/>
        )}
      </div>
      <div className={`w-[48%] ${data.data && !error && !loading? 'block' : 'hidden'}`}>
        <table className="w-full flex flex-col">
          <thead>
            <tr className="flex justify-between text-[#5A607F] border-b-2 border-[#E6E9F4] py-3 pr-8">
              <th>Brand</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody className="">
            {data.data?.map(elem => (
              <tr key={elem.id} className="flex justify-between items-center border-b-1 py-3 border-[#E6E9F4] pr-5">
                <td>{elem.name}</td>
                <td>
                  <div className="flex gap-4">
                    <PenLine onClick={() => setEditModal(elem.id)} className="text-blue-600"/>
                    <Trash onClick={() => setDeleteModal(elem.id)} className="text-red-600"/>
                  </div>
                </td>
                {deleteModal == elem.id && (
                  <DeleteBrads id={elem.id} name = {elem.name} setDeleteModal={setDeleteModal}/>
                )}
                {editModal == elem.id && (
                  <EditBrands setEditModal={setEditModal} elem={elem}/>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="w-[49%] items-center flex justify-center">
        <form onSubmit={handleSubmit} className="rounded-2xl w-full bg-white z-1 border-1 border-[#E5E5E5] p-9"> 
          <div className="flex justify-between items-center">
            <b>Add new brand</b>
          </div>
          <input name="name" required placeholder="Brand name" className="p-3 rounded-xl border-2 w-full border-[#E5E5E5] my-4"/>
          <div className="flex justify-end gap-3">
            <button type = "submit" className="p-2 w-[30%] rounded-xl bg-blue-600 text-white">Create</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Brands
