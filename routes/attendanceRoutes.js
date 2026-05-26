import express from "express";

import {markAttendance, getAttendanceByEmployee,} from "../controllers/attendanceController.js";

const router = express.Router();


// Mark attendance                   
router.post("/mark", markAttendance);


// Get attendance by employee ID
router.get("/:employeeId", getAttendanceByEmployee);

export default router;
