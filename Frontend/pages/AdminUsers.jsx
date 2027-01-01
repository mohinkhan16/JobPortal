import { useEffect, useState } from "react";
import { Alert, Button, Container, Table } from "react-bootstrap";
import { deleteAdminUser, getAdminUsers } from "../src/services/JobPortalAxios";

const AdminUsers = () => {
  const [users, setUser] = useState([]);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchUsers = () =>
    getAdminUsers().then((res) => setUser(res.data.users || []));

  const load = () => {
    setLoading(true);
    setErr("");
    fetchUsers()
      .catch((error) => setErr(error.response?.data?.message || "Failed to load users"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    let active = true;
    getAdminUsers()
      .then((res) => {
        if (active) setUser(res.data.users || []);
      })
      .catch((error) => {
        if (active) setErr(error.response?.data?.message || "Failed to load users");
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
      await deleteAdminUser(id);
      load();
    } catch (error) {
      setErr(error.response?.data?.message || "Delete failed");
    }
  };

  return (
    <Container className="py-4">
      <h3 className="fw-bold mb-3">All Users</h3>
      {err && <Alert variant="danger">{err}</Alert>}
      {loading ? (
        <p className="text-muted">Loading users...</p>
      ) : (
        <Table bordered hover responsive className="bg-white">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>
                  <Button size="sm" variant="danger" onClick={() => remove(u._id)}>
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
};

export default AdminUsers;
