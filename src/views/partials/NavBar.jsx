import React from "react";
import { NavLink } from "react-router-dom";
import { Home, FileText, Zap, Users, BarChart2, UserCog } from "lucide-react";
import Icon from "../../assets/project-icon.png";

function Navbar() {
  const linkClasses =
    "flex items-center gap-2 p-3 rounded-lg hover:bg-blue-800 transition-colors";
  const activeClasses = "bg-blue-700 font-semibold";

  return (
    <div className="p-4 space-y-2">
      <div className="mb-6 flex items-center gap-2">
        <div className="flex items-center justify-between bg-white w-fit p-2 rounded-full">
          <img src={Icon} alt="" className="size-12" />
        </div>
        <span className="text-2xl font-serif font-semibold">TB Sentinel</span>
      </div>

      <NavLink
        to="/admin/dashboard"
        className={({ isActive }) =>
          isActive ? `${linkClasses} ${activeClasses}` : linkClasses
        }
      >
        <Home size={18} /> Dashboard
      </NavLink>

      <NavLink
        to="/admin/patient-records"
        className={({ isActive }) =>
          isActive ? `${linkClasses} ${activeClasses}` : linkClasses
        }
      >
        <FileText size={18} /> Patient Record
      </NavLink>

      <NavLink
        to="/admin/forecast"
        className={({ isActive }) =>
          isActive ? `${linkClasses} ${activeClasses}` : linkClasses
        }
      >
        <Zap size={18} /> ANN Forecast
      </NavLink>

      <NavLink
        to="/admin/requests"
        className={({ isActive }) =>
          isActive ? `${linkClasses} ${activeClasses}` : linkClasses
        }
      >
        <Users size={18} /> Requested Account
      </NavLink>

      <NavLink
        to="/admin/reports"
        className={({ isActive }) =>
          isActive ? `${linkClasses} ${activeClasses}` : linkClasses
        }
      >
        <BarChart2 size={18} /> Reports
      </NavLink>

      <NavLink
        to="/admin/users"
        className={({ isActive }) =>
          isActive ? `${linkClasses} ${activeClasses}` : linkClasses
        }
      >
        <UserCog size={18} /> User Management
      </NavLink>
    </div>
  );
}

export default Navbar;
