import React, { useState, useEffect } from 'react';
import { Container, Table, Card, Badge } from 'react-bootstrap';
import { orderService } from '../services/api';

function ConsumerDashboard() {
  const [orders, setOrders] = useState([]);

  useEffect(() => { loadOrders(); }, []);

  const loadOrders = async () => {
    try {
      const { data } = await orderService.getAll();
      setOrders(data);
    } catch (error) {
      console.error('Error loading orders:', error);
    }
  };

  const getOrderStatusBadge = (status) => {
    const variants = { pending: 'warning', confirmed: 'info', delivered: 'success', cancelled: 'danger' };
    return <Badge bg={variants[status] || 'secondary'}>{status}</Badge>;
  };

  const getPaymentStatusBadge = (status) => (
    <Badge bg={status === 'completed' ? 'success' : 'danger'}>
      {status === 'completed' ? 'Paid' : 'Unpaid'}
    </Badge>
  );

  const getPaymentMethodLabel = (method) => {
    const labels = { cod: 'Cash on Delivery', upi: 'UPI', card: 'Card', netbanking: 'Net Banking' };
    return labels[method] || method;
  };

  return (
    <Container className="mt-4">
      <h2 className="mb-4">My Orders</h2>
      {orders.length === 0 ? (
        <Card><Card.Body className="text-center text-muted">No orders placed yet.</Card.Body></Card>
      ) : (
        <Card>
          <Card.Body>
            <Table responsive>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Order Status</th>
                  <th>Payment Method</th>
                  <th>Payment Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td>#{order._id.slice(-6).toUpperCase()}</td>
                    <td>
                      {order.items.map((item, idx) => (
                        <div key={idx}>{item.product?.name} × {item.quantity} {item.product?.unit}</div>
                      ))}
                    </td>
                    <td><strong>₹{order.totalAmount}</strong></td>
                    <td>{getOrderStatusBadge(order.status)}</td>
                    <td><small>{getPaymentMethodLabel(order.paymentMethod)}</small></td>
                    <td>{getPaymentStatusBadge(order.paymentStatus)}</td>
                    <td><small>{new Date(order.createdAt).toLocaleDateString()}</small></td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      )}
    </Container>
  );
}

export default ConsumerDashboard;
