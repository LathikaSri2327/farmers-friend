import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Badge, Modal, Form, Alert, ProgressBar } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { productService, orderService } from '../services/api';

function Products({ user }) {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [step, setStep] = useState(1); // 1: Order Details, 2: Payment, 3: Confirmation
  const [quantity, setQuantity] = useState(1);
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [upiId, setUpiId] = useState('');
  const [cardDetails, setCardDetails] = useState({ number: '', name: '', expiry: '', cvv: '' });
  const [message, setMessage] = useState({ text: '', type: 'info' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => { loadProducts(); }, []);

  const loadProducts = async () => {
    try {
      const { data } = await productService.getAll();
      setProducts(data);
    } catch (error) {
      console.error('Error loading products:', error);
    }
  };

  const handleOrderClick = (product) => {
    if (!user) { navigate('/login'); return; }
    if (user.role !== 'consumer') {
      setMessage({ text: 'Only consumers can place orders.', type: 'warning' });
      return;
    }
    setSelectedProduct(product);
    setQuantity(1);
    setAddress(user.address || '');
    setPaymentMethod('cod');
    setUpiId('');
    setCardDetails({ number: '', name: '', expiry: '', cvv: '' });
    setStep(1);
    setShowModal(true);
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (!address.trim()) {
        setMessage({ text: 'Please enter a delivery address', type: 'danger' });
        return;
      }
      setMessage({ text: '', type: 'info' });
      setStep(2);
    } else if (step === 2) {
      if (paymentMethod === 'upi' && !upiId.trim()) {
        setMessage({ text: 'Please enter your UPI ID', type: 'danger' });
        return;
      }
      if (paymentMethod === 'card' && (!cardDetails.number || !cardDetails.name || !cardDetails.expiry || !cardDetails.cvv)) {
        setMessage({ text: 'Please fill all card details', type: 'danger' });
        return;
      }
      setMessage({ text: '', type: 'info' });
      setStep(3);
    }
  };

  const handleOrder = async () => {
    setLoading(true);
    try {
      await orderService.create({
        items: [{ product: selectedProduct._id, quantity: Number(quantity), price: selectedProduct.price }],
        deliveryAddress: address,
        paymentMethod,
        paymentStatus: paymentMethod === 'cod' ? 'pending' : 'completed',
        upiTransactionId: paymentMethod === 'upi' ? upiId : undefined
      });
      setMessage({ text: 'Order placed successfully!', type: 'success' });
      setShowModal(false);
      loadProducts();
    } catch (error) {
      setMessage({ text: error.response?.data?.message || 'Order failed', type: 'danger' });
    }
    setLoading(false);
  };

  const totalAmount = selectedProduct ? selectedProduct.price * quantity : 0;

  const renderStep1 = () => (
    <>
      <h6 className="text-muted mb-3">Order Details</h6>
      <div className="bg-light p-3 rounded mb-3">
        <strong>{selectedProduct?.name}</strong>
        <div className="text-success">₹{selectedProduct?.price}/{selectedProduct?.unit}</div>
      </div>
      <Form.Group className="mb-3">
        <Form.Label>Quantity ({selectedProduct?.unit})</Form.Label>
        <Form.Control
          type="number" min="1" max={selectedProduct?.quantity}
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Delivery Address</Form.Label>
        <Form.Control
          as="textarea" rows={3}
          placeholder="Enter your full delivery address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
      </Form.Group>
      <div className="text-end fw-bold text-success fs-5">Total: ₹{totalAmount}</div>
    </>
  );

  const renderStep2 = () => (
    <>
      <h6 className="text-muted mb-3">Select Payment Method</h6>
      <div className="mb-3">
        {[
          { value: 'cod', label: 'Cash on Delivery', desc: 'Pay when you receive the order' },
          { value: 'upi', label: 'UPI', desc: 'Pay via UPI ID (GPay, PhonePe, Paytm)' },
          { value: 'card', label: 'Credit / Debit Card', desc: 'Pay securely with your card' },
          { value: 'netbanking', label: 'Net Banking', desc: 'Pay via your bank account' }
        ].map((method) => (
          <Card
            key={method.value}
            className={`mb-2 cursor-pointer ${paymentMethod === method.value ? 'border-success' : ''}`}
            style={{ cursor: 'pointer' }}
            onClick={() => setPaymentMethod(method.value)}
          >
            <Card.Body className="py-2 d-flex align-items-center">
              <Form.Check
                type="radio"
                checked={paymentMethod === method.value}
                onChange={() => setPaymentMethod(method.value)}
                className="me-3"
              />
              <div>
                <div className="fw-bold">{method.label}</div>
                <small className="text-muted">{method.desc}</small>
              </div>
            </Card.Body>
          </Card>
        ))}
      </div>

      {paymentMethod === 'upi' && (
        <Form.Group className="mb-3">
          <Form.Label>UPI ID</Form.Label>
          <Form.Control
            type="text" placeholder="example@upi"
            value={upiId}
            onChange={(e) => setUpiId(e.target.value)}
          />
        </Form.Group>
      )}

      {paymentMethod === 'card' && (
        <>
          <Form.Group className="mb-2">
            <Form.Label>Card Number</Form.Label>
            <Form.Control
              type="text" placeholder="1234 5678 9012 3456" maxLength="19"
              value={cardDetails.number}
              onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })}
            />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Cardholder Name</Form.Label>
            <Form.Control
              type="text" placeholder="Name on card"
              value={cardDetails.name}
              onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
            />
          </Form.Group>
          <Row>
            <Col>
              <Form.Group className="mb-2">
                <Form.Label>Expiry Date</Form.Label>
                <Form.Control
                  type="text" placeholder="MM/YY"
                  value={cardDetails.expiry}
                  onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                />
              </Form.Group>
            </Col>
            <Col>
              <Form.Group className="mb-2">
                <Form.Label>CVV</Form.Label>
                <Form.Control
                  type="password" placeholder="***" maxLength="3"
                  value={cardDetails.cvv}
                  onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                />
              </Form.Group>
            </Col>
          </Row>
        </>
      )}

      {paymentMethod === 'netbanking' && (
        <Form.Group className="mb-3">
          <Form.Label>Select Bank</Form.Label>
          <Form.Select>
            <option>State Bank of India</option>
            <option>HDFC Bank</option>
            <option>ICICI Bank</option>
            <option>Axis Bank</option>
            <option>Kotak Mahindra Bank</option>
            <option>Other</option>
          </Form.Select>
        </Form.Group>
      )}
    </>
  );

  const renderStep3 = () => (
    <>
      <h6 className="text-muted mb-3">Order Summary</h6>
      <table className="table table-sm">
        <tbody>
          <tr><td>Product</td><td><strong>{selectedProduct?.name}</strong></td></tr>
          <tr><td>Quantity</td><td>{quantity} {selectedProduct?.unit}</td></tr>
          <tr><td>Delivery Address</td><td>{address}</td></tr>
          <tr><td>Payment Method</td><td className="text-capitalize">
            {paymentMethod === 'cod' ? 'Cash on Delivery' :
             paymentMethod === 'upi' ? `UPI (${upiId})` :
             paymentMethod === 'card' ? 'Card' : 'Net Banking'}
          </td></tr>
          <tr className="table-success"><td><strong>Total Amount</strong></td><td><strong>₹{totalAmount}</strong></td></tr>
        </tbody>
      </table>
    </>
  );

  return (
    <Container className="mt-4">
      <h2 className="mb-4">Available Products</h2>
      {message.text && (
        <Alert variant={message.type} onClose={() => setMessage({ text: '', type: 'info' })} dismissible>
          {message.text}
        </Alert>
      )}

      <Row>
        {products.length === 0 && (
          <Col><p className="text-muted text-center">No products available yet.</p></Col>
        )}
        {products.map((product) => (
          <Col md={4} key={product._id} className="mb-4">
            <Card className="h-100">
              <Card.Body className="d-flex flex-column">
                <Card.Title>{product.name}</Card.Title>
                <Badge bg="secondary" className="mb-2 align-self-start">{product.category}</Badge>
                <Card.Text>{product.description}</Card.Text>
                <div className="mb-1">
                  <strong className="text-success fs-5">₹{product.price}/{product.unit}</strong>
                </div>
                <div className="mb-1">
                  <small className="text-muted">Available: {product.quantity} {product.unit}</small>
                </div>
                <div className="mb-3">
                  <small className="text-muted">Farmer: {product.farmer?.name}</small>
                </div>
                <Button
                  variant="success" className="mt-auto"
                  onClick={() => handleOrderClick(product)}
                  disabled={!product.available || product.quantity === 0}
                >
                  {product.quantity === 0 ? 'Out of Stock' : 'Order Now'}
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Modal show={showModal} onHide={() => setShowModal(false)} size="md">
        <Modal.Header closeButton>
          <Modal.Title>
            {step === 1 ? 'Order Details' : step === 2 ? 'Payment' : 'Confirm Order'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <ProgressBar className="mb-4">
            <ProgressBar variant="success" now={step === 1 ? 33 : step === 2 ? 66 : 100} />
          </ProgressBar>
          <div className="d-flex justify-content-between mb-3 text-muted small">
            <span className={step >= 1 ? 'text-success fw-bold' : ''}>1. Details</span>
            <span className={step >= 2 ? 'text-success fw-bold' : ''}>2. Payment</span>
            <span className={step >= 3 ? 'text-success fw-bold' : ''}>3. Confirm</span>
          </div>

          {message.text && <Alert variant={message.type}>{message.text}</Alert>}

          {step === 1 && renderStep1()}
          {step === 2 && renderStep2()}
          {step === 3 && renderStep3()}
        </Modal.Body>
        <Modal.Footer>
          {step > 1 && (
            <Button variant="outline-secondary" onClick={() => setStep(step - 1)}>Back</Button>
          )}
          <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
          {step < 3 ? (
            <Button variant="success" onClick={handleNextStep}>Next →</Button>
          ) : (
            <Button variant="success" onClick={handleOrder} disabled={loading}>
              {loading ? 'Placing Order...' : 'Place Order'}
            </Button>
          )}
        </Modal.Footer>
      </Modal>
    </Container>
  );
}

export default Products;
