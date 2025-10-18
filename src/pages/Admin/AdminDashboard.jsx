import { useEffect,useState } from "react";
import axios from "axios";
import "./../../styles/admin.css";

export default function AdminDashboard(){
  const [apps,setApps]=useState([]);

  useEffect(()=>{
    const token=localStorage.getItem("adminToken");
    axios.get("http://localhost:5000/api/admin/applications",
      {headers:{Authorization:`Bearer ${token}`}})
      .then(res=>setApps(res.data))
      .catch(()=>setApps([]));
  },[]);

  return(
    <div className="container">
      <h2>All Loan Applications</h2>
      <table className="admin-table">
        <thead><tr><th>User</th><th>Category</th><th>Amount</th><th>Status</th></tr></thead>
        <tbody>
          {apps.map((a,i)=>(
            <tr key={i}>
              <td>{a.userId?.name}</td>
              <td>{a.category}</td>
              <td>{a.amount}</td>
              <td>{a.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
