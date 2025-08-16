// import React, { useEffect, useState } from "react";
import ProductsList from "./ProductsList";
import './Product.css'

const Products = ({data}) => { // recieve it
  return(
    <div id="card">
        {
            data.map((x)=>{
                return(
                    <div key={x.id}>
                        <ProductsList  product={x}/>
                    </div>
                )
    
            })
        }
    </div>


  )

};

export default Products;
