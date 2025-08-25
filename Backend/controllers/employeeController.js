import Employee from "../models/employeeModel.js";
import asyncHandler from "../middleware/asyncHandler.js";

// Get all employees
const getEmployees = asyncHandler(async (req, res) => {
  const employees = await Employee.find({}).sort({ createdAt: -1 });
  res.json(employees);
});

// Get single employee by ID
const getEmployeeById = asyncHandler(async (req, res) => {
  const employee = await Employee.findById(req.params.id);
  
  if (employee) {
    res.json(employee);
  } else {
    res.status(404).json({ message: "Employee not found" });
  }
});

// Create a new employee
const createEmployee = asyncHandler(async (req, res) => {
  const { name, phone, email, salary } = req.body;

  // Basic validation
  if (!name || !phone || !email || !salary) {
    return res.status(400).json({ 
      message: "Please provide all required fields: name, phone, email, salary" 
    });
  }

  // Check if email already exists
  const existingEmployee = await Employee.findOne({ email });
  if (existingEmployee) {
    return res.status(400).json({ message: "Employee with this email already exists" });
  }

  const employee = new Employee({
    name,
    phone,
    email,
    salary: Number(salary)
  });

  const createdEmployee = await employee.save();
  res.status(201).json(createdEmployee);
});

// Update employee
const updateEmployee = asyncHandler(async (req, res) => {
  const { name, phone, email, salary } = req.body;

  const employee = await Employee.findById(req.params.id);

  if (employee) {
    // Check if email is being changed and if it already exists
    if (email && email !== employee.email) {
      const existingEmployee = await Employee.findOne({ email });
      if (existingEmployee) {
        return res.status(400).json({ message: "Employee with this email already exists" });
      }
    }

    employee.name = name || employee.name;
    employee.phone = phone || employee.phone;
    employee.email = email || employee.email;
    employee.salary = salary ? Number(salary) : employee.salary;

    const updatedEmployee = await employee.save();
    res.json(updatedEmployee);
  } else {
    res.status(404).json({ message: "Employee not found" });
  }
});

// Delete employee
const deleteEmployee = asyncHandler(async (req, res) => {
  const employee = await Employee.findById(req.params.id);

  if (employee) {
    await employee.deleteOne();
    res.json({ message: "Employee removed successfully" });
  } else {
    res.status(404).json({ message: "Employee not found" });
  }
});

// Get employees with low salary
const getEmployeesWithLowSalary = asyncHandler(async (req, res) => {
  const employees = await Employee.find({ salary: { $lt: 10000 } }).sort({ salary: 1 });
  res.json(employees);
});

export {
  getEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  getEmployeesWithLowSalary
}; 