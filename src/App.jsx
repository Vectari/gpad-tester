import { Outlet, ScrollRestoration } from "react-router-dom";
import { Navbar } from "./components/Navbar/Navbar";
import { useSeo } from "./hooks/useSeo";
import ScrollToTopButton from "./components/ScrollToTopButton/ScrollToTopButton";
// import { MainPageInfo } from "./components/MainPageInfo/MainPageInfo";
// import { Footer } from "./components/Footer/Footer";

function App() {
  useSeo();
  return (
    <>
      <Navbar />
      <main
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "100%",
        }}
      >
        <Outlet />
      </main>
      <ScrollToTopButton />
      <ScrollRestoration />
      {/* <MainPageInfo /> */}
      {/* <Footer /> */}
    </>
  );
}

export default App;
