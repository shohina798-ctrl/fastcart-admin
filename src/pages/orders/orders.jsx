import Search from "antd/es/transfer/search"
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getOrder } from "../../api/ordersApi";
import Loader from "../../ui/loading";

const Orders = () => {
    let dispatch = useDispatch()
    let {data, loading, error} = useSelector(state => state.OrderSlice);
    useEffect(() => {
        dispatch(getOrder())
    }, [dispatch])
    // let [deleteModal, setDeleteModal] = useState(null)
  return (
    <div className="mt-15 p-8">
        <div className="flex justify-between items-center">
            <b className="text-[24px]">Orders</b>
            <button className="p-3 px-4 rounded-2xl text-white bg-blue-600">+ Add order</button>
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
              {console.log(data.data)}
        {error && (
            <Error error={error}/> 
        )}
        {!loading && !error && (
          <table className="w-full my-15">
            <thead>
              <tr className="flex justify-between text-[#5A607F] border-b-2 border-[#E5E5E5] pb-3">
                <th className="pl-5">
                  <div className="flex items-center gap-3">
                    <input type = "checkbox" />
                    <p>Order</p>
                  </div>
                </th>
                <th>Date</th>
                <th>Customer</th>
                <th>Payment status</th>
                <th>Order Status</th>
                <th className="pr-15">Total</th>
              </tr>
            </thead>
            <tbody>
              {data.data?.map(elem => {
                return (
                <tr key={elem.id}>
                  <td>{status}</td>
                  <td>{elem.totalAmount}</td>
                </tr>
              )})}
            </tbody>
          </table>
        )}
    </div>
  )
}

export default Orders
