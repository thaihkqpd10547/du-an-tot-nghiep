import React, { useState, useEffect } from "react";
import axios from "axios";
function Addproduct() {
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("");
    const [brand, setBrand] = useState("");
    const [company, setCompany] = useState("");
    const [detail, setDetail] = useState("");
    const [status, setStatus] = useState(1);
    const [sale, setSale] = useState(0);
    const [avatar, setAvatar] = useState([]);

    const [categories, setCategories] = useState([]);
    const [brands, setBrands] = useState([]);

    const token = JSON.parse(localStorage.getItem("Auth"))?.token;

    useEffect(() => {
    axios
      .get("http://localhost:8080/laravel8/laravel8/public/api/category-brand")
      .then((res) => {
     
        setCategories(res.data.category || []);
        setBrands(res.data.brand || []);
      })
      .catch((err) => {
        console.error(" Lỗi khi load category-brand:", err);
      });
  }, []);
    const handleFileChange = (e) => {
        const files = [...e.target.files];

        if (files.length > 3) {
            alert("Chỉ được upload tối đa 3 hình!");
            return;
        }

        for (let file of files) {
            if (!["image/png", "image/jpg", "image/jpeg"].includes(file.type)) {
                alert("Chỉ chấp nhận PNG, JPG, JPEG!");
                return;
            }
            if (file.size > 1024 * 1024) {
                alert("Mỗi hình phải nhỏ hơn 1MB!");
                return;
            }
        }

        setAvatar(files);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        let config = {
            headers: {
                Authorization: "Bearer " + token,
                "Content-Type": "multipart/form-data",
                "Accept": "application/json",
            },
        };

        let formData = new FormData();
        formData.append("name", name);
        formData.append("price", price);
        formData.append("category", category);
        formData.append("brand", brand);
        formData.append("company", company);
        formData.append("detail", detail);
        formData.append("status", status);
        formData.append("sale", status == 0 ? sale : 0);

        avatar.forEach((file) => {
            formData.append("file[]", file);
        });

          axios.post(
        "http://localhost:8080/laravel8/laravel8/public/api/user/product/add",
        formData,
        config
    )
    .then((res) => {
        console.log("Response từ API:", res.data);
        alert("Add product thành công!");
    })
    .catch((err) => {
        console.error("Lỗi khi gửi API:", err.response?.data || err);
    });
};

    return (
        <section>
            <div className="container">
                <div className="row">

                    <div className="col-sm-9">
                        <div className="blog-post-area">
                            <h2 className="title text-center">Add Product</h2>

                            <div className="signup-form">
                                <h2>Add New Product</h2>

                                <form onSubmit={handleSubmit}>

                                    <input
                                        type="text"
                                        placeholder="Product Name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                    />

                                    <input
                                        type="number"
                                        placeholder="Price"
                                        value={price}
                                        onChange={(e) => setPrice(e.target.value)}
                                    />

                                    <select
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                    >
                                        <option value="">Select Category</option>
                                        {categories.map((item) => (
                                            <option key={item.id} value={item.id}>
                                                {item.category}
                                            </option>
                                        ))}
                                    </select>

                                    <select
                                        value={brand}
                                        onChange={(e) => setBrand(e.target.value)}
                                    >
                                        <option value="">Select Brand</option>
                                        {brands.map((item) => (
                                            <option key={item.id} value={item.id}>
                                                {item.brand}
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
                                    />

                                    <select
                                        value={status}
                                        onChange={(e) => setStatus(e.target.value)}
                                    >
                                        <option value={1}>New</option>
                                        <option value={0}>Sale</option>
                                    </select>

                                    {status == 0 && (
                                        <input
                                            type="number"
                                            placeholder="Sale %"
                                            value={sale}
                                            onChange={(e) => setSale(e.target.value)}
                                        />
                                    )}

                                    <input
                                        type="file"
                                        multiple
                                        onChange={handleFileChange}
                                    />

                                    <button type="submit" className="btn btn-default">
                                        Add Product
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

export default Addproduct;
