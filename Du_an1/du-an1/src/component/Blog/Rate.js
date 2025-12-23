import StarRatings from 'react-star-ratings';
import { useState, useEffect } from "react";
import axios from "axios";

function Rate({ blog_id }) {
  const [rating, setRating] = useState(0);
  function changeRating(newRating, name) {
    setRating(newRating);

    const userData = JSON.parse(localStorage.getItem("Auth"));
    if (!userData || !userData.token) {
      alert("Vui lòng đăng nhập trước khi đánh giá!");
      return;
    }

    let config = {
      headers: {
        Authorization: "Bearer " + userData.token,
        "Content-Type": "application/x-www-form-urlencoded",
        "Accept": "application/json",
      },
    };

    const formData = new FormData();
    formData.append("user_id", userData.user.auth.id);
    formData.append("blog_id", blog_id);
    formData.append("rate", newRating);
    axios
      .post(`http://localhost:8080/laravel8/laravel8/public/api/blog/rate/${blog_id}`, formData, config)
      .then((res) => {
       console.log(res.data);
      alert("Đánh giá bài viết thành công");
  })

      .catch((err) => {
        console.error(err);
      alert("đánh giá thất bại")
      });
  }

 useEffect(() => {
  axios
    .get(`http://localhost:8080/laravel8/laravel8/public/api/blog/rate/${blog_id}`)
    .then((res) => {
      console.log("Dữ liệu RATE từ API:", res.data);
        const data = res.data.data;
       if (data.length > 0) {
       const tbc = data.reduce((sum, item) => sum + Number(item.rate), 0) / data.length;
       setRating(Number(tbc.toFixed(1)));
      } else {
       setRating(0);
      }
    })
    .catch((err) => console.error(err));
}, [blog_id]);


      return (
          <StarRatings
            rating={rating}
            starRatedColor="blue"
            changeRating={changeRating}
            numberOfStars={6}
            name='rating'
            
          />
        );
}

export default Rate;
