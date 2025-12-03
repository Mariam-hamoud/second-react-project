import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title';
import ProductItem from './ProductItem';

const LatestCollection = () => {
    const {products} =useContext(ShopContext);
    const [latsestProjects ,setLatsestProjects] =useState([]);

    useEffect(()=>{ 
      setLatsestProjects(products.slice(0,10))
    },[products])
    console.log(products);
    
  return (
    <div className='my-10'>
      <div className='text-center py-8 text-3xl'>
        <Title text1={'LATEST'} text2={'COLLECTIONS'} />
        <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600' >
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sunt suscipit nostrum nemo laborum vero aperiam, quis tempora vitae repellat corrupti, hic et, amet harum optio ducimus? Sint necessitatibus eum fugit!
        </p>
      </div>

      {/* rendering products */}
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
        {
          latsestProjects.map((item ,index)=>(
            <ProductItem key={index} id={item.id} image={item.image} price={item.price} name={item.name} />
          ))
        }
      </div>
    </div>
  )
}

export default LatestCollection
