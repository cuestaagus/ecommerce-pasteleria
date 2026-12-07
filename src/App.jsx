import "./App.css";
import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import ItemListContainer from "./components/ItemListContainer";
import ItemDetailContainer from "./components/ItemDetailContainer";
import NotFound from "./components/NotFound";
import Cart from "./components/Cart";

function App () {
  return (
   <Routes>
    <Route path="/" element={<MainLayout />}>
    <Route
      index element={<ItemListContainer greeting="Bienvenidos a Miguita 🍪" />} />
      <Route path="category/:id" element={<ItemListContainer />} />
      <Route path="item/:id" element={<ItemDetailContainer />} />
      <Route path="cart" element ={<Cart />} />
      <Route path="*" element={<NotFound />} />
    </Route>
   </Routes>
  );
}

export default App; 