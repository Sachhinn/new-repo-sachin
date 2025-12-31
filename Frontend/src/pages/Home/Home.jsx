import "./Home.css";
import { useDispatch } from "react-redux";
import { addItem } from "../../redux/app/cartSlice.js";
import { toast } from "react-toastify";
import { useGetProductsQuery } from "../../redux/api/productApi.js";
import { useEffect } from "react";
export default function Home() {
  const dispatch = useDispatch();
  const { data: products } = useGetProductsQuery();
  const handleAddToCart = (product) => {
    dispatch(addItem({ ...product, quantity: 1 }));
    toast.success(`${product.name} added to cart!`);
  };
  useEffect(() => {
    console.log("Products: ", products)
    console.log(typeof Number(products?.price))
  }, [products]);
  return (
    <div className="container">
      <h1>Products</h1>
      <ul className="product-list">
        {products?.map((product) => (
          <li className="product-item" key={product._id}>
            <p>
              {product.name} - &#8377;{product.price}
            </p>
            <button onClick={() => handleAddToCart(product)}>
              Add to Cart
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
