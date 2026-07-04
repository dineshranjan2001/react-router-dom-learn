import React from 'react'
import { Link } from 'react-router-dom'

const ProductCard = () => {
  return (
      <div className="flex gap-5 w-xl bg-white p-3 rounded-lg shadow-md">
        <div>
          <img className="rounded-lg object-cover w-68 h-48"
            src="https://5.imimg.com/data5/SELLER/Default/2020/10/PK/RI/AH/105462405/homemade-food.jpeg"
            alt=""
          />
        </div>
        <div className="flex flex-col w-full justify-between">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Whole Wheat Loaf</h2>
            <span className="bg-green-100 px-4 py-2 rounded-full text-xs text-green-600 font-medium">In Stock: 40</span>
          </div>
          <div className="text-gray-400 text-sm w-1/2 ">Nutritious,fiber-rich and wholesome loaves.</div>
          <div className="flex justify-between items-center">
            <div className="text-3xl text-blue-400">$4.50</div>
            <Link to={'/products/1'} className="bg-blue-400 px-3 py-2 text-white rounded-md text-sm cursor-pointer">View Details</Link>
          </div>
        </div>
      </div>
  )
}

export default ProductCard