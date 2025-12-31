import mongoose from "mongoose";
const orderSchema = new mongoose.Schema({
  items: [
    {
      _id: { type: "String", required: true },
      name: { type: "String", required: true },
      price: { type: "Number", required: true },
      quantity: { type: "Number", required: true },
    },
  ],
  totalAmount: { type: "Number", required: true },
  status: {
    type: "String",
    enum: ["Pending", "Completed", "Failed"],
    default: "Pending",
  },
  customerEmail: { type: "String", required: true },
  transactionId: { type: "String", required: true },
});
export const Order = mongoose.model("Order", orderSchema);
