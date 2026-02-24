import { BrowserRouter, HashRouter, Route, Routes } from "react-router-dom"
import Home from "./components/Home"
import "./components/styles.css"
import Product from "./components/Products"
import Login from "./components/Login"
import Cart from "./components/cart"
import Products1 from "./components/Products1"
import Signup from "./components/Signup"
import Admin from "./components/Admin";


function App(){
  return(
    <>
    <HashRouter>
    <Routes>

      <Route path="/" element={<Home/>}/>
      {/* <Route path="products" element={<Product/>}/> */}
      <Route path="products1" element={<Products1/>}/>
      <Route path="login" element={<Login/>}/>
      <Route path="cart" element={<Cart/>}/>
      <Route path="signup" element={<Signup/>}/>
      <Route path="/admin" element={<Admin/>} />
      

    </Routes>
    </HashRouter>
    </>
  )
}
export default App
