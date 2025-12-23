import React, { useState } from "react";
import axios from "axios";

function Comment1(props) {
  const { idBlog, idReply,  } = props;
  const [comment, setComment] = useState("");


  const handleSubmit = (e) => {
    e.preventDefault();


    const userData = JSON.parse(localStorage.getItem("Auth"));
    if (!userData || !userData.token) {
      alert("Vui lòng đăng nhập trước khi bình luận!");
      return;
    }


    if (!comment) {
      alert("Vui lòng nhập nội dung bình luận!");
      return;
    }


    let config = {
      headers: {
        Authorization: "Bearer " + userData.token,
        "Content-Type": "application/x-www-form-urlencoded",
         'Accept': 'application/json'
      },
    };


    const formData = new FormData();
    formData.append("id_blog", idBlog);
    formData.append("id_user", userData.user.auth.id);
    formData.append("id_comment", idReply ? idReply : 0);
    formData.append("comment", comment);
    formData.append("image_user", userData.user.auth.avatar);
    formData.append("name_user", userData.user.auth.name);

    

    axios
      .post(`http://localhost:8080/laravel8/laravel8/public/api/blog/comment/${idBlog}`, formData, config)
      .then((response) => {
        console.log(" Kết quả trả về từ API:", response.data);

        if (response.data.errors) {
          alert("Gửi bình luận thất bại!");
        } else {
          alert("Bình luận thành công!");
          setComment("");
          props.getCmt(response.data.data);
          props.setIDRELY(0);
          props.handleReply(response.data.data)

          
        }
         
      })
      .catch((error) => { 
        console.error(" Lỗi khi gửi comment:", error);
      });
  };

    return (
    <div className="replay-box">
      <div className="row">
        <div className="col-sm-12">
          	<h2>Leave a reply	</h2>
          <form onSubmit={handleSubmit}>
            <div className="text-area">
              <div className="blank-arrow">
                <label>Your Comment</label>
              </div>
              <span></span>

              <textarea
                name="comment"
                rows="6"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Write your comment..."
              ></textarea>

              <button type="submit" className="btn btn-primary">
                Post Comment
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Comment1;
