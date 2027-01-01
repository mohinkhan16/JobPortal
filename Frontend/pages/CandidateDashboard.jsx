import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Alert, Button, Card, Col, Container, Row } from "react-bootstrap";
import { getMyApplications } from "../src/services/JobPortalAxios";

function CandidateDashboard() {
  const [apps, setApps] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    getMyApplications()
      .then((res) => setApps(res.data.applications || []))
      .catch((error) => setErr(error.response?.data?.message || "Failed to load dashboard"));
  }, []);

  const pending = apps.filter((a) => a.status === "Pending").length;
  const selected = apps.filter((a) => a.status === "Selected").length;

  return (
    <Container className="py-4">
      <h3 className="fw-bold mb-3">Candidate Dashboard</h3>
      {err && <Alert variant="danger">{err}</Alert>}
      <Row className="g-3 mb-4">
        <Col md={4}>
          <Card className="p-3 border-0 shadow-sm text-center">
            <h4 className="fw-bold mb-0">{apps.length}</h4>
            <div className="text-muted small">Total Applied</div>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="p-3 border-0 shadow-sm text-center">
            <h4 className="fw-bold text-warning mb-0">{pending}</h4>
            <div className="text-muted small">Pending</div>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="p-3 border-0 shadow-sm text-center">
            <h4 className="fw-bold text-success mb-0">{selected}</h4>
            <div className="text-muted small">Selected</div>
          </Card>
        </Col>
      </Row>
      <div className="d-flex flex-wrap gap-2">
        <Button as={Link} to="/jobs" variant="primary" size="sm">Browse Jobs</Button>
        <Button as={Link} to="/my-applications" variant="outline-primary" size="sm">My Applications</Button>
        <Button as={Link} to="/profile" variant="outline-secondary" size="sm">Profile & Resume</Button>
      </div>
    </Container>
  );
}

export default CandidateDashboard;
