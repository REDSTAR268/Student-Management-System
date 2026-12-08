
const User = require("../models/User");
const Student = require("../models/Student");

// Get the logged-in student's own profile
const getMyProfile = async (req, res) => {
  try {
    const student = await Student.findOne({
      user: req.user.id,
    }).populate("user", "fullName email role");

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student profile not found.",
      });
    }

    return res.status(200).json({
      success: true,
      student,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Could not retrieve student profile.",
    });
  }
};

// Get all students (Admin)

const getAllStudents = async (req, res) => {
  const page = Math.max(
    1,
    Number.parseInt(req.query.page, 10) || 1
  );

  const limit = Math.min(
    50,
    Math.max(
      1,
      Number.parseInt(req.query.limit, 10) || 10
    )
  );

  const search = (req.query.search || "").trim();

  const skip = (page - 1) * limit;

  // Build the search conditions
  const filter = {};

  if (search) {
    const matchingUsers = await User.find({
      $or: [
        { fullName: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ],
      role: "Student",
    }).select("_id");

    filter.$or = [
      { user: { $in: matchingUsers.map((user) => user._id) } },
      { course: { $regex: search, $options: "i" } },
    ];
  }

  const [students, totalStudents] = await Promise.all([
    Student.find(filter)
      .populate("user", "fullName email role")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),

    Student.countDocuments(filter),
  ]);

  const totalPages = Math.ceil(totalStudents / limit);

  res.status(200).json({
    success: true,
    students,
    pagination: {
      currentPage: page,
      totalPages,
      totalStudents,
      pageSize: limit,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    },
  });
};


// Get one student (Admin)
const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id)
      .populate("user", "fullName email role");

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found.",
      });
    }

    return res.status(200).json({
      success: true,
      student,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Invalid student ID.",
    });
  }
};

// Create student (Admin)
const createStudent = async (req, res) => {
  let user;

  try {
    const {
      fullName,
      email,
      password,
      phone,
      course,
      level,
      registrationDate,
    } = req.body;

    if (
      !fullName ||
      !email ||
      !password ||
      !phone ||
      !course ||
      !level
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required student information.",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters.",
      });
    }

    const existingUser = await User.findOne({
      email: email.toLowerCase().trim(),
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    // Create the Student user account
    user = await User.create({
      fullName,
      email,
      password,
      role: "Student",
    });

    // Create the academic profile
    const student = await Student.create({
      user: user._id,
      phone,
      course,
      level,
      ...(registrationDate ? { registrationDate } : {}),
    });

    await student.populate("user", "fullName email role");

    return res.status(201).json({
      success: true,
      message: "Student created successfully.",
      student,
    });
  } catch (error) {
    // Remove the account if profile creation fails
    if (user) {
      await User.findByIdAndDelete(user._id);
    }

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "A student with this information already exists.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Could not create student.",
    });
  }
};

// Update student (Admin)
const updateStudent = async (req, res) => {
  try {
    const {
      fullName,
      email,
      phone,
      course,
      level,
      registrationDate,
    } = req.body;

    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found.",
      });
    }

    const userUpdates = {};

    if (fullName !== undefined) userUpdates.fullName = fullName;
    if (email !== undefined) userUpdates.email = email;

    if (Object.keys(userUpdates).length > 0) {
      await User.findByIdAndUpdate(
        student.user,
        userUpdates,
        {
          runValidators: true,
          new: true,
        }
      );
    }

    if (phone !== undefined) student.phone = phone;
    if (course !== undefined) student.course = course;
    if (level !== undefined) student.level = level;

    if (registrationDate !== undefined) {
      student.registrationDate = registrationDate;
    }

    await student.save();
    await student.populate("user", "fullName email role");

    return res.status(200).json({
      success: true,
      message: "Student updated successfully.",
      student,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "That email address is already in use.",
      });
    }

    return res.status(400).json({
      success: false,
      message: "Could not update student.",
    });
  }
};

// Delete student (Admin)
const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found.",
      });
    }

    // Delete the academic profile and associated account
    await Student.findByIdAndDelete(student._id);
    await User.findByIdAndDelete(student.user);

    return res.status(200).json({
      success: true,
      message: "Student deleted successfully.",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Could not delete student.",
    });
  }
};

module.exports = {
  getMyProfile,
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
};
