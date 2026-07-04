import React, { Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import routers from "./routes";
import { NotFound } from "../pages";

const AppRoutes = () => {
  const routesRender = (routers) => {
    return routers.map((route, index) => (
      <Route key={index} path={route?.path} element={route?.element}>
        {route?.children && routesRender(route?.children)}
      </Route>
    ));
  };
  return (
    <Suspense fallback={<div>Loading....</div>}>
      <Routes>
        <Route element={<MainLayout />}>{routesRender(routers)}</Route>
        <Route path="*" element={<NotFound />}></Route>
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
