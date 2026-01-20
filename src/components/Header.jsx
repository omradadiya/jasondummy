import { useEffect, useState } from "react";
import { Link } from "react-router-dom";


function Header() {
  const [cartCount, setCartCount] = useState(0);
   
  
  return (
    <div>
      <header className="header" >
        <div className="head1">
          <div className="logo">
            <span className="logo-icon">🛒</span>
            <span className="logo-text">eCommerceStore</span>

          </div>

          <nav className="links">
            <Link to="Home" className="a1">Home</Link>
            <Link to="/" className="a1">Products</Link>
            <Link to="Contact" className="a1">Contact</Link>
            <Link to="about" className="a1">About</Link>
          </nav>
          <link
            rel="stylesheet"
            href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
          />
          <div className="header-right">
           

            <button className="circle-btn">
              <i className="fa fa-heart"></i>
            </button>

            <Link to="cart"><button className="circle-btn cart-btn">
              <i className="fa fa-shopping-cart"></i>
              <span className="cart-count">{cartCount}</span>
            </button></Link>

            <button className="circle-btn profile-btn">
              <i className="fa fa-user"></i>
            </button>
          </div>

        </div>
      </header>
    </div>
  )
}

export default Header
