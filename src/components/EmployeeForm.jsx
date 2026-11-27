import React, { useEffect, useState } from "react";
import { X } from "lucide-react";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  designation: "",
  department: "",
  salary: "",
  joiningDate: new Date().toISOString().split("T")[0],
};

function EmployeeForm({ isOpen, onClose, onSubmit, employee }) {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (employee) {
      setForm({
        name: employee.name || "",
        email: employee.email || "",
        phone: employee.phone || "",
        designation: employee.designation || "",
        department: employee.department || "",
        salary: employee.salary ?? "",
        joiningDate: employee.joiningDate
          ? new Date(employee.joiningDate).toISOString().split("T")[0]
          : initialForm.joiningDate,
      });
    } else {
      setForm(initialForm);
    }
  }, [employee, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...form,
      salary: Number(form.salary),
    });
  };

  const inputClass =
    "w-full mt-2 px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 text-sm";

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl my-auto">
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              {employee ? "Edit Employee" : "Add New Employee"}
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Enter employee information below.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-100 text-slate-500"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              { name: "name", label: "Full Name", type: "text" },
              { name: "email", label: "Email Address", type: "email" },
              { name: "phone", label: "Phone Number", type: "tel" },
              { name: "designation", label: "Designation", type: "text" },
            ].map((field) => (
              <div key={field.name}>
                <label className="text-sm font-semibold text-slate-700">
                  {field.label}
                </label>
                <input
                  required
                  type={field.type}
                  name={field.name}
                  value={form[field.name]}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder={`Enter ${field.label.toLowerCase()}`}
                />
              </div>
            ))}

            <div>
              <label className="text-sm font-semibold text-slate-700">
                Department
              </label>
              <select
                required
                name="department"
                value={form.department}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Select Department</option>
                {["IT", "HR", "Finance", "Marketing", "Sales", "Operations"].map(
                  (department) => (
                    <option key={department} value={department}>
                      {department}
                    </option>
                  )
                )}
              </select>
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-700">
                Monthly Salary (₹)
              </label>
              <input
                required
                min="0"
                type="number"
                name="salary"
                value={form.salary}
                onChange={handleChange}
                className={inputClass}
                placeholder="Enter salary"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="text-sm font-semibold text-slate-700">
                Joining Date
              </label>
              <input
                required
                type="date"
                name="joiningDate"
                value={form.joiningDate}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-8">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700"
            >
              {employee ? "Update Employee" : "Save Employee"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EmployeeForm;