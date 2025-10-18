import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./../styles/form.css";

export default function LoanForm() {
  const [data, setData] = useState({
    category: "",
    subcategory: "",
    amount: "",
    period: "",
  });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setMsg("Please login first.");
        setLoading(false);
        return;
      }

      const res = await axios.post(
        "http://localhost:5000/api/loans/submit",
        data,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      // Success: Show message and redirect to slip page
      if (res.data.loan && res.data.appointment) {
        setMsg("Loan submitted successfully! Redirecting to your slip...");
        setTimeout(() => navigate("/slip"), 1500);
      } else {
        setMsg("Loan submitted, but no slip data received.");
      }
    } catch (err) {
      console.error(err);
      setMsg("Error submitting loan. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container form-box">
      <h2>Loan Request Form</h2>
      <form onSubmit={submit}>
        <label>Category</label>
        <select
          value={data.category}
          onChange={(e) => setData({ ...data, category: e.target.value })}
          required
        >
          <option value="">Select Category</option>
          <option value="Wedding Loan">Wedding Loan</option>
          <option value="Home Construction Loan">Home Construction Loan</option>
          <option value="Business Startup Loan">Business Startup Loan</option>
          <option value="Education Loan">Education Loan</option>
        </select>

        <label>Subcategory</label>
        <input
          value={data.subcategory}
          onChange={(e) => setData({ ...data, subcategory: e.target.value })}
          placeholder="e.g. Valima, Furniture, Shop Machinery"
          required
        />

        <label>Amount (PKR)</label>
        <input
          type="number"
          value={data.amount}
          onChange={(e) => setData({ ...data, amount: e.target.value })}
          required
        />

        <label>Period (Years)</label>
        <input
          type="number"
          value={data.period}
          onChange={(e) => setData({ ...data, period: e.target.value })}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit Loan Request"}
        </button>
      </form>
      {msg && <p style={{ marginTop: "15px", fontWeight: "500" }}>{msg}</p>}
    </div>
  );
}
