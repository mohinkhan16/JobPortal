import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Container, Card, Button, Row, Col } from "react-bootstrap";
import { getAllJobs } from "../src/services/JobPortalAxios";

function Jobs() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    getAllJobs().then((res) => setJobs(res.data.jobs || []));
  }, []);

  return (
    <Container className="py-4">
      <h3 className="mb-3">All Jobs</h3>
      {jobs.length === 0 && <p>No jobs found.</p>}
      <Row className="g-3">
        {jobs.map((job) => (
          <Col md={4} key={job._id}>
            <Card className="p-3 h-100">
              <h5>{job.title}</h5>
              <p className="text-muted mb-2">{job.company} - {job.location}</p>
              <p className="small">{job.salary} | {job.jobType}</p>
              <Button as={Link} to={`/jobs/${job._id}`} size="sm">View Details</Button>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Jobs;