import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Card, Form, Button, Alert } from "react-bootstrap";
import { addJob } from "../src/services/JobPortalAxios";

function AddJob() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", company: "", location: "", salary: "", jobType: "Full-Time", experience: "", skills: "", description: "" });
  const [err, setErr] = useState("");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addJob(form);
      navigate("/recruiter/jobs");
    } catch (error) {
      setErr(error.response?.data?.message || "Failed");
    }
  };

  return (
    <Container className="py-4" style={{ maxWidth: "500px" }}>
      <Card className="p-4">
        <h3 className="mb-3">Post Job</h3>
        {err && <Alert variant="danger">{err}</Alert>}
        <Form onSubmit={handleSubmit}>
          <Form.Control className="mb-2" name="title" placeholder="Title" onChange={change} required />
          <Form.Control className="mb-2" name="company" placeholder="Company" onChange={change} required />
          <Form.Control className="mb-2" name="location" placeholder="Location" onChange={change} required />
          <Form.Control className="mb-2" name="salary" placeholder="Salary" onChange={change} required />
          <Form.Select className="mb-2" name="jobType" value={form.jobType} onChange={change}>
            <option>Full-Time</option>
            <option>Part-Time</option>
            <option>Internship</option>
            <option>Remote</option>
            <option>Contract</option>
          </Form.Select>
          <Form.Control className="mb-2" name="experience" placeholder="Experience" onChange={change} required />
          <Form.Control className="mb-2" name="skills" placeholder="Skills (comma separated)" onChange={change} />
          <Form.Control className="mb-2" as="textarea" name="description" placeholder="Description" onChange={change} required />
          <Button type="submit" className="w-100">Post Job</Button>
        </Form>
      </Card>
    </Container>
  );
}

export default AddJob;