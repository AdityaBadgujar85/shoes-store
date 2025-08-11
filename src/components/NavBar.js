import React from 'react';
import { Col,Row,Container,Navbar,NavLink,Nav } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

function NavBar() {
    return ( 
        <Container>
            <Row>
                <Col>
                  <Navbar bg="dark" expand="sm" fixed='top'>
                    <Container>
                        <Navbar.Brand>
                            {/* <img src={require('')} alt="" /> */}
                            <h1 style={{color:"white"}}>ShoesStore</h1>
                        </Navbar.Brand>
                        <Nav className='ms-auto fw-bold'>
                                <NavLink href='#' className='text-white'>Home</NavLink>
                                <NavLink href='#' className='text-white'>Products</NavLink>
                                <NavLink href='#' className='text-white'>Categories</NavLink>
                                <NavLink href='#' className='text-white'>Contact</NavLink>
                            </Nav>
                    </Container>
                 </Navbar>
                </Col>
            </Row>
        </Container>
     );
}

export default NavBar;