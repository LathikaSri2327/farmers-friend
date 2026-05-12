import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Feedback from './Feedback';

function Home({ user }) {
  return (
    <Container className="mt-5">
      <Row className="text-center mb-5">
        <Col>
          <h1 className="display-4 text-success">Farmer's Friend</h1>
          <p className="lead">Connecting Farmers Directly with Consumers</p>
          <p className="text-muted">Fresh produce, fair prices, no middlemen</p>
        </Col>
      </Row>

      <Row className="mb-5">
        <Col md={4}>
          <Card className="h-100 text-center p-3">
            <Card.Body>
              <h3>For Farmers</h3>
              <p>List your products and sell directly to consumers at fair prices</p>
              <Button as={Link} to="/register" variant="success">Register as Farmer</Button>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="h-100 text-center p-3">
            <Card.Body>
              <h3>For Consumers</h3>
              <p>Buy fresh agricultural products directly from farmers</p>
              <Button as={Link} to="/register" variant="success">Register as Consumer</Button>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="h-100 text-center p-3">
            <Card.Body>
              <h3>Benefits</h3>
              <p>Transparent pricing, fresh products, support local farmers</p>
              <Button as={Link} to="/products" variant="success">Browse Products</Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <hr className="my-5" />
      <Feedback user={user} />

    </Container>
  );
}

export default Home;
