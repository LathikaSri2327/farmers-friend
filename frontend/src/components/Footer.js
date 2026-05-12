import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer style={{ backgroundColor: '#1a5c2a', color: 'white', marginTop: '60px' }}>
      <Container className="py-5">
        <Row>
          <Col md={4} className="mb-4">
            <h5 className="fw-bold mb-3">Farmer's Friend</h5>
            <p style={{ color: '#c8e6c9', fontSize: '14px' }}>
              A direct marketplace connecting farmers with consumers.
              Eliminating middlemen for fair pricing and fresh produce.
            </p>
            <p style={{ color: '#c8e6c9', fontSize: '13px' }}>
              support@farmersfriend.com<br />
              +91 98765 43210
            </p>
          </Col>

          <Col md={2} className="mb-4">
            <h6 className="fw-bold mb-3">Quick Links</h6>
            <ul className="list-unstyled" style={{ fontSize: '14px' }}>
              <li className="mb-1"><Link to="/" style={{ color: '#c8e6c9', textDecoration: 'none' }}>Home</Link></li>
              <li className="mb-1"><Link to="/products" style={{ color: '#c8e6c9', textDecoration: 'none' }}>Products</Link></li>
              <li className="mb-1"><Link to="/register" style={{ color: '#c8e6c9', textDecoration: 'none' }}>Register</Link></li>
              <li className="mb-1"><Link to="/login" style={{ color: '#c8e6c9', textDecoration: 'none' }}>Login</Link></li>
            </ul>
          </Col>

          <Col md={3} className="mb-4">
            <h6 className="fw-bold mb-3">For Farmers</h6>
            <ul className="list-unstyled" style={{ fontSize: '14px', color: '#c8e6c9' }}>
              <li className="mb-1">Register & List Products</li>
              <li className="mb-1">Manage Orders</li>
              <li className="mb-1">Direct Pricing</li>
              <li className="mb-1">Track Payments</li>
            </ul>
          </Col>

          <Col md={3} className="mb-4">
            <h6 className="fw-bold mb-3">For Consumers</h6>
            <ul className="list-unstyled" style={{ fontSize: '14px', color: '#c8e6c9' }}>
              <li className="mb-1">Browse Fresh Products</li>
              <li className="mb-1">Order Directly from Farmers</li>
              <li className="mb-1">Multiple Payment Options</li>
              <li className="mb-1">Track Your Orders</li>
            </ul>
          </Col>
        </Row>

        <hr style={{ borderColor: '#2e7d32' }} />

        <Row className="align-items-center">
          <Col md={6}>
            <p className="mb-0" style={{ color: '#c8e6c9', fontSize: '13px' }}>
              &copy; {new Date().getFullYear()} Farmer's Friend. All rights reserved.
            </p>
          </Col>
          <Col md={6} className="text-md-end">
            <p className="mb-0" style={{ color: '#c8e6c9', fontSize: '13px' }}>
              Built with React.js & Node.js | MongoDB Atlas
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
