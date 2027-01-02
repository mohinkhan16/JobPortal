import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Container, Card, Button, Form, Alert, Badge } from "react-bootstrap";
import { getJobById, applyJob } from "../src/services/JobPortalAxios";

function JobDetails() {
  const { id } = useParams();
  let user;
  try {
    user = JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    user = null;
  }
  const [job, setJob] = useState(null);
  const [resume, setResume] = useState(null);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    let active = true;
    getJobById(id)
      .then((res) => {
        if (active) setJob(res.data.job);
      })
      .catch((error) => {
        if (active) setErr(error.response?.data?.message || "Failed to load job details");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  const handleApply = async (e) => {
    e.preventDefault();
    setMsg("");
    setErr("");
    setApplying(true);
    try {
      const fd = new FormData();
      fd.append("jobId", id);
      if (resume) fd.append("resume", resume);
      const res = await applyJob(fd);
      setMsg(res.data.message);
    } catch (error) {
      setErr(error.response?.data?.message || "Apply failed");
    } finally {
      setApplying(false);
    }
  };

  if (loading) return <Container className="py-4">Loading...</Container>;
  if (!job) {
    return (
      <Container className="py-4" style={{ maxWidth: "650px" }}>
        <Alert variant="danger">{err || "Job not found"}</Alert>
      </Container>
    );
  }

  return (
    <Container className="py-4" style={{ maxWidth: "650px" }}>
      <Card className="p-4 shadow-sm border-0">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <h3 className="fw-bold mb-0">{job.title}</h3>
          <Badge bg="secondary">{job.jobType}</Badge>
        </div>
        <p className="text-muted">
          {job.company} | {job.location} | {job.salary} | Exp: {job.experience}
        </p>
        <p>{job.description}</p>
        {Array.isArray(job.skills) && job.skills.length > 0 && (
          <div className="mb-3 d-flex flex-wrap gap-1">
            {job.skills.map((s) => (
              <Badge bg="light" text="dark" className="border" key={s}>
                {s}
              </Badge>
            ))}
          </div>
        )}
        {msg && <Alert variant="success">{msg}</Alert>}
        {err && <Alert variant="danger">{err}</Alert>}
        {user?.role === "candidate" ? (
          <Form onSubmit={handleApply}>
            <Form.Label className="small text-muted">
              Optional: Upload a new PDF resume (uses your profile resume if left empty)
            </Form.Label>
            <Form.Control type="file" accept="application/pdf" className="mb-2" onChange={(e) => setResume(e.target.files[0])} />
            <Button type="submit" disabled={applying}>
              {applying ? "Submitting..." : "Apply Now"}
            </Button>
          </Form>
        ) : user?.role === "admin" ? (
          <div className="d-flex flex-wrap gap-2">
            <Button as={Link} to={`/admin/edit-job/${job._id}`} variant="warning" size="sm">
              Edit Job
            </Button>
            <Button as={Link} to={`/admin/job/${job._id}/applications`} variant="outline-primary" size="sm">
              View Applicants
            </Button>
          </div>
        ) : !user ? (
          <Button as={Link} to="/login" variant="outline-primary" size="sm">
            Login as Candidate to Apply
          </Button>
        ) : null}
      </Card>
    </Container>
  );
}

export default JobDetails;
