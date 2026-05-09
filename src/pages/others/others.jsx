import { useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import Search from 'antd/es/transfer/search';
import AddCategories from '../../components/others/сategories/addCategories';

const Others = () => {
    let [addModal, setAddModal] = useState(false)
    const location = useLocation();
  return (
    <div className='p-8 px-8 mt-20'>
      <div className='flex justify-between items-center'>
        <div className='flex gap-4'>
           <NavLink className={({ isActive }) => isActive && location.pathname == '/others' ? 'text-[#1D4ED8] bg-[#DBEAFE] p-3 rounded-xl px-4' :  'p-3 px-4' } to={'/others'}>Categories</NavLink>
           <NavLink className={({ isActive }) => isActive ? 'text-[#1D4ED8] bg-[#DBEAFE] p-3 rounded-xl px-4' :  'p-3 px-4' } to={'/others/brands'}>Brands</NavLink>
           <NavLink className={({ isActive }) => isActive ? 'text-[#1D4ED8] bg-[#DBEAFE] p-3 rounded-xl px-4' :  'p-3 px-4' } to={'/others/banners'}>Banners</NavLink>
        </div>
        <button onClick={() => setAddModal(!addModal)} className={`bg-[#2563EB] text-white rounded-xl p-3 px-7 ${location.pathname.startsWith('/others/brands') ||  location.pathname.startsWith('/others/banners') ? 'hidden' : 'block'}`}>+ Add new</button>
      </div>
      <div className='py-5 w-1/3'>
        {!location.pathname.startsWith('/others/brands') &&  !location.pathname.startsWith('/others/banners') && (
          <Search placeholder=' Search...' className="w-1/2"/>
        )}
      </div>
      {addModal && (
        <AddCategories setAddModal={setAddModal}/>
      )}
      <Outlet/>
    </div>
  )
}

export default Others
