import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSelector, useDispatch } from "react-redux";
import {
  increaseQty,
  decreaseQty,
  removeItem,
} from "../actions/Hobby";

function Checkout() {
  const dispatch = useDispatch();
   const cartObj = useSelector((state) => state.Hobby.checkout);
   console.log(cartObj)
  const [products, setProducts] = useState([]);
// const [cartObj, setCartObj] = useState({});
  // load sản phẩm
  
  useEffect(() => {
    if (!cartObj || Object.keys(cartObj).length === 0) {
      setProducts([]);
      return;
    }

    axios
      .post(
        "http://localhost:8080/laravel8/laravel8/public/api/product/cart",
        cartObj
      )
      .then((res) => {
        if (res.data?.data) {
          setProducts(res.data.data);
        }
      })
      .catch((err) => console.log(err));
  }, [cartObj]);
    const handleIncrease = (id) => {
    const action = increaseQty(id);
    dispatch(action);
  };

  const handleDecrease = (id) => {
    const action = decreaseQty(id);
    dispatch(action);
  };

  const handleRemove = (id) => {
    const action = removeItem(id);
    dispatch(action);
  }

  // tổng tiền
  const getTotal = () =>
    products.reduce(
      (sum, item) => sum + item.price * (cartObj[item.id] || 0),
      0
    );

  return (
    <>
      <section id="cart_items">
        <div className="container">
          <div className="breadcrumbs">
            <ol className="breadcrumb">
              <li><a href="#">Home</a></li>
              <li className="active">Shopping Cart</li>
            </ol>
          </div>

          <div className="table-responsive cart_info">
            <table className="table table-condensed">
              <thead>
                <tr className="cart_menu">
                  <td className="image">Item</td>
                  <td className="description"></td>
                  <td className="price">Price</td>
                  <td className="quantity">Quantity</td>
                  <td className="total">Total</td>
                  <td></td>
                </tr>
              </thead>

              <tbody>
                {products.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center">
                      Cart is empty!
                    </td>
                  </tr>
                ) : (
                  products.map((item) => {
                    let images = [];
                    try {
                      images = item.image ? JSON.parse(item.image) : [];
                    } catch {}

                    return (
                      <tr key={item.id}>
                        <td className="cart_product">
                          <img
                            width="80"
                            src={`http://localhost:8080/laravel8/laravel8/public/upload/product/${item.id_user}/${images[0]}`}
                            alt={item.name}
                          />
                        </td>

                        <td className="cart_description">
                          <h4>{item.name}</h4>
                          <p>Web ID: {item.id}</p>
                        </td>

                        <td className="cart_price">
                          <p>${item.price}</p>
                        </td>

                        <td className="cart_quantity">
                          <div className="cart_quantity_button">
                            <a
                             className="cart_quantity_up"
                              onClick={() => (handleIncrease(item.id))}
                            >
                              {" "}+{" "}
                            </a>

                            <input
                              className="cart_quantity_input"
                              type="text"
                              value={cartObj[item.id]}
                              readOnly
                               size="2"
                            />

                            <a
                              className="cart_quantity_down"
                              onClick={() => (handleDecrease(item.id))}
                            >
                               {" "}-{" "}
                            </a>
                          </div>
                        </td>

                        <td className="cart_total">
                          <p className="cart_total_price">
                            ${item.price * cartObj[item.id]}
                          </p>
                        </td>

                        <td className="cart_delete">
                          <button
                            className="cart_quantity_delete"
                            onClick={() => (handleRemove(item.id))}
                          >
                            <i className="fa fa-times"></i>
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>

            
          </div>
        </div>
      </section>

      <section id="do_action">
        <div className="container">
          <div className="heading">
            <h3>What would you like to do next?</h3>
            <p>
              Choose if you have a discount code or reward points you want to use
              or would like to estimate your delivery cost.
            </p>
          </div>

          <div className="row">
            <div className="col-sm-6">
              <div className="chose_area">
                <ul className="user_option">
                  <li><input type="checkbox" /> <label>Use Coupon Code</label></li>
                  <li><input type="checkbox" /> <label>Use Gift Voucher</label></li>
                  <li><input type="checkbox" /> <label>Estimate Shipping & Taxes</label></li>
                </ul>

                <ul className="user_info">
                  <li className="single_field">
                    <label>Country:</label>
                    <select>
                      <option>United States</option>
                      <option>Bangladesh</option>
                      <option>UK</option>
                      <option>India</option>
                    </select>
                  </li>

                  <li className="single_field">
                    <label>Region / State:</label>
                    <select>
                      <option>Select</option>
                      <option>Dhaka</option>
                      <option>London</option>
                    </select>
                  </li>

                  <li className="single_field zip-field">
                    <label>Zip Code:</label>
                    <input type="text" />
                  </li>
                </ul>

                <a className="btn btn-default update" href="#">Get Quotes</a>
                <a className="btn btn-default check_out" href="#">Continue</a>
              </div>
            </div>

            <div className="col-sm-6">
              <div className="total_area">
                <ul>
                  <li>Cart Sub Total <span>${getTotal()}</span></li>
                  <li>Eco Tax <span>$0</span></li>
                  <li>Shipping Cost <span>Free</span></li>
                  <li>Total <span>${getTotal()}</span></li>
                </ul>

                <a className="btn btn-default update" href="#">Update</a>
                <a className="btn btn-default check_out" href="#">Check Out</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Checkout;
