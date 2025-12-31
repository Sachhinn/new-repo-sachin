import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useCreatePaymentIntentMutation } from '../../redux/api/paymentApi';

const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY);


export default function paymentScreen({cartItems}) {
    const [clientSecret, setClientSecret] = useState("");
    const {totalAmount} = useSelector((state) => state.cart);
    const [createPaymentIntent, {isLoading , error} ] = useCreatePaymentIntentMutation();

    return (
      <Elements options={{appearance:{theme:'stripe'}}} stripe={stripePromise}>
        {/* Payment component */}
         <div className="container">
              <p className="title">Please provide required details</p>
              <hr />
        
              <div className="form-box">
                <div className="input-box">
                  <label className="label" htmlFor="email">Email address*</label>
                  <br />
                  <input
                    className="input-field"
                    type="email"
                    placeholder='Enter your email address'
                    value={email}
                    onChange={handleEmailChange}
                    required
                  />
                </div>
        
                <button
                  className="next-btn"
                  onClick={() => makePayment()}
                  disabled={isLoading}
                >
                  Pay Now
                </button>
              </div>
            </div>
      </Elements>
    );
  };