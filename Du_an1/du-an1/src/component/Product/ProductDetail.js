import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useContext } from "react";
import { UserContext } from "../Context/UserContext";
function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [images, setImages] = useState([]);
  const [mainImage, setMainImage] = useState("");
  const [recommended, setRecommended] = useState([]);
  
  // GOI HAM TRONG CONTEXT RA 
  const { addToCart } = useContext(UserContext);
 
  

  useEffect(() => {
    axios
      .get(`http://localhost:8080/laravel8/laravel8/public/api/product/detail/${id}`)
      .then((res) => {
        const data = res.data.data || {};
        setProduct(data);

        let imgArr = [];
        try {
          imgArr = data.image ? JSON.parse(data.image) : [];
        } catch {}
        setImages(imgArr);
        setMainImage(imgArr[0] || "");
      })
      .catch((err) => console.error(err));

    axios
      .get("http://localhost:8080/laravel8/laravel8/public/api/product/list")
      .then((res) => {
        const data = Array.isArray(res.data.data) ? res.data.data : [];
        const recs = data.filter((p) => p.id !== parseInt(id));
        setRecommended(recs.slice(0, 6));
      })
      .catch((err) => console.error(err));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div className="col-sm-9 padding-right">
      <div className="product-details">
        <div className="col-sm-5">
          <div className="view-product">
            <img
              src={`http://localhost:8080/laravel8/laravel8/public/upload/product/${product.id_user}/${mainImage}`}
              alt={product.name}
            />

            <a
              href={`http://localhost:8080/laravel8/laravel8/public/upload/product/${product.id_user}/${mainImage}`}
              rel="prettyPhoto"
            >
              <h3>ZOOM</h3>
            </a>
          </div>
          <div id="similar-product" className="carousel slide" data-ride="carousel">
            <div className="carousel-inner">
              {images.length > 0 && (
                <div className="item active">
                  {images.map((img, idx) => (
                    <a key={idx}>
                      <img
                        src={`http://localhost:8080/laravel8/laravel8/public/upload/product/${product.id_user}/small_${img}`}
                        alt={`thumb-${idx}`}
                        onClick={() => setMainImage(img)}
                      />
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a className="left item-control" href="#similar-product" data-slide="prev">
              <i className="fa fa-angle-left"></i>
            </a>
            <a className="right item-control" href="#similar-product" data-slide="next">
              <i className="fa fa-angle-right"></i>
            </a>
          </div>
        </div>

        <div className="col-sm-7">
          <div className="product-information">
            <h2>{product.name}</h2>
            <p>Web ID: {product.id}</p>
            <img src="images/product-details/rating.png" alt="" />
            <span>
              <span>{product.price}₫</span>
              <label>Quantity:</label>
              <input type="text" value="1" readOnly />
             
            <button
              className="btn btn-default cart"
              onClick={() => addToCart(product.id)}
            >
              <i className="fa fa-shopping-cart"></i> Add to cart
            </button>
            </span>
            <p><b>Availability:</b> In Stock</p>
            <p><b>Condition:</b> New</p>
            <p><b>Brand:</b> {product.brand}</p>
          </div>
        </div>
      </div>

      <div className="category-tab shop-details-tab">
        <div className="col-sm-12">
          <ul className="nav nav-tabs">
            <li><a href="#details" data-toggle="tab">Details</a></li>
            <li><a href="#companyprofile" data-toggle="tab">Company Profile</a></li>
            <li><a href="#tag" data-toggle="tab">Tag</a></li>
            <li className="active"><a href="#reviews" data-toggle="tab">Reviews (5)</a></li>
          </ul>
        </div>

        <div className="tab-content">
          <div className="tab-pane fade" id="details">
            {recommended.slice(0, 4).map((rec) => {
              let recImages = [];
              try {
                recImages = rec.image ? JSON.parse(rec.image) : [];
              } catch {}
              const recImg = recImages[0] || "";

              return (
                <div className="col-sm-3" key={rec.id}>
                  <div className="product-image-wrapper">
                    <div className="single-products">
                      <div className="productinfo text-center">
                        <img
                          src={`http://localhost:8080/laravel8/laravel8/public/upload/product/${rec.id_user}/small_${recImg}`}
                          alt={rec.name}
                        />
                        <h2>{rec.price}₫</h2>
                        <p>{rec.name}</p>
                        <button
                          className="btn btn-default cart"
                          onClick={() => addToCart(rec.id)}
                        >
                          <i className="fa fa-shopping-cart"></i> Add to cart
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="tab-pane fade active in" id="reviews">
            <div className="col-sm-12">
              <ul>
                <li><a href="#"><i className="fa fa-user"></i>Customer1</a></li>
                <li><a href="#"><i className="fa fa-clock-o"></i>12:41 PM</a></li>
                <li><a href="#"><i className="fa fa-calendar-o"></i>31 DEC 2024</a></li>
              </ul>
              <p>Great product! Highly recommend.</p>
              <p><b>Write Your Review</b></p>
              <form>
                <span>
                  <input type="text" placeholder="Your Name" />
                  <input type="email" placeholder="Email Address" />
                </span>
                <textarea></textarea>
                <b>Rating: </b>
                <img src="images/product-details/rating.png" alt="" />
                <button type="button" className="btn btn-default pull-right">Submit</button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div className="recommended_items">
        <h2 className="title text-center">Recommended Items</h2>
        <div id="recommended-item-carousel" className="carousel slide" data-ride="carousel">
          <div className="carousel-inner">
            <div className="item active">
              {recommended.slice(0, 3).map((rec) => {
                let recImages = [];
                try {
                  recImages = rec.image ? JSON.parse(rec.image) : [];
                } catch {}
                const recImg = recImages[0] || "";

                return (
                  <div className="col-sm-4" key={rec.id}>
                    <div className="product-image-wrapper">
                      <div className="single-products">
                        <div className="productinfo text-center">
                          <img
                            src={`http://localhost:8080/laravel8/laravel8/public/upload/product/${rec.id_user}/small_${recImg}`}
                            alt={rec.name}
                          />
                          <h2>{rec.price}₫</h2>
                          <p>{rec.name}</p>
                          <button
                            type="button"
                            className="btn btn-default add-to-cart"
                            onClick={() => addToCart(rec.id)}
                          >
                            <i className="fa fa-shopping-cart"></i> Add to cart
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="item">
              {recommended.slice(3, 6).map((rec) => {
                let recImages = [];
                try {
                  recImages = rec.image ? JSON.parse(rec.image) : [];
                } catch {}
                const recImg = recImages[0] || "";

                return (
                  <div className="col-sm-4" key={rec.id}>
                    <div className="product-image-wrapper">
                      <div className="single-products">
                        <div className="productinfo text-center">
                          <img
                            src={`http://localhost:8080/laravel8/laravel8/public/upload/product/${rec.id_user}/small_${recImg}`}
                            alt={rec.name}
                          />
                          <h2>{rec.price}₫</h2>
                          <p>{rec.name}</p>
                          <button
                            type="button"
                            className="btn btn-default add-to-cart"
                            onClick={() => addToCart(rec.id)}
                          >
                            <i className="fa fa-shopping-cart"></i> Add to cart
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <a className="left recommended-item-control" href="#recommended-item-carousel" data-slide="prev">
            <i className="fa fa-angle-left"></i>
          </a>
          <a className="right recommended-item-control" href="#recommended-item-carousel" data-slide="next">
            <i className="fa fa-angle-right"></i>
          </a>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
