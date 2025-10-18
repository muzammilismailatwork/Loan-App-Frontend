import { useState } from "react";
import axios from "axios";
import "./../styles/form.css";

export default function Register() {
  const [data, setData] = useState({ name: "", email: "", cnic: "" });
  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/users/register", data);
      setMsg("Registered! Check your email for password.");
    } catch (err) {
      setMsg(err.response?.data?.msg || "Error");
    }
  };

  return (
    <div className="container form-box">
      <h2>User Registration</h2>
      <form onSubmit={submit}>
        <label>Name</label>
        <input onChange={e=>setData({...data,name:e.target.value})}/>
        <label>Email</label>
        <input type="email" onChange={e=>setData({...data,email:e.target.value})}/>
        <label>CNIC</label>
        <input onChange={e=>setData({...data,cnic:e.target.value})}/>
        <button type="submit">Register</button>
      </form>
      <p>{msg}</p>
    </div>
  );
}
