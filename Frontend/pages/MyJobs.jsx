import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Alert, Button, Container, Table } from "react-bootstrap";
import { getMyJobs, deleteJob } from "../src/services/JobPortalAxios";

function MyJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const load = () => {
    setLoading(true);
    setErr("");
    getMyJobs()
      .then((res) => setJobs(res.data.jobs || []))
      .catch((error) => setErr(error.response?.data?.message || "Failed to load jobs"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    let active = true;
    getMyJobs()
      .then((res) => {
        if (active) setJobs(res.data.jobs || []);
      })
      .catch((error) => {
        if (active) setErr(error.response?.data?.message || "Failed to load jobs");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const remove = async (id) => {
    setErr("");
    try {
      await deleteJob(id);
      load();
    } catch (error) {
      setErr(error.response?.data?.message || "Delete failed");
    }
  };

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="fw-bold mb-0">My Jobs</h3>
        <Button as={Link} to="/recruiter/add-job" size="sm" variant="primary">
          + Post Job
        </Button>
      </div>
      {err && <Alert variant="danger">{err}</Alert>}
      {loading ? (
        <p className="text-muted">Loading jobs...</p>
      ) : jobs.length === 0 ? (
        <Alert variant="info">You have not posted any jobs yet.</Alert>
      ) : (
        <Table bordered hover responsive className="bg-white">
          <thead>
            <tr>
              <th>Title</th>
              <th>Location</th>
              <th>Applicants</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((j) => (
              <tr key={j._id}>
                <td>{j.title}</td>
                <td>{j.location}</td>
                <td>{j.applicantCount || 0}</td>
                <td className="d-flex gap-2">
                  <Button as={Link} to={`/recruiter/job/${j._id}/applications`} size="sm">
                    Applicants
                  </Button>
                  <Button as={Link} to={`/recruiter/edit-job/${j._id}`} size="sm" variant="warning">
                    Edit
                  </Button>
                  <Button size="sm" variant="danger" onClick={() => remove(j._id)}>
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
}

export default MyJobs;
