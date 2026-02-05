import React from 'react';
import { Navbar as BsNavbar, Nav, Container, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Navbar({ isAuthenticated, currentUser, onLogout }) {
  return (
    <BsNavbar bg="dark" variant="dark" sticky="top" expand="lg">
      <Container>
        <BsNavbar.Brand as={Link} to="/">
          🗳️ Online Voting System
        </BsNavbar.Brand>
        <BsNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BsNavbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            {isAuthenticated && currentUser?.is_admin && (
              <Nav.Link as={Link} to="/dashboard">Dashboard</Nav.Link>
            )}
            {isAuthenticated ? (
              <>
                <span className="navbar-text me-3 d-flex align-items-center">
                  Welcome, {currentUser?.username}
                </span>
                <Button 
                  variant="outline-light" 
                  onClick={onLogout}
                  size="sm"
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login">Login</Nav.Link>
                <Nav.Link as={Link} to="/register">Register</Nav.Link>
              </>
            )}
          </Nav>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
}

export default Navbar;
