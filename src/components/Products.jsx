import { useNavigate } from "react-router-dom"
import phone from "../images/phone.png"
import Header from "./Header";
import Footer from "./Footer";

function Products(){
    const navigate = useNavigate();
    
    const handleAddToCart = () => {
        const isLoggedIn = localStorage.getItem("isLoggedIn");

        if(isLoggedIn === "true"){
            navigate("/cart")
        } else {
            alert("Please login first!");
            navigate("/login");
        }
    };

    return(
        <>
        <Header/>
            <section className="products">

                <div className="product">
                    <img src={phone} alt="product1" />
                    <h3>Good Phone</h3>
                    <p>Rs. 99,999</p>
                    <button onClick={handleAddToCart}>Add to cart</button>
                </div>

                <div className="product">
                    <img src={phone} alt="product2" />
                    <h3>Another Good Phone</h3>
                    <p>Rs. 99,999</p>
                    <button onClick={handleAddToCart}>Add to cart</button>
                </div>

                <div className="product">
                    <img src={phone} alt="product3" />
                    <h3>Just Phone</h3>
                    <p>Rs. 99,999</p>
                    <button onClick={handleAddToCart}>Add to cart</button>
                </div>

            </section>
        
        <Footer/>
        </>
    )
}

export default Products