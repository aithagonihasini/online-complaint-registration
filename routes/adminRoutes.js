const express = require("express");

const router = express.Router();

const {
  getAllUsers,
  getAllComplaints,
  getDashboard,
} = require("../controllers/adminController");

// Get all users
router.get("/users", getAllUsers);

// Get all complaints
router.get("/complaints", getAllComplaints);

// Dashboard statistics
router.get("/dashboard", getDashboard);

module.exports = router;