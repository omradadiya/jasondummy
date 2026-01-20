import { useEffect, useState } from "react";


function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("");
  const [cart, setCart] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")

      .then(res => res.json())
      .then(data => setCategories(data));
  }, []);

  useEffect(() => {
    let url = "https://dummyjson.com/products";

    if (search) {
      url = `https://dummyjson.com/products/search?q=${search}`;
    } else if (category) {
      url = `https://dummyjson.com/products/category/${category}`;
    }

    fetch(url)
      .then(res => res.json())
      .then(data => setProducts(data.products || []));
  }, [category, search]);

  useEffect(() => {
    fetch(`https://dummyjson.com/carts/${cart}`)
      .then(res => res.json())
      .then(console.log);
  })

  
  return (
    <>

      <div className="head2" style={{ padding: "10px" }}>
        <select
          className="option1"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All</option>
          {categories.map((cat) => (
            <option key={cat.slug} value={cat.slug}>
              {cat.name}
            </option>
          ))}
        </select>
        <div className="search-box">
          <i className="fa fa-search search-icon"></i>
          <input
            type="text"
            placeholder="Search products, brands & more"
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div
        style={{
          padding: "20px",
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "20px",
        }}
      >
        {products.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid #b9b2b2ff",
              borderRadius: "10px",
              padding: "10px",
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "10px",
            }}
          >
            <img
              src={item.thumbnail}
              alt={item.title}
              style={{
                height: "250px",
                objectFit: "cover",
                cursor: "pointer",
              }}
            />

            <div className="detail">
              <h4>{item.title}</h4>
              <h5>Brand: {item.brand}</h5>
              <p>⭐ {item.rating}</p>
              <p>Stock: {item.stock}</p>
              <h3>$ {item.price}</h3>

              <button
                style={{
                  borderRadius: "25px",
                  height: "35px",
                  width: "110px",
                  backgroundColor: "#f13506d2",
                  color: "white",
                  border: "none",
                  cursor: "pointer",
                }}
                onChange={(e) => setCart(e.target.value)}
              >
                <i className="fa fa-cart-shopping"></i>&nbsp; Add to cart

              </button>

              <button
                style={{
                  borderRadius: "25px",
                  height: "35px",
                  width: "135px",
                  backgroundColor: "#f13506d2",
                  color: "white",
                  border: "none",
                  cursor: "pointer",
                  marginLeft: "10px",
                }}
              >
                <i className="fa fa-heart"></i>&nbsp; Wishlist
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default Products;