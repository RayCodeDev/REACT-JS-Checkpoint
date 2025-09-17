import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Navbar, Container, Card } from "react-bootstrap";

function App() {
  return (
    <>
      <div className="App">
        <Navbar bg="dark" variant="dark">
          <Container>
            <Navbar.Brand href="#home">React Checkpoint</Navbar.Brand>
          </Container>
        </Navbar>

        <h1 className="text-center my-4">Bienvenue dans mon projet React</h1>

        <Container className="d-flex gap-3">
          <Card style={{ width: '18rem' }}>
            <Card.Body>
              <Card.Title>Card 1</Card.Title>
              <Card.Text>Contenu de la première carte.</Card.Text>
            </Card.Body>
          </Card>

          <Card style={{ width: '18rem' }}>
            <Card.Body>
              <Card.Title>Card 2</Card.Title>
              <Card.Text>Contenu de la deuxième carte.</Card.Text>
            </Card.Body>
          </Card>

          <Card style={{ width: '18rem' }}>
            <Card.Body>
              <Card.Title>Card 3</Card.Title>
              <Card.Text>Contenu de la troisième carte.</Card.Text>
            </Card.Body>
          </Card>
        </Container>
      </div>
    </>
  );
}

export default App;
