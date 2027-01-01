import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Alert, Button, Card, Col, Container, Row } from "react-bootstrap";
import { getMyJobs } from "../src/services/JobPortalAxios";

function RecruiterDashboard() {
  const [jobs, setJobs] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    getMyJobs()
      .then((res) => setJobs(res.data.jobs || []))
      .catch((error) => setErr(error.response?.data?.message || "Failed to load dashboard"));
  }, []);

  const totalApplicants = jobs.reduce((sum, j) => sum + (j.applicantCount || 0), 0);

  return (
    <Container className="py-4">
      <h3 className="fw-bold mb-3">Recruiter Dashboard</h3>
      {err && <Alert variant="danger">{err}</Alert>}
      <Row className="g-3 mb-4">
        <Col md={6}>
          <Card className="p-3 border-0 shadow-sm text-center">
            <h4 className="fw-bold mb-0">{jobs.length}</h4>
            <div className="text-muted small">Posted Jobs</div>
          </Card>
        </Col>
        <Col md={6}>
          <Card className="p-3 border-0 shadow-sm text-center">
            <h4 className="fw-bold text-primary mb-0">{totalApplicants}</h4>
            <div className="text-muted small">Total Applicants</div>
          </Card>
        </Col>
      </Row>
      <div className="d-flex flex-wrap gap-2">
        <Button as={Link} to="/recruiter/add-job" variant="primary" size="sm">Post New Job</Button>
        <Button as={Link} to="/recruiter/jobs" variant="outline-primary" size="sm">My Jobs</Button>
        <Button as={Link} to="/profile" variant="outline-secondary" size="sm">Company Profile</Button>
      </div>
    </Container>
  );
}

export default RecruiterDashboard;
