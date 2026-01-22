import React from 'react'
import type { Product } from "../../types";
import { Link } from 'react-router-dom';
import { cartActions } from '../../redux/slices/cartSlice'
import { useDispatch } from 'react-redux';
const ProductCart = ({item}:{item:Product}) => {
  const dispatch=useDispatch()
const addToCart=()=>{
  dispatch(cartActions.addItem({
       id: item.id,
      productName: item.productName,
      price: item.price,
      imgUrl: item.imgUrl,
  }))

}


  return (
    <div className='product-item-cart'>
       <Link to={`/shop/${item.id}`}> 
      <img width={150} src={item.imgUrl} alt="" />
       </Link>
      <h1>{item.productName}</h1>
      <button onClick={addToCart} className='btn btn-successc'>+</button>
    </div>  
  )
}

export default ProductCart