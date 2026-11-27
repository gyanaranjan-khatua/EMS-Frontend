import React from "react";
import {
  Users,
  LayoutDashboard,
  UserPlus,
  Building2,
  Settings,

} from "lucide-react";

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-950 text-white hidden md:flex flex-col">
      <div className="h-20 flex items-center gap-3 px-6 border-b border-white/10">
       

        <div>
          <h1 className="font-bold text-lg">Tarini Edifice Employ</h1>
          <p className="text-[10px] text-slate-400 tracking-widest">
            MANAGEMENT SYSTEM
          </p>
        </div>
      </div>

      <div className="px-4 py-7">
        <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold px-3 mb-4">
          Main Menu
        </p>

        <nav className="space-y-2">
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-indigo-600 text-white">
            <LayoutDashboard size={19} />
            <span className="text-sm font-medium">Dashboard</span>
          </div>

          <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white">
            <Users size={19} />
            <span className="text-sm">Employees</span>
          </div>

          <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white">
            <UserPlus size={19} />
            <span className="text-sm">Add Employee</span>
          </div>
        </nav>

        <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold px-3 mb-4 mt-10">
          Settings
        </p>

        <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5">
          <Building2 size={19} />
          <span className="text-sm">Departments</span>
        </div>

        <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5">
          <Settings size={19} />
          <span className="text-sm">Settings</span>
        </div>
      </div>

      <div className="mt-auto p-5">
        <div className="bg-white/5 rounded-2xl p-4">
          <p className="text-sm font-semibold">Employee Portal</p>
          <p className="text-xs text-slate-400 mt-1">
            Simple workforce management system.
          </p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;