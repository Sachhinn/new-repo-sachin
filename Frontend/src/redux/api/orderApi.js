import { createPaymentIntent } from "../../../../Backend/controllers/payment.controller";
import { apiSlice } from "../app/apiSlice";

export const orderApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getOrders: builder.query({
      query: () => "/orders",
    }),
    createOrder: builder.mutation({
      query: (orderData) => ({
        url: "/create-order",
        method: "POST",
        body: orderData,
      }),
    }),
  }),
});
export const { useGetOrdersQuery, useCreateOrderMutation } = orderApi;
