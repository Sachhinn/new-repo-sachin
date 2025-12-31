import Stripe from "stripe";
import { Order } from "../models/order.model.js";

export const createCheckoutSession = async (req, res) => {
  try {
    console.log(req.body);
    const { products, email, totalAmount } = req.body;
    console.log(`${products} ${email} ${totalAmount}`);
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const lineItems = products.map((product) => ({
      price_data: {
        currency: "inr",
        product_data: {
          name: product.name,
        },
        unit_amount: product.price * 100,
      },
      quantity: 1,
    }));
    console.log(process.env.STRIPE_SECRET_KEY);
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
      success_url: "http://localhost:5173/cart-items/checkout/success",
      cancel_url: "http://localhost:5173/cart-items/checkout/cancel",
      metadata: {
        email,
        total_amount: totalAmount,
        order_date: new Date().toISOString(),
      },
    });

    const preliminaryOrder = new Order({
      customerEmail: email,
      items: products,
      totalAmount,
      transactionId: session.id,
      created_at: new Date(),
    });

    await preliminaryOrder.save();

    res.json({
      id: session.id,
      sessionUrl: session.url,
    });
  } catch (error) {
    console.error("Checkout Session Error:", error);
    res.status(500).json({ error: error.message });
  }
};
export const webHook = async (req, res) => {
  console.log("Webhook Endpoint Triggered");

  const sig = req.headers["stripe-signature"];
  let event;

  try {
    // Verify webhook signature using the raw body
    event = stripe.webhooks.constructEvent(
      req.rawBody,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );

    console.log(`Received Webhook Event: ${event.type}`);

    switch (event.type) {
      case "checkout.session.completed":
        const session = event.data.object;
        await handleSuccessfulPayment(session);
        break;

      case "payment_intent.succeeded":
        const paymentIntent = event.data.object;
        await handlePaymentIntentSuccess(paymentIntent);
        break;

      case "checkout.session.async_payment_failed":
      case "payment_intent.payment_failed":
        const failedSession = event.data.object;
        await handleFailedPayment(failedSession);
        break;

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    res.json({ received: true });
  } catch (err) {
    console.error("Webhook Verification Error:", err);
    res.status(400).send(`Webhook Error: ${err.message}`);
  }
};

async function handleSuccessfulPayment(session) {
  try {
    console.log("Processing Successful Checkout Session");

    const paymentIntent = await stripe.paymentIntents.retrieve(
      session.payment_intent
    );

    const order = await Order.findOneAndUpdate(
      { session_id: session.id },
      {
        payment_status: "succeeded",
        transaction_id: paymentIntent.id,
        payment_method: paymentIntent.payment_method_types[0],
        completed_at: new Date(),
        payment_details: {
          amount_received: paymentIntent.amount_received / 100,
          currency: paymentIntent.currency,
          payment_method: paymentIntent.payment_method_types[0],
        },
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!order) {
      console.warn(`No order found for session: ${session.id}`);
    }

    console.log("Checkout Session Updated Successfully");
  } catch (error) {
    console.error("Successful Payment Webhook Error:", error);
  }
}

// Helper function for payment intent success
async function handlePaymentIntentSuccess(paymentIntent) {
  try {
    console.log("Processing Payment Intent Success");

    const order = await Order.findOneAndUpdate(
      { transaction_id: paymentIntent.id },
      {
        payment_status: "succeeded",
        payment_details: {
          amount_received: paymentIntent.amount_received / 100,
          currency: paymentIntent.currency,
          payment_method: paymentIntent.payment_method_types[0],
        },
        completed_at: new Date(),
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!order) {
      console.warn(`No order found for payment intent: ${paymentIntent.id}`);
    }

    console.log("Payment Intent Updated Successfully");
  } catch (error) {
    console.error("Payment Intent Success Webhook Error:", error);
  }
}

// Helper function for failed payment
async function handleFailedPayment(session) {
  try {
    console.log("Processing Failed Payment");

    const paymentIntent = await stripe.paymentIntents.retrieve(
      session.payment_intent || session.id
    );

    const order = await Order.findOneAndUpdate(
      {
        $or: [{ session_id: session.id }, { transaction_id: paymentIntent.id }],
      },
      {
        payment_status: "failed",
        transaction_id: paymentIntent.id,
        completed_at: new Date(),
        payment_details: {
          failure_reason:
            paymentIntent.last_payment_error?.message || "Payment failed",
          error_code: paymentIntent.last_payment_error?.code,
          failure_type: paymentIntent.last_payment_error?.type,
        },
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!order) {
      console.warn(`No order found for failed payment: ${session.id}`);
    }

    console.log("Failed Payment Updated Successfully");
  } catch (error) {
    console.error("Failed Payment Webhook Error:", error);
  }
}
