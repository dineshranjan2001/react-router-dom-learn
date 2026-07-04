import React from "react";

import {
  Home,
  AboutUs,
  Services,
  Blog,
  ContactUs,
  Products,
  ProductDetails,
} from "../pages";

const routers = [
  {
    name: "Home",
    path: "/",
    element: <Home />,
    showInNavbar: true,
  },
  {
    name: "About Us",
    path: "/about-us",
    element: <AboutUs />,
    showInNavbar: true,
  },
  {
    name: "Services",
    path: "/services",
    element: <Services />,
    showInNavbar: true,
  },
  {
    name: "Blog",
    path: "/blog",
    element: <Blog />,
    showInNavbar: true,
  },
  {
    name: "Contact Us",
    path: "/contact-us",
    element: <ContactUs />,
    showInNavbar: true,
  },
  {
    name: "Product",
    path: "/products",
    element: <Products />,
    showInNavbar: true,
    children: [
      {
        path: ":productId",
        element: <ProductDetails />,
      },
    ],
  },
  {
    name: "Product Details",
    path: "/products/details/:productId",
    element: <ProductDetails />,
    showInNavbar: false,
  },
];

export default routers;
