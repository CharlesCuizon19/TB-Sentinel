import React from "react";
import Navbar from "../partials/NavBar";
import Header from "../partials/Header";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-blue-900 text-white">
        <Navbar />
      </aside>

      {/* Right side (Header + Content) */}
      <div className="flex flex-col flex-1">
        {/* Header */}
        <header className="h-16 bg-blue-900 text-white flex items-center px-6 shadow-md">
          <Header />
        </header>

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-y-auto bg-gray-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;
