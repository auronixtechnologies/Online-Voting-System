import React, { useState, useEffect } from 'react';
import { Row, Col, Spinner, Alert } from 'react-bootstrap';
import PollCard from '../components/PollCard';
import { pollService } from '../services/pollService';

function Home({ isAuthenticated }) {
  const [polls, setPolls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPolls();
  }, []);

  const fetchPolls = async () => {
    try {
      setLoading(true);
      const data = await pollService.getAllPolls();
      setPolls(data);
      setError(null);
    } catch (err) {
      setError('Failed to load polls');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="app-header">
        <div className="container">
          <h1>Welcome to Online Voting System</h1>
          <p>Participate in secure, fair, and transparent voting</p>
        </div>
      </div>

      {!isAuthenticated && (
        <Alert variant="info" className="mb-4">
          Please <a href="/login">login</a> or <a href="/register">register</a> to participate in polls.
        </Alert>
      )}

      {loading && (
        <div className="text-center">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
        </div>
      )}

      {error && <Alert variant="danger">{error}</Alert>}

      {!loading && polls.length === 0 && (
        <Alert variant="warning">No polls available at the moment.</Alert>
      )}

      {!loading && polls.length > 0 && (
        <Row xs={1} md={2} lg={3} className="g-4">
          {polls.map((poll) => (
            <Col key={poll.id}>
              <PollCard poll={poll} />
            </Col>
          ))}
        </Row>
      )}
    </div>
  );
}

export default Home;
