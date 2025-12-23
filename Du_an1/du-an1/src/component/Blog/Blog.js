import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Blog() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
 

  useEffect(() => {
    axios
      .get("http://localhost:8080/laravel8/laravel8/public/api/blog")
      .then(res => {
        console.log("API trả về:", res.data);
        setBlogs(res.data.blog.data); 
        setLoading(false);
      })
      .catch(err => {
        console.error("Lỗi API:", err);
        setLoading(false);
      });
  }, []);
 

  if (loading) return <p className="text-center">Đang tải blog...</p>;

  return (
    <section>
      <div className="container">
        <div className="row">
    

          
          <div className="col-sm-9">
            <div className="blog-post-area">
              <h2 className="title text-center">Latest From our Blog</h2>

              {blogs.map(blog => (
                <div className="single-blog-post" key={blog.id}>
                  <h3>{blog.title}</h3>
                  <div className="post-meta">
                    <ul>
                      <li><i className="fa fa-user"></i> {blog.id_auth}</li>
                      <li><i className="fa fa-calendar"></i> {blog.created_at}</li>
                    </ul>
                    <span>
                      <i className="fa fa-star"></i>
                      <i className="fa fa-star"></i>
                      <i className="fa fa-star"></i>
                      <i className="fa fa-star"></i>
                      <i className="fa fa-star-half-o"></i>
                    </span>
                  </div>
                  <Link to={`/blog/detail/${blog.id}`}>
                    <img
                      src={`http://localhost:8080/laravel8/laravel8/public/upload/Blog/image/${blog.image}`}
                      alt={blog.title}
                    />
                  </Link>
                  <p>{blog.description}</p>
                  <Link className="btn btn-primary" to={`/blog/detail/${blog.id}`}>
                    Read More
                  </Link>
                </div>
              ))}

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Blog;  