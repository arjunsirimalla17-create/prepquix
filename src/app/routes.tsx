import { createBrowserRouter, Navigate } from "react-router";
import { Home } from "./pages/Home";
import { Login } from "./pages/Login";
import { Signup } from "./pages/Signup";
import { Dashboard } from "./pages/Dashboard";
import { MockTest } from "./pages/MockTest";
import { Results } from "./pages/Results";
import { RevisionPlan } from "./pages/RevisionPlan";
import { Resources } from "./pages/Resources";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path: "/dashboard",
    element: <Dashboard />,
  },
  {
    path: "/mock-test",
    element: <MockTest />,
  },
  {
    path: "/results/:testId",
    element: <Results />,
  },
  {
    path: "/revision-plan",
    element: <RevisionPlan />,
  },
  {
    path: "/resources",
    element: <Resources />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);
