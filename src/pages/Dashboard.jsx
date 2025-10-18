import { useEffect,useState } from "react";
import axios from "axios";
import "./../styles/dashboard.css";

export default function Dashboard(){
  const [loans,setLoans]=useState([]);

  useEffect(()=>{
    axios.get("http://localhost:5000/api/loans")
      .then(res=>setLoans(res.data||[]))
      .catch(()=>setLoans([]));
  },[]);

  return(
    <div className="container">
      <h2>Your Loan Applications</h2>
      <div className="grid">
        {loans.map((l,i)=>(
          <div key={i} className="loan-card">
            <h3>{l.category}</h3>
            <p>Status: {l.status}</p>
            <p>Amount: {l.amount}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
