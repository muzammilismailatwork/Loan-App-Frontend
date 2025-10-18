import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./../../styles/form.css";

export default function AdminLogin(){
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [msg,setMsg]=useState("");
  const nav=useNavigate();

  const login=async e=>{
    e.preventDefault();
    try{
      const res=await axios.post("http://localhost:5000/api/admin/login",{email,password});
      localStorage.setItem("adminToken",res.data.token);
      nav("/admin/dashboard");
    }catch(err){setMsg("Login failed");}
  };

  return(
    <div className="container form-box">
      <h2>Admin Login</h2>
      <form onSubmit={login}>
        <label>Email</label>
        <input value={email} onChange={e=>setEmail(e.target.value)} />
        <label>Password</label>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button>Login</button>
      </form>
      <p>{msg}</p>
    </div>
  )
}
