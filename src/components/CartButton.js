import React from 'react';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { Button } from 'react-bootstrap';

function CartButton(props) {
  return ( 
    <div>
      <Button 
        variant='primary' 
        style={{ width: '80%' }} 
        onClick={() => props.functn()}
      >
        <p style={{ fontSize: '1rem' }}>
          Add to Cart <i className="bi bi-cart3" style={{ fontSize: '1.5rem', color: 'white' }}></i>
        </p>
      </Button>
    </div>
  );
}

export default CartButton;
