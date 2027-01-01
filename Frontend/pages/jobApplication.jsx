import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Alert, Badge, Container, Form, Table } from "react-bootstrap";
import {
  getJobApplications,
  getResumeUrl,
  updateApplicationStatus,
} from "../src/services/JobPortalAxios";

const badgeBg = {
  Pending: "warning",
  Selected: "success",
  Rejected: "danger",
};

function JobApplications() {
  const { jobId } = useParams();
  const [job, setJob] = useState(null);
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    let active = true;
    getJobApplications(jobId)
      .then((res) => {
        if (!active) return;
        setJob(res.data.job || null);
        setApps(res.data.applications || []);
      })
      .catch((error) => {
        if (active) setErr(error.response?.data?.message || "Failed to load applications");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [jobId]);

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

  return (
    <Container className="py-4">
      <h3 className="fw-bold mb-1">
        Applicants {job ? `for ${job.title}` : ""}
      </h3>
      {job && (
        <p className="text-muted small mb-3">
          {job.company} • {job.location}
        </p>
      )}
      {msg && <Alert variant="success">{msg}</Alert>}
      {err && <Alert variant="danger">{err}</Alert>}

      {loading ? (
        <p className="text-muted">Loading applicants...</p>
      ) : apps.length === 0 ? (
        <Alert variant="info">No applications received for this job yet.</Alert>
      ) : (
        <Table bordered hover responsive className="bg-white">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Skills</th>
              <th>Resume</th>
              <th>Status</th>
              <th>Update</th>
            </tr>
          </thead>
          <tbody>
            {apps.map((a) => (
              <tr key={a._id}>
                <td>{a.candidate?.name || "N/A"}</td>
                <td>{a.candidate?.email || "-"}</td>
                <td>{a.candidate?.phone || "-"}</td>
                <td>{(a.candidate?.skills || []).join(", ") || "-"}</td>
                <td>
                  {a.resume ? (
                    <a href={getResumeUrl(a.resume)} target="_blank" rel="noreferrer">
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

export default JobApplications;
