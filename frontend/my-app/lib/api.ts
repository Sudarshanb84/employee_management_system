import axios from "axios";
import { Employee } from "../types/employee";

const API_BASE_URL = "http://localhost:5121/api/Employee";

// ✅ Get all employees
export const getEmployees = async (): Promise<Employee[]> => {
  const response = await axios.get(API_BASE_URL);
  return response.data;
};

// ✅ Add employee
export const addEmployee = async (employee: Employee): Promise<void> => {
  await axios.post(API_BASE_URL, employee);
};

// ✅ Update employee
export const updateEmployee = async (employee: Employee): Promise<void> => {
  await axios.put(API_BASE_URL, employee);
};

// ✅ Delete employee
export const deleteEmployee = async (id: number): Promise<void> => {
  await axios.delete(`${API_BASE_URL}/${id}`);
};
