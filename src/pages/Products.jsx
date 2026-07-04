import React from "react";
import ProductCard from "../components/ProductCard";
import { Outlet, useMatch } from "react-router-dom";

const Products = () => {
  //const isMatched = useMatch("/products/:productId");

  return (
    <>
      {/* {!isMatched && (
        <div className="flex flex-wrap gap-4 m-5">
          <ProductCard />
        </div>
      )} */}
      <div className="flex flex-wrap gap-4 m-5">
        <ProductCard />
      </div>
      <Outlet></Outlet>
    </>
  );
};

export default Products;
