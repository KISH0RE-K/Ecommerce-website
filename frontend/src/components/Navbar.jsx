import { Link, NavLink, useNavigate } from "react-router-dom";

export default function Navbar({ cartCount, user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          MyShop
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/" end className="nav-link">
            Products
          </NavLink>
          <NavLink to="/cart" className="nav-link">
            Cart ({cartCount})
          </NavLink>

          {user ? (
            <>
              <NavLink to="/orders" className="nav-link">
                My orders
              </NavLink>
              <span className="nav-user">Hi, {user.fullName}</span>
              <button type="button" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="nav-link">
                Login
              </NavLink>
              <NavLink to="/register" className="nav-link">
                Register
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}