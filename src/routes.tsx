import { createBrowserRouter } from "react-router";
import Root from "./components/Root";
import Home from "./pages/Home";
import Parcours from "./pages/Parcours";
import Competences from "./pages/Competences";
import Projets from "./pages/Projets";
import Contact from "./pages/Contact";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "parcours", Component: Parcours },
      { path: "competences", Component: Competences },
      { path: "projets", Component: Projets },
      { path: "contact", Component: Contact },
    ],
  },
]);
