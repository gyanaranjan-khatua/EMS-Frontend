import React from "react";
import { Bell, Search } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
function Navbar() {
    const { admin, logout } = useAuth();
const navigate = useNavigate();

const handleLogout = () => {
  logout();
  navigate("/login", { replace: true });
};
  return (
    <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-5 md:px-8">
      <div>
        <h2 className="text-lg font-bold text-slate-800">
          Employee Management
        </h2>
        <p className="text-xs text-slate-400">
          Manage your workforce efficiently
        </p>
      </div>

      <div className="flex items-center gap-4">
      

        <div className="flex items-center gap-3 border-l pl-4 border-slate-200">
          <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
            A
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-800">Admin</p>
            <p className="text-xs text-slate-400">Administrator</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
  <div className="hidden sm:block text-right">
    <p className="text-sm font-semibold text-slate-800">
      {admin?.name || "Administrator"}
    </p>
    <p className="text-xs text-slate-500">
      {admin?.email}
    </p>
  </div>

  <button
    onClick={handleLogout}
    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition"
  >
    <LogOut size={17} />
    <span className="text-sm font-medium">Logout</span>
  </button>
</div>
      </div>
    </header>
  );
}

export default Navbar;