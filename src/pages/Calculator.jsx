import { useState } from "react";
import "./../styles/form.css";

export default function Calculator() {
  const [amount, setAmount] = useState("");
  const [deposit, setDeposit] = useState("");
  const [years, setYears] = useState("");
  const [result, setResult] = useState(null);

  const handleCalc = () => {
    if (!amount || !deposit || !years) return;
    const loan = amount - deposit;
    const monthly = (loan / (years * 12)).toFixed(0);
    setResult({ loan, monthly });
  };

  return (
    <div className="container form-box">
      <h2>Loan Calculator</h2>
      <label>Loan Amount (PKR)</label>
      <input type="number" value={amount} onChange={e=>setAmount(e.target.value)} />
      <label>Initial Deposit</label>
      <input type="number" value={deposit} onChange={e=>setDeposit(e.target.value)} />
      <label>Loan Period (Years)</label>
      <input type="number" value={years} onChange={e=>setYears(e.target.value)} />
      <button onClick={handleCalc}>Calculate</button>
      {result && (
        <div className="calc-result">
          <p>Total Loan: {result.loan} PKR</p>
          <p>Estimated Monthly: {result.monthly} PKR</p>
        </div>
      )}
    </div>
  );
}
