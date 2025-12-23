import React, { useEffect, useState } from "react";
import axios from "axios";

function Menuleft() {
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8080/laravel8/laravel8/public/api/category-brand")
      .then((res) => {
        console.log(" Dữ liệu category-brand từ API:", res.data);
        setCategories(res.data.category || []);
        setBrands(res.data.brand || []);
      })
      .catch((err) => {
        console.error(" Lỗi khi load category-brand:", err);
      });
  }, []);

  return (
    <section>
          <div className="col-sm-3">
            <div className="left-sidebar">
              <h2>Category</h2>

              <div className="panel-group category-products" id="accordian">
                {categories.length > 0 ? (
                  categories.map((cat) => (
                    <div className="panel panel-default" key={cat.id}>
                      <div className="panel-heading">
                        <h4 className="panel-title">
                          <a href="#">{cat.category}</a>
                        </h4>
                      </div>
                    </div>
                  ))
                ) : (
                  <p>Đang tải danh mục...</p>
                )}
              </div>

              <h2>Brands</h2>
              <div className="brands_products">
                <ul className="nav nav-pills nav-stacked">
                  {brands.length > 0 ? (
                    brands.map((brand) => (
                      <li key={brand.id}>
                        <a href="#">{brand.brand}</a>
                      </li>
                    ))
                  ) : (
                    <p>Đang tải thương hiệu...</p>
                  )}
                </ul>
              </div>

              <div className="price-range">
                <h2>Price Range</h2>
                <div className="well">
                  <input
                    type="text"
                    className="span2"
                    data-slider-min="0"
                    data-slider-max="600"
                    data-slider-step="5"
                    data-slider-value="[250,450]"
                    id="sl2"
                  />
                  <br />
                  <b>$ 0</b> <b className="pull-right">$ 600</b>
                </div>
              </div>

              <div className="shipping text-center">
                <img
                  src="https://cdn.thesaigontimes.vn/wp-content/uploads/2022/07/nongtrai-thangdung-anh-1-copy.jpg"
                  alt="Shipping"
                  width="100%"
                />
              </div>
            </div>
          </div>
        
    </section>
  );
}

export default Menuleft;
