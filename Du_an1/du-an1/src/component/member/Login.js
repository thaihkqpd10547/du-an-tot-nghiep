import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [inputs, setInputs] = useState({
    email: "",
    password: "",
    level: 0,
  });
  const [errors, setErrors] = useState({});


  const handleInput = (e) => {
    const { name, value } = e.target;
    setInputs((prev) => ({ ...prev, [name]: value }));
  };


  const handleSubmit = (e) => {
    e.preventDefault();
    console.clear();

    console.log("Dữ liệu form gửi đi:", inputs);

    let errorSubmit = {};
    let valid = true;

    if (!inputs.email) {
      errorSubmit.email = "Vui lòng nhập email";
      valid = false;
    }
    if (!inputs.password) {
      errorSubmit.password = "Vui lòng nhập mật khẩu";
      valid = false;
    }

    if (!valid) {
      console.warn(" Lỗi validate:", errorSubmit);
      setErrors(errorSubmit);
      return;
    }

    const data = {
      email: inputs.email,
      password: inputs.password,
      level: 0,
    };

    console.log(" Data gửi tới API:", data);

    axios
      .post("http://localhost:8080/laravel8/laravel8/public/api/login", data, {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      })
      .then((res) => {
        console.log("Phản hồi từ API:", res.data);

        if (res.data.success === "success") {
          console.log("Đăng nhập thành công:", res.data.Auth);
          const AuthData = {
          token: res.data.token,
          user: {
          auth: res.data.Auth
          }
         };
          localStorage.setItem("token", res.data.token);


          localStorage.setItem("Auth", JSON.stringify(AuthData));
            window.dispatchEvent(new Event("ProductHome"));

          alert("Đăng nhập thành công!");
          navigate("/");
        } else {
          console.warn(" API trả lỗi:", res.data.errors);
          setErrors(res.data.errors);
        }
      })
      .catch((err) => {
        console.error(" Lỗi kết nối API:", err);
        if (err.response) {
          console.error(" Chi tiết lỗi:", err.response.data);
        } else {
          console.error(" Không kết nối được đến server. Kiểm tra URL hoặc server Laravel.");
        }
      });
  };

  return (
   <section id="form">
     {/* <div className="container">
        <div className="row"> */}
          <div className="col-sm-4">
            <div className="login-form">
              <h2>Login to your account</h2>
              <form onSubmit={handleSubmit}>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={inputs.email}
                  onChange={handleInput}
                />
                {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}

                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={inputs.password}
                  onChange={handleInput}
                />
                {errors.password && (
                  <p>{errors.password}</p>
                )}

                {errors.errors && (
                  <p>{errors.errors}</p>
                )}

                <button type="submit" className="btn btn-default">
                  Login
                </button>
              </form>
            </div>
          </div>
          <div className="col-sm-1">
					<h2 className="or">OR</h2>
				</div>
        {/* </div>
      </div> */}
    </section>
  );
}

export default Login;
