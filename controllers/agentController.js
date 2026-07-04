const Complaint = require("../models/Complaint");

// Get all pending complaints
const getPendingComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({ status: "Pending" })
      .populate("user", "name email");

    res.status(200).json(complaints);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Assign an agent to a complaint
const assignComplaint = async (req, res) => {
  try {
    const { assignedAgent } = req.body;

    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      {
        assignedAgent,
        status: "In Progress",
      },
      { new: true }
    );

    if (!complaint) {
      return res.status(404).json({
        message: "Complaint Not Found",
      });
    }

    res.status(200).json({
      message: "Complaint Assigned Successfully",
      complaint,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Mark complaint as resolved
const resolveComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      {
        status: "Resolved",
      },
      { new: true }
    );

    if (!complaint) {
      return res.status(404).json({
        message: "Complaint Not Found",
      });
    }

    res.status(200).json({
      message: "Complaint Resolved Successfully",
      complaint,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getPendingComplaints,
  assignComplaint,
  resolveComplaint,
};