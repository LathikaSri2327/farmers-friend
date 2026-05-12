import React, { useState, useEffect } from 'react';
import { Container, Form, Button, Card, Alert, Spinner } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../services/api';

function Login({ setUser }) {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setFormData({ email: '', password: '' });
    setError('');
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await authService.login(formData);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setUser(data.user);

      if (data.user.role === 'farmer') navigate('/farmer-dashboard');
      else if (data.user.role === 'consumer') navigate('/products');
      else if (data.user.role === 'admin') navigate('/admin-dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    }
    setLoading(false);
  };

  return (
    <Container className="mt-5 mb-5" style={{ maxWidth: '480px' }}>
      <Card className="shadow-sm">
        <Card.Body className="p-4">
          <h2 className="text-center mb-1 fw-bold" style={{ color: '#346739' }}>Welcome Back</h2>
          <p className="text-center text-muted mb-4">Login to your Farmer's Friend account</p>

          {error && <Alert variant="danger">{error}</Alert>}

          <Form onSubmit={handleSubmit} autoComplete="off">
            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Email Address</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                autoComplete="new-password"
                required
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label className="fw-semibold">Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                autoComplete="new-password"
                required
              />
            </Form.Group>

            <Button
              type="submit"
              className="w-100 py-2 fw-semibold"
              disabled={loading}
              style={{ backgroundColor: '#346739', borderColor: '#346739', fontSize: '16px' }}
            >
              {loading ? <><Spinner size="sm" className="me-2" />Logging in...</> : 'Login'}
            </Button>
          </Form>

          <hr className="my-3" />

          <div className="text-center">
            <span className="text-muted">Don't have an account? </span>
            <Link to="/register" style={{ color: '#346739', fontWeight: '600' }}>Register here</Link>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default Login;
