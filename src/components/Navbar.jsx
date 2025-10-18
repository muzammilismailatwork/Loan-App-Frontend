import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import "./../styles/navbar.css";

export default function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if token and user info exist
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");
    if (token && userData) {
      setUser(JSON.parse(userData));
    } else {
      setUser(null);
    }
  }, [pathname]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  return (
    <nav className="nav">
      <div className="nav-logo" onClick={() => navigate("/")}>
        Saylani Microfinance
      </div>

      <div className="nav-links">
        <Link to="/" className={pathname === "/" ? "active" : ""}>Home</Link>
        <Link to="/calculator">Calculator</Link>

        {/* show only if logged in */}
        {user ? (
          <>
            <Link to="/loan">Apply Loan</Link>
            <Link to="/dashboard">Dashboard</Link>
            <span className="nav-user">Hi, {user.name}</span>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/register">Register</Link>
            <Link to="/login">Login</Link>
            <Link to="/admin">Admin</Link>
          </>
        )}
      </div>
    </nav>
  );
}
