import React from "react";

import { Home,AboutUs,Services,Blog,ContactUs } from "../pages";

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
];

export default routers;
