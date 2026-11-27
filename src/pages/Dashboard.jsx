import React, { useEffect, useMemo, useState } from "react";
import {
  Users,
  UserPlus,
  Building2,
  IndianRupee,
  Search,
  Plus,
  RefreshCw,
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeTable from "../components/EmployeeTable";

import {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from "../services/employeeService";

function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");


  const fetchEmployees = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getEmployees();
      setEmployees(response.data.employees || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to fetch employees. Check your backend server."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);


  const handleSubmit = async (formData) => {
    try {
      setError("");

      if (selectedEmployee) {
        await updateEmployee(selectedEmployee._id, formData);
        setSuccess("Employee updated successfully!");
      } else {
        await createEmployee(formData);
        setSuccess("Employee added successfully!");
      }

      setIsFormOpen(false);
      setSelectedEmployee(null);

      await fetchEmployees();
    } catch (err) {
      setError(
        err.response?.data?.message || "Something went wrong. Please try again."
      );
    }
  };


  const handleEdit = (employee) => {
    setSelectedEmployee(employee);
    setIsFormOpen(true);
  };


  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) return;

    try {
      await deleteEmployee(id);
      setSuccess("Employee deleted successfully!");
      await fetchEmployees();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete employee."
      );
    }
  };

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const searchText = search.toLowerCase();

      return (
        employee.name?.toLowerCase().includes(searchText) ||
        employee.email?.toLowerCase().includes(searchText) ||
        employee.department?.toLowerCase().includes(searchText) ||
        employee.designation?.toLowerCase().includes(searchText)
      );
    });
  }, [employees, search]);

  // DASHBOARD STATISTICS
  const totalSalary = employees.reduce(
    (total, employee) => total + Number(employee.salary || 0),
    0
  );

  const totalDepartments = new Set(
    employees.map((employee) => employee.department)
  ).size;

  const stats = [
    {
      title: "Total Employees",
      value: employees.length,
      icon: Users,
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      title: "Departments",
      value: totalDepartments,
      icon: Building2,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Monthly Payroll",
      value: `₹${totalSalary.toLocaleString("en-IN")}`,
      icon: IndianRupee,
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "Filtered Results",
      value: filteredEmployees.length,
      icon: UserPlus,
      color: "bg-purple-50 text-purple-600",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar />

      <main className="flex-1 min-w-0">
        <Navbar />

        <div className="p-5 md:p-8 max-w-[1600px] mx-auto">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <p className="text-sm text-slate-400 mb-1">
                Overview / Dashboard
              </p>

              <h1 className="text-2xl md:text-3xl font-bold text-slate-800">
                Dashboard
              </h1>

              <p className="text-sm text-slate-500 mt-2">
                Welcome back! Here's your employee management overview.
              </p>
            </div>

            <button
              onClick={() => {
                setSelectedEmployee(null);
                setIsFormOpen(true);
              }}
              className="flex items-center justify-center gap-2 px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md font-semibold text-sm shadow-lg shadow-indigo-200 transition"
            >
              <Plus size={18} />
              Add Employee
            </button>
          </div>

          
          {error && (
            <div className="mb-5 p-4 rounded-xl bg-red-50 text-red-700 text-sm flex justify-between gap-3">
              {error}
              <button onClick={() => setError("")}>✕</button>
            </div>
          )}

          {success && (
            <div className="mb-5 p-4 rounded-xl bg-emerald-50 text-emerald-700 text-sm flex justify-between gap-3">
              {success}
              <button onClick={() => setSuccess("")}>✕</button>
            </div>
          )}

        
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-md transition"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm text-slate-500 font-medium">
                        {stat.title}
                      </p>

                      <h3 className="text-2xl font-bold text-slate-800 mt-3">
                        {stat.value}
                      </h3>
                    </div>

                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.color}`}
                    >
                      <Icon size={23} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

      
          <div className="bg-white border border-slate-200 rounded-2xl p-5 md:p-6 mb-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  Employee Directory
                </h2>
                <p className="text-sm text-slate-400 mt-1">
                  Manage and monitor your employees.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative">
                  <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="text"
                    placeholder="Search employees..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full sm:w-64 pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-indigo-500 text-sm"
                  />
                </div>

                <button
                  onClick={fetchEmployees}
                  className="flex items-center justify-center gap-2 px-4 py-3 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 text-sm font-medium"
                >
                  <RefreshCw size={16} />
                  Refresh
                </button>
              </div>
            </div>

            {loading ? (
              <div className="py-16 text-center text-slate-400">
                Loading employees...
              </div>
            ) : (
              <EmployeeTable
                employees={filteredEmployees}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            )}

            <div className="flex flex-col sm:flex-row justify-between gap-2 mt-5 text-xs text-slate-400">
              <p>
                Showing {filteredEmployees.length} of {employees.length} employees
              </p>
              <p>Employee Management System</p>
            </div>
          </div>
        </div>
      </main>

      {/* ADD / EDIT MODAL */}
      <EmployeeForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setSelectedEmployee(null);
        }}
        onSubmit={handleSubmit}
        employee={selectedEmployee}
      />
    </div>
  );
}

export default Dashboard;