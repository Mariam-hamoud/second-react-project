import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { FaStar } from "react-icons/fa6";
import { FaStarHalfStroke } from "react-icons/fa6";
import RelatedProducts from "../components/RelatedProducts";

const Product = () => {
  const { productId } = useParams();
  console.log(productId);

  const { products, currency, addToCart } = useContext(ShopContext);
  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState("");
  const [size, setSize] = useState("");

  const fetchProductData = async () => {
    products.map((item) => {
      if (item.id == productId) {
        setProductData(item);
        setImage(item.image[0]);
        return null;
      }
    });
  };

  useEffect(() => {
    fetchProductData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productId, products]);

  return productData ? (
    <div className="border-t-2 pt-10 transation-opacity ease-in duration-500 opacity-100">
      {/* ---------- product data ----------  */}
      <div className="flex gap-12 sm:gap-12 flex-col sm:flex-row ">
        {/* ---------- product images ---------- */}
        <div className="flex-1 flex flex-col-reverse gap-3 sm:flex-row">
          <div className="flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full">
            {productData.image.map((item, index) => (
              <img
                onClick={() => setImage(item)}
                src={item}
                key={index}
                className="w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer"
                alt=""
              />
            ))}
          </div>

          <div className="w-full sm:w-[80%]">
            <img src={image} className="w-full h-auto" alt="" />
          </div>
        </div>

        {/* ---------- product Info ---------- */}
        <div className="flex-1 ">
          <h1 className="font-medium text-2xl mt-2">{productData.name}</h1>

          <div className="flex item-center gap-1 mt-2">
            <FaStar className="w-3.5 mt-2" />
            <FaStar className="w-3.5 mt-2" />
            <FaStar className="w-3.5 mt-2" />
            <FaStar className="w-3.5 mt-2" />
            <FaStarHalfStroke className="w-3.5 mt-2" />
            <p className="pl-2 mt-1">(122)</p>
          </div>

          <p className="mt-3 text-2xl font-medium">
            {" "}
            {currency}
            {productData.price}{" "}
          </p>
          <p className="mt-4 text-gray-500 md:w-4/5">
            {productData.description}
          </p>
          <div className="flex flex-col gap-4 my-4">
            <p>Select Size</p>
            <div className="flex gap-2">
              {productData.size.map((item, index) => (
                <button
                  onClick={() => setSize(item)}
                  className={`border py-2 px-4 bg-gray-100 ${
                    item === size ? "border-gray-600" : ""
                  }`}
                  key={index}
                >
                  {" "}
                  {item}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => addToCart(productData.id, size)}
            className="bg-black text-white px-8 py-3 text-sm active:bg-gray-700"
          >
            ADD TO CART
          </button>
          <hr className="mt-8 sm:w-4/5" />

          <div className="text-sm text-gray-500 mt-5 flex flex-col gap-1">
            <p>100% original product.</p>
            <p> Cash on delivery is available on this product.</p>
            <p>Easy return andexchange policy within 7 days</p>
          </div>
        </div>
      </div>

      {/* ---------- Discription & review section ---------- */}
      <div className="mt-20">
        <div className="flex">
          <b className="border px-5 py-3 text-sm"> Description </b>
          <p className="border px-5 py-3 text-sm">Reviews (122)</p>
        </div>

        <div className="flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500">
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem
            ipsum, dolor sit amet consectetur adipisicing elit. At enim corporis
            nisi, obcaecati minima harum fuga sit repellat culpa vitae corrupti
            ullam accusantium commodi eveniet pariatur eius veritatis, ratione
            debitis! Earum facilis praesentium minus rem eligendi. Assumenda
            dolor incidunt aliquid ipsum nesciunt non, quo ex odio expedita
            doloribus, nam maxime rem velit!
          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eius,
            cupiditate. Amet, quibusdam? Magnam, tempora quae voluptatibus magni
            veniam error, laboriosam eligendi consequatur, sit dolores eaque
            animi. Aliquam, ad ducimus. Illum?
          </p>
        </div>
      </div>

      {/* ---------- display related product ----------  */}
      <RelatedProducts
        category={productData.category}
        subCategory={productData.subCategory}
      />
    </div>
  ) : (
    <div className="opacity-0"></div>
  );
};

export default Product;
