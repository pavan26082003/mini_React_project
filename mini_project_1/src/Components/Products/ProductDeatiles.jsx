import React from "react";
import Button from "react-bootstrap/Button";
import './Product.css'
import { useParams } from "react-router-dom";

const ProductDeatiles = ({ deatiles }) => {

    console.log(deatiles)
  const Productid = useParams();

  console.log(Productid);

  const MatchedProduct = deatiles.find(
    (product) => product.id === Number(Productid.id)
  );
  console.log(MatchedProduct, "asdfkj");




  if (!MatchedProduct) return <p>Loading product details...</p>;



  const handleCartItem = (cartItemChoosed) => {
    let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

    cartItems.push(cartItemChoosed);

    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  };


  const handleFavItem = (favItemChoosed) => {
    let favItems = JSON.parse(localStorage.getItem("favItems")) || [];

    favItems.push(favItemChoosed);

    localStorage.setItem("favItems", JSON.stringify(favItems));
  };

  return (
    <div id="singleProductDeatils" style={{display:'flex', background:'lightblue' , padding:'20px'}}>
      <div id="img">
        <img src={MatchedProduct.image} alt="" width={"50%"}  style={{padding:'20px'}}/>
      </div>

      <div>
        <h3>{MatchedProduct.title}</h3>
        <p>{MatchedProduct.price}</p>
        <div style={{ display: "flex", gap: 20 }}>
          <Button
            variant="outline-primary"
            onClick={() => {
              handleCartItem(MatchedProduct);
            }}
          >
            AddToCart
          </Button>
          <Button
            variant="outline-success"
            onClick={() => {
              handleFavItem(MatchedProduct);
            }}
          >
            AddToFavs
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductDeatiles;
