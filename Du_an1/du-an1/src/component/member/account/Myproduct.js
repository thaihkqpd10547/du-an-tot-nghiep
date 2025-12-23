import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";


function Myproduct() {
  const [products, setProducts] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("Auth"));
    if (!userData || !userData.token) {
      alert("Vui lòng đăng nhập để xem sản phẩm của bạn!");
      setLoading(false);
      return;
    }

    const config = {
      headers: {
        Authorization: "Bearer " + userData.token,
        Accept: "application/json",
      },
    };

    axios
      .get("http://localhost:8080/laravel8/laravel8/public/api/user/my-product", config)
      .then((res) => {
        setProducts(res.data.data || {});
        setLoading(false);
      })
      .catch((err) => {
        console.error("Axios error:", err);
        setProducts(null);
        setLoading(false);
      });
  }, []);

  const handleDelete = (id) => {
  if (!window.confirm("Bạn có chắc muốn xoá sản phẩm này không?")) return;

  const userData = JSON.parse(localStorage.getItem("Auth"));
  const config = {
    headers: {
      Authorization: "Bearer " + userData.token,
      Accept: "application/json",
    },
  };

  axios
    .get(
      `http://localhost:8080/laravel8/laravel8/public/api/user/product/delete/${id}`,
      config
    )
    .then((res) => {
      if (res.data.data) {
        setProducts(res.data.data); 
        alert("Xoá sản phẩm thành công!");
      } else {
        alert("Không thể xoá sản phẩm!");
      }
    })
    .catch((err) => {
      console.error("Delete error:", err);
      alert("Lỗi khi xoá sản phẩm!");
    });
};


  if (loading) return <p>Loading...</p>;

  if (!products || Object.keys(products).length === 0) {
    return (
      <section>
        <div className="container">
          <div className="row">
            <div className="col-sm-9">
              <p>Không có sản phẩm nào.</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section>
      <div className="container">
        <div className="row">
          <div className="col-sm-9">
            <div className="table-responsive cart_info">
              <table className="table table-condensed">
                <thead>
                  <tr className="cart_menu">
                    <td className="image">Image</td>
                    <td className="description">Name</td>
                    <td className="price">Price</td>
                    <td className="total">Action</td>
                  </tr>
                </thead>
                <tbody>
                  {Object.keys(products).map((key) => {
                    const product = products[key];
                    let images = [];
                    try {
                      images = product.image ? JSON.parse(product.image) : [];
                    } catch (e) {
                      console.error("JSON parse error:", e);
                    }

                    return (
                      <tr key={product.id}>
                        <td className="cart_product">
                          <img
                            src={`http://localhost:8080/laravel8/laravel8/public/upload/product/${product.id_user}/${images[0]}`}
                            alt={product.name}
                            width="140"
                          />
                        </td>
                        <td className="cart_description">
                          <h4>{product.name}</h4>
                        </td>
                        <td className="cart_price">
                          <p>${product.price}</p>
                        </td>
                        <td className="cart_total">
                         <Link
                        
                          to={`/member/account/Editproduct/${product.id}`}
                        >
                          Edit
                        </Link>
                      
                          <button
                            className="btn btn-link text-danger p-0"
                            onClick={() => handleDelete(product.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Myproduct;
