import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import About from "./pages/About";
import Home from "./pages/Home";
import AddProduct from './Pages/AddProduct.jsx'
import AllProduct from './Pages/AllProduct.jsx'
import OrderProduct from './Pages/OrderProduct.jsx'
import Sidebar from "./compunente/Sidebar.jsx";

const App = () => {
    return (
        <BrowserRouter>
        <Sidebar/>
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
