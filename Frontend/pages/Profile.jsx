import { useEffect, useState } from "react";
import { Container, Card, Form, Button, Alert } from "react-bootstrap";
import { getCurrentUser, getResumeUrl, updateProfile } from "../src/services/JobPortalAxios";

function Profile() {
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "", skills: "", companyName: "", companyLocation: "", companyDescription: "" });
  const [resume, setResume] = useState(null);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getCurrentUser()
      .then((res) => {
        const u = res.data.user;
        setUser(u);
        setForm({
          name: u.name || "",
          phone: u.phone || "",
          skills: (u.skills || []).join(", "),
          companyName: u.companyName || "",
          companyLocation: u.companyLocation || "",
          companyDescription: u.companyDescription || "",
        });
      })
      .catch((error) => setErr(error.response?.data?.message || "Failed to load profile"));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setErr("");
    setSaving(true);
    try {
      const fd = new FormData();
      fd.append("name", form.name);
      fd.append("phone", form.phone);
      if (user.role === "candidate") {
        fd.append("skills", form.skills);
        if (resume) fd.append("resume", resume);
      }
      if (user.role === "recruiter") {
        fd.append("companyName", form.companyName);
        fd.append("companyLocation", form.companyLocation);
        fd.append("companyDescription", form.companyDescription);
      }
      const res = await updateProfile(fd);
      setUser(res.data.user);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setMsg("Profile updated!");
    } catch (error) {
      setErr(error.response?.data?.message || "Profile update failed");
    } finally {
      setSaving(false);
    }
  };

  if (err && !user) {
    return (
      <Container className="py-4" style={{ maxWidth: "500px" }}>
        <Alert variant="danger">{err}</Alert>
      </Container>
    );
  }

  if (!user) return <Container className="py-4">Loading...</Container>;

  return (
    <Container className="py-4" style={{ maxWidth: "500px" }}>
      <Card className="p-4 shadow-sm border-0">
        <h3 className="mb-3 fw-bold">Profile ({user.role})</h3>
        {msg && <Alert variant="success">{msg}</Alert>}
        {err && <Alert variant="danger">{err}</Alert>}
        <Form onSubmit={handleSubmit}>
          <Form.Control className="mb-2" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <Form.Control className="mb-2" placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          {user.role === "candidate" && (
            <>
              <Form.Control className="mb-2" placeholder="Skills (comma separated)" value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} />
              <Form.Control className="mb-2" type="file" accept="application/pdf" onChange={(e) => setResume(e.target.files[0])} />
              {user.resume && (
                <div className="mb-2 small">
                  Current Resume:{" "}
                  <a href={getResumeUrl(user.resume)} target="_blank" rel="noreferrer">
                    View PDF
                  </a>
                </div>
              )}
            </>
          )}
          {user.role === "recruiter" && (
            <>
              <Form.Control className="mb-2" placeholder="Company Name" value={form.companyName} onChange={(e) => setForm({ ...form, companyName: e.target.value })} />
              <Form.Control className="mb-2" placeholder="Company Location" value={form.companyLocation} onChange={(e) => setForm({ ...form, companyLocation: e.target.value })} />
              <Form.Control className="mb-2" as="textarea" rows={2} placeholder="Description" value={form.companyDescription} onChange={(e) => setForm({ ...form, companyDescription: e.target.value })} />
            </>
          )}
          <Button type="submit" className="w-100 mt-1" disabled={saving}>
            {saving ? "Saving..." : "Save"}
          </Button>
        </Form>
      </Card>
    </Container>
  );
}

export default Profile;
