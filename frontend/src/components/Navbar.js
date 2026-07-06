import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{background:"#2E7D32",padding:"15px"}}>
      <h2 style={{color:"white"}}>AI Food Waste Redistribution</h2>

      <Link to="/" style={{color:"white",margin:"10px"}}>Home</Link>

      <Link to="/donate" style={{color:"white",margin:"10px"}}>Donate</Link>

      <Link to="/foods" style={{color:"white",margin:"10px"}}>Foods</Link>

      <Link to="/login" style={{color:"white",margin:"10px"}}>Login</Link>

      <Link to="/register" style={{color:"white",margin:"10px"}}>Register</Link>
    </nav>
  );
}

export default Navbar;