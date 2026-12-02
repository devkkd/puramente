const express = require("express");
const router = express.Router();
const { protect, admin } = require("../middleware/authMiddleware");
const {
  submitSalesAgentRequest,
  getAllSalesAgentRequests,
  updateSalesAgentStatus,
  deleteSalesAgentRequest,
} = require("../controllers/salesAgentController");

// Public Route
router.post("/submit", submitSalesAgentRequest);

// Admin Routes (Protected)
router.get("/admin/all", protect, admin, getAllSalesAgentRequests);
router.put("/admin/:id/status", protect, admin, updateSalesAgentStatus);
router.delete("/admin/:id", protect, admin, deleteSalesAgentRequest);

module.exports = router;
