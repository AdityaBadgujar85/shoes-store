import React, { useState, useEffect } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Container, Row, Col, Button, Image } from "react-bootstrap";

function CartSection({ cartItems, setCartItems }) {
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    let total = 0;
    cartItems.forEach((item) => {
      const qty = item.quantity || 1;
      total += item.price * qty;
    });
    setTotalPrice(total);
  }, [cartItems]);

  function increment(id) {
    const newCart = [...cartItems];
    for (let i = 0; i < newCart.length; i++) {
      if (newCart[i].id === id) {
        newCart[i].quantity = (newCart[i].quantity || 1) + 1;
        break;
      }
    }
    setCartItems(newCart);
  }

  function decrement(id) {
    const newCart = [...cartItems];
    for (let i = 0; i < newCart.length; i++) {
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
    setCartItems(newCart);
  }

  return (
    <Container fluid style={{ marginTop: "6rem", paddingTop: "2rem" }}>
      <h2 className="mb-4">
        Cart{" "}
        <i className="bi bi-cart3" style={{ fontSize: "2rem", color: "black" }}></i>
      </h2>

      {cartItems.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        cartItems.map((item) => (
          <Row key={item.id} className="align-items-center border rounded-3 shadow-sm mb-3 p-2">
            <Col xs={4} md={3}>
              <Image src={item.path} alt={item.productTitle} className="rounded-3 w-100" style={{ height: "5rem", objectFit: "cover" }}/>
            </Col>
            <Col xs={5} md={6}>
              <h6 className="mb-1 text-truncate">{item.productTitle}</h6>
              <p className="mb-0 fw-semibold">₹{item.price}/-</p>
            </Col>
            <Col xs={3} md={3} className="d-flex align-items-center justify-content-end">
              <Button variant="outline-dark" size="sm" onClick={() => decrement(item.id)}> − </Button>
              <span className="mx-2 fw-semibold">{item.quantity || 1}</span>
              <Button variant="outline-dark" size="sm" onClick={() => increment(item.id)}> + </Button>
            </Col>
          </Row>
        ))
      )}

      <h6 className="mt-4">Total Price: ₹{totalPrice}/-</h6>
    </Container>
  );
}

export default CartSection;
