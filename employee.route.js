import express from 'express'
const router = express.Router()
import.getEmployeeById from '../controllers/employee.js';

router.get("/", getEmployees);
router.get("/", createEmployees);
router.get("/":id, getEmployeesById);
router.get("/":id, updateEmployees);
router.delete("/":id, deleteEmployees);