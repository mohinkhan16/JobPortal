import { Col, Container, Row, Card } from "react-bootstrap";

const About = () => {
  const features = [
    {
      title: "Verified Jobs",
      text: "Here you can see only verified and trusted jobs.",
    },
    {
      title: "Quick Apply",
      text: "Apply easily and get faster responses from recruiters.",
    },
    {
      title: "Smart Hiring",
      text: "Recruiters can find and hire the best candidates.",
    },
  ];

  return (
    <section id="about" className="py-5 border-top border-bottom bg-white">
      <Container>
        <div className="text-center mx-auto mb-4" style={{ maxWidth: "600px" }}>
          <h2 className="fw-bold mb-2">About JobPortal</h2>
          <p className="text-muted mb-0">
            A simple platform connecting candidates with recruiters.
          </p>
        </div>

        <Row className="g-3">
          {features.map((item) => (
            <Col md={4} key={item.title}>
                <Card className="h-100 shadow-sm border-0">
                    <Card.Body>
                        <Card.Title className="fw-bold">{item.title}</Card.Title>
                        <Card.Text className="text-muted mb-0">{item.text}</Card.Text>
                    </Card.Body>
                </Card>
            </Col>
          ))}
      
        </Row>
      </Container>
    </section>
  );
};

export default About;
