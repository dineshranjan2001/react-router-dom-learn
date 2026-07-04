import React from "react";
import { useNavigate, useParams } from "react-router-dom";

const ProductDetails = () => {
  const navigate = useNavigate();
  const { productId } = useParams();
  return (
    <>
      <div className="text-center text-2xl m-5">
        ProductDetails with:{productId}
      </div>
      <div className="flex justify-center items-center gap-3">
        <button
          className="bg-amber-950 text-white px-4 py-2 rounded-lg cursor-pointer active:scale-95"
          onClick={() => navigate("/")}
        >
          Back to home
        </button>
        <button
          className="bg-red-900 text-white px-4 py-2 rounded-lg cursor-pointer active:scale-95"
          onClick={() => navigate(-1)}
        >
          Back
        </button>
      </div>
    </>
  );
};

export default ProductDetails;
