import logo from './logo.svg';
import './App.css';
import NavBar from './components/NavBar';
import Products from './components/Products';
import CartSection from './components/CartSection';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Col,Row,Container } from 'react-bootstrap';
import { useState } from 'react';
function App() {
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (product) => {
    setCartItems(prevItems => [...prevItems, product]);
  };
  return (
    <div className="App">
      <NavBar/>
      <Container fluid className='p-0'>
        <Row>
          <Col md={8}>
             <Products onAddtoCart={handleAddToCart}/>
          </Col>
          <Col md={4}>
             <CartSection cartItems={cartItems} setCartItems={setCartItems}/>
          </Col>
        </Row>
      </Container>
      
    </div>
  );
}

export default App;
