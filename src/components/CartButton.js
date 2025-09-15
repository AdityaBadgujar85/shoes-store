import React from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Button } from "react-bootstrap";

function CartButton({ functn }) {
  return (
    <Button variant="dark" onClick={functn} size="sm" className="d-flex align-items-center gap-1 px-3 py-2 rounded-3 shadow-sm">
      <i className="bi bi-cart3"></i>
      <span className="fw-semibold">Add</span>
    </Button>
  );
}

export default CartButton;
