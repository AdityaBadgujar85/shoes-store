import './App.css';
import NavBar from './components/NavBar';
import Products from './components/Products';
import CartSection from './components/CartSection';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Row, Col } from 'react-bootstrap';
import { useState } from 'react';

function App() {
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (product) => {
    setCartItems(prevItems => {
      const index = prevItems.findIndex(item => item.id === product.id);
      if (index !== -1) {
        const updatedItems = [...prevItems];
        updatedItems[index] = {
          ...updatedItems[index],
          quantity: (updatedItems[index].quantity || 1) + 1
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
      <Container fluid className='p-0'>
        <Row>
          <Col md={8}><Products onAddtoCart={handleAddToCart} /></Col>
          <Col md={4}><CartSection cartItems={cartItems} setCartItems={setCartItems} /></Col>
        </Row>
      </Container>
    </div>
  );
}

export default App;
