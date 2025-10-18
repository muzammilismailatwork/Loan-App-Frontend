import { Link } from "react-router-dom";
import "./../styles/landing.css";

export default function Landing() {
  const categories = [
    { title: "Wedding Loans", desc: "Valima, Furniture, Food, Jahez", max: "5 Lakh", years: 3 },
    { title: "Home Construction", desc: "Structure, Finishing", max: "10 Lakh", years: 5 },
    { title: "Business Startup", desc: "Stall, Shop, Machinery", max: "10 Lakh", years: 5 },
    { title: "Education", desc: "University, Child Fees", max: "As Required", years: 4 }
  ];

  return (
    <div className="landing container">
      <h1>Qarze Hasana Loan Categories</h1>
      <div className="grid">
        {categories.map((c, i) => (
          <div key={i} className="card">
            <h2>{c.title}</h2>
            <p>{c.desc}</p>
            <p><b>Max:</b> {c.max}</p>
            <p><b>Period:</b> {c.years} years</p>
            <Link to="/calculator"><button>Calculate</button></Link>
          </div>
        ))}
      </div>
    </div>
  );
}
