import { useParams } from "react-router"
import { useState,useEffect} from "react";
import { Container, Row ,Col} from "react-bootstrap";
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import MyNavbar from "./Navbar";
import { Link } from "react-router";
function CategoryPage(){

    const {name}=useParams()

    const [products,Setproducts]=useState([])
    const GetData=async()=>{
        let res=await fetch(`http://localhost:8000/products/${name}`)
        let data=await res.json()
        Setproducts(data)
    }
    useEffect(()=>{
        GetData()
    },[])
    return(<>
     <MyNavbar/>
    <div style={{
        marginTop:'2rem',
        padding:'20px',
         width:'100%'
         }} className="container">
          
           
            <h1 style={
                {
                    marginTop:'2rem',
                    textAlign:'center'
                }
            }>Category Page</h1>
             <Container fluid>
       <Row  className="g-4">

            {products.map(item=>
            <Col md={4} lg={3} key={item.id}>
                <Card  style={{width:'100%', objectFit:'contain', marginTop:'5rem',height:'600px' 
          }}>
      <Card.Img  style={{
        objectFit:'contain',

      }} variant="top" src={item.image} />
      <Card.Body>
        <Card.Title>{item.name}</Card.Title>
        <Card.Text>
        ₹{item.price}
        </Card.Text>
      
        <Button className="m-2" variant="primary">Buy now</Button>
      {/* <Button variant="primary">Add to Cart</Button> */}
          <Link to={`/cartlist/${item.cart}`} className="btn btn-primary" >Add to Cart</Link>
        
      </Card.Body>
    </Card>

    </Col>

        )}
         </Row>

     </Container>
        </div>
    </>
        
    )
}


export default CategoryPage