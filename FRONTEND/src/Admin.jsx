import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import MyNavbar from './Navbar';
import { useEffect, useState } from 'react';
import { Container, Row } from 'react-bootstrap';
function Admin() {
    const [name,Setname]=useState("")
    const [image,Setimage]=useState("")
    const [price,Setprice]=useState("")
    const [category,Setcategory]=useState("")
    

    const [categoryList,SetcategoryList]=useState([])

    const GetCategory=async()=>{
        let res=await fetch(`http://localhost:8000/categories`)
        let data=await res.json()
        SetcategoryList(data)
    }

    useEffect(()=>{
        GetCategory()
    },[])
    const handleSubmit=async(e)=>{


        e.preventDefault()

    
        await fetch(`http://localhost:8000/products`,{
            method:"POST",
            body:JSON.stringify({
                name:name,
                image:image,
                price:price,
                category:category
            }),
            headers:{
                "Content-Type":"application/json"
            }
        })

        alert("Product Added Successfully")
    }


    return (<>

    
    <MyNavbar/>
    <Container>
        <Row>
   <h4
    style={{marginTop:'5rem',
        textAlign:'center'
    }}
    >Admin Page</h4>
      <Form onSubmit={handleSubmit}>

      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Name of Product</Form.Label>
        <Form.Control type="text" placeholder=".." onChange={(e)=>Setname(e.target.value)}/>
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Image of Product</Form.Label>
        <Form.Control type="text" placeholder=".." onChange={(e)=>Setimage(e.target.value)}/>
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Price of Product</Form.Label>
        <Form.Control type="text" placeholder=".." onChange={(e)=>Setprice(e.target.value)}/>
      </Form.Group>


<select class="form-select" aria-label="Default select example" onChange={(e)=>Setcategory(e.target.value)}>
{
    categoryList.map(item=>
        <option value={item._id}>{item.categories}</option>
        )
} 
</select>
   
      <Button variant="primary" type="submit">
        Submit
      </Button>

    </Form>
        </Row>
    </Container>
 
    </>)
}
export default Admin