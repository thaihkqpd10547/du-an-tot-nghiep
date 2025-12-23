import React, {useState, useEffect} from 'react';
import { useParams,useLocation,useNavigate } from 'react-router-dom';
 import axios from "axios";
 import Comment1 from './Comment1';
 import ListComment1 from './ListComment1';
 import Rate from "./Rate";

function BlogDetail1(){
    let params = useParams();
   
    const[data,setData] = useState('');
    const [comment, setComment] = useState([]);
    const[idRely, setIDRELY ]= useState ('');

    useEffect(()=>{
         axios.get(`http://localhost:8080/laravel8/laravel8/public/api/blog/detail/${params.id}`)
        .then(response =>{
            console.log(response)
            setData(response.data.data)
            setComment(response.data.data.comment)
        

        })                                  
        .catch(function(orror){
            console.log(orror)
        })

    },[params.id])
    
    function getCmt(data){
        console.log(data) // BINH LUAN MOI

        // CONCAT
        setComment(prev => prev.concat(data))
        // => setComment
        
    }
    function handleReply(id){
        console.log(id)
        // setIDRELY(prev=> prev.concat(id))
        setIDRELY(id)
    }
      return (
        <section>
		<div className="container">
			<div className="row">
				
                    <div className="col-sm-9">
                        <div className="blog-post-area">
                            <h2 className="title text-center">Latest From our Blog</h2>
                            <div className="single-blog-post">
                                <h3>{data.title}</h3>
                                <div className='post-meta'>
                                    <ul>
                                        <li><i className='fa fa-user'></i>{data.name_user}</li>
                                        <li><i className='fa fa-clock-o'></i>{data.created_at}</li>
                                        <li><i className='fa fa-calendar'></i>{data.updated_at}</li>
                                    </ul>

                                </div>
                                <a href=''>
                                    <img src={`http://localhost:8080/laravel8/laravel8/public/upload/Blog/image/${data.image}`}
                                    alt=""
                                    />
                                    
                                </a>
                                  <div dangerouslySetInnerHTML={{ __html: data.content }} />
              
                              
                                <div className='pager-area'>
                                    <ul className='pager pull-right'>
                                    <li><a href="#">Pre</a></li>
									<li><a href="#">Next</a></li>
                                    </ul>
                                </div>

                            </div>

                        </div>
                        
					<div className="rating-area">
						<ul className="ratings">
							<li className="rate-this">Rate this item:</li>
							{/* <li>
								<i className="fa fa-star color"></i>
								<i className="fa fa-star color"></i>
								<i className="fa fa-star color"></i>
								<i className="fa fa-star"></i>
								<i className="fa fa-star"></i>
							</li> */}
                            <Rate blog_id={params.id} />

							<li className="color">(6 votes)</li>
						</ul>
						<ul className="tag">
							<li>TAG:</li>
							<li><a className="color" href="">Pink <span>/</span></a></li>
							<li><a className="color" href="">T-Shirt <span>/</span></a></li>
							<li><a className="color" href="">Girls</a></li>
						</ul>
					</div>
                    <div className="socials-share">
						<a href=""><img src="images/blog/socials.png" alt=""/></a>
					</div>
                     <ListComment1 listComment={comment} handleReply={handleReply} />

                        <Comment1 idBlog={params.id} getCmt={getCmt} idReply={idRely}  setIDRELY={setIDRELY} />

                    </div>
               
             
           
               </div>
               </div>
            </section>
      )

       


}
export default BlogDetail1;