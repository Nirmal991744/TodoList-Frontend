import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "../Footer";

const Layout = () => {
  return (
    <div>
      <Navbar />
      <main style={{ padding: "1rem" }}>
        <Outlet />
      </main>
      <Footer></Footer>t
    </div>
  );
};

export default Layout;
