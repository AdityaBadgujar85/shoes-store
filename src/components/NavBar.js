import React from 'react';
import { Col,Row,Container,Navbar,NavLink,Nav } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

function NavBar() {
    return ( 
        <Container>
            <Row>
                <Col>
                  <Navbar bg="white" expand="sm" fixed='top' className='shadow-sm'>
                    <Container>
                        <Navbar.Brand>
                            <h1 style={{color:"black",fontFamily:'cursive'}}>ShoesStore</h1>
                        </Navbar.Brand>
                         <Navbar.Toggle aria-controls="main-navbar" />
                         <Navbar.Collapse id="main-navbar">
                        <Nav className='ms-auto'>
                                <NavLink href='#' className='text-black'>Home</NavLink>
                                <NavLink href='#' className='text-black'>Products</NavLink>
                                <NavLink href='#' className='text-black'>Categories</NavLink>
                                <NavLink href='#' className='text-black'>Contact</NavLink>
                            </Nav>
                            </Navbar.Collapse>
                    </Container>
                 </Navbar>
                </Col>
            </Row>
        </Container>
     );
}

export default NavBar;