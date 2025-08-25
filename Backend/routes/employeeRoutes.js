import express from 'express';
const router = express.Router();

import { 
  getEmployees, 
  createEmployee, 
  deleteEmployee, 
  updateEmployee, 
  getEmployeesWithLowSalary,
  getEmployeeById 
} from '../controllers/employeeController.js';

// Employee routes
router.route('/').get(getEmployees).post(createEmployee);
router.route('/:id').get(getEmployeeById).put(updateEmployee).delete(deleteEmployee);
router.get('/low-salary', getEmployeesWithLowSalary);



export default router; 