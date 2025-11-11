"use client";
import { useEffect, useState } from "react";
import { Employee } from "../types/employee";
import {
  getEmployees,
  addEmployee,
  updateEmployee,
  deleteEmployee,
} from "../lib/api";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Home() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [filteredEmployees, setFilteredEmployees] = useState<Employee[]>([]);
  const [formData, setFormData] = useState<Employee>({
    id: 0,
    fullName: "",
    email: "",
    department: "",
    salary: 0,
  });
  const [isEditing, setIsEditing] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const data = await getEmployees();
      setEmployees(data);
      setFilteredEmployees(data);
    } catch {
      toast.error("❌ Failed to fetch employees");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);

    if (term.trim() === "") {
      setFilteredEmployees(employees);
    } else {
      setFilteredEmployees(
        employees.filter(
          (emp) =>
            emp.fullName.toLowerCase().includes(term) ||
            emp.department.toLowerCase().includes(term)
        )
      );
    }
  };

  const openModal = (emp?: Employee) => {
    if (emp) {
      setFormData(emp);
      setIsEditing(true);
    } else {
      setFormData({
        id: 0,
        fullName: "",
        email: "",
        department: "",
        salary: 0,
      });
      setIsEditing(false);
    }
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (isEditing) {
        await updateEmployee(formData);
        toast.success("✅ Employee updated successfully");
      } else {
        await addEmployee(formData);
        toast.success("✅ Employee added successfully");
      }
      closeModal();
      fetchEmployees();
    } catch {
      toast.error("❌ Failed to save employee");
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this employee?")) {
      try {
        await deleteEmployee(id);
        toast.success("🗑️ Employee deleted");
        fetchEmployees();
      } catch {
        toast.error("❌ Failed to delete employee");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <ToastContainer position="top-right" autoClose={2000} />
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-2xl p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-blue-700">
            Employee Management
          </h1>
          <button
            onClick={() => openModal()}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            + Add Employee
          </button>
        </div>

        {/* Search Bar */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="🔍 Search by name or department..."
            value={searchTerm}
            onChange={handleSearch}
            className="w-full border p-2 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>

        {/* Employee Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-200 rounded-lg">
            <thead className="bg-gray-50">
              <tr>
                <th className="border p-3 text-left">ID</th>
                <th className="border p-3 text-left">Full Name</th>
                <th className="border p-3 text-left">Email</th>
                <th className="border p-3 text-left">Department</th>
                <th className="border p-3 text-left">Salary</th>
                <th className="border p-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.length > 0 ? (
                filteredEmployees.map((emp) => (
                  <tr
                    key={emp.id}
                    className="hover:bg-gray-50 transition border-t"
                  >
                    <td className="p-3">{emp.id}</td>
                    <td className="p-3">{emp.fullName}</td>
                    <td className="p-3">{emp.email}</td>
                    <td className="p-3">{emp.department}</td>
                    <td className="p-3">₹{emp.salary}</td>
                    <td className="p-3 text-center space-x-2">
                      <button
                        onClick={() => openModal(emp)}
                        className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(emp.id)}
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="text-center text-gray-500 py-4 italic"
                  >
                    No employees found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal for Add/Edit */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg w-[400px]">
            <h2 className="text-xl font-semibold mb-4 text-center">
              {isEditing ? "Edit Employee" : "Add New Employee"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleChange}
                className="border w-full p-2 rounded"
                required
              />
              <input
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="border w-full p-2 rounded"
                required
              />
              <input
                name="department"
                placeholder="Department"
                value={formData.department}
                onChange={handleChange}
                className="border w-full p-2 rounded"
                required
              />
              <input
                name="salary"
                type="number"
                placeholder="Salary"
                value={formData.salary}
                onChange={handleChange}
                className="border w-full p-2 rounded"
                required
              />
              <div className="flex justify-between mt-4">
                <button
                  type="submit"
                  className={`${
                    isEditing ? "bg-yellow-500" : "bg-blue-600"
                  } text-white px-4 py-2 rounded hover:opacity-90`}
                >
                  {isEditing ? "Update" : "Add"}
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
