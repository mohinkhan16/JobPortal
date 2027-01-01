import { useEffect, useState } from "react";
import { Alert, Badge, Container, Table } from "react-bootstrap";
import { getMyApplications, getResumeUrl } from "../src/services/JobPortalAxios";

const badgeBg = {
  Pending: "warning",
  Selected: "success",
  Rejected: "danger",
};

function MyApplication() {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    getMyApplications()
      .then((res) => setApps(res.data.applications || []))
      .catch((error) => setErr(error.response?.data?.message || "Failed to load applications"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Container className="py-4">
      <h3 className="fw-bold mb-3">My Applications</h3>
      {err && <Alert variant="danger">{err}</Alert>}
      {loading ? (
        <p className="text-muted">Loading applications...</p>
      ) : apps.length === 0 ? (
        <Alert variant="info">You have not applied to any jobs yet.</Alert>
      ) : (
        <Table bordered hover responsive className="bg-white">
          <thead>
            <tr>
              <th>Job</th>
              <th>Company</th>
              <th>Location</th>
              <th>Salary</th>
              <th>Status</th>
              <th>Resume</th>
            </tr>
          </thead>
          <tbody>
            {apps.map((a) => (
              <tr key={a._id}>
                <td>{a.job?.title || "N/A"}</td>
                <td>{a.job?.company || "N/A"}</td>
                <td>{a.job?.location || "-"}</td>
                <td>{a.job?.salary || "-"}</td>
                <td>
                  <Badge bg={badgeBg[a.status] || "secondary"}>{a.status}</Badge>
                </td>
                <td>
                  {a.resume ? (
                    <a href={getResumeUrl(a.resume)} target="_blank" rel="noreferrer">
                      View PDF
                    </a>
                  ) : (
                    "-"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
}

export default MyApplication;
