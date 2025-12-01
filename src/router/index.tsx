import { createBrowserRouter } from "react-router-dom";
import App from "../App";

import DashboardPage from "../pages/DashboardPage";
import ProjectsFormPage from "../pages/projects/FormPage";
import ProjectsListPage from "../pages/projects/ListPage";
import ReservoirsFormPage from "../pages/reservoirs/FormPage";
import ReservoirsListPage from "../pages/reservoirs/ListPage";
import WellTargetsFormPage from "../pages/well-targets/FormPage";
import WellTargetsListPage from "../pages/well-targets/ListPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <DashboardPage /> },

      { path: "projects", element: <ProjectsListPage /> },
      { path: "projects/new", element: <ProjectsFormPage /> },

      { path: "reservoirs", element: <ReservoirsListPage /> },
      { path: "reservoirs/new", element: <ReservoirsFormPage /> },

      { path: "well-targets", element: <WellTargetsListPage /> },
      { path: "well-targets/new", element: <WellTargetsFormPage /> },
    ],
  },
]);
