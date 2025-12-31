import { Order } from "../models/order.model.js";

// Save a new order
export const saveOrder = async (req, res) => {
  const { items, totalAmount, customerEmail, transactionId, status } = req.body;
  if (!items || !totalAmount || !customerEmail || !transactionId) {
    return res.status(400).json({ message: "Missing required order fields" });
  }
  try {
    const newOrder = new Order({
      items,
      totalAmount,
      customerEmail,
      transactionId,
      status: status || "Pending",
    });
    const savedOrder = await newOrder.save();
    res.status(201).json(savedOrder);
  } catch (error) {
    res.status(500).json({ message: "Failed to save order", error });
  }
};

// Get all orders
export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find();
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: "Failed to retrieve orders", error });
  }
};
