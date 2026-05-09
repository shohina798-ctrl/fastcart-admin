import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { getCategories } from "../../api/categoriesApi";
import Loader from "../../ui/loading";
import Error from "../../ui/error";
import { PenLine, Trash } from "lucide-react";
import EditCategories from "../../components/others/сategories/editCategories";
import DeleteCategories from "../../components/others/сategories/deleteCategoriesModal";

const Categories = () => {
    let {data, loading, error} = useSelector(state => state.CategoriesSlice);
    let dispatch = useDispatch();
    useEffect(() => {
        dispatch(getCategories())
    }, [dispatch])
    let [editModal, setEditModal] = useState(null);
    let [deleteModal, setDeleteModal] = useState(null);
    return (
    <div>
        <div>
            {loading && (
                <Loader/>
            )}
            {error && (
                <Error error = {error} func={getCategories}/>
            )}
            <div className="flex flex-wrap gap-1" >
                {!loading && !error && data.data?.map((elem => (
                    <div key={elem.id} className="rounded-2xl flex justify-between border-1 border-[#0000004D] p-5 w-[24.5%]">
                        <p>{elem.name}</p>
                        <div className="flex gap-4">
                            <Trash onClick={() => setDeleteModal(elem.id)} className="text-red-600"/>
                            <PenLine onClick={() => setEditModal(elem.id)} className="text-blue-600"/>
                        </div>
                        {editModal == elem.id && (
                            <EditCategories setEditModal={setEditModal} elem={elem}/>
                        )}
                        {deleteModal == elem.id && (
                            <DeleteCategories setDeleteModal={setDeleteModal} name={elem.name} id={elem.id}/>
                        )}
                    </div>
                )))}
            </div>
        </div>
    </div>
  )
}

export default Categories
