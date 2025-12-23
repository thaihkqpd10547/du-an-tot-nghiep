import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';       


import {
  BrowserRouter,   
  Routes,
  Route,
} from "react-router-dom";   

import reportWebVitals from './reportWebVitals';
import App from './App';
import Blog from './component/Blog/Blog'

import MemberIndex from "./component/member/Index";  
import Account from './component/member/account/Account';
import BlogDetail1 from './component/Blog/BlogDetail1';
import Myproduct from './component/member/account/Myproduct';
import Addproduct from './component/member/account/Addproduct';
import Editproduct from './component/member/account/Editproduct';
import ProductHome from "./component/Product/ProductHome";
// import Myproduct from './member/account/Myproduct';
import ProductDetail from './component/Product/ProductDetail';
import ProductCart from './component/Product/ProductCart';
import Checkout from './component/Product/Checkout'



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
     
      <App>
        <Routes>
             <Route path="/" element={<ProductHome />} />
          <Route path="/Blog" element={<Blog/>}/>
          <Route path="/blog/detail/:id" element={<BlogDetail1/>}/>
          <Route path="/member/login-register" element={<MemberIndex />} />
          <Route path="/member/account/Account" element={<Account />} />
          <Route path="/member/account/Myproduct" element={<Myproduct />} />
           <Route path="/member/account/Addproduct" element={<Addproduct/>}/>
           <Route path="/member/account/Editproduct/:id" element={<Editproduct/>}/>
          <Route path="/Product/ProductDetail/:id" element={<ProductDetail />} />
          <Route path="/Product/ProductCart/" element={<ProductCart/>}/>
          <Route path="/product/Checkout/" element={<Checkout/>}/>
        </Routes>
      </App>
         
    </BrowserRouter>
  </React.StrictMode>
);

reportWebVitals();
