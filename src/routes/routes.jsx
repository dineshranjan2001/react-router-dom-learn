import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import React from "react";

const Home=React.lazy(()=>import('../pages/Home'));
const AboutUs=React.lazy(()=>import('../pages/AboutUs'));
const Services=React.lazy(()=>import('../pages/Services'));
const Blog=React.lazy(()=>import('../pages/Blog'));
const ContactUs=React.lazy(()=>import('../pages/ContactUs'));
const NotFound=React.lazy(()=>import('../pages/NotFound'));

export default router=createBrowserRouter([
    {
        path:'/',
        element:<MainLayout/>,
        errorElement:<NotFound/>,
        children:[
            {
                index:true,
                element:<Home/>
            },
            {
                path:'/about-us',
                element:<AboutUs/>
            },
            {
                path:'/services',
                element:<Services/>
            },
            {
                path:'/blogs',
                element:<Blog/>
            },
            {
                path:'/contact-us',
                element:<ContactUs/>
            },
            {
                path:'*',
                element:<NotFound/>
            }
        ]
    }
]);