import { useState } from "react";
import "./Checkout.css";
import { loadStripe} from "@stripe/stripe-js";
import { useSelector } from "react-redux";
import { useCreateCheckoutSessionMutation } from "../../redux/api/paymentApi";
export default function Checkout() {
  const [email, setEmail] = useState("");
  const { cartItems, totalAmount } = useSelector(state=>state.cart)
  const [createCheckoutSession, { isLoading, error }] = useCreateCheckoutSessionMutation();

const makePayment = async () => {
    try {

      if(!email){
        alert("Plese enter your email address.")
        return;
      }
      const stripe = await loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY);
      const session = await createCheckoutSession({
        products: cartItems,
        totalAmount,
        email : email
      }).unwrap();
      const result = await stripe.redirectToCheckout({
        sessionId: session.id
      });
      
      if (result.error) {
        console.error("Stripe Checkout Error:", result.error);
      }

    } catch (error) {
      console.error("Payment Error:", error);

      if (error.response) {

        console.log(error.response.data);
        console.log(error.response.status);
      } else if (error.request) {

        console.log(error.request);
      } else {

        console.log('Error', error.message);
      }
    }

  };

  return (
    <div className="container">
      <h1>Checkout Page</h1>
        <label>
          Email:
          <input
            type="email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            required
          />
        </label>
        <button onClick={makePayment}>Complete Purchase</button>
    </div>
  );
}
