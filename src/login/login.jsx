import { useDispatch, useSelector } from 'react-redux';
import logo from '/logo.png'
import { loginAdmin } from '../api/api';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { getToken } from '../utils/getToken';
import { toast } from 'react-toastify';
const Login = () => {
    let navigate = useNavigate();
    const dispatch = useDispatch();
    const handleSubmit = (e) => {
        e.preventDefault()
        const obj = Object.fromEntries(new FormData(e.currentTarget))
        dispatch(loginAdmin(obj))
    }
    const {data, loading, error} = useSelector(state => state.LoginAdminSlice)
    useEffect(() => {
        const token = getToken();
        if(token && token.FullName) {
            navigate("/")
            localStorage.setItem("nameAdmin", JSON.stringify(token.FullName))
            console.log(JSON.parse(localStorage.getItem("nameAdmin")))
            console.log(token.FullName)
        }
    }, [data, navigate])
    {error && ( 
        toast.error(error)
    )}
    return (
    <div className='flex items-center'>
        <div className='bg-[#1C2536] w-1/2 flex flex-col h-screen items-start px-20 justify-center text-white'>
            <p>Welcome to admin panel</p>
            <img src = {logo} />
        </div>
        <form onSubmit={handleSubmit} className='flex flex-col w-1/2 justify-center items-center'>
            <div className='flex flex-col gap-5 w-[40%]'>
                <div>
                    <p className='text-[24px] font-bold mb-5'>Log in</p>
                    <input defaultValue="Admin" required name="userName" placeholder='Email' className='border-1 p-2 rounded-xs w-full border-[#E5E5E5]'/>
                </div>
                <div>
                    <input defaultValue="zxcv0987?" required name="password" type='password' placeholder='Password' className='border-1 p-2 rounded-xs w-full border-[#E5E5E5]'/>
                </div>
                <p className='text-[#2563EB] text-center'>Forgot password?</p>
                <button className='bg-[#2563EB] py-2 text-white rounded-[4px]'>{loading? 'Loading' : 'Log in'}</button>
            </div>
        </form>
      </div>
  )
}
export default Login
