import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./../styles/form.css";

export default function Login() {
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [msg,setMsg] = useState("");
  const navigate = useNavigate();

  const submit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/users/login",{email,password});
      localStorage.setItem("token",res.data.token);
      navigate("/dashboard");
    } catch(err){ setMsg(err.response?.data?.msg || "Login failed"); }
  };

  return (
    <div className="container form-box">
      <h2>User Login</h2>
      <form onSubmit={submit}>
        <label>Email</label>
        <input type="email" value={email} onChange={e=>setEmail(e.target.value)} />
        <label>Password</label>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button>Login</button>
      </form>
      <p>{msg}</p>
    </div>
  );
}
