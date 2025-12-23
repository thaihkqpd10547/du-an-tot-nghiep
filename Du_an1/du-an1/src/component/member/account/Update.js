import React, { useEffect, useState } from "react";
import axios from "axios";

function Update() {
  const [inputs, setInputs] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    level: "",
  });

  const [avatar, setAvatar] = useState("");
  const [getFile, setGetFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [userId, setUserId] = useState(null);

  const levelArr = [
    { id: "", name: "Vui lòng chọn" },
    { id: 0, name: "Thành viên" },
    { id: 1, name: "Admin" },
  ];

  useEffect(() => {
    const stored = localStorage.getItem("Auth");
    if (stored) {
      const data = JSON.parse(stored);
      const user = data.user.auth;

      setInputs({
        name: user.name || "",
        email: user.email || "",
        password: "",
        phone: user.phone || "",
        address: user.address || "",
        level: user.level || "",
      });

      setAvatar(
        `http://localhost:8080/laravel8/laravel8/public/upload/user/avatar/${user.avatar}`
      );
      setUserId(user.id);
    }
  }, []);

  const handleInput = (e) => {
    const { name, value } = e.target;
    setInputs({ ...inputs, [name]: value });
  };

  const handleUserInputFile = (e) => {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0)
     return;
    const file = fileList[0];
    setGetFile(file);

    const reader = new FileReader();
    reader.onload = (e) => setAvatar(e.target.result);
    reader.readAsDataURL(file);
  };

  function validate() {
    let errorSubmit = {};
    let flag = true;

    if (!inputs.name) {
      errorSubmit.name = "Vui lòng nhập name";
      flag = false;
    }
    if (!inputs.phone) {
      errorSubmit.phone = "Vui lòng nhập phone";
      flag = false;
    }
    if (!inputs.address) {
      errorSubmit.address = "Vui lòng nhập address";
      flag = false;
    }

    if (getFile) {
      const fileSize = getFile.size;
      const fileName = getFile.name;
      const extension = fileName.split(".").pop().toLowerCase();
      const allowedExtensions = ["png", "jpg", "jpeg"];

      if (!allowedExtensions.includes(extension)) {
        errorSubmit.avatar = "Chỉ chấp nhận ảnh PNG, JPG, JPEG";
        flag = false;
      }
      if (fileSize > 1024 * 1024) {
        errorSubmit.avatar = "Kích thước ảnh phải nhỏ hơn 1MB";
        flag = false;
      }
    }

    setErrors(errorSubmit);
    return flag;
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Bạn cần đăng nhập lại!");
      return;
    }

    const formData = new FormData();
    formData.append("name", inputs.name);
    formData.append("email", inputs.email);
    formData.append("password", inputs.password);
    formData.append("phone", inputs.phone);
    formData.append("address", inputs.address);
    formData.append("level", inputs.level);
    if (getFile) formData.append("avatar", getFile);

    try {
      const res = await axios.post(
        `http://localhost:8080/laravel8/laravel8/public/api/user/update/${userId}`,
        formData,
        {
          headers: {
            Authorization: "Bearer " + token,
              "Content-Type": "multipart/form-data",
                'Accept': 'application/json'
          },
        }
      );

      if (res.data.errors) {
        setErrors(res.data.errors);
      } else {
        alert("Cập nhật thành công!");
        const stored = JSON.parse(localStorage.getItem("Auth"));
        stored.user.auth = res.data.Auth;
        localStorage.setItem("Auth", JSON.stringify(stored));
      }
    } catch (error) {
      console.error("Lỗi API:", error);
    }
  }

  return (
   <section>
  <div className="container">
    <div className="row">
        <div class="col-sm-3">
					<div class="left-sidebar">
					
						
						
					</div>
				</div>
      <div className="col-sm-9">
        <div className="blog-post-area">
          <h2 className="title text-center">Update user</h2>

          <div className="signup-form">
            <h2>New User Signup!</h2>

            <form onSubmit={handleSubmit} encType="multipart/form-data">
              <input type="text" name="name" value={inputs.name} onChange={handleInput} placeholder="Name" />
              {errors.name && <p>{errors.name}</p>}

              <input type="email" name="email" value={inputs.email} readOnly placeholder="Email Address" />

              <input type="password" name="password" value={inputs.password} onChange={handleInput} placeholder="Password (có thể bỏ trống)" />

              <input type="text" name="phone" value={inputs.phone} onChange={handleInput} placeholder="Phone" />
              {errors.phone && <p>{errors.phone}</p>}

              <input type="text" name="address" value={inputs.address} onChange={handleInput} placeholder="Address" />
              {errors.address && <p>{errors.address}</p>}

              <select name="level" value={inputs.level} onChange={handleInput}>
                {levelArr.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>

              <input type="file" name="avatar" onChange={handleUserInputFile} />
              {errors.avatar && <p>{errors.avatar}</p>}

              {avatar && <img src={avatar} width="100" alt="preview" />}

              <button type="submit" className="btn btn-default">
                Cập nhật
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

export default Update;