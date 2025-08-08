import React, { useContext } from "react";
import { Product } from "../../Components/Product/Product";
import {
  ProductContext,
  type productType,
} from "../../context/productContext/ProductContext";

export const Shopping = () => {
  const { cart, total, handleRemoveItem } = useContext(ProductContext);
  return (
    <div>
      <h3>Shopping cart {cart.length} items</h3>

      {cart.map((item: productType) => {
        return (
          <ul className="cart" key={item.id}>
            <li>
              {item.name} - ${item.price}{" "}
            </li> <span>-</span><p>{item.quantity}</p><span>+</span>
            <button onClick={()=>{handleRemoveItem(item.id)}}>Remove</button>
          </ul>
        );
      })}
      <h3>Total: ${total}</h3>
    </div>
  );
};
