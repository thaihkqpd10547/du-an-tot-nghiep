import { Link } from "react-router-dom";

function MenuAcc() {
    return (
        <section>
            <div className="col-sm-3">
                <div className="left-sidebar">
                    <h2>Account</h2>

                    <div className="panel-group category-products" id="accordian">

                        <div className="panel panel-default">
                            <div className="panel-heading">
                                <h4 className="panel-title">
                                    <Link to="./member/account/Account">Account</Link>
                                </h4>
                            </div>
                        </div>

                        <div className="panel panel-default">
                            <div className="panel-heading">
                                <h4 className="panel-title">
                                    <Link to="./member/account/Myproduct">My product</Link>
                                </h4>
                            </div>
                        </div>

                         <div className="panel panel-default">
                            <div className="panel-heading">
                                <h4 className="panel-title">
                                    <Link to="./member/account/Addproduct">Add product</Link>
                                </h4>
                            </div>
                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
}

export default MenuAcc;
