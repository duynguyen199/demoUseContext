import React, { useContext } from "react";

import {
  ProductContext,
  type productType,
} from "../../context/productContext/ProductContext";
 
import "../../style/product.css"
 export const Product = () => {
  const {product,setProduct,handleAddToCart} = useContext(ProductContext);

  return (
    <div className="product">
      {product.map((item: productType) => (
        <div className="product-info" key={item.id} >
          <ul className="detail">
            <li >
              {item.name}  
            </li>
            <li>
                ${item.price}
            </li>
          </ul>
          <button onClick={()=>{handleAddToCart(item.id,item.name,item.price)}} className="product-button"> Add to cart</button>
        </div>
      ))}
    </div>
  );
};
