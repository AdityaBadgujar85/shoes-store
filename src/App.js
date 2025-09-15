import "./App.css";
import NavBar from "./components/NavBar";
import Products from "./components/Products";
import CartSection from "./components/CartSection";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col } from "react-bootstrap";
import { useState } from "react";

function App() {
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (product) => {
    setCartItems((prevItems) => {
      const index = prevItems.findIndex((item) => item.id === product.id);
      if (index !== -1) {
        const updatedItems = [...prevItems];
        updatedItems[index] = {
          ...updatedItems[index],
          quantity: (updatedItems[index].quantity || 1) + 1,
        };
        return updatedItems;
      } else {
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  };

  return (
    <div className="App">
      <NavBar />
      <Container fluid className="mb-5">
        <Row>
          <Col xs={12} md={4} className="order-1 order-md-2">
            <CartSection cartItems={cartItems} setCartItems={setCartItems} />
          </Col>
          <Col xs={12} md={8} className="order-2 order-md-1">
            <Products onAddtoCart={handleAddToCart} />
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default App;
