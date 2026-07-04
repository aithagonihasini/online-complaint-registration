const express = require("express");

const router = express.Router();

const {
  getPendingComplaints,
  assignComplaint,
  resolveComplaint,
} = require("../controllers/agentController");

// Get all pending complaints
router.get("/pending", getPendingComplaints);

// Assign complaint to an agent
router.put("/assign/:id", assignComplaint);

// Resolve complaint
router.put("/resolve/:id", resolveComplaint);

module.exports = router;