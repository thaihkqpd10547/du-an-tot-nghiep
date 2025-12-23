// import { createStore } from "redux";
// import rootReducer from "./reducers";

// const store = createStore(rootReducer)
// export default store;


import { legacy_createStore as createStore } from 'redux';
import rootReducer from "./reducers/Index";

const Store = createStore(rootReducer)


export default Store;