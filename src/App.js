import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./components/Home.jsx";
import Products from "./components/Products.jsx";
import Contact from "./components/Contact.jsx";
import About from "./components/About.jsx";
import Cart from "./components/Cart.jsx";
import "./App.css";

function App() {
  return (
   
    <Routes>
      <Route path="/" element={<Layout />} >
        <Route index element={<Products />} />
        <Route path="Home" element={<Home />} />
        <Route path="Contact" element={<Contact />} />
        <Route path="About" element={<About />} />
        <Route path="Cart" element={<Cart />} />
      </Route>
    </Routes>
  );
    

}

export default App;
