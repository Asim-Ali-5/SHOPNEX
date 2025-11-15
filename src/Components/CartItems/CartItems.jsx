import React, { useContext } from "react";
import "./CartItems.css";
import { ShopContext } from "../../Context/ShopContext";
import remove_icon from "../Assets/cart_cross_icon.png";

const CartItems = () => {
  // safe defaults in case context is not ready
  const { all_product = [], cart = {}, removefromCart = () => {} } =
    useContext(ShopContext) || {};

  // guard: products not loaded yet
  if (!all_product || all_product.length === 0) {
    return <div className="cartitems">Loading products…</div>;
  }

  // gather only products that are in the cart (qty > 0)
  const itemsInCart = all_product.filter((p) => (cart[p.id] || 0) > 0);

  if (itemsInCart.length === 0) {
    return (
      <div className="cartitems">
        <h3>Your cart is empty</h3>
      </div>
    );
  }

  return (
    <div className="cartitems">
      <div className="cartitems-main">
        <p>Products</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>

      <hr />

      {itemsInCart.map((e) => {
        const qty = cart[e.id] || 0;
        const total = (e.new_price || 0) * qty;

        return (
          <div key={e.id}>
            <div className="cartitems-format">
              <img
                src={e.image}
                alt={e.name}
                className="cart-icn-product-icon"
              />
              <p>{e.name}</p>
              <p>${(e.new_price || 0).toFixed(2)}</p>
              <button className="cartitems-qualtity">{qty}</button>
              <p>${total.toFixed(2)}</p>
              <img
                src={remove_icon}
                onClick={() => removefromCart(e.id)}
                alt="Remove"
                style={{ cursor: "pointer" }}
              />
            </div>
            <hr />
          </div>
        );
      })}
    </div>
  );
};

export default CartItems;
