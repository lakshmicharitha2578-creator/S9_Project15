import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const logout = () => {
    navigate("/");
  };

  return (
    <div className="admin-page">
      <div className="container">
        <div className="d-flex justify-content-between">
          <h2 className="admin-title">Admin Dashboard - Products</h2>
          <button className="btn logout-btn text-white" onClick={logout}>
            Logout
          </button>
        </div>

        <div className="row mt-4">
          {products.map(product => (
            <div className="col-md-4 mb-3" key={product.id}>
              <div className="card product-card p-3 h-100">
                <img src={product.image} height="150" className="mx-auto" />
                <h6 className="mt-3">{product.title}</h6>
                <p className="fw-bold text-success">${product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;