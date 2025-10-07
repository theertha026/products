import { useEffect, useState } from "react"
import Header from "./header"
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Container } from "react-bootstrap";
import { Row } from "react-bootstrap";
import { Col } from "react-bootstrap";
import CategoriesList from "./CategoriesList";
import { Link } from "react-router";
import CartStore from "./CarStore";




function App(){
const [products,Setproducts]=useState([])

const {addToCart,cart}=CartStore()
console.log(cart)

const GetData=async()=>{
    let res=await fetch(`http://localhost:8000/products`)
    let data=await res.json()
    Setproducts(data)
}
useEffect(()=>{
    GetData()
},[])
    return(<>
    <Header/>
    <CategoriesList/>
     <Container fluid>
       <Row  className="g-4">

  {
    products.map(item=>
  <>
     <Col md={4} lg={3} key={item.id}>
      <Card style={{width:'100%',     objectFit:'contain', marginTop:'5rem',height:'700px' 
          }}>
      <Card.Img variant="top" style={{
        objectFit:'contain',

      }} src={item.image}/>
      <Card.Body>
        <Card.Title>{item.name}</Card.Title>
        <Card.Text>
        ₹{item.price}
        </Card.Text>
        <Card.Text>
        {item?.category?.categories??"Uncategorized"}
        </Card.Text>
        <Button className="m-2" variant="primary">Buy now</Button>
      {/* <Button className="" variant="primary">Add to Cart</Button> */}
     
      <button onClick={()=>{
        addToCart(item)
        alert("Added Successfully")
      }} className="btn btn-primary">ADD TO CART</button>
    
      </Card.Body>
    </Card>
       
     </Col>
  </>)
  }
       </Row>

     </Container>
       
 
    </>)
}export default App