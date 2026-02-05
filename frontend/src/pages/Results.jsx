import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Alert, Spinner, Button, Row, Col } from 'react-bootstrap';
import { toast } from 'react-toastify';
import ResultsChart from '../components/ResultsChart';
import { pollService } from '../services/pollService';

function Results({ currentUser }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [publishing, setPublishing] = useState(false);

  useEffect(() => {
    fetchResults();
    const interval = setInterval(fetchResults, 5000); // Refresh every 5 seconds
    return () => clearInterval(interval);
  }, [id]);

  const fetchResults = async () => {
    try {
      const data = await pollService.getResults(id);
      setResults(data);
      setError(null);
    } catch (err) {
      const errorMsg = err.response?.data?.detail || 'Failed to load results';
      setError(errorMsg);
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };

  const handlePublishResults = async () => {
    setPublishing(true);
    try {
      await pollService.publishResults(id);
      toast.success('Results published successfully!');
      fetchResults();
    } catch (err) {
      toast.error('Failed to publish results');
      console.error(err);
    } finally {
      setPublishing(false);
    }
  };

  if (loading && !results) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <Alert variant="warning" className="mt-4">
            <Alert.Heading>Results Not Yet Published</Alert.Heading>
            {error}
            <hr />
            <p className="mb-0">Admin will publish the results once the voting concludes.</p>
            <Button 
              variant="outline-primary" 
              className="mt-3"
              onClick={() => navigate('/')}
            >
              Back to Polls
            </Button>
          </Alert>
        </div>
      </div>
    );
  }

  if (!results) {
    return <Alert variant="warning">Results not found</Alert>;
  }

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <Card className="mt-4">
          <Card.Body>
            <Row className="align-items-center mb-4">
              <Col>
                <Card.Title>{results.title}</Card.Title>
              </Col>
              {currentUser?.is_admin && !results.published && (
                <Col md={4} className="text-end">
                  <Button 
                    variant="success" 
                    onClick={handlePublishResults}
                    disabled={publishing}
                  >
                    {publishing ? 'Publishing...' : '📢 Publish Results'}
                  </Button>
                </Col>
              )}
            </Row>

            {results.published ? (
              <Alert variant="success" className="mb-4">
                ✅ Results are now public
              </Alert>
            ) : currentUser?.is_admin ? (
              <Alert variant="info" className="mb-4">
                ℹ️ These results are only visible to you (admin). Click publish to make them public.
              </Alert>
            ) : null}
            
            <ResultsChart results={results} />

            <Button 
              variant="primary" 
              className="mt-4"
              onClick={() => navigate('/')}
            >
              Back to Polls
            </Button>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
}

export default Results;
