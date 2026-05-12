import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar, Nav, Container, Button, NavDropdown } from 'react-bootstrap';

function Header({ user, setUser }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };

  return (
    <>
      <div style={{ backgroundColor: '#1a5c2a', color: 'white', fontSize: '13px' }}>
        <Container className="d-flex justify-content-between py-1">
          <span>Fresh from Farm to Your Doorstep</span>
          <span>Contact: support@farmersfriend.com | +91 98765 43210</span>
        </Container>
      </div>

      <Navbar bg="success" variant="dark" expand="lg" sticky="top" className="shadow-sm">
        <Container>
          <Navbar.Brand as={Link} to="/" className="fw-bold fs-4">
            Farmer's Friend
            <div style={{ fontSize: '11px', fontWeight: 'normal', lineHeight: '1' }}>
              Farm to Consumer Marketplace
            </div>
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="main-navbar" />
          <Navbar.Collapse id="main-navbar">
            <Nav className="me-auto">
              <Nav.Link as={Link} to="/">Home</Nav.Link>
              <Nav.Link as={Link} to="/products">Products</Nav.Link>
              {user?.role === 'farmer' && (
                <Nav.Link as={Link} to="/farmer-dashboard">Dashboard</Nav.Link>
              )}
              {user?.role === 'consumer' && (
                <Nav.Link as={Link} to="/consumer-dashboard">My Orders</Nav.Link>
              )}
              {user?.role === 'admin' && (
                <Nav.Link as={Link} to="/admin-dashboard">Admin</Nav.Link>
              )}
            </Nav>

            <Nav>
              {user ? (
                <NavDropdown title={`Welcome, ${user.name}`} align="end">
                  <NavDropdown.Item disabled>Role: {user.role}</NavDropdown.Item>
                  <NavDropdown.Divider />
                  {user.role === 'farmer' && (
                    <NavDropdown.Item as={Link} to="/farmer-dashboard">Dashboard</NavDropdown.Item>
                  )}
                  {user.role === 'consumer' && (
                    <NavDropdown.Item as={Link} to="/consumer-dashboard">My Orders</NavDropdown.Item>
                  )}
                  <NavDropdown.Item onClick={handleLogout} className="text-danger">Logout</NavDropdown.Item>
                </NavDropdown>
              ) : (
                <>
                  <Nav.Link as={Link} to="/login">Login</Nav.Link>
                  <Button as={Link} to="/register" variant="outline-light" size="sm" className="ms-2">
                    Register
                  </Button>
                </>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
}

export default Header;
