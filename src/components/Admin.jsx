import { useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { useNavigate } from "react-router-dom";

function Admin() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    price: "",
    thumbnail: "",
  });
  const [editingIndex, setEditingIndex] = useState(null);

  useEffect(() => {
    const role = localStorage.getItem("role");

    if (role !== "admin") {
      navigate("/login"); // protect route
    }

    const storedProducts =
      JSON.parse(localStorage.getItem("products")) || [];

    setProducts(storedProducts);
  }, [navigate]);

  const resetForm = () => {
    setFormData({
      title: "",
      category: "",
      price: "",
      thumbnail: "",
    });
    setEditingIndex(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const priceNumber = parseFloat(formData.price);
    if (Number.isNaN(priceNumber)) {
      alert("Please enter a valid price");
      return;
    }

    const nextId =
      products.length > 0
        ? Math.max(
            ...products.map((p) =>
              typeof p.id === "number" ? p.id : 0
            )
          ) + 1
        : 1;

    const baseProduct = {
      title: formData.title,
      category: formData.category,
      price: priceNumber,
      thumbnail: formData.thumbnail,
    };

    if (editingIndex === null) {
      // Add new product
      const newProduct = { ...baseProduct, id: nextId };
      const updatedProducts = [...products, newProduct];
      setProducts(updatedProducts);
      localStorage.setItem("products", JSON.stringify(updatedProducts));
    } else {
      // Update existing product
      const updatedProducts = products.map((p, index) =>
        index === editingIndex
          ? {
              ...p,
              ...baseProduct,
              id: typeof p.id === "number" ? p.id : nextId,
            }
          : p
      );
      setProducts(updatedProducts);
      localStorage.setItem("products", JSON.stringify(updatedProducts));
    }

    resetForm();
  };

  const handleEdit = (index) => {
    const product = products[index];
    setFormData({
      title: product.title || "",
      category: product.category || "",
      price:
        product.price !== undefined && product.price !== null
          ? String(product.price)
          : "",
      thumbnail: product.thumbnail || "",
    });
    setEditingIndex(index);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const deleteProduct = (indexToRemove) => {
    const updatedProducts = products.filter(
      (_, index) => index !== indexToRemove
    );

    setProducts(updatedProducts);
    localStorage.setItem("products", JSON.stringify(updatedProducts));
  };

  return (
    <>
      <Header />

      <div style={{ paddingTop: "120px", textAlign: "center" }}>
        <h1>Admin Panel</h1>

        <form
          onSubmit={handleSubmit}
          style={{
            margin: "20px auto",
            maxWidth: "400px",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          <input
            type="text"
            placeholder="Image URL"
            value={formData.thumbnail}
            onChange={(e) =>
              setFormData({ ...formData, thumbnail: e.target.value })
            }
            required
          />
          <input
            type="text"
            placeholder="Title"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
            required
          />
          <input
            type="text"
            placeholder="Category"
            value={formData.category}
            onChange={(e) =>
              setFormData({ ...formData, category: e.target.value })
            }
            required
          />
          <input
            type="number"
            placeholder="Price"
            value={formData.price}
            onChange={(e) =>
              setFormData({ ...formData, price: e.target.value })
            }
            required
            min="0"
          />
          <button type="submit">
            {editingIndex === null ? "Add Product" : "Update Product"}
          </button>
          {editingIndex !== null && (
            <button
              type="button"
              onClick={resetForm}
              style={{ backgroundColor: "#777", color: "#fff" }}
            >
              Cancel Edit
            </button>
          )}
        </form>

        <div className="products">
          {products.map((product, index) => (
            <div className="product" key={index}>
              <img src={product.thumbnail} alt={product.title} />
              <h3>{product.title}</h3>
              <p>Category: {product.category}</p>
              <p>${product.price}</p>

              <button onClick={() => handleEdit(index)}>Edit</button>
              <button onClick={() => deleteProduct(index)}>
                Delete Product
              </button>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Admin;