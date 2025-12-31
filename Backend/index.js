import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import { connectDB } from "./cofig/db.js";
import { getOrders, saveOrder } from "./controllers/order.controller.js";
import {
  createProduct,
  getAllProducts,
} from "./controllers/product.controller.js";
import { createCheckoutSession, webHook } from "./controllers/payment.controller.js";
dotenv.config({ quiet: true });
connectDB();
const app = express();

app.use(cors({ credentials: true, origin: "http://localhost:5173" }));
app.use(express.urlencoded({ extended: true }));
app.use(express.json({ 

    verify: (req, res, buf) => {
        req.rawBody = buf; 
    }
}));


//Routes::::
// Order Routes
app.get("/api/v1/orders", getOrders);
app.post("/api/v1/create-order", saveOrder);

// Product Routes
app.get("/api/v1/products", getAllProducts);
app.post("/api/v1/create-product", createProduct);
//payment Routes
app.post("/api/v1/create-checkout-session" , createCheckoutSession)
app.post("/api/v1/webhook" ,  express.raw({ type: 'application/json' }) , webHook)

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(process.env.PORT || 5000, () => {
  console.log(`Server is running on port ${process.env.PORT || 5000}`);
});
