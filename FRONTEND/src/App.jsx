import React from 'react'
import Footer from './compunente/Footer'
import Sidebar from './compunente/Sidebar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
function App() {
  return (
    <div>
        
        <BrowserRouter>
       <Routes>
       <Route path='/Home' element={<Home/>}/>


       </Routes>
        </BrowserRouter>
    </div>
  )
}

export default App