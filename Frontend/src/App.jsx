import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Link, Route, Routes } from "react-router-dom";
import Home from "../pages/Home";
import Register from "../pages/Register";
import Login from "../pages/Login";
import About from "./components/About";
import Job from "../pages/job";
import ProtectedRoute from "./components/ProtectedRouter";
import Profile from "../pages/Profile";
import JobDetails from "../pages/jobdetails";
import MyApplication from "../pages/MyApplication";
import MyJobs from "../pages/MyJobs";
import AddJob from "../pages/AddJob";
import EditJob from "../pages/EditJob";
import JobApplications from "../pages/jobApplication";
import AdminUsers from "../pages/AdminUsers";
import AdminApplications from "../pages/adminApplication";
import AdminJobs from "../pages/AdminJobs";
import CandidateDashboard from "../pages/CandidateDashboard";
import RecruiterDashboard from "../pages/RecruiterDashboard";
import AdminDashboard from "../pages/AdminDashboard";
import Unauthorized from "../pages/Unauthorized";

const App = () => {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<><Home /> <About /></>} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/jobs" element={<Job />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/jobs/:id" element={<JobDetails />} />

          <Route path="/candidate/dashboard" element={<ProtectedRoute Role="candidate"><CandidateDashboard /></ProtectedRoute>} />
          <Route path="/my-applications" element={<ProtectedRoute Role="candidate"><MyApplication /></ProtectedRoute>} />
          <Route path="/my-application" element={<ProtectedRoute Role="candidate"><MyApplication /></ProtectedRoute>} />

          <Route path="/recruiter/dashboard" element={<ProtectedRoute Role="recruiter"><RecruiterDashboard /></ProtectedRoute>} />
          <Route path="/recruiter/add-job" element={<ProtectedRoute Role="recruiter"><AddJob /></ProtectedRoute>} />
          <Route path="/recruiter/jobs" element={<ProtectedRoute Role="recruiter"><MyJobs /></ProtectedRoute>} />
          <Route path="/recruiter/edit-job/:id" element={<ProtectedRoute roles={["recruiter", "admin"]}><EditJob /></ProtectedRoute>} />
          <Route path="/recruiter/job/:jobId/applications" element={<ProtectedRoute roles={["recruiter", "admin"]}><JobApplications /></ProtectedRoute>} />

          <Route path="/admin/dashboard" element={<ProtectedRoute Role="admin"><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/users" element={<ProtectedRoute Role="admin"><AdminUsers /></ProtectedRoute>} />
          <Route path="/admin/jobs" element={<ProtectedRoute Role="admin"><AdminJobs /></ProtectedRoute>} />
          <Route path="/admin/edit-job/:id" element={<ProtectedRoute Role="admin"><EditJob /></ProtectedRoute>} />
          <Route path="/admin/job/:jobId/applications" element={<ProtectedRoute Role="admin"><JobApplications /></ProtectedRoute>} />
          <Route path="/admin/applications" element={<ProtectedRoute Role="admin"><AdminApplications /></ProtectedRoute>} />

          <Route path="/unauthorized" element={<Unauthorized />} />
          <Route
            path="*"
            element={
              <div className="container py-5 text-center">
                <h3 className="fw-bold mb-2">Page Not Found</h3>
                <p className="text-muted mb-3">
                  This page does not exist yet.
                </p>
                <Link to="/" className="btn btn-primary btn-sm">
                  Back to Home
                </Link>
              </div>
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;
