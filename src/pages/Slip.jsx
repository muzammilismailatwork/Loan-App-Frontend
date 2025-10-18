import { useEffect, useState } from "react";
import axios from "axios";
import "./../styles/slip.css";

export default function Slip() {
  const [loan, setLoan] = useState(null);
  const [appt, setAppt] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios
      .get("http://localhost:5000/api/loans/latest", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setLoan(res.data.loan);
        setAppt(res.data.appointment);
      })
      .catch(() => {});
  }, []);

  const handleDownload = () => {
    const el = document.getElementById("slip");
    const win = window.open("", "_blank");
    win.document.write(el.outerHTML);
    win.document.close();
    win.print();
  };

  if (!loan) return <div className="container"><h3>Loading slip…</h3></div>;

  return (
    <div className="container form-box">
      <div id="slip">
        <h2>Saylani Microfinance Loan Slip</h2>
        <img src={loan.qrCode} alt="QR" width="150" />
        <p><b>Token No:</b> {loan.tokenNumber || loan._id}</p>
        <p><b>Category:</b> {loan.category}</p>
        <p><b>Subcategory:</b> {loan.subcategory}</p>
        <p><b>Amount:</b> {loan.amount} PKR</p>
        {appt && (
          <>
            <h3>Appointment Details</h3>
            <p><b>Date:</b> {appt.date}</p>
            <p><b>Time:</b> {appt.time}</p>
            <p><b>Office:</b> {appt.office}</p>
          </>
        )}
      </div>
      <button onClick={handleDownload}>Download / Print Slip</button>
    </div>
  );
}
