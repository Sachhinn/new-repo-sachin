import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home.jsx";
import Navbar from "./components/Navbar/Navbar.jsx";
import Cart from "./pages/Cart/Cart.jsx";
import Checkout from "./pages/Checkout/Checkout.jsx";
import { ToastContainer } from "react-toastify";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import SuccessPayment from "./pages/Checkout/SuccessPayment.jsx";
import CancelPayment from "./pages/Checkout/CancelPayment.jsx";
function App() {
  const stripePromise = loadStripe(
    "pk_test_51INXhWGNrrxt8mgsrRmHW0clzJW8ZwM3rdzP591nrpUdwbnuYhyXkIu1OKouCaNB6pNPCD3TqnnosROSXkiHmXJu00Lzt7NuWx"
  );
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route
          path="/checkout"
          element={
            <Elements stripe={stripePromise}>
              <Checkout />
            </Elements>
          }
        />
        <Route path="checkout/success" element={<SuccessPayment />} />
        <Route path="checkout/cancel" element={<CancelPayment />} />
        <Route path="/order-details" element={<h1>Hello World!</h1>} />
      </Routes>
      <ToastContainer position="top-center" autoClose={1000} />
    </>
  );
}

export default App;
