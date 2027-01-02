import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import BsNavbar from "react-bootstrap/Navbar";
import Button from "react-bootstrap/Button";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { logoutUser } from "../services/JobPortalAxios";

function Navbar() {
  useLocation();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  let user;
  try {
    user = JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    user = null;
  }

  const logout = async () => {
    try {
      await logoutUser();
    } catch {
      // ignore logout network errors
    }
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  let dashboardLink = "/";
  if (user?.role === "candidate") dashboardLink = "/candidate/dashboard";
  if (user?.role === "recruiter") dashboardLink = "/recruiter/dashboard";
  if (user?.role === "admin") dashboardLink = "/admin/dashboard";

  return (
    <BsNavbar expand="lg" bg="white" className="border-bottom shadow-sm sticky-top py-2">
      <Container>
        <BsNavbar.Brand as={Link} to="/" className="fw-bold text-primary">
          JobPortal
        </BsNavbar.Brand>
        <BsNavbar.Toggle aria-controls="main-navbar" />
        <BsNavbar.Collapse id="main-navbar">
          <Nav className="me-auto ">
            <Nav.Link as={Link} to="/" >
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/jobs">
              Jobs
            </Nav.Link>
            <Nav.Link as={Link} to="/about">
              About
            </Nav.Link>

            {token && user && (
              <>
                <Nav.Link as={Link} to={dashboardLink}>
                  Dashboard
                </Nav.Link>

                {user.role === "candidate" && (
                  <Nav.Link as={Link} to="/my-applications">
                    My Applications
                  </Nav.Link>
                )}

                {user.role === "recruiter" && (
                  <>
                    <Nav.Link as={Link} to="/recruiter/jobs">
                      My Jobs
                    </Nav.Link>
                    <Nav.Link as={Link} to="/recruiter/add-job">
                      Post Job
                    </Nav.Link>
                  </>
                )}

                {user.role === "admin" && (
                  <>
                    <Nav.Link as={Link} to="/admin/users">
                      Users
                    </Nav.Link>
                    <Nav.Link as={Link} to="/admin/jobs">
                      Jobs
                    </Nav.Link>
                    <Nav.Link as={Link} to="/admin/applications">
                      Applications
                    </Nav.Link>
                  </>
                )}

                <Nav.Link as={Link} to="/profile">
                  Profile
                </Nav.Link>
              </>
            )}
          </Nav>

          <Nav className="gap-2 align-items-lg-center mt-2 mt-lg-0">
            {token ? (
              <>
                {user?.name && (
                  <span className="text-muted small me-lg-2">
                    Hi, {user.name}
                  </span>
                )}
                <Button variant="outline-danger" size="sm" onClick={logout}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button as={Link} to="/login" variant="outline-primary" size="sm">
                  Login
                </Button>
                <Button as={Link} to="/register" variant="primary" size="sm">
                  Register
                </Button>
              </>
            )}
          </Nav>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
}

export default Navbar;