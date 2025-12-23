import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { UserContext } from "../Context/UserContext";
import { useDispatch , useSelector } from "react-redux";
import { increaseQty  } from "../actions/Hobby";
function ProductHome() {
  const [products, setProducts] = useState([]);
const dispatch = useDispatch();
  const { addToCart } = useContext(UserContext);
     const addTocart = useSelector((state) => state.Hobby.checkout);
     console.log(addTocart)

  useEffect(() => {
    axios
      .get("http://localhost:8080/laravel8/laravel8/public/api/product")
      .then((res) => setProducts(res.data.data))
      .catch((err) => console.log(err));
  }, []);
    const handleIncrease = (id) => {
       const action = increaseQty(id);
       dispatch(action);
     };
   
 

  return (
    <div className="col-sm-9 padding-right">
      <div className="features_items">
        <h2 className="title text-center">Features Items</h2>

        {products.map((product, index) => {
          let images = [];
          try {
            images = product.image ? JSON.parse(product.image) : [];
          } catch (e) {
            console.error("JSON parse error:", e);
          }

          const firstImage = images[0];

          return (
            <div className="col-sm-4" key={index}>
              <div className="product-image-wrapper">
                <div className="single-products">
                  <div className="productinfo text-center">
                    <Link to={`/product/detail/${product.id}`}>
                      <img
                        src={`http://localhost:8080/laravel8/laravel8/public/upload/product/${product.id_user}/${firstImage}`}
                        style={{ height: "250px", objectFit: "cover" }}
                        alt={product.name}
                      />
                    </Link>

                    <h2>{product.price}₫</h2>
                    <p>
                      <Link
                        to={`/product/detail/${product.id}`}
                        className="text-dark"
                      >
                        {product.name}
                      </Link>
                    </p>

                 
                    <button
                      className="btn btn-default add-to-cart"
                      onClick={() => addToCart(product.id)}
                    >
                      <i className="fa fa-shopping-cart"></i> Add to cart
                    </button>
                  </div>

                  <div className="product-overlay">
                    <div className="overlay-content">
                      <h2>{product.price}₫</h2>
                      <p>{product.name}</p>

             
                     <button
                        className="btn btn-default cart"
                        onClick={() => handleIncrease(product.id)}
                      >
                        <i className="fa fa-shopping-cart"></i> Add to cart
                      </button>

                      <br />
                      <Link
                        to={`/Product/ProductDetail/${product.id}`}
                        className="btn btn-primary mt-2"
                      >
                        View Detail
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="choose">
                  <ul className="nav nav-pills nav-justified">
                    <li>
                      <a href="#">
                        <i className="fa fa-plus-square"></i> Add to wishlist
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <i className="fa fa-plus-square"></i> Add to compare
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ProductHome;
