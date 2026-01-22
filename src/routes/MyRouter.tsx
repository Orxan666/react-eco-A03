import { Route, Routes } from "react-router-dom"
import Cart from "../pages/Cart"
import Shop from "../pages/Shop"
import ProductDetail from "../pages/ProductDetail"
import Services from "../services/Services"
import Error from "../pages/Error"
import Home from "../pages/Home"

const MyRouter = () => {
  return (
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/shop/:id" element={<ProductDetail />} />
        <Route path="/error" element={<Error />} />
        <Route path="/services" element={<Services />} />
    </Routes>
  )
}

export default MyRouter