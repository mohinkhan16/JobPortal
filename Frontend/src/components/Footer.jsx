import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { Link, useLocation } from "react-router-dom";

function Footer() {
  useLocation();
  const token = localStorage.getItem("token");

  let user;
  try {
    user = JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    user = null;
  }

  let dashboardLink = "/";
  if (user?.role === "candidate") dashboardLink = "/candidate/dashboard";
  if (user?.role === "recruiter") dashboardLink = "/recruiter/dashboard";
  if (user?.role === "admin") dashboardLink = "/admin/dashboard";

  return (
    <footer className="bg-white border-top mt-auto py-4">
      <Container>
        <Row className="gy-3 text-muted small">
          <Col md={5}>
            <div className="fw-bold text-primary fs-6 mb-1">JobPortal</div>
            <p className="mb-0">
              Simple platform connecting candidates and recruiters.
            </p>
          </Col>

          <Col xs={6} md={3}>
            <div className="fw-semibold text-dark mb-2">Quick Links</div>
            <div className="d-flex flex-column gap-1">
              <Link to="/" className="text-muted text-decoration-none">
                Home
              </Link>
              <Link to="/jobs" className="text-muted text-decoration-none">
                Jobs
              </Link>
            </div>
          </Col>

          <Col xs={6} md={4}>
            <div className="fw-semibold text-dark mb-2">Account</div>
            <div className="d-flex flex-column gap-1">
              {token && user ? (
                <>
                  <Link
                    to={dashboardLink}
                    className="text-muted text-decoration-none"
                  >
                    Dashboard
                  </Link>
                  {user.role === "candidate" && (
                    <Link
                      to="/my-applications"
                      className="text-muted text-decoration-none"
                    >
                      My Applications
                    </Link>
                  )}
                  {user.role === "recruiter" && (
                    <>
                      <Link
                        to="/recruiter/jobs"
                        className="text-muted text-decoration-none"
                      >
                        My Jobs
                      </Link>
                      <Link
                        to="/recruiter/add-job"
                        className="text-muted text-decoration-none"
                      >
                        Post Job
                      </Link>
                    </>
                  )}
                  {user.role === "admin" && (
                    <>
                      <Link
                        to="/admin/users"
                        className="text-muted text-decoration-none"
                      >
                        Users
                      </Link>
                      <Link
                        to="/admin/jobs"
                        className="text-muted text-decoration-none"
                      >
                        Jobs
                      </Link>
                      <Link
                        to="/admin/applications"
                        className="text-muted text-decoration-none"
                      >
                        Applications
                      </Link>
                    </>
                  )}
                  <Link
                    to="/profile"
                    className="text-muted text-decoration-none"
                  >
                    Profile
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-muted text-decoration-none">
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="text-muted text-decoration-none"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </Col>
        </Row>

        <hr className="my-3" />
        <div className="text-center text-muted small">
          &copy; {new Date().getFullYear()} <span className="fw-semibold text-dark">JobPortal</span>. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
