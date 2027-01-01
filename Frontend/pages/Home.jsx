import {Link} from "react-router-dom";
import {Container,Button} from "react-bootstrap";

const Home = () => {
const token = localStorage.getItem("token");
const user =JSON.parse(localStorage.getItem("user")|| "null")

  return (
    <Container className='text-center py-5'>
      <h1 className='fw-bold mb-3'> Welcome to jobportal</h1>
      <p className='text-muted mb-4'>
        Find your Job Without Any Tension
      </p>

        {token&& user ?(
          <div>
            <p>
                logged in as <strong>{user.name}</strong>({user.role})
            </p>
            <Button as={Link} to="/jobs" variant="primary">Browse Jobs</Button>
          </div>  ):(
            <div className='d-flex justify-content-center mx-auto gap-2'>
                <Button as={Link} to="/login" variant="primary">Login</Button>
                <Button as={Link} to="/register" variant="outline-primary">Register</Button>
            </div>
          )}
    </Container>
  )
}

export default Home