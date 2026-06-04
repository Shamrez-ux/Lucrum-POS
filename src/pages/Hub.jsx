import { Outlet } from 'react-router-dom'
import Navbar from '../Components/Hub/Navbar'

const Hub = () => {
  return (
    <div>
        <Navbar/>
        <div className=''>
            <Outlet/>
        </div>
    </div>
  )
}

export default Hub