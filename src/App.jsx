import "./App.css";
import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import ItemListContainer from "./components/ItemListContainer";
import ItemDetailContainer from "./components/ItemDetailContainer";
import NotFound from "./components/NotFound";
import Cart from "./components/Cart";
import Register from "./pages/Register";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import Checkout from "./pages/Checkout";

function App () {

  return (
   <Routes>
    <Route path="/" element={<MainLayout />}>
    <Route
      index element={<ItemListContainer greeting="Bienvenidos a Miguita 🍪" />} />
      <Route path="category/:id" element={<ItemListContainer />} />
      <Route path="item/:id" element={<ItemDetailContainer />} />
      <Route path="cart" element ={<Cart />} />
      <Route
        path="checkout"
        element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
        }
      />
      <Route path="register" element={<Register />} />
      <Route path="login" element={<Login />} />
      <Route path="*" element={<NotFound />} />
    </Route>
   </Routes>
  );
}

export default App; 