import React from "react";
import Icon from "../../assets/project-icon.png";
import Header from "./Header";

function Navbar() {
  return (
    <>
      <div className="w-full">
        <Header />
      </div>
      <nav className="bg-[#10367D] relative text-white w-64 h-screen p-4 flex flex-col z-40">
        <div className="mb-6 flex items-center gap-2">
          <div className="flex items-center justify-between bg-white w-fit p-2 rounded-full">
            <img src={Icon} alt="" className="size-12" />
          </div>
          <span className="text-2xl font-serif font-semibold">TB Sentinel</span>
        </div>
        <ul className="space-y-2">
          <button className="flex items-center p-2 hover:bg-blue-700 rounded w-full">
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokebuttonnecap="round"
                strokebuttonnejoin="round"
                strokeWidth="2"
                d="M3 12l2-2m0 0l7-7 7 7m-9 9l-2 2m2-2l7-7m-7 7V3"
              ></path>
            </svg>
            <span>Dashboard</span>
          </button>
          <button className="flex items-center p-2 hover:bg-blue-700 rounded w-full">
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokebuttonnecap="round"
                strokebuttonnejoin="round"
                strokeWidth="2"
                d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10l6 6v10a2 2 0 01-2 2z"
              ></path>
              <path
                strokebuttonnecap="round"
                strokebuttonnejoin="round"
                strokeWidth="2"
                d="M13 10h6"
              ></path>
              <path
                strokebuttonnecap="round"
                strokebuttonnejoin="round"
                strokeWidth="2"
                d="M13 14h6"
              ></path>
            </svg>
            <span>Patient Record</span>
          </button>
          <button className="flex items-center p-2 hover:bg-blue-700 rounded w-full">
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokebuttonnecap="round"
                strokebuttonnejoin="round"
                strokeWidth="2"
                d="M13 10V3L4 14h7v7l9-11h-7z"
              ></path>
            </svg>
            <span>ANN Forecast</span>
          </button>
          <button className="flex items-center p-2 hover:bg-blue-700 rounded w-full">
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokebuttonnecap="round"
                strokebuttonnejoin="round"
                strokeWidth="2"
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2-.895 2-2s-.89-2-2-2-2 .895-2 2 .89 2 2 2zm0 8c1.11 0 2-.895 2-2s-.89-2-2-2-2 .895-2 2 .89 2 2 2zm0 8c1.11 0 2-.895 2-2s-.89-2-2-2-2 .895-2 2 .89 2 2 2z"
              ></path>
            </svg>
            <span>Requested Account</span>
          </button>
          <button className="flex items-center p-2 hover:bg-blue-700 rounded w-full">
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokebuttonnecap="round"
                strokebuttonnejoin="round"
                strokeWidth="2"
                d="M9 17v-2a4 4 0 00-4-4H5m6 0a4 4 0 01-4-4V7m6 0a4 4 0 014-4h2a4 4 0 014 4v2m-6 0h6m-6 6h2a4 4 0 014 4v2m-6 0h6m-6-6v2m0 6v-2"
              ></path>
            </svg>
            <span>Reports</span>
          </button>
          <button className="flex items-center p-2 hover:bg-blue-700 rounded w-full">
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokebuttonnecap="round"
                strokebuttonnejoin="round"
                strokeWidth="2"
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
              ></path>
            </svg>
            <span>User Management</span>
          </button>
        </ul>
      </nav>
    </>
  );
}

export default Navbar;
