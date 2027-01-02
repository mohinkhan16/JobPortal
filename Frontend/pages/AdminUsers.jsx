import { useCallback, useEffect, useState } from "react";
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
import { deleteAdminUser, getAdminUsers } from "../src/services/JobPortalAxios";

const roleBadgeBg = {
  admin: "dark",
  recruiter: "primary",
  candidate: "success",
};

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [filters, setFilters] = useState({ search: "", role: "" });
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(true);

  let currentUser = null;
  try {
    currentUser = JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    currentUser = null;
  }

  const fetchUsers = useCallback(async (activeFilters) => {
    const params = {};
    if (activeFilters.search.trim()) params.search = activeFilters.search.trim();
    if (activeFilters.role) params.role = activeFilters.role;

    const res = await getAdminUsers(params);
    return res.data.users || [];
  }, []);

  const load = useCallback(
    async (activeFilters) => {
      setLoading(true);
      setErr("");
      try {
        const data = await fetchUsers(activeFilters);
        setUsers(data);
      } catch (error) {
        setErr(error.response?.data?.message || "Failed to load users");
      } finally {
        setLoading(false);
      }
    },
    [fetchUsers]
  );

  useEffect(() => {
    let active = true;
    fetchUsers({ search: "", role: "" })
      .then((data) => {
        if (active) setUsers(data);
      })
      .catch((error) => {
        if (active) {
          setErr(error.response?.data?.message || "Failed to load users");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [fetchUsers]);

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    setMsg("");
    load(filters);
  };

  const handleReset = () => {
    const empty = { search: "", role: "" };
    setFilters(empty);
    setMsg("");
    load(empty);
  };

  const remove = async (user) => {
    if (!window.confirm(`Delete user "${user.name}" (${user.role})?`)) {
      return;
    }
    setErr("");
    setMsg("");
    try {
      const res = await deleteAdminUser(user._id);
      setMsg(res.data?.message || "User deleted successfully");
      setUsers((prev) => prev.filter((u) => u._id !== user._id));
    } catch (error) {
      setErr(error.response?.data?.message || "Delete failed");
    }
  };

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="fw-bold mb-0">Manage Users</h3>
        <span className="text-muted small">Total: {users.length}</span>
      </div>

      <Form onSubmit={handleFilterSubmit} className="mb-3">
        <Row className="g-2">
          <Col md={6}>
            <Form.Control
              placeholder="Search name, email, or company..."
              value={filters.search}
              onChange={(e) =>
                setFilters({ ...filters, search: e.target.value })
              }
            />
          </Col>
          <Col md={4}>
            <Form.Select
              value={filters.role}
              onChange={(e) => setFilters({ ...filters, role: e.target.value })}
            >
              <option value="">All Roles</option>
              <option value="candidate">Candidate</option>
              <option value="recruiter">Recruiter</option>
              <option value="admin">Admin</option>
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
        <p className="text-muted">Loading users...</p>
      ) : users.length === 0 ? (
        <Alert variant="info">No users found.</Alert>
      ) : (
        <Table bordered hover responsive className="bg-white align-middle">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Company</th>
              <th>Role</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => {
              const isSelf = currentUser?._id === u._id;
              return (
                <tr key={u._id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.phone || "-"}</td>
                  <td>{u.companyName || "-"}</td>
                  <td>
                    <Badge bg={roleBadgeBg[u.role] || "secondary"}>
                      {u.role}
                    </Badge>
                  </td>
                  <td>
                    {isSelf ? (
                      <Badge bg="light" text="dark" className="border">
                        You
                      </Badge>
                    ) : (
                      <Button
                        size="sm"
                        variant="danger"
                        onClick={() => remove(u)}
                      >
                        Delete
                      </Button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      )}
    </Container>
  );
};

export default AdminUsers;
