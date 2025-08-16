import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { FaOpencart } from "react-icons/fa";
import { GiSelfLove } from "react-icons/gi";
import "./Navbarr.css"
import { Link } from 'react-router-dom';
import { Badge } from "react-bootstrap";

function Navbarr() {


    const cartItems=JSON.parse(localStorage.getItem("cartItems"))||[]
    const favItems=JSON.parse(localStorage.getItem("favItems"))||[]



  return (
    <Navbar expand="lg" className="bg-success" id='Navbar'>
      <Container>
        <Navbar.Brand to="#home">React-Bootstrap</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Link to="/products">Products</Link>
            <Link to="/cart"><FaOpencart size={30}      /></Link>
            <Badge bg="primary" style={{height:'20px' ,width:'30px'}} >{cartItems.length}</Badge>

            <Link to="/fav"><GiSelfLove/></Link>
            <Badge  style={{height:'20px' ,width:'30px'}} bg="secondary">{favItems.length}</Badge>
            
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Navbarr;