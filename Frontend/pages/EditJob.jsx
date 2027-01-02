import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Alert, Button, Card, Container, Form } from "react-bootstrap";
import { getJobById, updateJob } from "../src/services/JobPortalAxios";

function EditJob() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    jobType: "Full-Time",
    experience: "",
    skills: "",
    description: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    getJobById(id)
      .then((res) => {
        const j = res.data.job;
        setForm({
          title: j.title || "",
          company: j.company || "",
          location: j.location || "",
          salary: j.salary || "",
          jobType: j.jobType || "Full-Time",
          experience: j.experience || "",
          skills: Array.isArray(j.skills) ? j.skills.join(", ") : "",
          description: j.description || "",
        });
      })
      .catch((error) => {
        setErr(error.response?.data?.message || "Failed to load job");
      })
      .finally(() => setLoading(false));
  }, [id]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    setSaving(true);
    try {
      await updateJob(id, form);
      let user = null;
      try {
        user = JSON.parse(localStorage.getItem("user") || "null");
      } catch {
        user = null;
      }
      navigate(user?.role === "admin" ? "/admin/jobs" : "/recruiter/jobs");
    } catch (error) {
      setErr(error.response?.data?.message || "Update failed");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Container className="py-4">Loading...</Container>;

  return (
    <Container className="py-4" style={{ maxWidth: "520px" }}>
      <Card className="p-4 shadow-sm border-0">
        <h3 className="mb-3 fw-bold">Edit Job</h3>
        {err && <Alert variant="danger">{err}</Alert>}
        <Form onSubmit={handleSubmit}>
          <Form.Control className="mb-2" name="title" placeholder="Title" value={form.title} onChange={change} required />
          <Form.Control className="mb-2" name="company" placeholder="Company" value={form.company} onChange={change} required />
          <Form.Control className="mb-2" name="location" placeholder="Location" value={form.location} onChange={change} required />
          <Form.Control className="mb-2" name="salary" placeholder="Salary" value={form.salary} onChange={change} required />
          <Form.Select className="mb-2" name="jobType" value={form.jobType} onChange={change}>
            <option value="Full-Time">Full-Time</option>
            <option value="Part-Time">Part-Time</option>
            <option value="Internship">Internship</option>
            <option value="Remote">Remote</option>
            <option value="Contract">Contract</option>
          </Form.Select>
          <Form.Control className="mb-2" name="experience" placeholder="Experience" value={form.experience} onChange={change} required />
          <Form.Control className="mb-2" name="skills" placeholder="Skills (comma separated)" value={form.skills} onChange={change} />
          <Form.Control className="mb-3" as="textarea" rows={3} name="description" placeholder="Description" value={form.description} onChange={change} required />
          <Button type="submit" className="w-100" disabled={saving}>
            {saving ? "Saving..." : "Save Changes"}
          </Button>
        </Form>
      </Card>
    </Container>
  );
}

export default EditJob;
