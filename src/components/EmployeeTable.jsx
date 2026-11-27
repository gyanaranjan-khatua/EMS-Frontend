import React from "react";
import { Pencil, Trash2, Mail, Phone } from "lucide-react";

function EmployeeTable({ employees, onEdit, onDelete }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left min-w-[850px]">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              {[
                "Employee",
                "Contact",
                "Department",
                "Designation",
                "Salary",
                "Actions",
              ].map((heading) => (
                <th
                  key={heading}
                  className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {employees.map((employee) => (
              <tr
                key={employee._id}
                className="hover:bg-slate-50/70 transition"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                      {employee.name?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-slate-800">
                        {employee.name}
                      </p>
                      <p className="text-xs text-slate-400">
                        Joined{" "}
                        {employee.joiningDate
                          ? new Date(employee.joiningDate).toLocaleDateString()
                          : "N/A"}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-6 py-4">
                  <div className="space-y-1">
                    <p className="text-xs text-slate-600 flex items-center gap-2">
                      <Mail size={13} />
                      {employee.email}
                    </p>
                    <p className="text-xs text-slate-500 flex items-center gap-2">
                      <Phone size={13} />
                      {employee.phone}
                    </p>
                  </div>
                </td>

                <td className="px-6 py-4">
                  <span className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-xs font-semibold">
                    {employee.department}
                  </span>
                </td>

                <td className="px-6 py-4 text-sm text-slate-600">
                  {employee.designation}
                </td>

                <td className="px-6 py-4 text-sm font-semibold text-slate-800">
                  ₹{Number(employee.salary).toLocaleString("en-IN")}
                </td>

                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onEdit(employee)}
                      className="p-2 rounded-lg text-indigo-600 bg-indigo-50 hover:bg-indigo-100"
                      title="Edit"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      onClick={() => onDelete(employee._id)}
                      className="p-2 rounded-lg text-red-600 bg-red-50 hover:bg-red-100"
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {employees.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center py-16 text-slate-400">
                  No employees found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default EmployeeTable;