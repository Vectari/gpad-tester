import "./styles/globals.css";
import ReactDOM from "react-dom/client";
import React from "react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { Main } from "./components/Main/Main.jsx";
import { ArticlesHub } from "./components/Articles/ArticlesHub.jsx";
import { ArticlePage, OldGuideUrl } from "./components/Articles/ArticlePage.jsx";
import App from "./App.jsx";
import { PlayerOne } from "./views/PlayerOne/PlayerOne.jsx";
import { PlayerTwo } from "./views/PlayerTwo/PlayerTwo.jsx";
import { PlayerThree } from "./views/PlayerThree/PlayerThree.jsx";
import { PlayerFour } from "./views/PlayerFour/PlayerFour.jsx";
import { About } from "./components/About/About.jsx";
import { Calibration } from "./components/Calibration/Calibration.jsx";
import { FullTest } from "./components/FullTest/FullTest.jsx";
// import { ErrorPage } from "./components/ErrorPage/ErrorPage.jsx";

// After a new deploy an open tab may ask for files that are gone, so reload once
window.addEventListener("vite:preloadError", () => {
  const last = Number(sessionStorage.getItem("reloadedAt"));
  if (Date.now() - last < 10000) return;
  sessionStorage.setItem("reloadedAt", String(Date.now()));
  window.location.reload();
});

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    // errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: (
          <>
            <Main />
            <PlayerOne />
          </>
        ),
      },
      {
        path: "main",
        element: <Main />,
        children: [
          { index: true, element: <PlayerOne /> },
          { path: "one", element: <PlayerOne /> },
          { path: "two", element: <PlayerTwo /> },
          { path: "three", element: <PlayerThree /> },
          { path: "four", element: <PlayerFour /> },
        ],
      },
      {
        path: "ps-controller-test",
        element: <FullTest />,
      },
      {
        path: "calibration",
        element: <Calibration />,
      },
      { path: "guides", element: <ArticlesHub /> },
      { path: "guides/:slug", element: <ArticlePage /> },
      { path: "guides/*", element: <OldGuideUrl /> },
      {
        path: "about",
        element: <About />,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
