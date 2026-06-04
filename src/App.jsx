import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Hub from './pages/Hub'
import LucrumPOS from './pages/LucrumPOS'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/*' element={<Hub/>}>
          <Route index element={<LucrumPOS />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App