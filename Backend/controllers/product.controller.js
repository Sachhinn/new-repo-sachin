import { raw } from "express";
import { Product } from "../models/product.model.js";
import { products } from "../constants/products.js";
export const getAllProducts = async (req, res) => {
  try {
    // const rawProducts = await Product.find();
    // const products = rawProducts.map((product) => ({
    //   ...product,
    //   price: Number(product.price),
    // }));
    
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: "Failed to retrieve products", error });
  }
};
export const createProduct = async (req, res) => {
  const { name, price, description, category, image } = req.body;
  if (!name || !price || !description || !category) {
    return res.status(400).json({ message: "Missing required fields" });
  }
  try {
    const newProduct = new Product({
      name,
      price,
      description,
      category,
      image,
    });
    await newProduct.save();
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ message: "Failed to create product", error });
  }
};
