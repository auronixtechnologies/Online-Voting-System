import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { formatDistanceToNow, format } from 'date-fns';

function PollCard({ poll }) {
  const now = new Date();
  const endDate = new Date(poll.end_time);
  const isActive = poll.is_active && now < endDate;
  const hasEnded = now > endDate;

  return (
    <Card className="poll-card h-100">
      <Card.Body>
        <Card.Title>{poll.title}</Card.Title>
        <Card.Text className="text-muted">{poll.description}</Card.Text>
        
        <div className="mb-3">
          <span className={`poll-status ${isActive ? 'active' : 'closed'}`}>
            {isActive ? '🟢 Active' : hasEnded ? '🔴 Ended' : '⏳ Pending'}
          </span>
        </div>

        <div className="mb-2">
          <small className="text-muted d-block">
            <strong>Ends:</strong> {format(endDate, 'MMM dd, yyyy h:mm a')}
          </small>
          <small className="text-muted d-block">
            {isActive && `Closes in ${formatDistanceToNow(endDate)}`}
            {hasEnded && '✓ Closed'}
          </small>
        </div>

        <small className="text-muted d-block mb-3">
          {poll.options?.length || 0} Options • {formatDistanceToNow(new Date(poll.created_at))} ago
        </small>

        {isActive && (
          <Link to={`/poll/${poll.id}`} className="btn btn-vote me-2">
            Vote
          </Link>
        )}
        <Link to={`/results/${poll.id}`} className="btn btn-outline-secondary">
          {poll.published ? '📊 Results' : 'Results'}
        </Link>
      </Card.Body>
    </Card>
  );
}

export default PollCard;
