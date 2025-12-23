import './App.css';
import Menuleft from './component/munuleft/Menuleft';
import MenuAcc from './component/munuleft/MenuAcc';
import Footer from './web/Footer';
import Header from './web/Header';
import { useLocation } from "react-router-dom";

import { UserContext } from './component/Context/UserContext';
import { useState, useEffect } from "react";

import { Provider } from 'react-redux';
import Store from './Store';

function App(props) {
  const location = useLocation();

  const [cartObj, setCartObj] = useState({});
  const [cartQty, setCartQty] = useState(0);


  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("cart")) || {};
    setCartObj(saved);
    calcTotalQty(saved);  
  }, []);

  
  const calcTotalQty = (cart) => {
    const total = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
    setCartQty(total);
  };

  
  const updateCart = (newCart) => {
    setCartObj(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
    calcTotalQty(newCart);
  };


  const addToCart = (id) => {
    const newCart = { ...cartObj };
    newCart[id] = (newCart[id] || 0) + 1;
    updateCart(newCart);
  };

 
  const increase = (id) => {
    const newCart = { ...cartObj };
    newCart[id] += 1;
    updateCart(newCart);
  };


  const decrease = (id) => {
    const newCart = { ...cartObj };
    if (newCart[id] > 1) {
      newCart[id] -= 1;
      updateCart(newCart);
    }
  };


  const removeItem = (id) => {
    const newCart = { ...cartObj };
    delete newCart[id];
    updateCart(newCart);
  };

  const checkMenuLeft = () => {
    const path = location.pathname;
if (path.includes("Checkout")) return null;
    if (path.includes("ProductCart")) return null;
    if (path.includes("account")) return <MenuAcc />;

    return <Menuleft />;
  };

  return (
    <>
      <Provider store={Store}>
        <UserContext.Provider
          value={{
            cartObj,
            cartQty,
            addToCart,
            increase,
            decrease,
            removeItem
          }}
        >
          <Header />

          <section>
            <div className="container">
              <div className="row">
                {checkMenuLeft()}
                {props.children}
              </div>
            </div>
          </section>

          <Footer />
        </UserContext.Provider>
      </Provider>
    </>
  );
}

export default App;
