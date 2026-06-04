import { BellRing, Search } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {

    const [workspaces, setWorkspaces] = useState(false)
    const navigate = useNavigate()

    return (
        <div className='w-full bg-white px-10 py-1 flex justify-between items-center'>
            <div className='flex items-center gap-2'>
                <p onClick={()=>navigate('/')} className='relative cursor-pointer text-xl font-semibold'>LucrumPOS</p>
            </div>
            <div className='flex items-center gap-6'>
                <div className='relative'>
                    <input className='py-2 w-75 outline-none px-4 bg-white border border-gray-300 text-gray-400 rounded-lg' type="text" placeholder='Search' />
                    <Search className='w-5 h-5 absolute cursor-pointer top-2.5 text-gray-400 right-3' />
                </div>
                <div>
                    <p className='font-semibold'>Hello!</p>
                    <p className='text-sm text-gray-400'>Good Morning!</p>
                </div>
                <div className='p-2 rounded-lg hover:bg-teal-500 hover:text-white bg-gray-200'>
                    <BellRing className='w-5 h-5' />
                </div>
            </div>
        </div>
    )
}

export default Navbar