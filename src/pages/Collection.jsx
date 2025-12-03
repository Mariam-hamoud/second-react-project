import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title';
import { RiArrowDropDownLine } from "react-icons/ri";
import ProductItem from '../components/ProductItem';



const Collection = () => {

  const { products ,search,showSearch } = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(false);
  const [filterProduct, setFilterProduct] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType,setSortType] =useState('relavent')
  
  const toggleCategory = (e) => {
      if (category.includes(e.target.value)) {
          setCategory(prev => prev.filter(item => item !== e.target.value));
      } else {
          setCategory(prev => [...prev, e.target.value]);
      }
  }
  
  const toggleSubCategory = (e) => {
      if (subCategory.includes(e.target.value)) {
          setSubCategory(prev => prev.filter(item => item !== e.target.value));
      } else {
          setSubCategory(prev => [...prev, e.target.value]);
      }
  }
  
  const applyFilter = () => {
      let productCopy = products.slice();

      if (category.length > 0) {
          productCopy = productCopy.filter(item => category.includes(item.category));
      }
  
      if (subCategory.length > 0) {
          productCopy = productCopy.filter(item => subCategory.includes(item.subCategory));
      }
            
      //تطبيق فلتر البحث 
      if (showSearch && search) {
        productCopy = productCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
      }
      
      setFilterProduct(productCopy);
  }

  const sortProduct =()=>{
    let fpCopy =products.slice();
    switch(sortType){
      case 'low-high':
        setFilterProduct(fpCopy.sort((a,b) => (a.price - b.price)));
        break;

      case 'high-low':
        setFilterProduct(fpCopy.sort((a,b) => (b.price - a.price)));
        break;

      default:
        applyFilter();
        break;
    }
  }
  
  // تعيين القيمة الابتدائية للفلتر بقائمة المنتجات الكاملة
  useEffect(() => {
      setFilterProduct(products);
  }, [products]);
  
  // تحديث المنتجات المفلترة كلما تم تغيير فئة أو فئة فرعية
  useEffect(() => {
      applyFilter();
  }, [category, subCategory,search,showSearch]);

  useEffect(()=>{
    sortProduct()
  },[sortType])
  


  return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t'>

      {/* filter options */}
      <div className='min-w-60'>
        <p onClick={()=>setShowFilter(!showFilter)} className='my-2 text-xl flex items-center cursor-pointer gap-2'>FILTERS
        <RiArrowDropDownLine  className={`h-5  sm:hidden ${showFilter ? 'rotate-90' : ''}`}  />
        </p>

        {/* CTEGORY FILTER */}
        <div className={`border border-gray-300 pl-5 my-5 py-3 mt-6 ${showFilter?'' : 'hidden'} sm:block`}>
          <p className='mb-3 text-sm font-medium'>CATEGORIES</p>

          <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
            <p className='flex gap-2'>
              < input onChange={toggleCategory} type="checkbox" className='w-3 ' value={'Man'} />Men
            </p>

            <p className='flex gap-2'>
              < input onChange={toggleCategory} type="checkbox" className='w-3 ' value={'Woman'} />Women
            </p>

            <p className='flex gap-2'>
              < input onChange={toggleCategory} type="checkbox" className='w-3 ' value={'kids'} />kids
            </p>
          </div>
        </div>

        {/* subCategory filter */}
        <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter?'' : 'hidden'} sm:block`}>
          <p className='mb-3 text-sm font-medium'>TYPE</p>

          <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
            <p className='flex gap-2'>
              <input onChange={toggleSubCategory} type="checkbox" className='w-3 ' value={'Topwear'} />Topwear
            </p>

            <p className='flex gap-2'>
              <input onChange={toggleSubCategory} type="checkbox" className='w-3 ' value={'Bottomwaer'} />Bottomwaer
            </p>

            <p className='flex gap-2'>
              <input onChange={toggleSubCategory} type="checkbox" className='w-3 ' value={'Winterwear'} />Winterwear
            </p>
          </div>
        </div>
      </div>

      {/* right side */}
      <div className='flex-1'>
        <div className='flex justify-between text-base sm:text-2xl mb-4'>
          <Title text1={'ALL'} text2={'COLLECTIONS'} />
          {/* PRODUCT STORE  */}
          <select onChange={(e)=>setSortType(e.target.value)} className='border-2 border-gray-300 text-sm px-2'>
            <option value="relavent">Sort by : Relavent</option>
            <option value="low-high">Sort by : Low To High</option>
            <option value="high-low">Sort by : High To Low</option>
          </select>
        </div>

        {/* map product  */}
        <div className='grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 gap-y-6'>
          {
            filterProduct.map((item,index)=>(
              <ProductItem key={index} id={item.id} name={item.name} image={item.image} price={item.price} />
            ))
          }
        </div>
      </div>
    </div> 
  )

}
export default Collection
