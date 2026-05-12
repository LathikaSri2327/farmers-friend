import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form, Alert, Modal } from 'react-bootstrap';
import { feedbackService } from '../services/api';
import { useNavigate } from 'react-router-dom';

function StarRating({ value, onChange, readOnly }) {
  return (
    <div className="d-flex gap-1 mb-2">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          onClick={() => !readOnly && onChange(star)}
          style={{
            fontSize: '28px',
            cursor: readOnly ? 'default' : 'pointer',
            color: star <= value ? '#f5a623' : '#ccc',
            transition: 'color 0.2s'
          }}
        >
          &#9733;
        </span>
      ))}
    </div>
  );
}

function Feedback({ user }) {
  const [feedbacks, setFeedbacks] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [imageBase64, setImageBase64] = useState('');
  const [message, setMessage] = useState({ text: '', type: '' });
  const navigate = useNavigate();

  useEffect(() => { loadFeedbacks(); }, []);

  const loadFeedbacks = async () => {
    try {
      const { data } = await feedbackService.getAll();
      setFeedbacks(data);
    } catch (error) {
      console.error('Error loading feedbacks:', error);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setMessage({ text: 'Image size must be less than 2MB', type: 'danger' });
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
      setImageBase64(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) { navigate('/login'); return; }
    if (!comment.trim()) {
      setMessage({ text: 'Please write a comment', type: 'danger' });
      return;
    }
    try {
      await feedbackService.create({ rating, comment, image: imageBase64 });
      setMessage({ text: 'Feedback submitted successfully!', type: 'success' });
      setShowModal(false);
      setComment('');
      setRating(5);
      setImagePreview('');
      setImageBase64('');
      loadFeedbacks();
    } catch (error) {
      setMessage({ text: error.response?.data?.message || 'Failed to submit feedback', type: 'danger' });
    }
  };

  const avgRating = feedbacks.length
    ? (feedbacks.reduce((sum, f) => sum + f.rating, 0) / feedbacks.length).toFixed(1)
    : 0;

  return (
    <Container className="mt-5 mb-5">
      <Row className="align-items-center mb-4">
        <Col>
          <h2>Customer Feedback</h2>
          <p className="text-muted">See what our customers say about us</p>
        </Col>
        <Col className="text-end">
          {feedbacks.length > 0 && (
            <div className="me-3 d-inline-block text-center">
              <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#f5a623' }}>{avgRating}</div>
              <StarRating value={Math.round(avgRating)} readOnly />
              <small className="text-muted">{feedbacks.length} reviews</small>
            </div>
          )}
          <Button variant="success" onClick={() => {
            if (!user) { navigate('/login'); return; }
            setShowModal(true);
          }}>
            Write a Review
          </Button>
        </Col>
      </Row>

      {message.text && (
        <Alert variant={message.type} onClose={() => setMessage({ text: '', type: '' })} dismissible>
          {message.text}
        </Alert>
      )}

      {feedbacks.length === 0 ? (
        <Card className="text-center p-5">
          <p className="text-muted">No reviews yet. Be the first to share your experience!</p>
        </Card>
      ) : (
        <Row>
          {feedbacks.map((fb) => (
            <Col md={4} key={fb._id} className="mb-4">
              <Card className="h-100 shadow-sm">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <div>
                      <strong>{fb.name}</strong>
                      <div><small className="text-muted">{new Date(fb.createdAt).toLocaleDateString()}</small></div>
                    </div>
                    <StarRating value={fb.rating} readOnly />
                  </div>
                  <p className="text-muted" style={{ fontSize: '14px' }}>{fb.comment}</p>
                  {fb.image && (
                    <img
                      src={fb.image}
                      alt="feedback"
                      style={{ width: '100%', maxHeight: '180px', objectFit: 'cover', borderRadius: '6px' }}
                    />
                  )}
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Write a Review</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Your Rating</Form.Label>
              <div><StarRating value={rating} onChange={setRating} /></div>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Your Review</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                placeholder="Share your experience..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Upload Image (optional, max 2MB)</Form.Label>
              <Form.Control
                type="file"
                accept="image/*"
                onChange={handleImageChange}
              />
            </Form.Group>
            {imagePreview && (
              <div className="mb-3">
                <img
                  src={imagePreview}
                  alt="preview"
                  style={{ width: '100%', maxHeight: '200px', objectFit: 'cover', borderRadius: '6px' }}
                />
                <Button
                  variant="outline-danger"
                  size="sm"
                  className="mt-2"
                  onClick={() => { setImagePreview(''); setImageBase64(''); }}
                >
                  Remove Image
                </Button>
              </div>
            )}
            <Button variant="success" type="submit" className="w-100">Submit Review</Button>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
}

export default Feedback;
