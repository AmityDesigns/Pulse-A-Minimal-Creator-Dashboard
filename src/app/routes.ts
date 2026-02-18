import { createBrowserRouter } from "react-router";
import { Landing } from "./pages/Landing";
import { DashboardLayout } from "./pages/DashboardLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Landing,
  },
  {
    path: "/dashboard",
    Component: DashboardLayout,
  },
]);