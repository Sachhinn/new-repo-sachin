import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";
export default function Navbar() {
  const { cartItems } = useSelector((state) => state.cart);
  const navigate = useNavigate();
  return (
    <nav>
      <h1 onClick={() => navigate("/")}>Branded Store</h1>
      <button onClick={() => navigate("/cart")}>
        Cart ({cartItems.length})
      </button>
    </nav>
  );
}
