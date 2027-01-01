import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Alert, Button, Card, Col, Container, Row } from "react-bootstrap";
import {
  getAdminUsers,
  getAllApplications,
  getAllJobs,
} from "../src/services/JobPortalAxios";

function AdminDashboard() {
  const [counts, setCounts] = useState({ users: 0, jobs: 0, apps: 0 });
  const [err, setErr] = useState("");

  useEffect(() => {
    Promise.all([getAdminUsers(), getAllJobs(), getAllApplications()])
      .then(([uRes, jRes, aRes]) => {
        setCounts({
          users: (uRes.data.users || []).length,
          jobs: (jRes.data.jobs || []).length,
          apps: (aRes.data.applications || []).length,
        });
      })
      .catch((error) => setErr(error.response?.data?.message || "Failed to load dashboard"));
  }, []);

  return (
    <Container className="py-4">
      <h3 className="fw-bold mb-3">Admin Dashboard</h3>
      {err && <Alert variant="danger">{err}</Alert>}
      <Row className="g-3 mb-4">
        <Col md={4}>
          <Card className="p-3 border-0 shadow-sm text-center">
            <h4 className="fw-bold mb-0">{counts.users}</h4>
            <div className="text-muted small">Total Users</div>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="p-3 border-0 shadow-sm text-center">
            <h4 className="fw-bold text-primary mb-0">{counts.jobs}</h4>
            <div className="text-muted small">Total Jobs</div>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="p-3 border-0 shadow-sm text-center">
            <h4 className="fw-bold text-success mb-0">{counts.apps}</h4>
            <div className="text-muted small">Total Applications</div>
          </Card>
        </Col>
      </Row>
      <div className="d-flex flex-wrap gap-2">
        <Button as={Link} to="/admin/users" variant="primary" size="sm">Manage Users</Button>
        <Button as={Link} to="/admin/applications" variant="outline-primary" size="sm">All Applications</Button>
      </div>
    </Container>
  );
}

export default AdminDashboard;
