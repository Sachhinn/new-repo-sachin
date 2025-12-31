import { apiSlice } from "../app/apiSlice";

const paymentAPi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        createPaymentIntent: builder.mutation({
            query: (paymentData) => ({
                url: "/create-payment-intent",
                method: "POST",
                body: paymentData,
            }),
        }),
        createCheckoutSession: builder.mutation({
            query: (sessionData) => ({
                url: "/create-checkout-session",
                method: "POST",
                body: sessionData,
            }),
        }),
    }),
});
export const { useCreatePaymentIntentMutation, useCreateCheckoutSessionMutation } = paymentAPi;