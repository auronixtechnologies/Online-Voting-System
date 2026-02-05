import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form, Alert, Spinner, Badge } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { pollService } from '../services/pollService';
import { format } from 'date-fns';

function Dashboard() {
  const [polls, setPolls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [publishing, setPublishing] = useState({});
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    start_time: '',
    end_time: '',
    options: ['', '']
  });

  useEffect(() => {
    fetchPolls();
  }, []);

  const fetchPolls = async () => {
    try {
      setLoading(true);
      const data = await pollService.getAllPolls();
      setPolls(data);
    } catch (err) {
      toast.error('Failed to load polls');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...formData.options];
    newOptions[index] = value;
    setFormData(prev => ({
      ...prev,
      options: newOptions
    }));
  };

  const addOption = () => {
    setFormData(prev => ({
      ...prev,
      options: [...prev.options, '']
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const pollData = {
      title: formData.title,
      description: formData.description,
      start_time: new Date(formData.start_time).toISOString(),
      end_time: new Date(formData.end_time).toISOString(),
      options: formData.options
        .filter(opt => opt.trim() !== '')
        .map(opt => ({ text: opt }))
    };

    try {
      await pollService.createPoll(pollData);
      toast.success('Poll created successfully!');
      setFormData({
        title: '',
        description: '',
        start_time: '',
        end_time: '',
        options: ['', '']
      });
      setShowCreateForm(false);
      fetchPolls();
    } catch (err) {
      toast.error('Failed to create poll');
      console.error(err);
    }
  };

  const handlePublishResults = async (pollId) => {
    try {
      setPublishing(prev => ({ ...prev, [pollId]: true }));
      await pollService.publishResults(pollId);
      toast.success('Results published successfully!');
      fetchPolls();
    } catch (err) {
      toast.error('Failed to publish results');
      console.error(err);
    } finally {
      setPublishing(prev => ({ ...prev, [pollId]: false }));
    }
  };

  const getPollStatus = (poll) => {
    const now = new Date();
    const endTime = new Date(poll.end_time);
    
    if (now > endTime) {
      return { status: 'Ended', variant: 'danger' };
    }
    if (!poll.is_active) {
      return { status: 'Closed', variant: 'secondary' };
    }
    return { status: 'Active', variant: 'success' };
  };

  return (
    <Container className="mt-4">
      <Row className="mb-4">
        <Col>
          <h1>Admin Dashboard</h1>
          <p className="text-muted">Manage polls and view statistics</p>
        </Col>
        <Col md={3} className="d-flex align-items-center justify-content-end">
          <Button 
            variant="primary"
            onClick={() => setShowCreateForm(!showCreateForm)}
          >
            {showCreateForm ? 'Cancel' : 'Create New Poll'}
          </Button>
        </Col>
      </Row>

      {showCreateForm && (
        <Card className="mb-4">
          <Card.Body>
            <Card.Title>Create New Poll</Card.Title>
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Poll Title</Form.Label>
                <Form.Control
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleFormChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Description</Form.Label>
                <Form.Control
                  as="textarea"
                  name="description"
                  value={formData.description}
                  onChange={handleFormChange}
                  rows={3}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Start Time</Form.Label>
                <Form.Control
                  type="datetime-local"
                  name="start_time"
                  value={formData.start_time}
                  onChange={handleFormChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>End Time</Form.Label>
                <Form.Control
                  type="datetime-local"
                  name="end_time"
                  value={formData.end_time}
                  onChange={handleFormChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Options</Form.Label>
                {formData.options.map((option, index) => (
                  <Form.Control
                    key={index}
                    type="text"
                    value={option}
                    onChange={(e) => handleOptionChange(index, e.target.value)}
                    placeholder={`Option ${index + 1}`}
                    className="mb-2"
                  />
                ))}
                <Button variant="secondary" onClick={addOption} size="sm">
                  Add Option
                </Button>
              </Form.Group>

              <Button variant="success" type="submit">
                Create Poll
              </Button>
            </Form>
          </Card.Body>
        </Card>
      )}

      {loading ? (
        <div className="text-center">
          <Spinner animation="border" />
        </div>
      ) : (
        <Row xs={1} md={2} lg={3} className="g-4">
          {polls.map(poll => {
            const pollStatus = getPollStatus(poll);
            return (
              <Col key={poll.id}>
                <Card className="h-100 d-flex flex-column">
                  <Card.Body className="d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <Card.Title>{poll.title}</Card.Title>
                      <Badge bg={pollStatus.variant}>{pollStatus.status}</Badge>
                    </div>
                    <Card.Text className="text-muted">{poll.description}</Card.Text>
                    <small className="text-muted d-block mb-2">
                      Options: {poll.options?.length || 0}
                    </small>
                    <small className="text-muted d-block mb-2">
                      Ends: {format(new Date(poll.end_time), 'MMM dd, yyyy h:mm a')}
                    </small>
                    <div className="mb-2">
                      {poll.published ? (
                        <Badge bg="success">Results Published</Badge>
                      ) : (
                        <Badge bg="warning">Results Unpublished</Badge>
                      )}
                    </div>
                    <div className="mt-auto d-flex gap-2">
                      <Button variant="info" size="sm" className="flex-grow-1">
                        View Stats
                      </Button>
                      {!poll.published && (
                        <Button 
                          variant="success" 
                          size="sm" 
                          onClick={() => handlePublishResults(poll.id)}
                          disabled={publishing[poll.id]}
                          className="flex-grow-1"
                        >
                          {publishing[poll.id] ? '...' : '📢 Publish'}
                        </Button>
                      )}
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            );
          })}
        </Row>
      )}
    </Container>
  );
}

export default Dashboard;
