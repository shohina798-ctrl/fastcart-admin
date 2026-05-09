import { Bell, FileCodeCorner, House, Logs, Search, Tag } from 'lucide-react';
import logo from '/logo.png';
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useEffect } from 'react';
const Layout = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem("accessToken");
    useEffect(() => {
    if (!token) {
        navigate("/login");
    }
    }, [token, navigate]);
    let menu = [
        {
            id: "dashboard",
            title: "Dashboard",
            icon: <House/>,
            path: "/"
        },
        {
            id: "orders",
            title: "Orders",
            icon: <Logs/>,
            path: "/orders"
        },
        {
            id: "products",
            title: "Products",
            icon: <Tag/>,
            path: "/products"
        },
        {
            id: "other",
            title: "Other",
            icon: <FileCodeCorner/>,
            path: "/others"
        }
    ]
    let nameAdmin = JSON.parse(localStorage.getItem("nameAdmin")) || 0;
  return (
    <div>
      <div className='flex justify-between'>
        <aside className='bg-[#1C2536] h-screen sticky top-0 left-0 w-[16%] text-[#FFFFFF] py-3 px-5'>
            <img src = {logo} className='mb-10'/>
            {menu.map(elm => {
                return (
                    <div key={elm.id}>
                        <NavLink to={elm.path} className={({ isActive }) => isActive ? 'text-[#5A607F] bg-white flex items-center gap-2 p-3 rounded-2xl' : 'text-white flex items-center gap-2 p-3 rounded-2xl'}>
                                {elm.icon}
                                <p>{elm.title}</p>
                        </NavLink>
                    </div>
                )
            })}
        </aside>
        <main className='w-full'>
            <header className='bg-[#1C2536] w-[86%] right-0 fixed top-0 p-3 text-white px-10 z-10'>
                <div className='flex justify-between'>
                    <div className='flex items-center gap-2'>
                        <Search/>
                        <input placeholder='Search...' className='px-5'/>
                    </div>
                    <div className='flex items-center gap-4'>
                        <Bell/>
                        <div className='bg-[#1FD286] ml-4 rounded-[50%] w-10 h-10 flex items-center justify-center'>{nameAdmin[0]}</div>
                        <p>{nameAdmin}</p>
                    </div>
                </div>
            </header>
            <Outlet/>
        </main>
      </div>
    </div>
  )
}

export default Layout