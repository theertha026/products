import {  useState } from "react"
import MyNavbar from "./Navbar"
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { Container } from "react-bootstrap";

function Categories() {
const [categories,Setcategories]=useState("")
const [image,Setimage]=useState("")
const handleSubmit=async(e)=>{
    e.preventDefault()
    await fetch(`http://localhost:8000/categories`,{    
        method:"POST",
        body:JSON.stringify({
            categories:categories,
            image:image
        }),
        headers:{
            "Content-Type":"application/json"
        }
    })
    alert("Category Added Successfully")
}

    return (

        <>

            <MyNavbar />
            <h1 style={
                {
                    marginTop: '5rem',
                    textAlign: 'center'
                }
            }>Categories Page</h1>
            <Container>
  <Form onSubmit={handleSubmit}>
               <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label> Categories</Form.Label>
        <Form.Control type="text" placeholder=".." onChange={(e)=>Setcategories(e.target.value)}/>
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Image of Product</Form.Label>
        <Form.Control type="text" placeholder=".." onChange={(e)=>Setimage(e.target.value)}/>
      </Form.Group>
         <Button variant="primary" type="submit">
        Submit
      </Button>

    </Form>
    </Container>
        </>
    )
}
export default Categories