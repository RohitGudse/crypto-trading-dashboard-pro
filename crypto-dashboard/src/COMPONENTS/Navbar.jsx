import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav>
      <h2>Crypto App</h2>
      <Link to="/">Home</Link>
      <Link to="/dashboard">Market</Link>
      <Link to="/portfolio">Portfolio</Link>
    </nav>
  );
}