import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import productData from './productData';
import CartButton from './CartButton';

function Products(props) {
  return (
    <div>
      <Container fluid className="mt-5 pt-5">
        <Row className="justify-content-center">
          {productData.map(function(product) {
            return (
              <Col key={product.id} md={6} className="mb-4">
                <Card bg="dark" text="white" style={{ height: '33rem' }}>
                  <Card.Img variant="top" src={product.path} className="p-2 rounded-3" style={{ height: '20rem' }}/>
                  <Card.Body style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <Card.Title>{product.productTitle}</Card.Title>
                    <Card.Text>Price: ₹{product.price}/-</Card.Text>
                    <CartButton functn={function() { props.onAddtoCart(product); }} />
                  </Card.Body>
                </Card>
              </Col>
            );
          })}
        </Row>
      </Container>
    </div>
  );
}

export default Products;
