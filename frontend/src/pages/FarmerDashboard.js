import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Table, Modal, Form, Alert, Badge, Tabs, Tab } from 'react-bootstrap';
import { productService, orderService } from '../services/api';

function FarmerDashboard() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '', description: '', category: '', price: '', quantity: '', unit: 'kg'
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadProducts();
    loadOrders();
  }, []);

  const loadProducts = async () => {
    try {
      const { data } = await productService.getAll();
      setProducts(data);
    } catch (error) {
      console.error('Error loading products:', error);
    }
  };

  const loadOrders = async () => {
    try {
      const { data } = await orderService.getFarmerOrders();
      setOrders(data);
    } catch (error) {
      console.error('Error loading orders:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editMode) {
        await productService.update(currentProduct._id, formData);
        setMessage('Product updated successfully!');
      } else {
        await productService.create(formData);
        setMessage('Product added successfully!');
      }
      setShowModal(false);
      resetForm();
      loadProducts();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleEdit = (product) => {
    setCurrentProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      category: product.category,
      price: product.price,
      quantity: product.quantity,
      unit: product.unit
    });
    setEditMode(true);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await productService.delete(id);
        setMessage('Product deleted!');
        loadProducts();
      } catch (error) {
        setMessage('Delete failed');
      }
    }
  };

  const handleOrderStatus = async (orderId, status) => {
    try {
      await orderService.update(orderId, { status });
      setMessage(`Order marked as ${status}`);
      loadOrders();
    } catch (error) {
      setMessage('Status update failed');
    }
  };

  const resetForm = () => {
    setFormData({ name: '', description: '', category: '', price: '', quantity: '', unit: 'kg' });
    setEditMode(false);
    setCurrentProduct(null);
  };

  const getStatusBadge = (status) => {
    const variants = { pending: 'warning', confirmed: 'info', delivered: 'success', cancelled: 'danger' };
    return <Badge bg={variants[status]}>{status}</Badge>;
  };

  const getPaymentBadge = (status) => (
    <Badge bg={status === 'completed' ? 'success' : 'danger'}>
      {status === 'completed' ? 'Paid' : 'Unpaid'}
    </Badge>
  );

  const handleMarkPaid = async (orderId) => {
    try {
      await orderService.update(orderId, { paymentStatus: 'completed' });
      setMessage('Order marked as paid!');
      loadOrders();
    } catch (error) {
      setMessage('Failed to update payment');
    }
  };

  return (
    <Container className="mt-4">
      <Row className="mb-4">
        <Col><h2>Farmer Dashboard</h2></Col>
        <Col className="text-end">
          <Button variant="success" onClick={() => { resetForm(); setShowModal(true); }}>Add Product</Button>
        </Col>
      </Row>

      {message && <Alert variant="info" onClose={() => setMessage('')} dismissible>{message}</Alert>}

      <Tabs defaultActiveKey="products" className="mb-4">

        <Tab eventKey="products" title={`My Products (${products.length})`}>
          <Card>
            <Card.Body>
              <Table responsive>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product._id}>
                      <td>{product.name}</td>
                      <td>{product.category}</td>
                      <td>₹{product.price}/{product.unit}</td>
                      <td>{product.quantity} {product.unit}</td>
                      <td>
                        <Button size="sm" variant="primary" className="me-2" onClick={() => handleEdit(product)}>Edit</Button>
                        <Button size="sm" variant="danger" onClick={() => handleDelete(product._id)}>Delete</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Tab>

        <Tab eventKey="orders" title={`Incoming Orders (${orders.length})`}>
          <Card>
            <Card.Body>
              {orders.length === 0 ? (
                <p className="text-center text-muted">No orders yet</p>
              ) : (
                <Table responsive>
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Consumer</th>
                      <th>Phone</th>
                      <th>Product</th>
                      <th>Qty</th>
                      <th>Amount</th>
                      <th>Delivery Address</th>
                      <th>Order Status</th>
                      <th>Payment</th>
                      <th>Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      order.items.map((item, idx) => (
                        <tr key={`${order._id}-${idx}`}>
                          <td>{order._id.slice(-6)}</td>
                          <td>{order.consumer?.name}<br /><small>{order.consumer?.email}</small></td>
                          <td>{order.consumer?.phone || 'N/A'}</td>
                          <td>{item.product?.name}</td>
                          <td>{item.quantity} {item.product?.unit}</td>
                          <td>₹{item.price * item.quantity}</td>
                          <td><small>{order.deliveryAddress}</small></td>
                          <td>{getStatusBadge(order.status)}</td>
                          <td>
                            {getPaymentBadge(order.paymentStatus)}<br/>
                            <small className="text-muted">{order.paymentMethod?.toUpperCase()}</small>
                          </td>
                          <td><small>{new Date(order.createdAt).toLocaleDateString()}</small></td>
                          <td>
                            {order.status === 'pending' && (
                              <>
                                <Button size="sm" variant="success" className="me-1 mb-1" onClick={() => handleOrderStatus(order._id, 'confirmed')}>Confirm</Button>
                                <Button size="sm" variant="danger" onClick={() => handleOrderStatus(order._id, 'cancelled')}>Cancel</Button>
                              </>
                            )}
                            {order.status === 'confirmed' && (
                              <div className="d-flex flex-column gap-1">
                                <Button size="sm" variant="primary" onClick={() => handleOrderStatus(order._id, 'delivered')}>Mark Delivered</Button>
                                {order.paymentStatus !== 'completed' && (
                                  <Button size="sm" variant="success" onClick={() => handleMarkPaid(order._id)}>Mark Paid</Button>
                                )}
                              </div>
                            )}
                            {order.status === 'delivered' && order.paymentStatus !== 'completed' && (
                              <Button size="sm" variant="success" onClick={() => handleMarkPaid(order._id)}>Mark Paid</Button>
                            )}
                            {order.status === 'delivered' && order.paymentStatus === 'completed' && (
                              <span className="text-muted">—</span>
                            )}
                            {order.status === 'cancelled' && (
                              <span className="text-muted">—</span>
                            )}
                          </td>
                        </tr>
                      ))
                    ))}
                  </tbody>
                </Table>
              )}
            </Card.Body>
          </Card>
        </Tab>

      </Tabs>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{editMode ? 'Edit Product' : 'Add Product'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={2} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Category</Form.Label>
              <Form.Control type="text" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Price</Form.Label>
              <Form.Control type="number" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Quantity</Form.Label>
              <Form.Control type="number" value={formData.quantity} onChange={(e) => setFormData({ ...formData, quantity: e.target.value })} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Unit</Form.Label>
              <Form.Select value={formData.unit} onChange={(e) => setFormData({ ...formData, unit: e.target.value })}>
                <option value="kg">Kilogram</option>
                <option value="g">Gram</option>
                <option value="l">Liter</option>
                <option value="dozen">Dozen</option>
                <option value="piece">Piece</option>
              </Form.Select>
            </Form.Group>
            <Button variant="success" type="submit" className="w-100">{editMode ? 'Update' : 'Add'}</Button>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
}

export default FarmerDashboard;
