import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";

function Placeholder({ title }) {
  return (
    <div className="panel">
      <h2>{title}</h2>
      <p className="muted">Coming in the next steps.</p>
    </div>
  );
}

export default function App() {
  return (
    <>
      <Navbar cartCount={0} user={null} onLogout={() => {}} />
      <main className="container">
        <Routes>
          <Route path="/" element={<Placeholder title="Products" />} />
          <Route path="/cart" element={<Placeholder title="Your cart" />} />
          <Route path="/checkout" element={<Placeholder title="Checkout" />} />
          <Route path="/orders" element={<Placeholder title="My orders" />} />
          <Route path="/login" element={<Placeholder title="Login" />} />
          <Route path="/register" element={<Placeholder title="Register" />} />
        </Routes>
      </main>
    </>
  );
}