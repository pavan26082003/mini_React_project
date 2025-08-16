import React from 'react'
import { useNavigate } from 'react-router-dom'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import './Product.css'
const ProductsList = ({product}) => { // destructuring is important
    const navigate=useNavigate()
  return (
    <div>
      <Card id="singlecard" style={{ width: '18rem' }}>
      <Card.Img variant="top" src={product.image} style={{width:'100px'}} />
      <Card.Body>
        <Card.Title>{product.title}</Card.Title>
        <Card.Text>
          {product.price}
        </Card.Text>
        <Button onClick={()=>{navigate(`/products/${product.id}`)}} variant="warning">More Deatiles</Button> 
      </Card.Body>
    </Card>
    </div>
  )
}

export default ProductsList
