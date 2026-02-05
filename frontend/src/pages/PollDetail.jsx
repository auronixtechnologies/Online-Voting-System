import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Alert, Spinner, Button } from 'react-bootstrap';
import { toast } from 'react-toastify';
import VoteForm from '../components/VoteForm';
import { pollService } from '../services/pollService';

function PollDetail({ currentUser }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [poll, setPoll] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hasVoted, setHasVoted] = useState(false);

  useEffect(() => {
    fetchPoll();
  }, [id]);

  const fetchPoll = async () => {
    try {
      setLoading(true);
      const data = await pollService.getPoll(id);
      setPoll(data);
      setError(null);
    } catch (err) {
      setError('Failed to load poll');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleVoteSuccess = () => {
    setHasVoted(true);
    setTimeout(() => {
      navigate(`/results/${id}`);
    }, 2000);
  };

  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" />
      </div>
    );
  }

  if (error) {
    return <Alert variant="danger">{error}</Alert>;
  }

  if (!poll) {
    return <Alert variant="warning">Poll not found</Alert>;
  }

  const isActive = new Date() >= new Date(poll.start_time) && 
                   new Date() <= new Date(poll.end_time);

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <Card className="mt-4">
          <Card.Body>
            <Card.Title>{poll.title}</Card.Title>
            <Card.Text>{poll.description}</Card.Text>

            {!isActive && (
              <Alert variant="warning">This poll is currently closed</Alert>
            )}

            {hasVoted && (
              <Alert variant="success">Vote recorded successfully! Redirecting...</Alert>
            )}

            {isActive && !hasVoted && (
              <VoteForm poll={poll} onVoteSuccess={handleVoteSuccess} />
            )}

            <Button 
              variant="secondary" 
              className="mt-3"
              onClick={() => navigate(`/results/${id}`)}
            >
              View Results
            </Button>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}

export default PollDetail;
