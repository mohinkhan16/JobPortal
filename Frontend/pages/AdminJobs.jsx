import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Alert,
  Badge,
  Button,
  Col,
  Container,
  Form,
  Row,
  Table,
} from "react-bootstrap";
import { deleteAdminJob, getAllJobs } from "../src/services/JobPortalAxios";

const JOB_TYPES = [
  "Full-Time",
  "Part-Time",
  "Internship",
  "Remote",
  "Contract",
];

function AdminJobs() {
  const [jobs, setJobs] = useState([]);
  const [filters, setFilters] = useState({
    search: "",
    location: "",
    jobType: "",
  });
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");

  const fetchJobs = useCallback(async (activeFilters) => {
    const params = {};
    if (activeFilters.search.trim()) params.search = activeFilters.search.trim();
    if (activeFilters.location.trim()) params.location = activeFilters.location.trim();
    if (activeFilters.jobType) params.jobType = activeFilters.jobType;

    const res = await getAllJobs(params);
    return res.data.jobs || [];
  }, []);

  const loadJobs = useCallback(
    async (activeFilters) => {
      setLoading(true);
      setErr("");
      try {
        const data = await fetchJobs(activeFilters);
        setJobs(data);
      } catch (error) {
        setErr(error.response?.data?.message || "Failed to load jobs");
      } finally {
        setLoading(false);
      }
    },
    [fetchJobs]
  );

  useEffect(() => {
    let active = true;
    fetchJobs({ search: "", location: "", jobType: "" })
      .then((data) => {
        if (active) setJobs(data);
      })
      .catch((error) => {
        if (active) {
          setErr(error.response?.data?.message || "Failed to load jobs");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [fetchJobs]);

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    setMsg("");
    loadJobs(filters);
  };

  const handleReset = () => {
    const empty = { search: "", location: "", jobType: "" };
    setFilters(empty);
    setMsg("");
    loadJobs(empty);
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete job "${title}" and all its applications?`)) {
      return;
    }
    setErr("");
    setMsg("");
    try {
      const res = await deleteAdminJob(id);
      setMsg(res.data?.message || "Job deleted successfully");
      setJobs((prev) => prev.filter((j) => j._id !== id));
    } catch (error) {
      setErr(error.response?.data?.message || "Delete failed");
    }
  };

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="fw-bold mb-0">Manage All Jobs</h3>
        <span className="text-muted small">Total: {jobs.length}</span>
      </div>

      <Form onSubmit={handleFilterSubmit} className="mb-3">
        <Row className="g-2">
          <Col md={4}>
            <Form.Control
              placeholder="Search title, company, or skill..."
              value={filters.search}
              onChange={(e) =>
                setFilters({ ...filters, search: e.target.value })
              }
            />
          </Col>
          <Col md={3}>
            <Form.Control
              placeholder="Location..."
              value={filters.location}
              onChange={(e) =>
                setFilters({ ...filters, location: e.target.value })
              }
            />
          </Col>
          <Col md={3}>
            <Form.Select
              value={filters.jobType}
              onChange={(e) =>
                setFilters({ ...filters, jobType: e.target.value })
              }
            >
              <option value="">All Job Types</option>
              {JOB_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </Form.Select>
          </Col>
          <Col md={2} className="d-flex gap-2">
            <Button type="submit" variant="primary" size="sm" className="w-100">
              Filter
            </Button>
            <Button
              type="button"
              variant="outline-secondary"
              size="sm"
              onClick={handleReset}
            >
              Reset
            </Button>
          </Col>
        </Row>
      </Form>

      {msg && <Alert variant="success">{msg}</Alert>}
      {err && <Alert variant="danger">{err}</Alert>}

      {loading ? (
        <p className="text-muted">Loading jobs...</p>
      ) : jobs.length === 0 ? (
        <Alert variant="info">No jobs found.</Alert>
      ) : (
        <Table bordered hover responsive className="bg-white align-middle">
          <thead>
            <tr>
              <th>Title</th>
              <th>Company</th>
              <th>Location</th>
              <th>Type</th>
              <th>Salary</th>
              <th>Experience</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((j) => (
              <tr key={j._id}>
                <td>
                  <Link
                    to={`/jobs/${j._id}`}
                    className="fw-semibold text-decoration-none"
                  >
                    {j.title}
                  </Link>
                </td>
                <td>{j.company}</td>
                <td>{j.location}</td>
                <td>
                  <Badge bg="secondary">{j.jobType}</Badge>
                </td>
                <td>{j.salary}</td>
                <td>{j.experience}</td>
                <td className="d-flex gap-2">
                  <Button
                    as={Link}
                    to={`/admin/job/${j._id}/applications`}
                    size="sm"
                    variant="outline-primary"
                  >
                    Applicants
                  </Button>
                  <Button
                    as={Link}
                    to={`/admin/edit-job/${j._id}`}
                    size="sm"
                    variant="warning"
                  >
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() => handleDelete(j._id, j.title)}
                  >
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

export default AdminJobs;
