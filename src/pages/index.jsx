import { lazy } from "react";

export const Home = lazy(() => import("./Home"));
export const AboutUs = lazy(() => import("./AboutUs"));
export const Services = lazy(() => import("./Services"));
export const Blog = lazy(() => import("./Blog"));
export const ContactUs = lazy(() => import("./ContactUs"));
export const NotFound = lazy(() => import("./NotFound"));
export const Products = lazy(() => import("./Products"));
export const ProductDetails= lazy(()=>import('./ProductDetails'));