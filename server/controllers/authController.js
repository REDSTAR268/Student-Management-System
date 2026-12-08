
const User = require("../models/User");
const Student = require("../models/Student");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Generate JWT token
const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
  );
};

// Student Registration
const registerStudent = async (req, res) => {
  try {
    const { fullName, email, password, phone, course, level } = req.body;

    if (!fullName || !email || !password || !phone || !course || !level) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields.",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters long.",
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

    // Public registration always creates a Student account.
    // Never accept an Admin role from the registration form.
    const user = await User.create({
      fullName,
      email,
      password,
      role: "Student",
      isSuperAdmin: false,
    });

    await Student.create({
      user: user._id,
      phone,
      course,
      level,
    });

    const token = generateToken(user._id);

    return res.status(201).json({
      success: true,
      message: "Student registered successfully.",
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        isSuperAdmin: false,
      },
    });
  } catch (error) {
    console.error("Registration error:", error);

    return res.status(500).json({
      success: false,
      message: "Registration failed.",
    });
  }
};

// Login
const loginUser = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
      return res.status(400).json({
        success: false,
        message: "Please provide email, password, and account type.",
      });
    }

    // Only these two account types are accepted.
    if (!["Admin", "Student"].includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Invalid account type.",
      });
    }

    const user = await User.findOne({
      email: email.toLowerCase().trim(),
    }).select("+password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    // Verify the selected account type against the database role.
    if (user.role !== role) {
      return res.status(403).json({
        success: false,
        message: `This account is registered as ${user.role}. Please select ${user.role} to continue.`,
      });
    }

    // Create a token only after the credentials and role are verified.
    const token = generateToken(user._id);

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        isSuperAdmin: user.isSuperAdmin === true,
      },
    });
  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      success: false,
      message: "Login failed.",
    });
  }
};

// Get current logged-in user
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    return res.status(200).json({
      success: true,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        isSuperAdmin: user.isSuperAdmin === true,
      },
    });
  } catch (error) {
    console.error("Get current user error:", error);

    return res.status(500).json({
      success: false,
      message: "Could not retrieve user information.",
    });
  }
};

// Update logged-in user's account details
const updateMyProfile = async (req, res) => {
  try {
    const { fullName, email, phone, course, level } = req.body;

    // Find the logged-in user's account.
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    // Validate full name.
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

    // Validate email.
    if (typeof email !== "string" || !email.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address.",
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address.",
      });
    }

    // Check whether another account already uses this email.
    const existingUser = await User.findOne({
      email: normalizedEmail,
      _id: { $ne: user._id },
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "This email address is already being used by another account.",
      });
    }

    // Get the Student profile if the logged-in user is a Student.
    let student = null;

    if (user.role === "Student") {
      student = await Student.findOne({
        user: user._id,
      });

      if (!student) {
        return res.status(404).json({
          success: false,
          message: "Student profile not found.",
        });
      }

      // Validate Student information.
      const studentFields = [
        { value: phone, name: "Phone number" },
        { value: course, name: "Course" },
        { value: level, name: "Level" },
      ];

      for (const field of studentFields) {
        if (
          typeof field.value !== "string" ||
          !field.value.trim()
        ) {
          return res.status(400).json({
            success: false,
            message: `${field.name} is required.`,
          });
        }
      }

      student.phone = phone.trim();
      student.course = course.trim();
      student.level = level.trim();
    }

    // Update User information.
    user.fullName = fullName.trim();
    user.email = normalizedEmail;

    await user.save();

    // Update Student information when applicable.
    if (student) {
      await student.save();
      await student.populate("user", "fullName email role");
    }

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully.",
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        isSuperAdmin: user.isSuperAdmin === true,
      },
      student,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This email address is already being used.",
      });
    }

    console.error("Profile update error:", error);

    return res.status(500).json({
      success: false,
      message: "Could not update your profile.",
    });
  }
};

// Change logged-in user's password
const changeMyPassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Please provide your current and new passwords.",
      });
    }

    if (newPassword.length < 8) {
      return res.status(400).json({
        success: false,
        message: "New password must be at least 8 characters long.",
      });
    }

    if (currentPassword === newPassword) {
      return res.status(400).json({
        success: false,
        message: "Your new password must be different from your current password.",
      });
    }

    const user = await User.findById(req.user.id).select("+password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    const isMatch = await user.comparePassword(currentPassword);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Your current password is incorrect.",
      });
    }

    user.password = newPassword;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Password changed successfully.",
    });
  } catch (error) {
    console.error("Password change error:", error);

    return res.status(500).json({
      success: false,
      message: "Could not change password.",
    });
  }
};

module.exports = {
  registerStudent,
  loginUser,
  getMe,
  updateMyProfile,
  changeMyPassword,
};
