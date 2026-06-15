import {
  createBrowserRouter,
} from "react-router";
import AppLayout from "./layout/AppLayout";
import AdminLayout from "./layout/AdminLayout";
import Home from "./pages/public/Home";
import Login from "./pages/public/Login";
import AdminHome from "./pages/private/AdminHome";
import Matches from "./pages/public/Matches";
import Player from "./pages/public/Player";
import LiveDashBoard from "./pages/public/LiveDashBoard";

let router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout/>,
    children: [{
      index: true,
      element: <Home />
    },
    {
      path: "match/:seriesId?",
      element: <Matches />
    },
    {
      path: "player",
      element: <Player />
    },
    {
      path: "live/:match_id",
      element: <LiveDashBoard />
    },
    {
      path: "login",
      element: <Login />
    },
  ]
  },
  {
    path: "/admin",
    element: <AdminLayout/>,
    children: [{
      index: true,
      element: <AdminHome />
    }]
  },
]);

export default router;
