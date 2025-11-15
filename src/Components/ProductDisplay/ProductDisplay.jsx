import React, { useContext } from "react";
import "./ProductDisplay.css";
import star_icon from "../Assets/star_icon.png";
import star_dull_icon from "../Assets/star_dull_icon.png";
import { ShopContext } from "../../Context/ShopContext";

const ProductDisplay = (props) => {
  const { product } = props;
  const { addToCart } = useContext(ShopContext) || {};

  if (!product) return null; // guard

  return (
    <div className="productdisplay">
      <div className="productdisplay-left">
        <div className="productdisplay-img-list">
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
        </div>
        <div className="productdisplay-img">
          <img className="productdisplay-main-img" src={product.image} alt="" />
        </div>
      </div>

      <div className="productdisplay-right">
        <h1>{product.name}</h1>

        <div className="productdisplay-right-star">
          <img src={star_icon} alt="" />
          <img src={star_icon} alt="" />
          <img src={star_icon} alt="" />
          <img src={star_icon} alt="" />
          <img src={star_dull_icon} alt="" />
          <span>(4.0)</span>
        </div>

        <div className="productdisplay-right-prices">
          <div className="productdisplay-right-newprice">${product.new_price}</div>
          <div className="productdisplay-right-oldprice">${product.old_price}</div>

          <div className="productdisplay-right-description">
            Lightweight fabric. Perfect for summer days and casual outings. Designed for a relaxed fit, ensuring comfort throughout the day. Pair it with jeans or shorts for a laid-back look.
          </div>

          <div className="productdisplay-right-size">
            <h1>Select Size</h1>
            <div className="productdisplay-right-sizes">
              <div className="size-option">S</div>
              <div className="size-option">M</div>
              <div className="size-option">L</div>
              <div className="size-option">XL</div>
              <div className="size-option">XXL</div>
            </div>
          </div>

          <button onClick={() => addToCart?.(product.id)}>ADD TO CART</button>

          <p className="productdisplayright-category">
            Category: <span>{product.category}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductDisplay;
