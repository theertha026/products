import { Container } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import MyNavbar from './Navbar';
import { useState } from 'react';


function Register() {
  const [email, Setemail] = useState("")
  const [password, Setpassword] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()
    await fetch(`http://localhost:8000/Users`, {
      method: "POST",
      body: JSON.stringify({
        email: email,
        password: password
      }),
      headers: {
        "Content-Type": "application/json"
      }
    })
    alert("Registration successfull!")
   

   
  }
   



  return (<>
    <MyNavbar />

    <Container style={{
      marginTop: '4rem'
    }}>
      <h5>Register page</h5>
   
      
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label>Email address</Form.Label>
          <Form.Control type="email" placeholder="Enter email" onChange={(e) => Setemail(e.target.value)} />

        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicPassword">
          <Form.Label>Password</Form.Label>
          
          <Form.Control type="password" placeholder="Password" onChange={(e) => Setpassword(e.target.value)} />
        </Form.Group>

        <Button variant="primary" type="submit">
          Submit
        </Button>
      </Form>

    </Container>

  </>)
}
export default Register