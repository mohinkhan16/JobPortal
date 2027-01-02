import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Alert, Button, Card, Col, Container, Row } from "react-bootstrap";
import {
  getAdminUsers,
  getAllApplications,
  getAllJobs,
} from "../src/services/JobPortalAxios";

function AdminDashboard() {
  const [stats, setStats] = useState({
    users: 0,
    candidates: 0,
    recruiters: 0,
    admins: 0,
    jobs: 0,
    apps: 0,
    pending: 0,
    selected: 0,
    rejected: 0,
  });
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    let active = true;
    Promise.all([getAdminUsers(), getAllJobs(), getAllApplications()])
      .then(([uRes, jRes, aRes]) => {
        if (!active) return;
        const users = uRes.data.users || [];
        const jobs = jRes.data.jobs || [];
        const apps = aRes.data.applications || [];

        setStats({
          users: users.length,
          candidates: users.filter((u) => u.role === "candidate").length,
          recruiters: users.filter((u) => u.role === "recruiter").length,
          admins: users.filter((u) => u.role === "admin").length,
          jobs: jobs.length,
          apps: apps.length,
          pending: apps.filter((a) => a.status === "Pending").length,
          selected: apps.filter((a) => a.status === "Selected").length,
          rejected: apps.filter((a) => a.status === "Rejected").length,
        });
      })
      .catch((error) => {
        if (active) {
          setErr(error.response?.data?.message || "Failed to load dashboard");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <Container className="py-4">
      <h3 className="fw-bold mb-3">Admin Dashboard</h3>
      {err && <Alert variant="danger">{err}</Alert>}
      {loading ? (
        <p className="text-muted">Loading overview...</p>
      ) : (
        <>
          <Row className="g-3 mb-3">
            <Col md={4}>
              <Card className="p-3 border-0 shadow-sm text-center h-100">
                <h4 className="fw-bold mb-0">{stats.users}</h4>
                <div className="text-muted small mb-2">Total Users</div>
                <div className="small text-muted">
                  Candidates: {stats.candidates} • Recruiters: {stats.recruiters} • Admins: {stats.admins}
                </div>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="p-3 border-0 shadow-sm text-center h-100">
                <h4 className="fw-bold text-primary mb-0">{stats.jobs}</h4>
                <div className="text-muted small mb-2">Total Jobs</div>
                <div className="small text-muted">Active listings across platform</div>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="p-3 border-0 shadow-sm text-center h-100">
                <h4 className="fw-bold text-success mb-0">{stats.apps}</h4>
                <div className="text-muted small mb-2">Total Applications</div>
                <div className="small text-muted">
                  Pending: {stats.pending} • Selected: {stats.selected} • Rejected: {stats.rejected}
                </div>
              </Card>
            </Col>
          </Row>

          <div className="d-flex flex-wrap gap-2">
            <Button as={Link} to="/admin/users" variant="primary" size="sm">
              Manage Users
            </Button>
            <Button as={Link} to="/admin/jobs" variant="outline-primary" size="sm">
              Manage Jobs
            </Button>
            <Button
              as={Link}
              to="/admin/applications"
              variant="outline-primary"
              size="sm"
            >
              All Applications
            </Button>
            <Button as={Link} to="/profile" variant="outline-secondary" size="sm">
              Profile
            </Button>
          </div>
        </>
      )}
    </Container>
  );
}

export default AdminDashboard;
