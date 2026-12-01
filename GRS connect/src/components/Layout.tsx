import { Outlet } from "react-router";
import Header from "./Header.tsx";

function Layout() {
  return (
    <div className="min-h-screen bg-[#111111] text-white">
      <Header />
      <Outlet />
    </div>
  );
}

export default Layout;
