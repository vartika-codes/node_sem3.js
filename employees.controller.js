import Employee from "../models/employee.models.js"

// CREATE: Add a new employee
const createEmployee = async (req, res) => {
    try {
        const employee = await Employee.create(req.body)

        return res.status(201).json({
            message: "Employee added successfully",
            data: employee
        })

    } catch (error) {
        console.log("Error in creating employee:", error.message)

        return res.status(500).json({
            message: error.message,
            data: null
        })
    }
}

// READ: Get all employees
const getAllEmployees = async (req, res) => {
    try {
        const employees = await Employee.find()

        return res.status(200).json({
            message: "All employee data retrieved successfully",
            data: employees
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message,
            data: null
        })
    }
}

// READ: Get employee by ID
const getEmployeeById = async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id)

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found",
                data: null
            })
        }

        return res.status(200).json({
            message: "Employee fetched successfully",
            data: employee
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message,
            data: null
        })
    }
}

// UPDATE: Update employee data
const updateEmployee = async (req, res) => {
    try {
        const employee = await Employee.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        )

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found",
                data: null
            })
        }

        return res.status(200).json({
            message: "Employee updated successfully",
            data: employee
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message,
            data: null
        })
    }
}

// DELETE: Delete employee data
const deleteEmployee = async (req, res) => {
    try {
        const employee = await Employee.findByIdAndDelete(req.params.id)

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found",
                data: null
            })
        }

        return res.status(200).json({
            message: "Employee deleted successfully",
            data: employee
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message,
            data: null
        })
    }
}