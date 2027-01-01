import { Alert, Button, Container } from "react-bootstrap";
import { Link } from "react-router-dom";

function Unauthorized() {
  return (
    <Container className="py-5 text-center" style={{ maxWidth: "520px" }}>
      <Alert variant="danger">
        <h4 className="fw-bold">Access Denied</h4>
        <p className="mb-0">You do not have permission to view this page.</p>
      </Alert>
      <Button as={Link} to="/" variant="primary">
        Go Home
      </Button>
    </Container>
  );
}

export default Unauthorized;
