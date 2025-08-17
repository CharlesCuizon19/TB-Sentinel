import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function UserButton() {
  const [open, setOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState("Admin Portal");

  const handleSelect = (role) => {
    setSelectedRole(role);
    setOpen(false);
  };

  return (
    <div className="relative inline-block text-left">
      {/* Button */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 bg-[#10367D] text-white rounded-lg px-4 py-2 mt-4 hover:bg-[#0d2b61] transition"
      >
        <span>{selectedRole}</span>
        {open ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>

      {/* Dropdown Menu */}
      {open && (
        <div className="absolute w-48 rounded-lg bg-white shadow-lg border border-gray-200">
          <ul className="py-2 text-gray-700">
            <li
              className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
              onClick={() => handleSelect("Admin Portal")}
            >
              Admin
            </li>
            <li
              className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
              onClick={() => handleSelect("Physician Portal")}
            >
              Physician
            </li>
            <li
              className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
              onClick={() => handleSelect("Patient Portal")}
            >
              Patient
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
