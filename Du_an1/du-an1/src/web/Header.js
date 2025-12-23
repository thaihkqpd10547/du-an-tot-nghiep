import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect, useContext } from "react";
import { UserContext } from "../component/Context/UserContext";
import { useSelector } from "react-redux";
function Header() {
  const cartQty1 = useSelector(state => state.Hobby.cartQty1)
  console.log(cartQty1)
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(false);
  const [user, setUser] = useState(null);


  const { cartQty  } = useContext(UserContext);

  const checkLogin = () => {
    const token = localStorage.getItem("token");
    const auth = localStorage.getItem("Auth");
    if (token && auth) {
      setIsLogin(true);
      setUser(JSON.parse(auth));
    } else {
      setIsLogin(false);
      setUser(null);
    }
  };

  useEffect(() => {
    checkLogin();

    const handleLoginEvent = () => checkLogin();
    window.addEventListener("login", handleLoginEvent);
    window.addEventListener("logout", handleLoginEvent);

    return () => {
      window.removeEventListener("login", handleLoginEvent);
      window.removeEventListener("logout", handleLoginEvent);
    };
  }, []);

  const handleLogout = (e) => {
    e.preventDefault();
    localStorage.clear();
    setIsLogin(false);
    setUser(null);

    window.dispatchEvent(new Event("logout"));
    navigate("/member/login-register");
  };

  return (
    <header id="header">

 
      <div className="header_top">
        <div className="container">
          <div className="row">

            <div className="col-sm-6">
              <div className="contactinfo">
                <ul className="nav nav-pills">
                  <li><a href="#"><i className="fa fa-phone"></i> +2 95 01 88 821</a></li>
                  <li><a href="#"><i className="fa fa-envelope"></i> info@domain.com</a></li>
                </ul>
              </div>
            </div>

            <div className="col-sm-6">
              <div className="social-icons pull-right">
                <ul className="nav navbar-nav">
                  <li><a href="#"><i className="fa fa-facebook"></i></a></li>
                  <li><a href="#"><i className="fa fa-twitter"></i></a></li>
                  <li><a href="#"><i className="fa fa-linkedin"></i></a></li>
                  <li><a href="#"><i className="fa fa-dribbble"></i></a></li>
                  <li><a href="#"><i className="fa fa-google-plus"></i></a></li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </div>

  
      <div className="header-middle">
        <div className="container">
          <div className="row">

            <div className="col-md-4 clearfix">
              <div className="logo pull-left">
             
                <Link to="/"><img src="/images/home/logo.png" alt="" /></Link>
              </div>
            </div>

            <div className="col-md-8 clearfix">
              <div className="shop-menu clearfix pull-right">
                <ul className="nav navbar-nav">

                  {isLogin && (
                    <li>
                      <Link to="/member/account/Account">
                        <i className="fa fa-user"></i> Account
                      </Link>
                    </li>
                  )}

                  <li><Link to="/wishlist"><i className="fa fa-star"></i> Wishlist</Link></li>
                  <li><Link to="/product/Checkout"><i className="fa fa-crosshairs"></i> Checkout ({cartQty1})</Link></li>

                
                  <li>
                    <Link to="/Product/ProductCart/">
                      <i className="fa fa-shopping-cart"></i> Cart({cartQty})
                    </Link>
                  </li>

                  {isLogin ? (
                    <li>
                      <a href="#" onClick={handleLogout}>
                        <i className="fa fa-lock"></i> Logout
                      </a>
                    </li>
                  ) : (
                    <li>
                      <Link to="/member/login-register">
                        <i className="fa fa-lock"></i> Login
                      </Link>
                    </li>
                  )}

                </ul>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ==== Header Bottom ==== */}
      <div className="header-bottom">
        <div className="container">
          <div className="row">

            <div className="col-sm-9">
              <div className="navbar-header">
                <button type="button" className="navbar-toggle" data-toggle="collapse" data-target=".navbar-collapse">
                  <span className="sr-only">Toggle navigation</span>
                  <span className="icon-bar"></span>
                  <span className="icon-bar"></span>
                  <span className="icon-bar"></span>
                </button>
              </div>

              <div className="mainmenu pull-left">
                <ul className="nav navbar-nav collapse navbar-collapse">
                  <li><Link to="/" className="active">Home</Link></li>

                  <li className="dropdown">
                    <Link to="#">Shop <i className="fa fa-angle-down"></i></Link>
                    <ul role="menu" className="sub-menu">
                      <li><Link to="/shop">Products</Link></li>
                      <li><Link to="/product-details">Product Details</Link></li>
                      <li><Link to="/checkout">Checkout</Link></li>
                      <li><Link to="/Product/ProductCart/${product.id}">Cart</Link></li>
                      {!isLogin && <li><Link to="/member/login-register">Login</Link></li>}
                    </ul>
                  </li>

                  <li className="dropdown">
                    <Link to="#">Blog <i className="fa fa-angle-down"></i></Link>
                    <ul role="menu" className="sub-menu">
                      <li><Link to="/blog">Blog List</Link></li>
                      <li><Link to="/blog-single">Blog Single</Link></li>
                    </ul>
                  </li>

                  <li><Link to="/404">404</Link></li>
                  <li><Link to="/contact-us">Contact</Link></li>

                </ul>
              </div>

            </div>

            <div className="col-sm-3">
              <div className="search_box pull-right">
                <input type="text" placeholder="Search" />
              </div>
            </div>

          </div>
        </div>
      </div>

    </header>
  );
}

export default Header;
