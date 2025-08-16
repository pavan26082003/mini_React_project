import React from 'react'
import Navbarr from './Components/Navbar/Navbarr'
import {Route,Routes} from 'react-router-dom'
import Products from './Components/Products/Products'
import Cart from './Components/Cart/Cart'
import Fav from './Components/Fav/Fav'
import axios from 'axios'
import {useState,useEffect} from 'react'
import Home from './Components/Home'

import NotFound from './Components/NotFound'
import ProductDeatiles from './Components/Products/ProductDeatiles'

const App = () => {

    const [Item, setItem] = useState([]);

  useEffect(() => {
    axios.get("https://fakestoreapi.com/products").then((res) => {
      console.log(res.data);

      setItem(res.data);
    });
  }, []);

  return (
    <div>

<Navbarr/>
<Routes>
  <Route path='/products' element={<Products  data={Item}/>}/>
  <Route path='/cart' element={<Cart/>}/>
  <Route path='/fav' element={<Fav/>}/>

  <Route path='/products/:id' element={<ProductDeatiles  deatiles={Item}/>}/>


  <Route path='/' element={<Home/>}/>
  <Route path='*' element={<NotFound/>}/>




</Routes>
      
    </div>
  )
}

export default App
