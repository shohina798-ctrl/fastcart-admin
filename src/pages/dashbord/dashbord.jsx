import sales from '/sales.png';
import cost from '/cost.png';
import profit from '/profit.png';
import { ArrowRight } from 'lucide-react';
import RecentTransactions from '../../components/dashbord/recentTransactions';
import productImg from '/productImg.png'
import TopProductsByUnitsSold from '../../components/dashbord/topProductsByUnitsSold';
import { LineChartOnValueChangeExample } from '../../tremor/tremor';
const Dashbord = () => {
  let products = [
    {
      id: 1,
      img: productImg,
      name: "Healthcare Erbology",
      price: "13,153",
      brabd: "in Accessories",
      active: "in sales"
    },
    {
      id: 2,
      img: productImg,
      name: "Healthcare Erbology",
      price: "13,153",
      brabd: "in Accessories",
      active: "in sales"
    },
    {
      id: 3,
      img: productImg,
      name: "Healthcare Erbology",
      price: "13,153",
      brabd: "in Accessories",
      active: "in sales"
    },
    {
      id: 4,
      img: productImg,
      name: "Healthcare Erbology",
      price: "13,153",
      brabd: "in Accessories",
      active: "in sales"
    },
    {
      id: 5,
      img: productImg,
      name: "Healthcare Erbology",
      price: "13,153",
      brabd: "in Accessories",
      active: "in sales"
    }
  ]
  return (
    <div className="p-8 px-8">
      <div className='flex items-start justify-between'>
        <div className='w-[70%]'>
          <p className="text-[24px] font-bold">Dashbord</p>
          <div className='flex justify-between my-10'>
            <div className="bg-[#FEF3F2] w-[32%] p-6 rounded-xl flex gap-7 items-center">
              <img src = {sales} />
              <div>
                <p className='text-[#6C737F]'>Salse</p>
                <b className='text-[24px]'>$152k</b>
              </div>
            </div>
            <div className="bg-[#FFFAEB] w-[32%] p-6 rounded-xl flex gap-7 items-center">
              <img src = {cost} />
              <div>
                <p className='text-[#6C737F]'>Salse</p>
                <b className='text-[24px]'>$152k</b>
              </div>
            </div>
            <div className="bg-[#F0FDF9] w-[32%] p-6 rounded-xl flex gap-7 items-center">
              <img src = {profit} />
              <div>
                <p className='text-[#6C737F]'>Salse</p>
                <b className='text-[24px]'>$152k</b>
              </div>
            </div>
          </div>
          <LineChartOnValueChangeExample/>
        </div>
        <div className='border-[#00000014] border-1 rounded-2xl my-20 p-6 w-[29%]'>
          <div className='flex items-center justify-between'>
            <b className='text-[20px]'>Top selling products</b>
            <p className='flex font-bold gap-3'>See All <ArrowRight/></p>
          </div>
          <div>
            {products.map((elm) => (
              <div key={elm.id} className='flex justify-between items-center py-2'>
                <img src = {elm.img} className='rounded-xl w-[17%] h-[56px]'/>
                <div className='w-[80%]'>
                  <div className='flex justify-between text-[15px] font-[500]'>
                    <p>{elm.name}</p>
                    <p className='text-[#10B981]'>{elm.price}</p>
                  </div>
                  <div className='flex justify-between text-[#6C737F]'>
                    <p>{elm.brabd}</p>
                    <p>{elm.active}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className='flex justify-between'>
        <RecentTransactions/>
        <TopProductsByUnitsSold/>
      </div>
    </div>
  )
}

export default Dashbord
