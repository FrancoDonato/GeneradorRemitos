import React from 'react';
import { Navbar, Container, Nav } from 'react-bootstrap';
import {styled} from 'styled-components';

const Navegador = styled.div`
width: 100%;
height: 15vh;
position: fixed;
margin-bottom: 2rem;
z-index: 1;
`

export default function MyNavbar() {
  return (
    <Navegador>

    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand href="#home">RemitosDN </Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link href="#home">Cargar</Nav.Link>
          </Nav>
      </Container>
    </Navbar>
    </Navegador>
    
  );
}