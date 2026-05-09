import Search from "antd/es/transfer/search"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { getProduct } from "../../api/productApi"
import { PenLine, Trash } from "lucide-react"
import Loader from "../../ui/loading"
import Error from "../../ui/error";
import DeleteProduct from "../../components/products.jsx/deleteProduct"

const Products = () => {
    let altImg = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEcrfx0_FL8XRHbO0H83J-qSg3vGowNBvnbg&s"
    let navigate = useNavigate()
    let dispatch = useDispatch()
    let {data, loading, error} = useSelector(state => state.ProductSlice);
    useEffect(() => {
        dispatch(getProduct())
    }, [dispatch])
    let [deleteModal, setDeleteModal] = useState(null)
    let [editModal, setEditModal] = useState(null)
    return (
    <div className="mt-15 p-8">
        <div className="flex justify-between items-center">
            <b className="text-[24px]">Products</b>
            <button onClick={() => navigate("/products/addPage")} className="p-3 px-4 rounded-2xl text-white bg-blue-600">+ Add order</button>
        </div>
        <div className="w-1/3 flex items-center gap-2 my-2">
            <Search placeholder="Search..."/>
            <select className="p-1 border-[#E5E5E5] border-2 px-2 rounded-[4px]">
                <option>Newest</option>
            </select>
        </div>
        {loading && (
            <Loader/>
        )}
        {error && (
            <Error error={error}/> 
        )}
        {!loading && !error && (
            <table className="w-full mt-10">
                <thead className="text-[#5A607F] px-5 border-b-1 border-[#E5E5E5]">
                    <tr className="flex justify-between py-3 pr-10">
                        <th>
                            <div className="flex items-center gap-2">
                                <input type="checkbox"/>
                                <p>Product</p>
                            </div>
                        </th>
                        <th>Inventory</th>
                        <th>Brand</th>
                        <th>Price</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {data.data?.map(elem => (
                        <tr key={elem.id} className="flex items-center justify-between py-2 border-b-1 border-gray-300">
                            <td className="w-[24%]">
                                <div className="flex items-center gap-3">
                                    <input type = "checkbox"/>
                                    <img src = {elem.imageUrl || altImg} alt="" className="w-[59px] h-[59px] rounded-xl"/>
                                    <p>{elem.name}</p>
                                </div>
                            </td>  
                            <td className="w-[20%]">{elem.quantity ? `${elem.quantity} in Stock` : 'Out of Stock'}</td>
                            <td className="w-[25%] pl-10">{elem.brandName}</td>
                            <td className="w-[21%] pl-10">${elem.price}</td>
                            <td className="w-[10%]">
                                <div className="flex gap-3 justify-center">
                                    <PenLine onClick={() => setEditModal(elem.id)} className="text-blue-600"/>
                                    <Trash onClick={() => setDeleteModal(elem.id)} className="text-[#F04438]"/>
                                </div>
                            </td>
                            {deleteModal == elem.id && (
                                <DeleteProduct name = {elem.name} setDeleteModal={setDeleteModal} id={elem.id}/>
                            )}
                            {editModal == elem.id && 
                                navigate(`/products/editPage/${elem.id}`)
                            }
                        </tr>
                    ))}
                </tbody>
            </table>
        )}
    </div>
  )
}

export default Products
