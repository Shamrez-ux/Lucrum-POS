import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Hub from './pages/Hub'
import LucrumPOS from './pages/LucrumPOS'
import EmployeeRegistration from './pages/EmployeeRegistration'
import BranchSignUp from './pages/BranchSignUp'
import ManagerSignUp from './pages/ManagerSignUp'
import AdminSignUp from './pages/AdminSignUp'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/*' element={<Hub/>}>
          <Route index element={<LucrumPOS />} />
          <Route path='employee' element={<EmployeeRegistration />} />
          <Route path='branch-signup' element={<BranchSignUp />} />
          <Route path='manager-signup' element={<ManagerSignUp />} />
          <Route path='admin-signup' element={<AdminSignUp />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App