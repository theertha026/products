
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router';

const MyNavbar = () => {
  return (
    
        <Navbar expand="lg" className=" navbar fixed-top p-1"
        style={
          {
            backgroundColor:'DodgerBlue',
    
          }
        }>
      <Container>
        <Navbar.Brand href="#home"><h4 style={{
            color:'white'
        }}>PRODUCTS</h4></Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
          
        <Link to={'/'}>
<h6 className='btn '
            style={{
            color:'white'
        }}>Home</h6></Link>
        
           
        
<Link to={'/admin'}>
<h6 className='btn '
            style={{
            color:'white'
        }}>Admin</h6></Link>
                
<Link to={'/categories'}>
<h6 className='btn '
            style={{

            color:'white'
        }}>Categories</h6></Link>


            <Nav.Link href="#link"><h6
            style={{
            color:'white'
        }}>Orders</h6></Nav.Link>
           <Nav.Link href="#link"><h6
           style={{
            color:'white'
        }}>Wishlist</h6></Nav.Link>
        <Link to={'/cart'}>
<h6 className='btn '
            style={{

            color:'white'
        }}>Cart</h6></Link>
              <Link to={'/register'}>
<h6 className='btn '
            style={{

            color:'white'
        }}>Register</h6></Link>
               <Link to={'/login'}>
<h6 className='btn '
            style={{

            color:'white'
        }}>Login</h6></Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
   
  )
}

export default MyNavbar