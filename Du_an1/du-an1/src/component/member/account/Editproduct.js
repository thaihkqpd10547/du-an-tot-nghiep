import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function Editproduct() {
  const { id } = useParams();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [brand, setBrand] = useState("");
  const [company, setCompany] = useState("");
  const [detail, setDetail] = useState("");
  const [status, setStatus] = useState(1);
  const [sale, setSale] = useState(0);

  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [existingImages, setExistingImages] = useState([]);
  const [checkedImages, setCheckedImages] = useState([]);
  const [newFiles, setNewFiles] = useState([]);

  const [userId, setUserId] = useState(null);
  const [errors, setErrors] = useState({});

  const token = JSON.parse(localStorage.getItem("Auth"))?.token;

  useEffect(() => {
 
    axios
      .get("http://localhost:8080/laravel8/laravel8/public/api/category-brand")
      .then((res) => {
        setCategories(res.data.category || []);
        setBrands(res.data.brand || []);
      })
      .catch(console.error);

 
    axios
      .get(`http://localhost:8080/laravel8/laravel8/public/api/user/product/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        const data = res.data.data;

        setName(data.name || "");
        setPrice(data.price || "");
        setCategory(data.id_category || "");
        setBrand(data.id_brand || "");
        setCompany(data.company || "");
        setDetail(data.detail || "");
        setStatus(data.status ?? 1);
        setSale(data.sale || 0);

        setExistingImages(data.image || []);
        setCheckedImages(data.image || []);

        setUserId(data.id_user); 
      })
      .catch(console.error);
  }, [id, token]);

  const handleFileChange = (e) => {
    setNewFiles([...e.target.files]);
  };

  const handleCheckImage = (img) => {
    setCheckedImages((prev) =>
      prev.includes(img)
        ? prev.filter((i) => i !== img)
        : [...prev, img]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

   
    const totalImages = checkedImages.length + newFiles.length;
    if (totalImages > 3) {
      alert("Tổng số ảnh tối đa là 3!");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("price", price);
    formData.append("category", category);
    formData.append("brand", brand);
    formData.append("company", company);
    formData.append("detail", detail);
    formData.append("status", status);
    formData.append("sale", status === 0 ? sale : 0);


const imagesToDelete = existingImages.filter((img) => !checkedImages.includes(img));
    imagesToDelete.forEach((img) => formData.append("avatarCheckBox[]", img));


    newFiles.forEach((file) => formData.append("file[]", file));

    try {
      const res = await axios.post(
        `http://localhost:8080/laravel8/laravel8/public/api/user/product/update/${id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );
      alert("Cập nhật sản phẩm thành công!");
      console.log(res.data);
    } catch (err) {
      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors);
      }
    }
  };

  return (
    <section>
      <div className="container">
        <div className="row">
          <div className="col-sm-9">
            <div className="blog-post-area">
              <h2 className="title text-center">Edit Product</h2>

              <div className="signup-form">
                <h2>Update Product</h2>

                <form onSubmit={handleSubmit}>
                  <input
                    type="text"
                    placeholder="Product Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}

                  <input
                    type="number"
                    placeholder="Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                  />
                  {errors.price && <p style={{ color: "red" }}>{errors.price}</p>}

                  <select value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option value="">Category</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.category}
                      </option>
                    ))}
                  </select>

                  <select value={brand} onChange={(e) => setBrand(e.target.value)}>
                    <option value="">Brand</option>
                    {brands.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.brand}
                      </option>
                    ))}
                  </select>

                  <input
                    type="text"
                    placeholder="Company"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                  />

                  <textarea
                    placeholder="Detail"
                    value={detail}
                    onChange={(e) => setDetail(e.target.value)}
                  ></textarea>

                  <select value={status} onChange={(e) => setStatus(Number(e.target.value))}>
                  <option value={1}>New</option>
                    <option value={0}>Sale</option>
                  </select>

                  {status === 0 && (
                    <input
                      type="number"
                      placeholder="Sale %"
                      value={sale}
                      onChange={(e) => setSale(e.target.value)}
                    />
                  )}

                
                  <h4 style={{ marginTop: 20 }}>Old Images</h4>

                  <div style={{ display: "flex", gap: 15, flexWrap: "wrap" }}>
                    {existingImages.map((img) => (
                      <div key={img} style={{ textAlign: "center" }}>
                        <img
                          src={`http://localhost:8080/laravel8/laravel8/public/upload/product/${userId}/${img}`}
                          width="70"
                         
                        />

                        <div>
                          <input
                            type="checkbox"
                            checked={checkedImages.includes(img)}
                            onChange={() => handleCheckImage(img)}
                          />{" "}
                          Keep
                        </div>
                      </div>
                    ))}
                  </div>

                  
                  <h4 style={{ marginTop: 20 }}>Add New Images</h4>
                  <input type="file" multiple onChange={handleFileChange} />

                  <button type="submit" className="btn btn-default" style={{ marginTop: 20 }}>
                    Update Product
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Editproduct;