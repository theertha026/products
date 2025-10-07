import { Button, Col ,Row} from "react-bootstrap";
import CartStore from "./CarStore";
import MyNavbar from "./Navbar";
import { useState } from "react";
function Cart() {
 const [Counter,SetCounter]=useState(0)
 
 const increment=()=>{
SetCounter(Counter+1)
 }
  const decrement=()=>{
SetCounter(Counter-1)
 }
  const { cart } = CartStore()
  console.log(cart)
  return (
    <>
      <MyNavbar />
      <h1 style={{
        marginTop: '5rem'
      }}>Cart Page</h1>



 
       
          {
            cart.map(item => <>
              <Col className="p-4" md={4} lg={3} key={item.id}>
              <img style={{
                width:'100 px',
                height:'100 px',
                objectFit:'contain',
               
              }} src={item.image}/>
                <h1>{item.name}</h1>
                <h5>{item.price}</h5>
                 <button  className="m-3" onClick={increment}>+</button>
           {Counter}
                <button className="m-3" onClick={decrement}>-</button>
                <br/>
             
              </Col>
              <hr/>
            </>
            )
          }
      



      <hr />
    </>

  );
}
export default Cart;