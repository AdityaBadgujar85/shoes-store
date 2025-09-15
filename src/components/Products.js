import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import productData from "./productData";
import CartButton from "./CartButton";

function Products({ onAddtoCart }) {
  return (
    <Container fluid className="pt-4" style={{marginTop:'6rem'}}>
      <Row className="g-4 justify-content-center">
        {productData.map((product) => (
          <Col key={product.id} sm={6} md={6}>
            <Card className="shadow-sm h-100 border-0 rounded-4">
              <Card.Img variant="top" src={product.path}className="rounded-top-4" style={{height: "220px", objectFit: "cover", }}/>
              <Card.Body className="d-flex flex-column">
                <Card.Title className="fs-6 fw-semibold text-truncate">
                  {product.productTitle}
                </Card.Title>
                <div className="d-flex justify-content-between align-items-center mt-auto">
                  <Card.Text className="text-dark mb-0">
                    ₹{product.price}
                  </Card.Text>
                  <CartButton functn={() => onAddtoCart(product)} />
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Products;
