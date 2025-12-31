import { useDispatch, useSelector } from "react-redux";
import { removeItem, updateQuantity } from "../../redux/app/cartSlice.js";
import "./Cart.css";
import { useNavigate } from "react-router-dom";
export default function Cart() {
  const { cartItems, totalAmount, totalQuantity } = useSelector(
    (state) => state.cart
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();
  return (
    <div className="container">
      <h1>Cart Page</h1>
      {cartItems.length !== 0 ? (
        <div className="">
          <ul className="cartItems-list">
            {cartItems.map((item) => (
              <li key={item._id} className="cart-item">
                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  <p>Price: &#8377;{item.price}</p>
                  <p>Quantity: {item.quantity}</p>
                </div>
                <div className="cart-item-btns">
                  <div className="increment-decrement-btns">
                    <button
                      onClick={() => {
                        dispatch(
                          updateQuantity({
                            id: item._id,
                            quantity: item.quantity - 1,
                          })
                        );
                      }}
                    >
                      -
                    </button>
                    <button
                      onClick={() => {
                        dispatch(
                          updateQuantity({
                            id: item._id,
                            quantity: item.quantity + 1,
                          })
                        );
                      }}
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => {
                      dispatch(removeItem(item._id));
                    }}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <div className="cart-summary">
            <div className="summary-details">
              <h3>Cart Summary</h3>
              <p>Total Items: {totalQuantity}</p>
              <p style={{ fontWeight: "bold" }}>
                Total Amount: &#8377;{Number(totalAmount).toFixed(2)}
              </p>
            </div>
            <button
              onClick={() => {
                navigate("/checkout");
              }}
              className="checkout-btn"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      ) : (
        <h3>No items in the cart</h3>
      )}
    </div>
  );
}
