import {combineReducers} from "redux";
import cartReducer from "./Hobby";

const rootReducer = combineReducers({
    Hobby: cartReducer,
})
export default rootReducer;