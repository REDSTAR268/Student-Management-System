
const User = require("../models/User");
const Student = require("../models/Student");

// Admin dashboard statistics
const getDashboardStats = async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();

    const totalAdmins = await User.countDocuments({
      role: "Admin",
    });

    const studentsByCourse = await Student.aggregate([
      {
        $group: {
          _id: "$course",
          total: { $sum: 1 },
        },
      },
      {
        $sort: { total: -1 },
      },
    ]);

    const studentsByLevel = await Student.aggregate([
      {
        $group: {
          _id: "$level",
          total: { $sum: 1 },
        },
      },
      {
        $sort: { total: -1 },
      },
    ]);

    return res.status(200).json({
      success: true,
      statistics: {
        totalStudents,
        totalAdmins,
        studentsByCourse,
        studentsByLevel,
      },
    });
  } catch (error) {
    console.error("Dashboard statistics error:", error);

    return res.status(500).json({
      success: false,
      message: "Could not retrieve dashboard statistics.",
    });
  }
};

// Get all Admin accounts
const getAllAdmins = async (req, res) => {
  try {
    const admins = await User.find({
      role: "Admin",
    })
      .select("fullName email role isSuperAdmin createdAt")
      .sort({ createdAt: 1 });

    return res.status(200).json({
      success: true,
      count: admins.length,
      admins,
    });
  } catch (error) {
    console.error("Get Admins error:", error);

    return res.status(500).json({
      success: false,
      message: "Could not retrieve Admin accounts.",
    });
  }
};

// Create a new Admin account
const createAdmin = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    if (!fullName || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide full name, email, and password.",
      });
    }

    if (
      typeof fullName !== "string" ||
      fullName.trim().length < 2 ||
      fullName.trim().length > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Full name must contain between 2 and 100 characters.",
      });
    }

    if (typeof email !== "string") {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address.",
      });
    }

    if (typeof password !== "string" || password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters long.",
      });
    }

    if (password.length > 128) {
      return res.status(400).json({
        success: false,
        message: "Password cannot exceed 128 characters.",
      });
    }

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    const admin = await User.create({
      fullName: fullName.trim(),
      email: normalizedEmail,
      password,
      role: "Admin",
      isSuperAdmin: false,
    });

    return res.status(201).json({
      success: true,
      message: "Admin account created successfully.",
      admin: {
        id: admin._id,
        fullName: admin.fullName,
        email: admin.email,
        role: admin.role,
        isSuperAdmin: admin.isSuperAdmin,
        createdAt: admin.createdAt,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    console.error("Create Admin error:", error);

    return res.status(500).json({
      success: false,
      message: "Could not create Admin account.",
    });
  }
};

// Update an existing Admin account
const updateAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const { fullName, email, password } = req.body;

    const admin = await User.findOne({
      _id: id,
      role: "Admin",
    });

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin account not found.",
      });
    }

    if (admin.isSuperAdmin) {
      return res.status(403).json({
        success: false,
        message: "The Original Admin account cannot be modified here.",
      });
    }

    if (fullName !== undefined) {
      if (
        typeof fullName !== "string" ||
        fullName.trim().length < 2 ||
        fullName.trim().length > 100
      ) {
        return res.status(400).json({
          success: false,
          message: "Full name must contain between 2 and 100 characters.",
        });
      }

      admin.fullName = fullName.trim();
    }

    if (email !== undefined) {
      if (typeof email !== "string") {
        return res.status(400).json({
          success: false,
          message: "Please provide a valid email address.",
        });
      }

      const normalizedEmail = email.trim().toLowerCase();

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(normalizedEmail)) {
        return res.status(400).json({
          success: false,
          message: "Please provide a valid email address.",
        });
      }

      const existingUser = await User.findOne({
        email: normalizedEmail,
        _id: { $ne: admin._id },
      });

      if (existingUser) {
        return res.status(409).json({
          success: false,
          message: "This email address is already being used.",
        });
      }

      admin.email = normalizedEmail;
    }

    if (password !== undefined) {
      if (
        typeof password !== "string" ||
        password.length < 8 ||
        password.length > 128
      ) {
        return res.status(400).json({
          success: false,
          message: "Password must contain between 8 and 128 characters.",
        });
      }

      admin.password = password;
    }

    await admin.save();

    return res.status(200).json({
      success: true,
      message: "Admin account updated successfully.",
      admin: {
        id: admin._id,
        fullName: admin.fullName,
        email: admin.email,
        role: admin.role,
        isSuperAdmin: admin.isSuperAdmin,
        createdAt: admin.createdAt,
      },
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid Admin account ID.",
      });
    }

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This email address is already being used.",
      });
    }

    console.error("Update Admin error:", error);

    return res.status(500).json({
      success: false,
      message: "Could not update Admin account.",
    });
  }
};

// Delete an Admin account
const deleteAdmin = async (req, res) => {
  try {
    const { id } = req.params;

    const admin = await User.findOne({
      _id: id,
      role: "Admin",
    });

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin account not found.",
      });
    }

    if (admin.isSuperAdmin || admin._id.equals(req.user.id)) {
      return res.status(403).json({
        success: false,
        message: "The Original Admin account cannot be deleted.",
      });
    }

    await User.deleteOne({
      _id: admin._id,
      role: "Admin",
      isSuperAdmin: false,
    });

    return res.status(200).json({
      success: true,
      message: "Admin account deleted successfully.",
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid Admin account ID.",
      });
    }

    console.error("Delete Admin error:", error);

    return res.status(500).json({
      success: false,
      message: "Could not delete Admin account.",
    });
  }
};

module.exports = {
  getDashboardStats,
  getAllAdmins,
  createAdmin,
  updateAdmin,
  deleteAdmin,
};
