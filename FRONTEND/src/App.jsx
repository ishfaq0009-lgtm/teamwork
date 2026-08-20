import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import About from "./pages/About";
import Home from "./pages/Home";
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import AddProduct from './Pages/AddProduct.jsx'
import AllProduct from './Pages/AllProduct.jsx'
import OrderProduct from './Pages/OrderProduct.jsx'

const App = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/AddProduct' element={<AddProduct />}></Route>
                <Route path='/AllProduct' element={<AllProduct />}></Route>
                <Route path='/OrderProduct' element={<OrderProduct />}></Route>
                <Route path="/about" element={<About />} />
                <Route path="/" element={<Home />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App
