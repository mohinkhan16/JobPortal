import { useEffect, useState } from "react";
import {
  Alert,
  Badge,
  Col,
  Container,
  Form,
  Row,
  Table,
} from "react-bootstrap";
import {
  getAllApplications,
  getResumeUrl,
  updateApplicationStatus,
} from "../src/services/JobPortalAxios";

const badgeBg = {
  Pending: "warning",
  Selected: "success",
  Rejected: "danger",
};

function AdminApplications() {
  const [apps, setApps] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getAllApplications()
      .then((res) => {
        if (active) setApps(res.data.applications || []);
      })
      .catch((error) => {
        if (active) {
          setErr(error.response?.data?.message || "Failed to load applications");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleStatusChange = async (appId, status) => {
    setMsg("");
    setErr("");
    try {
      await updateApplicationStatus(appId, status);
      setApps((prev) =>
        prev.map((a) => (a._id === appId ? { ...a, status } : a))
      );
      setMsg("Application status updated!");
    } catch (error) {
      setErr(error.response?.data?.message || "Status update failed");
    }
  };

  const query = search.trim().toLowerCase();
  const filteredApps = apps.filter((a) => {
    if (statusFilter && a.status !== statusFilter) return false;
    if (!query) return true;
    return (
      (a.candidate?.name || "").toLowerCase().includes(query) ||
      (a.candidate?.email || "").toLowerCase().includes(query) ||
      (a.job?.title || "").toLowerCase().includes(query) ||
      (a.job?.company || "").toLowerCase().includes(query)
    );
  });

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="fw-bold mb-0">All Applications</h3>
        <span className="text-muted small">
          Showing {filteredApps.length} of {apps.length}
        </span>
      </div>

      <Row className="g-2 mb-3">
        <Col md={8}>
          <Form.Control
            placeholder="Search candidate, email, job title, or company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Col>
        <Col md={4}>
          <Form.Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Selected">Selected</option>
            <option value="Rejected">Rejected</option>
          </Form.Select>
        </Col>
      </Row>

      {msg && <Alert variant="success">{msg}</Alert>}
      {err && <Alert variant="danger">{err}</Alert>}

      {loading ? (
        <p className="text-muted">Loading applications...</p>
      ) : filteredApps.length === 0 ? (
        <Alert variant="info">No applications found.</Alert>
      ) : (
        <Table bordered hover responsive className="bg-white align-middle">
          <thead>
            <tr>
              <th>Candidate</th>
              <th>Contact</th>
              <th>Job</th>
              <th>Company</th>
              <th>Resume</th>
              <th>Status</th>
              <th>Update</th>
            </tr>
          </thead>
          <tbody>
            {filteredApps.map((a) => (
              <tr key={a._id}>
                <td>{a.candidate?.name || "N/A"}</td>
                <td className="small">
                  <div>{a.candidate?.email || "-"}</div>
                  <div className="text-muted">{a.candidate?.phone || "-"}</div>
                </td>
                <td>
                  <div>{a.job?.title || "N/A"}</div>
                  {a.job?.jobType && (
                    <Badge bg="light" text="dark" className="border">
                      {a.job.jobType}
                    </Badge>
                  )}
                </td>
                <td>
                  <div>{a.job?.company || "N/A"}</div>
                  {a.job?.location && (
                    <div className="text-muted small">{a.job.location}</div>
                  )}
                </td>
                <td>
                  {a.resume ? (
                    <a
                      href={getResumeUrl(a.resume)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View PDF
                    </a>
                  ) : (
                    "-"
                  )}
                </td>
                <td>
                  <Badge bg={badgeBg[a.status] || "secondary"}>{a.status}</Badge>
                </td>
                <td style={{ minWidth: "140px" }}>
                  <Form.Select
                    size="sm"
                    value={a.status}
                    onChange={(e) => handleStatusChange(a._id, e.target.value)}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Selected">Selected</option>
                    <option value="Rejected">Rejected</option>
                  </Form.Select>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
}

export default AdminApplications;
