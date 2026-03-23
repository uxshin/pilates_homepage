import { createBrowserRouter } from "react-router";
import Home from "./pages/Home";
import PostDetail from "./pages/PostDetail";
import AdminLogin from "./pages/AdminLogin";
import AdminWrite from "./pages/AdminWrite";
import NotFound from "./pages/NotFound";
import RehabPilates from "./pages/jamsil/RehabPilates";
import LowBackPilates from "./pages/jamsil/LowBackPilates";
import PelvisPilates from "./pages/jamsil/PelvisPilates";
import HipPilates from "./pages/jamsil/HipPilates";
import NeckPilates from "./pages/jamsil/NeckPilates";
import ShoulderPilates from "./pages/jamsil/ShoulderPilates";
import ScoliosisPilates from "./pages/jamsil/ScoliosisPilates";
import PainHub from "./pages/jamsil/PainHub";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/post/:id",
    Component: PostDetail,
  },
  {
    path: "/admin/login",
    Component: AdminLogin,
  },
  {
    path: "/admin/write",
    Component: AdminWrite,
  },
  {
    path: "/jamsil/rehab",
    Component: RehabPilates,
  },
  {
    path: "/jamsil/low-back",
    Component: LowBackPilates,
  },
  {
    path: "/jamsil/pelvis",
    Component: PelvisPilates,
  },
  {
    path: "/jamsil/hip",
    Component: HipPilates,
  },
  {
    path: "/jamsil/neck",
    Component: NeckPilates,
  },
  {
    path: "/jamsil/shoulder",
    Component: ShoulderPilates,
  },
  {
    path: "/jamsil/scoliosis",
    Component: ScoliosisPilates,
  },
  {
    path: "/jamsil/pain",
    Component: PainHub,
  },
  {
    path: "*",
    Component: NotFound,
  },
]);