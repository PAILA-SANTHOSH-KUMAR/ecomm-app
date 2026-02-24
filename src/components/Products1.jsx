import { useNavigate } from "react-router-dom";
import axios from "axios";
import Header from "./Header";
import Footer from "./Footer";
import { useEffect, useState } from "react";
function Products1(){
    
    const [products, setProducts] = useState([]);
    const navigate = useNavigate();

useEffect(() => {
  const storedProducts = localStorage.getItem("products");

  if (storedProducts) {
    // ✅ Load from localStorage (after admin deletion)
    setProducts(JSON.parse(storedProducts));
  } else {
    // ✅ First time fetch
    fetch("https://dummyjson.com/products")
      .then(res => res.json())
      .then(data => {
        setProducts(data.products);
        localStorage.setItem(
          "products",
          JSON.stringify(data.products)
        );
      });
  }
}, []);
   
   
    const handleAddToCart=(p)=>{
      const isLoggedIn = localStorage.getItem("isLoggedIn");

      if(isLoggedIn == "true"){

          const cartData = JSON.parse(localStorage.getItem("cart")) || [];
          cartData.push(p);
          localStorage.setItem("cart", JSON.stringify(cartData));

          navigate("/cart");
        }
      else{
        alert("Please login First");
        setTimeout(()=>{
          navigate("/login");
        }, 100);
}
    }
 
     
     return(
     
     <>
     <Header/>

      <section className="products">
        {products.map((p) => (
          <div className="product" key={p.id}>
            <img src={p.thumbnail} alt={p.title} />
            <h3>{p.title}</h3>
            <p>Category: {p.category}</p>
            <p>Price: ${p.price}</p>
            <button onClick={() => handleAddToCart(p)}>Add to Cart</button>
          </div>
        ))}
      </section>

      <Footer/>
    
    
    </>
     )
}
export default Products1