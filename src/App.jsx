import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ItemListContainer from "./components/ItemListContainer";
import ItemDetailContainer from "./components/ItemDetailContainer";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import Login from "./components/Login";
import Registro from "./components/Registro";

function App() {
  return (
    <div>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<ItemListContainer />} />
        <Route path="/categoria/:categoria" element={<ItemListContainer />} />
        <Route path="/producto/:id" element={<ItemDetailContainer />} />
        <Route path="/carrito" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route
          path="/login"
          element={
            <main>
              <Login />
            </main>
          }
        />
        <Route path="/registro" element={<Registro />} />
        <Route
          path="*"
          element={
            <main className="catalogo">
              <h2>No encontramos esta página</h2>
            </main>
          }
        />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
