import { Container } from "react-bootstrap";
import MyNavbar from "./Navbar"
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useState } from "react";

function Login() {


  const [email, SetEmail] = useState("")
  const [password, SetPassword] = useState("")


  const Onsubmit = async (e) => {

    e.preventDefault()

    console.log(email, password)

    const res = await fetch(`http://localhost:8000/login`, {
      method: "POST",
      body: JSON.stringify({
        email: email,
        password: password
      }),
      headers: {
        "Content-Type": "application/json"
      }

    })
  

    if(!res.ok){
      alert("invalid email or password")

      return
    }


    alert("user login done")

  }




  return (<>
    <MyNavbar />
    <Container>
      <h1 style={{
        marginTop: '4rem',
        textAlign: 'center'
      }} >Login page</h1>
      <Form onSubmit={Onsubmit}>
        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label>Email address</Form.Label>
          <Form.Control type="email" placeholder="Enter email" onChange={(e) => SetEmail(e.target.value)} />

        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicPassword">
          <Form.Label>Password</Form.Label>
          <Form.Control type="password" placeholder="Password" onChange={e => SetPassword(e.target.value)} />
        </Form.Group>

        <Button variant="primary" type="submit">
          Submit
        </Button>
      </Form>
    </Container>
  </>)
}
export default Login