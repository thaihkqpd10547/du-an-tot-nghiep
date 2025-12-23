import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Update from "./Update";

function Account() {
   const navigate = useNavigate();

  useEffect(() => {
    const auth = localStorage.getItem("Auth");
    if (!auth) {
      navigate("/member/login-register");
    }
  }, [navigate]);
  

  return (
   
    <Update/>
  );
}

export default Account;
