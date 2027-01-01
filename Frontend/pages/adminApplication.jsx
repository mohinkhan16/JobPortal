import { useEffect, useState } from "react";
import { Alert, Badge, Container, Table } from "react-bootstrap";
import { getAllApplications } from "../src/services/JobPortalAxios";

const badgeBg = {
  Pending: "warning",
  Selected: "success",
  Rejected: "danger",
};

function AdminApplications() {
  const [apps, setApps] = useState([]);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllApplications()
      .then((res) => setApps(res.data.applications || []))
      .catch((error) => setErr(error.response?.data?.message || "Failed to load applications"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Container className="py-4">
      <h3 className="fw-bold mb-3">All Applications</h3>
      {err && <Alert variant="danger">{err}</Alert>}
      {loading ? (
        <p className="text-muted">Loading applications...</p>
      ) : apps.length === 0 ? (
        <Alert variant="info">No applications found.</Alert>
      ) : (
        <Table bordered hover responsive className="bg-white">
          <thead>
            <tr>
              <th>Candidate</th>
              <th>Job</th>
              <th>Company</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {apps.map((a) => (
              <tr key={a._id}>
                <td>{a.candidate?.name || "N/A"}</td>
                <td>{a.job?.title || "N/A"}</td>
                <td>{a.job?.company || "N/A"}</td>
                <td>
                  <Badge bg={badgeBg[a.status] || "secondary"}>{a.status}</Badge>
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
