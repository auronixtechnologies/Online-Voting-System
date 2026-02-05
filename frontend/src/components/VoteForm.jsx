import React, { useState } from 'react';
import { Form, Button, Alert } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { pollService } from '../services/pollService';

function VoteForm({ poll, onVoteSuccess }) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedOption) {
      setError('Please select an option');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await pollService.castVote(poll.id, { option_id: selectedOption });
      toast.success('Your vote has been recorded!');
      onVoteSuccess();
    } catch (err) {
      const errorMessage = err.response?.data?.detail || 'Failed to cast vote';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      {error && <Alert variant="danger">{error}</Alert>}

      <div className="mb-3">
        {poll.options?.map((option) => (
          <Form.Check
            key={option.id}
            type="radio"
            id={`option-${option.id}`}
            label={option.text}
            name="option"
            value={option.id}
            checked={selectedOption === option.id}
            onChange={(e) => setSelectedOption(Number(e.target.value))}
          />
        ))}
      </div>

      <Button 
        variant="primary" 
        type="submit" 
        disabled={loading || !selectedOption}
      >
        {loading ? 'Submitting...' : 'Cast Vote'}
      </Button>
    </Form>
  );
}

export default VoteForm;
