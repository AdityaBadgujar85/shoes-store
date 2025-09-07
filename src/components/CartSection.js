import React, { useState, useEffect } from 'react';
import 'bootstrap-icons/font/bootstrap-icons.css';
import Classes from './CartSection.module.css';

function CartSection(props) {
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(function() {
    var total = 0;
    for (var i = 0; i < props.cartItems.length; i++) {
      var item = props.cartItems[i];
      var qty = item.quantity ? item.quantity : 1;
      total += item.price * qty;
    }
    setTotalPrice(total);
  }, [props.cartItems]);

  function increment(id) {
    var newCart = props.cartItems.slice();
    for (var i = 0; i < newCart.length; i++) {
      if (newCart[i].id === id) {
        if (!newCart[i].quantity) newCart[i].quantity = 1;
        newCart[i].quantity += 1;
        break;
      }
    }
    props.setCartItems(newCart);
  }
  function decrement(id) {
    var newCart = props.cartItems.slice();
    for (var i = 0; i < newCart.length; i++) {
      if (newCart[i].id === id) {
        if (!newCart[i].quantity) newCart[i].quantity = 1;
        if (newCart[i].quantity > 1) {
          newCart[i].quantity -= 1;
        } else {
          newCart.splice(i, 1);
        }
        break;
      }
    }
    props.setCartItems(newCart);
  }
  return (
    <div style={{ marginTop: '6rem', display: 'flex', flexDirection: 'column', justifyContent: 'flex-start' }}>
      <h1>
        Cart <i className="bi bi-cart3" style={{ fontSize: '2rem', color: 'black' }}></i>
      </h1>

      {props.cartItems.length === 0 ? (
        <p className={Classes['cart-p']}>No items in cart.</p>
      ) : (
        props.cartItems.map(function(item) {
          return (
            <div key={item.id} className={Classes.CartCard}>
              <img src={item.path} alt={item.productTitle} />
              <div className={Classes.productTitle}>
                <p>{item.productTitle}</p>
                <div className={Classes.priceAndbutton}>
                  <p>₹{item.price}/-</p>
                  <div className={Classes.counterName}>
                    <button onClick={function() { decrement(item.id); }}>-</button>
                    <p>{item.quantity ? item.quantity : 1}</p>
                    <button onClick={function() { increment(item.id); }}>+</button>
                  </div>
                </div>
              </div>
            </div>
          );
        })
      )}

      <h6>Total Price: ₹{totalPrice}/-</h6>
    </div>
  );
}

export default CartSection;
