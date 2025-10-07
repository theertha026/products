import { useState,useEffect} from "react";
import { Card, Button, Row, Col } from "react-bootstrap";
import Image from 'react-bootstrap/Image';
import { Link } from "react-router";

function CategoriesList(){
const [products,Setproducts]=useState([])
const GetData=async()=>{
    let res=await fetch(`http://localhost:8000/Categories`)
    let data=await res.json()
    Setproducts(data)
}
useEffect(()=>{
    GetData()
},[])
return(<>
    <div style={{
 
      padding:'20px',
      marginTop:'2rem',
      textAlign:'center',
      width:'100%'
    }} className="container ">
      <Row >
        {
            products.map(item=><Col key={item.id}>
          <Link className="image" to={`/category/${item.categories}`}><Image style={{
            width:'150px',
            height:'150px',
            objectFit:'contain',
           
            padding:'10px'
          }} src={item.image}  /></Link>
        <Link className="btn" to={`/category/${item.categories}`} >{item.categories}</Link>
         
         </Col>)
        }
      </Row>
    </div>
</>)}

export default CategoriesList












    // <><h1 style={{
    //     marginTop:'5rem',
    //     textAlign:'center'
    // }} >ftfgd</h1>
    //    { products.map(item=>
    //  <Card style={{ width: '18rem' }}>
    //   <Card.Img variant="top" src="holder.js/100px180" />
    //   <Card.Body>
    //     <Card.Title>{item.Category}</Card.Title>
    //     <Card.Text>
    //       Some quick example text to build on the card title and make up the
    //       bulk of the card's content.
    //     </Card.Text>
    //     <Button variant="primary">Go somewhere</Button>
    //   </Card.Body>
    // </Card>