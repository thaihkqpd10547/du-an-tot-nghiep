import React, { useState } from "react";
import axios from "axios";

function Register() {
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

  const levelArr = [
    { id: "", name: "Vui lòng chọn" },
    { id: 0, name: "Thành viên" },
    { id: 1, name: "Admin" },
  ];
  function handleInput(e) {
    const { name, value } = e.target;
    setInputs({ ...inputs, [name]: value });
  }
  function handleUserInputFile(e) {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;

    const file = fileList[0];
    console.log(" File object:", file);
    setGetFile(file); 

    const reader = new FileReader();
    reader.onload = (e) => {
      setAvatar(e.target.result); 
    };
    reader.readAsDataURL(file);
  }

 
  function Submit() {
    let errorSubmit = {};
    let flag = true;

    if (!inputs.name) {
      errorSubmit.name = "Vui lòng nhập name";
      flag = false;
    }
    if (!inputs.email) {
      errorSubmit.email = "Vui lòng nhập email";
      flag = false;
    }
    if (!inputs.password) {
      errorSubmit.password = "Vui lòng nhập password";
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
    if (inputs.level === "") {
      errorSubmit.level = "Vui lòng chọn level";
      flag = false;
    }

    
    if (!getFile) {
      errorSubmit.avatar = "Vui lòng chọn avatar";
      flag = false;
    } else {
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
    if (!Submit()) return;

    const data = {
      name: inputs.name,
      email: inputs.email,
      password: inputs.password,
      phone: inputs.phone,
      address: inputs.address,
      avatar: avatar, 
      level: inputs.level,
    };

    console.log(" Dữ liệu gửi qua API:", data);

    try {
      const res = await axios.post(
        "http://localhost:8080/laravel8/laravel8/public/api/register",data
      );
      console.log(" Kết quả API:", res.data);

      if (res.data.errors) {
        setErrors(res.data.errors);
      } else {
        alert(" Đăng ký thành công!");
      }
    } catch (error) {
      console.error(" Lỗi khi gọi API:", error);
    }
  }

  
  return (
    <section id="form">
      <div className="container">
        <div className="row">
          <div className="container"></div>
          <div class="login-form"></div>
          <div className="col-sm-4 col-sm-offset-4">
            <div className="signup-form">
              <h2>Đăng ký tài khoản</h2>

              <form onSubmit={handleSubmit} encType="multipart/form-data">
                <input type="text" name="name" placeholder="Name" onChange={handleInput} />
                {errors.name && <p>{errors.name}</p>}

                <input type="email" name="email" placeholder="Email" onChange={handleInput} />
                {errors.email && <p>{errors.email}</p>}

                <input type="password" name="password" placeholder="Password" onChange={handleInput} />
                {errors.password && <p>{errors.password}</p>}

                <input type="text" name="phone" placeholder="Phone" onChange={handleInput} />
                {errors.phone && <p>{errors.phone}</p>}

                <input type="text" name="address" placeholder="Address" onChange={handleInput} />
                {errors.address && <p>{errors.address}</p>}

                <select name="level" value={inputs.level} onChange={handleInput}>
                  {levelArr.map((item) => (
                    <option key={item.id} value={item.id}>{item.name}</option>
                  ))}
                </select>
                {errors.level && <p>{errors.level}</p>}

                <input type="file" name="avatar" onChange={handleUserInputFile} />
                {errors.avatar && <p>{errors.avatar}</p>}

                {avatar && <img src={avatar} width="100" alt="preview" />}

                <button type="submit" className="btn btn-default">Register</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Register;
