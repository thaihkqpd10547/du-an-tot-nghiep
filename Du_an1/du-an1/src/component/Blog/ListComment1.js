import React from "react";

function ListComment1(props) {
  const { listComment, handleReply } = props;

  return (
    <div className="response-area">
      {listComment?.length > 0 && <h2>{listComment.length} RESPONSES</h2>}

      <ul className="media-list">
        {listComment.map((parent, i1) => {
          if (parseInt(parent.id_comment) !== 0) return null;

          return (
            <li key={i1} className="media">
              <a className="pull-left" href="#">
                <img
                  className="media-object"
                  src={`http://localhost:8080/laravel8/laravel8/public/upload/user/avatar/${parent.image_user}`}
                  alt=""
                  width="80"
                />
              </a>

              <div className="media-body">
                <ul className="single-post-meta">
                  <li>
                    <i className="fa fa-user"></i> {parent.name_user}
                  </li>
                  <li>
                    <i className="fa fa-clock-o"></i> {parent.created_at}
                  </li>
                  <li>
                    <i className="fa fa-calendar"></i> {parent.updated_at}
                  </li>
                </ul>

                <p>{parent.comment}</p>

                <a
                  className="btn btn-warning btn-sm"
                  href="#"
                  onClick={() => handleReply(parent.id)}
                >
                  <i className="fa fa-reply"></i> Reply
                </a>
                <ul className="media-list">
                  {listComment.map((child, i2) => {
                    if (parseInt(child.id_comment) !== parseInt(parent.id))
                      return null;
                    return (
                      <li key={i2} className="media reply-comment mt-3">
                        <a className="pull-left" href="#">
                          <img
                            className="media-object"
                            src={`http://localhost:8080/laravel8/laravel8/public/upload/user/avatar/${child.image_user}`}
                            alt=""
                            width="70"
                          />
                        </a>

                        <div className="media-body">
                          <ul className="single-post-meta">
                            <li>
                              <i className="fa fa-user"></i> {child.name_user}
                            </li>
                            <li>
                              <i className="fa fa-clock-o"></i>
                              {child.created_at}
                            </li>
                            <li>
                              <i className="fa fa-calendar"></i>
                              {child.updated_at}
                            </li>
                          </ul>

                          <p>{child.comment}</p>

                          <a
                            className="btn btn-primary btn-sm"
                            href="#"
                            onClick={() => handleReply(child.id)}
                          >
                            <i className="fa fa-reply"></i> Reply
                          </a>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default ListComment1;
