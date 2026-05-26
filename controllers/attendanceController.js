import Attendance from "../models/attendance.js";


// MARK ATTENDANCE
export const markAttendance = async (req, res) => {
  try {
    const { employeeId, employeeName, status, date } = req.body;

    // Validation
    if (!employeeId || !employeeName || !status || !date) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Check duplicate attendance
    const existingAttendance = await Attendance.findOne({
      employeeId,
      date,
    });

    if (existingAttendance) {
      return res.status(400).json({
        success: false,
        message: "Attendance already marked for today",
      });
    }

    // Create attendance
    const attendance = await Attendance.create({
      employeeId,
      employeeName,
      status,
      date,
    });

    res.status(201).json({
      success: true,
      message: "Attendance marked successfully",
      data: attendance,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



// GET ATTENDANCE BY EMPLOYEE ID
export const getAttendanceByEmployee = async (req, res) => {
  try {
    const { employeeId } = req.params;

    const attendance = await Attendance.find({
      employeeId,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: attendance.length,
      data: attendance,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

