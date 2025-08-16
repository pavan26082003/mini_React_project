import React, { useEffect, useState } from 'react'
import Table from 'react-bootstrap/Table';

const Cart = () => {
  const [cartItem, setCartItem] = useState([]);

  useEffect(() => {
    let storedCart = JSON.parse(localStorage.getItem("cartItems")) || [];
    setCartItem(storedCart);
  }, []);

  return (
    <div>
      <h1>CART</h1>

      <Table striped bordered hover size="sm">
        <thead>
          <tr>
            <th>S.No</th>
            <th>Product Name</th>
            <th>Image</th>
            <th>Price</th>
          </tr>
        </thead>

        <tbody>
          {cartItem.map((item, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{item.title}</td>
              <td><img src={item.image} alt={item.title} style={{width:"50px"}} /></td>
              <td>${item.price}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  )
}

export default Cart
