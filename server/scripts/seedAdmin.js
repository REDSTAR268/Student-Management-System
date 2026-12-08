
const dotenv = require("dotenv");
const mongoose = require("mongoose");

dotenv.config();

const connectDB = require("../config/db");
const User = require("../models/User");

const seedAdmin = async () => {
  try {
    const {
      ADMIN_EMAIL,
      ADMIN_PASSWORD,
      ADMIN_NAME,
    } = process.env;

    // Validate Admin credentials.
    if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
      throw new Error(
        "ADMIN_EMAIL and ADMIN_PASSWORD must be set in the server .env file."
      );
    }

    if (ADMIN_PASSWORD.length < 8) {
      throw new Error(
        "ADMIN_PASSWORD must contain at least 8 characters."
      );
    }

    // Connect to MongoDB.
    await connectDB();

    const normalizedEmail = ADMIN_EMAIL.trim().toLowerCase();

    // Check whether a Super Admin already exists.
    const existingSuperAdmin = await User.findOne({
      role: "Admin",
      isSuperAdmin: true,
    });

    // Check whether the configured account already exists.
    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      // Do not allow a Student account to become an Admin.
      if (existingUser.role !== "Admin") {
        throw new Error(
          "This email belongs to a non-Admin account. Choose another ADMIN_EMAIL."
        );
      }

      // Do not promote another account if a Super Admin already exists.
      if (existingSuperAdmin) {
        if (existingSuperAdmin._id.equals(existingUser._id)) {
          console.log("The Original Admin account is already configured.");
        } else {
          console.log(
            "A Super Admin already exists. No changes were made."
          );
        }

        return;
      }

      // Promote the configured original Admin account.
      existingUser.isSuperAdmin = true;

      await existingUser.save();

      console.log("Original Admin configured successfully!");
      console.log(`Admin email: ${existingUser.email}`);

      return;
    }

    // Do not create another Original Admin if one already exists.
    if (existingSuperAdmin) {
      console.log(
        "A Super Admin already exists. No new account was created."
      );

      return;
    }

    // Create the first Admin as the Original Admin.
    const admin = await User.create({
      fullName: ADMIN_NAME?.trim() || "System Administrator",
      email: normalizedEmail,
      password: ADMIN_PASSWORD,
      role: "Admin",
      isSuperAdmin: true,
    });

    console.log("Original Admin account created successfully!");
    console.log(`Admin email: ${admin.email}`);
  } catch (error) {
    console.error("Admin setup failed:", error.message);
    process.exitCode = 1;
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  }
};

seedAdmin();
