
const getCartFromLocalStorage = () => {
  try {
    const cart = localStorage.getItem("cart");
    return cart ? JSON.parse(cart) : {};
  } catch (error) {
    localStorage.removeItem("cart");
    return {};
  }
};

const calcCartQty = (cart) =>
  Object.values(cart).reduce((total, qty) => total + qty, 0);

const initialState = {
  checkout: getCartFromLocalStorage(),
  cartQty1: calcCartQty(getCartFromLocalStorage()),
};

const saveToLocalStorage = (cart) => {
  localStorage.setItem("cart", JSON.stringify(cart));
};

const cartReducer = (state = initialState, action) => {
  let newCart;

  switch (action.type) {
    case "INCREASE_QTY": {
      const id = action.payload;

      newCart = {
        ...state.checkout,
        [id]: (state.checkout[id] || 0) + 1,
      };

      saveToLocalStorage(newCart);

      return {
        ...state,
        checkout: newCart,
        cartQty1: calcCartQty(newCart),
      };
    }

    case "DECREASE_QTY": {
      const id = action.payload;
      if (state.checkout[id] <= 1) return state;

      newCart = {
        ...state.checkout,
        [id]: state.checkout[id] - 1,
      };

      saveToLocalStorage(newCart);

      return {
        ...state,
        checkout: newCart,
        cartQty1: calcCartQty(newCart),
      };
    }

    case "REMOVE_ITEM": {
      newCart = { ...state.checkout };
      delete newCart[action.payload];

      saveToLocalStorage(newCart);

      return {
        ...state,
        checkout: newCart,
        cartQty1: calcCartQty(newCart),
      };
    }

    default:
      return state;
  }
};

export default cartReducer;
