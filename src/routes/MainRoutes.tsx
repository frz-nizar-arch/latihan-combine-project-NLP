import { useMemo } from "react";
import {
  Navigate,
  Route,
  Routes,
} from "react-router-dom";
import { AdminLayout } from "../layout";
import { otherRoutes } from "./routeRegistry";
import { useFlattenRoutes } from "./useFlattenRoute";
import { PublicLayout } from "../layout/publicLayout/PublicLayout";

export const MainRoute = () => {
  const flattenedRoutes = useFlattenRoutes();

  const publicRouteList = useMemo(() => {
    return otherRoutes.map((route: ISidebarRoute, index: number) => {
      return <Route key={index} path={route.path} element={route.element} />
    });
  }, [otherRoutes]);

  const privateRouteList = useMemo(() => {
    const routes = [...flattenedRoutes, ...otherRoutes];
    return routes.map((route: ISidebarRoute, index: number) => {
      return (
        <Route key={index} path={route.path} element={route.element} />
      )
    });
  }, [flattenedRoutes]);

  return (
    <Routes>
      <Route path="/" element={<PublicLayout />} >
        {/* <Route path="/" element={<Navigate to={"/"} replace />} /> */}
        {publicRouteList}
      </Route>

      <Route path="/" element={<AdminLayout />} >
        <Route path="/dashboard" element={<Navigate to={"/dashboard"} replace />} />
        {privateRouteList}
      </Route>
    </Routes>
  );
};