import { Link } from "react-router-dom"
function Content(){
    return(
        <>
        <h1>This is content page</h1>
        <section className="content">
      <h2>Welcome to MyShop!</h2>
      <p>Find the best deals on top products</p>

      <Link to="/products1" className="btn">
      <Link to="/products1"></Link>
        Shop Now
      </Link>
    </section>
        </>
    )
}

export default Content
